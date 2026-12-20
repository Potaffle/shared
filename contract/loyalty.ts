// Loyalty points and the customer keypad (backend migration 20261105200000_loyalty_points_keypad).
//
// Points come from the menu: menu_items.points plus menu_options.points of the options picked on the item itself
// (fries 1, waffle 2, offers 0; divided by 100 on 2026-11-08). The database snapshots them on every order line (order_lines.points per unit),
// for create-order and for line edits alike, so apps never write points. A customer's points are counted from their
// approved and completed orders: today's are pending, usable from the next business day (05:00 Amman).
//
// Rewards: an item with menu_items.reward_cost is free for that many usable points per unit (fries 10, waffle 20).
// Since 20261210100000 (Yazeed): points are set per item, on store Main items only (sauces, drinks, offers and
// Talabat / MyThings items earn 0, the database writes it). Only the fries and waffle families can be taken free:
// reward_cost set = switch on, the cost is fixed by the database (fries 10, waffle 20); any other item is refused
// (reward_not_allowed). The free part is the item's cheapestPrice (menu.ts): base with the cheapest required options;
// a dearer pick and extras are paid. Any number of rewards, any qty per line, any day, as long
// as the usable points cover them (since 2026-11-08: 40 points buy 4 fries, or 2 fries and a waffle).
// create-order takes `reward: true` on a line; a line edit sets order_lines.reward_cost (any positive number, the
// trigger replaces it with the menu's). Refusals are errors whose message starts with reward_points,
// reward_no_customer, reward_not_allowed or reward_customer (phone change on an order with a reward).

/**
 * keypad_celebrate(): call once after the number is confirmed on the keypad. Returns the reward families ('waffle',
 * 'fries': menu_items.kind) whose cost the customer's USABLE points reached for the first time, most expensive first,
 * and marks them; play the party for the first one. Taking any reward of a family unmarks it, so it celebrates again
 * once earned again. (Before 20261208100000 these were item slugs; the Classic slugs equal their kinds.)
 */
/** customer_points(phone) and keypad_points() / keypad_phone(phone). */
export interface Points {
  phone: string | null;
  /** Usable now, never below 0 (show this). Points count as soon as their order is paid (instant points, 2026-12-20). */
  available: number;
  /**
   * The real balance; may be below 0 when a paid order whose points were already spent is cancelled (decision B,
   * 2026-12-20): later purchases pay it back. Missing from check_points (website).
   */
  balance?: number;
  /** Earned on orders that are approved but not paid yet; usable once paid. */
  pending: number;
  /** A reward was already taken today. Informational only since 2026-11-08: rewards have no daily limit. */
  rewardToday: boolean;
}

export const NO_POINTS: Points = { phone: null, available: 0, pending: 0, rewardToday: false };

/** Points one unit of a line earns before the database snapshots it (preview only). */
export const previewPoints = (itemPoints: number, pickedOptionPoints: number[] = []) =>
  itemPoints + pickedOptionPoints.reduce((s, p) => s + p, 0);

/**
 * Points the customer can spend in the order being built: the balance plus what the order itself earns (its own
 * points count in the same order, 2026-12-20: 9 points + 1 fries = a free fries) minus its reward lines. Pass the
 * cart's earned points as `own` (CounterScreenCart.points) and its reward costs as `spent` (CounterScreenCart.spend).
 * The server checks the same rule (points_of with p_order).
 */
export const spendablePoints = (points: Points, own = 0, spent = 0): number =>
  (points.balance ?? points.available) + own - spent;

/**
 * Rewards the customer can still take, cheapest first: cost <= the points left. Pass the points already used by
 * the cart's reward lines as `spent` and the points the cart earns as `own` (see spendablePoints).
 */
export const takeableRewards = <T extends { reward_cost: number | null }>(items: T[], points: Points, spent = 0, own = 0): T[] =>
  items
    .filter((i) => i.reward_cost !== null && i.reward_cost <= spendablePoints(points, own, spent))
    .sort((a, b) => a.reward_cost! - b.reward_cost!);

// ---- Counter screen: the row the Counter writes and the keypad watches (table counter_screen, id 'main') ----

/**
 * idle: no order open, the keypad shows its welcome screen.
 * open: an order is being made or edited; the keypad takes a number.
 * done: order_id was just saved; the keypad shows the points animation, then the Counter sets idle.
 */
export type CounterScreenState = 'idle' | 'open' | 'done';

/** One line of the preview. Names in both languages; the keypad shows Arabic first. */
export interface CounterScreenLine {
  name: string;
  nameAr: string | null;
  qty: number;
  mods: string[];
  modsAr: string[] | null;
  /** Unit price as the Counter shows it (preview only; the order's real price is the server's). */
  unit: number;
  /** Points per unit (preview). 0 on a reward line. */
  points: number;
  /** Free for points. */
  reward?: boolean;
  /** Free by the cashier (unit 0, points 0). */
  gift?: boolean;
}

/** counter_screen.cart, written by the Counter. */
export interface CounterScreenCart {
  /** The order's number: the real one when editing, next_order_num() for a new order (a preview). */
  num?: number | null;
  lines?: CounterScreenLine[];
  total?: number;
  /** Points this order adds (preview). */
  points?: number;
  /** Points the order's free-for-points lines will use (sum of their reward costs); the keypad shows them leaving the bar. */
  spend?: number;
}

/**
 * One order at a time (order_entry_lock, 2026-11-26): the Counter and the Admin app both have Add order and both drive
 * the keypad, so only one device may have that screen open. On opening Add order call
 * `claim_order_entry(p_app, p_device)`; while it stays open call it again every ORDER_ENTRY_HEARTBEAT_MS; on close,
 * save or cancel call `release_order_entry(p_device)`. `p_device` is a random id the device keeps in localStorage.
 * A holder not seen for ORDER_ENTRY_STALE_MS is stale and may be taken over (an iPad that died with the screen open).
 */
export type OrderEntryApp = 'counter' | 'admin';
export type OrderEntryClaim =
  | { ok: true }
  | { ok: false; app: OrderEntryApp; seen_at: string };
export const ORDER_ENTRY_HEARTBEAT_MS = 10_000;

/**
 * Keypad takeover (backend 20261220130000, 2026-12-20): from Add order or Edit order the cashier (Counter or Admin)
 * takes over the self-order keypad by setting counter_screen.takeover_until = now + KEYPAD_TAKEOVER_MS, renews it on
 * every change, and sets it to null when the order is saved or the editor closed. While keypadTakenOver() is true the
 * keypad shows the manual mirror (state, cart) instead of self-order; it pauses the customer's cart and restores it
 * where they were when the takeover ends. If the cashier forgets, it runs out and the keypad returns to self-order.
 * Warn first (triangle !) while keypadSelfBusy (a customer is past the language screen): "their order will be paused".
 */
export const KEYPAD_TAKEOVER_MS = 120_000;
export const keypadTakenOver = (takeoverUntil: string | null | undefined, now: number = Date.now()): boolean =>
  !!takeoverUntil && new Date(takeoverUntil).getTime() > now;
export const ORDER_ENTRY_STALE_MS = 30_000;

/** True when another device holds Add order right now (for disabling the button from the Realtime row). */
export function orderEntryHeldByOther(
  row: { device: string | null; seen_at: string | null },
  myDevice: string,
  now: number = Date.now(),
): boolean {
  if (!row.device || row.device === myDevice || !row.seen_at) return false;
  return now - new Date(row.seen_at).getTime() < ORDER_ENTRY_STALE_MS;
}
