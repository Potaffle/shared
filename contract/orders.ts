import { FRIES_KINDS, WAFFLE_KINDS, type ItemKind } from './menu';
import type { Selection } from './options';

export type OrderStatus = 'pending' | 'approved' | 'completed' | 'cancelled';
export const STATUSES: OrderStatus[] = ['approved', 'pending', 'completed', 'cancelled'];

/** 'Apple Pay' only comes from the customer Order app; the counter offers Cash / Card / CliQ. */
export type Payment = 'Cash' | 'Card' | 'CliQ' | 'Apple Pay';
export const COUNTER_PAYMENTS: Payment[] = ['Cash', 'Card', 'CliQ'];

export interface OrderLine {
  /** order_lines.id when the line was read from the database; absent on a line not saved yet. */
  id?: string;
  kind: ItemKind;
  name: string;
  qty: number;
  /** Human-readable modifiers: sauces, toppings, "Separate container"... */
  mods: string[];
  /** Unit price including modifiers. */
  unit: number;
  /**
   * What one unit of the line makes, kind -> quantity, snapshotted by the server at order time:
   * { fries: 1 } for fries, { waffle: 1 } for a Student Offer, { fries: 1, waffle: 1 } for a combo.
   * Absent only on mock data; countKinds() then falls back to the line's kind.
   */
  components?: Record<string, number>;
  /**
   * Every chosen option with the price charged for it (see options.ts). Source of truth for what the
   * customer picked; `mods` is the display text built from it. Absent on mock data and on lines made
   * before 2026-10-27 that could not be mapped.
   */
  selections?: Selection[];
  /** Loyalty points earned per unit, snapshot by the database (see loyalty.ts). 0 on reward lines. */
  points?: number;
  /** Points spent on this line taken free; null or absent when it is not a reward. */
  rewardCost?: number | null;
  /**
   * Free by the cashier (order_lines.gift): no points spent, none earned. Clients set only this flag; the database
   * keeps unit at 0 and moves the price to giftUnit. Ungifting restores it. Not combined with rewardCost.
   */
  gift?: boolean;
  /** What one unit would have cost, on gift lines (order_lines.gift_unit); null otherwise. */
  giftUnit?: number | null;
  /** Base price waived per unit by the cashier, options still charged (order_lines.gift_base); null = base paid. */
  giftBase?: number | null;
  /** Units already handed to the customer, 0 to qty (order_lines.given). Clamped to qty by the database. */
  given?: number;
}

export interface Order {
  /** Database id (uuid). The key for every lookup and update; num is only for display. */
  id: string;
  /** Number shown to customers and staff. Restarts at 1 every business day, so it is NOT unique over time. */
  num: number;
  /** Permanent running number, never reset (receipts, history). */
  seq: number;
  /** Business day the order belongs to, YYYY-MM-DD, stamped by the database at creation. */
  dayKey: string;
  /** ISO timestamp. */
  createdAt: string;
  /** ISO timestamp of payment (approval at the counter, or creation for counter orders); null while pending, while not paid, or for some cancelled orders. Set again to the moment staff mark a not-paid order paid. */
  paidAt: string | null;
  /** orders.paid: false when staff marked the order not paid. Default true. Optional so older rows mapped without it count as paid. */
  paid?: boolean;
  /** ISO timestamp the order was completed; null unless status is completed. */
  completedAt?: string | null;
  /** ISO timestamp the order was cancelled; null unless status is cancelled. */
  cancelledAt?: string | null;
  lines: OrderLine[];
  phone: string | null;
  pay: Payment;
  /** Split payment: the part paid in cash, the rest is on `pay`. Absent or null when the order has one method. */
  cashPart?: number | null;
  status: OrderStatus;
  /** Where the order came from: created by staff at the counter, or by a customer through the Order app (QR code). */
  /** kiosk = self-order on the keypad (backend 20261210140000). */
  source: 'counter' | 'qr' | 'kiosk';
  /** ISO timestamp the "order ready" WhatsApp message went out (orders.ready_sent_at); null = not yet. Set by notify-ready only. */
  readySentAt?: string | null;
  /**
   * The "order received" WhatsApp message (orders.received_msg, 2026-11-26): null = not tried (no phone, WhatsApp off
   * or not configured, or create-order has not finished sending), 'sent', or 'failed' (the device that made the order
   * offers Send again: notify-ready with kind 'received'). Set by the server only.
   */
  receivedMsg?: 'sent' | 'failed' | null;
  /** The delivery company that brought it (orders.delivery, 2026-11-26); null or absent = our own. See DELIVERY_COMPANIES. */
  delivery?: DeliveryCompany | null;
  /** When its lines last changed after it was created (orders.edited_at, backend 20261220130000); null = never. */
  editedAt?: string | null;
}

export const lineTotal = (l: OrderLine) => l.qty * l.unit;
export const orderTotal = (o: { lines: OrderLine[] }) => o.lines.reduce((s, l) => s + lineTotal(l), 0);
/** How an order was paid: its one method, or the cash part and the rest on `pay`. Cash stops at the total, since lines can change after the split. */
export const paymentParts = (o: Pick<Order, 'pay' | 'cashPart' | 'lines'>): { pay: Payment; amount: number }[] => {
  const total = orderTotal(o);
  const cash = Math.min(o.cashPart ?? 0, total);
  if (cash <= 0) return [{ pay: o.pay, amount: total }];
  const rest = Math.round((total - cash) * 1000) / 1000;
  return rest > 0 ? [{ pay: 'Cash', amount: cash }, { pay: o.pay, amount: rest }] : [{ pay: 'Cash', amount: cash }];
};
/** Units of the given kinds that one unit of the line makes (from its components snapshot, else its kind). */
export const lineMakes = (l: Pick<OrderLine, 'kind' | 'components'>, kinds: ItemKind[]) =>
  l.components ? kinds.reduce((s, k) => s + (l.components?.[k] ?? 0), 0) : kinds.includes(l.kind) ? 1 : 0;
export const countKinds = (o: Pick<Order, 'lines'>, kinds: ItemKind[]) =>
  o.lines.reduce((s, l) => s + l.qty * lineMakes(l, kinds), 0);
/** Units of the given kinds still to hand over: each line's qty minus its given count. Gift lines count like any other. */
export const countKindsToMake = (o: Pick<Order, 'lines'>, kinds: ItemKind[]) =>
  o.lines.reduce((s, l) => s + Math.max(0, l.qty - (l.given ?? 0)) * lineMakes(l, kinds), 0);
export const countFries = (o: Order) => countKinds(o, FRIES_KINDS);
export const countWaffles = (o: Order) => countKinds(o, WAFFLE_KINDS);

/** Orders that count as sold: paid and not cancelled. */
export const isSold = (o: Order) => o.status === 'approved' || o.status === 'completed';
/** Sold orders whose payment came in at or after `since` (ISO): the cash taken during the current business day. */
export const isSoldSince = (o: Order, since: string) => isSold(o) && o.paidAt !== null && o.paidAt >= since;

export const fmtJD = (n: number) => n.toFixed(3);
const pad = (n: number) => String(n).padStart(2, '0');
export const fmtDate = (iso: string) => {
  const d = new Date(iso);
  return `${d.getDate()} ${d.toLocaleString('en', { month: 'short' })}`;
};
export const fmtTime = (iso: string) => {
  const d = new Date(iso);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

/** Mock stores only: the database assigns num, seq and dayKey. */
export const nextOrderNum = (orders: Order[]) => (orders.length ? Math.max(...orders.map((o) => o.num)) + 1 : 1);

/**
 * Business day rule, mirrored from public.business_day in the database: a day runs from `start` to the same
 * time next day in `tz`. Defaults match the settings rows `business_day_start` and `timezone`; read those
 * from the `settings` table when available so a changed setting applies everywhere.
 */
export const BUSINESS_DAY_START = '05:00';
export const BUSINESS_TIMEZONE = 'Asia/Amman';

/** Business day (YYYY-MM-DD) an instant belongs to. */
export function businessDay(at: string | Date, start = BUSINESS_DAY_START, tz = BUSINESS_TIMEZONE): string {
  const d = typeof at === 'string' ? new Date(at) : at;
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(d);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  const [sh, sm] = start.split(':').map(Number);
  const localMinutes = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute')) - (sh * 60 + sm) * 60_000;
  return new Date(localMinutes).toISOString().slice(0, 10);
}
/**
 * Instant at which a business day starts: `dayKey` at `start` o'clock in `tz`. Found by taking the UTC guess
 * and correcting it by the zone's offset at that moment (DST-safe for any zone Intl knows).
 */
export function businessDayStart(dayKey: string, start = BUSINESS_DAY_START, tz = BUSINESS_TIMEZONE): Date {
  const [y, m, d] = dayKey.split('-').map(Number);
  const [hh, mm] = start.split(':').map(Number);
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(guess));
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  const localAsUtc = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'));
  return new Date(guess - (localAsUtc - guess));
}
/** Today's business day. */
export const todayBusinessDay = (start?: string, tz?: string) => businessDay(new Date(), start, tz);
/** Orders belonging to the current business day. */
export const isToday = (o: Pick<Order, 'dayKey'>, start?: string, tz?: string) => o.dayKey === todayBusinessDay(start, tz);

export const PHONE_PREFIX = '+962';
export const DEFAULT_CALLING_CODE = '962';
const digitsOnly = (v: string) => v.replace(/\D/g, '');

/** Local part of a Jordanian mobile: 7 followed by 7, 8 or 9, then 7 digits (accepts a leading 0 or the +962 prefix). */
export const normaliseLocalPhone = (v: string): string => {
  let d = digitsOnly(v);
  if (d.startsWith('962')) d = d.slice(3);
  if (d.startsWith('0')) d = d.slice(1);
  return d;
};
export const isValidJordanMobile = (local: string) => /^7[789]\d{7}$/.test(local);

/** Stored form: E.164 without spaces, e.g. +962791234567. Empty input gives null. */
export const toPhone = (local: string, code = DEFAULT_CALLING_CODE): string | null => {
  const c = digitsOnly(code);
  if (c === DEFAULT_CALLING_CODE) {
    const d = normaliseLocalPhone(local);
    return d ? `${PHONE_PREFIX}${d}` : null;
  }
  const d = digitsOnly(local).replace(/^0+/, '');
  return d ? `+${c}${d}` : null;
};
/** Jordan must be a mobile; any other country a plausible E.164 number. */
export const isValidPhone = (local: string, code = DEFAULT_CALLING_CODE) => {
  if (!/^[1-9]\d{0,2}$/.test(digitsOnly(code))) return false;
  const phone = toPhone(local, code) ?? '';
  return phone.startsWith(PHONE_PREFIX) ? /^\+9627[789]\d{7}$/.test(phone) : /^\+[1-9]\d{7,14}$/.test(phone);
};
/** Calling codes are one digit (1, 7), two in the zones below, otherwise three. */
const callingCodeLength = (d: string) =>
  /^[17]/.test(d) ? 1 : /^(2[07]|3[0-469]|4[013-9]|5[1-8]|6[0-6]|8[1246]|9[0-58])/.test(d) ? 2 : 3;
/** A stored number split for editing. No number gives the default code. */
export const splitPhone = (phone: string | null) => {
  const d = digitsOnly(phone ?? '');
  if (!d) return { code: DEFAULT_CALLING_CODE, local: '' };
  const n = callingCodeLength(d);
  return { code: d.slice(0, n), local: d.slice(n) };
};
/** Local digits for editing (no prefix). Accepts stored values with or without spaces. */
export const fromPhone = (phone: string | null) => (phone ? normaliseLocalPhone(phone) : '');
/** Display form: +962 79 123 4567, or +44 7911123456 for other countries. */
export const fmtPhone = (phone: string) => {
  if (phone.trim().startsWith('+') && !digitsOnly(phone).startsWith(DEFAULT_CALLING_CODE)) {
    const { code, local } = splitPhone(phone);
    return `+${code} ${local}`;
  }
  const d = normaliseLocalPhone(phone);
  return d.length === 9 ? `${PHONE_PREFIX} ${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5)}` : phone;
};

/**
 * Delivery company that brought an order (orders.delivery, 2026-11-26). Only a mark for now; fees come later.
 * Colours from each company's logo, for the tag and the order card's outline.
 */
export type DeliveryCompany = 'talabat' | 'mythings';
export const DELIVERY_COMPANIES: readonly { id: DeliveryCompany; name: string; color: string; text: string }[] = [
  { id: 'talabat', name: 'Talabat', color: '#FF5A00', text: '#FFFFFF' },
  { id: 'mythings', name: 'MyThings', color: '#FFC700', text: '#111111' },
];

/**
 * An admin who only watches (app_metadata.orders = 'none', 2026-11-26): sees everything, takes and changes no
 * orders. The database refuses their writes (public.takes_orders()); the apps hide the buttons.
 */
export const takesOrders = (appMetadata: { role?: string; orders?: string } | null | undefined): boolean =>
  (appMetadata?.role === 'staff' || appMetadata?.role === 'owner') && appMetadata?.orders !== 'none';

// ---------- Self-order and QR ordering (backend 20261210140100, Yazeed 2026-12-10) ----------
//
// settings rows (Realtime, everyone reads): `self_order` (boolean, default false) and `qr_order` (boolean, default
// true). Switch with supabase.rpc('set_self_order', { p_on }) (cashier or admin) and rpc('set_qr_order', { p_on })
// (admin only). While self_order is on, the Counter and the Admin disable Add order; tapping it offers to stop
// self-order. counter_screen.self_busy_until: the keypad calls rpc('keypad_self_busy', { p_busy: true }) when a
// customer starts and about every 30 s while they keep going, and { p_busy: false } when the order is placed or the
// screen resets; switching self-order off while busy asks first. create-order: the keypad account creates `kiosk`
// orders (error self_order_off when off), anonymous callers `qr` orders (qr_order_off); pay Cash or CliQ, no gifts
// or delivery. Free items for points are allowed (2026-12-14), and may spend the order's own points (2026-12-20).
//
// Edited orders (backend 20261220130000): orders.edited_at is set when a line is added, removed or changed after the
// order was created. The kitchen plays the new-order sound and shows "Order #N edited" when it changes on an order
// it shows (debounce a burst of line writes from one save).
//
// Best seller (backend 20261220100000): menu_items.tags 'best_seller' replaces 'signature' (gone). Sauces and Main
// fries or waffle items only, several per group; chosen in the Admin app, shown as "Best seller" (English in every
// language) with Signature's old look. No "Not spicy" tag (dropped 2026-12-23).
//
// Not for infants (backend 20261223100000, 2026-12-23): menu_items.tags 'not_for_infants', any item, switched in the
// Admin app (the Belgian Waffle has it). Shown in self-order (keypad and Order app) and on the website menu as a small
// grey line with an info icon under the item's name, never a badge:
// AR 'مش مناسب للأطفال تحت عمر السنة', EN 'Not suitable for children under 1', DE 'Nicht geeignet für Kinder unter 1 Jahr'.
//
// Pay first (backend 20261211100000, 2026-12-11): `kiosk` and `qr` orders start `pending`, paid false. The cashier
// approves when the customer pays (set status approved; the database marks it paid) and may set `pay` to how they
// paid (Cash, Card or CliQ). Then call notify-ready { order_id, kind: 'received' } once, which sends the WhatsApp
// "order received" for an order with a phone. Pending orders stay off the kitchen screen and earn no points.
// Distance: none since 2026-12-20 (backend 20261220110000). The Order app asks for no location; create-order ignores
// `location`. rpc('qr_location_check') stays only for old builds and always answers { configured: false, ok: true }.
// Open hours (backend 20261211120000): QR and keypad orders only while today's cash day is open. rpc('ordering_open')
// (anyone) answers true or false; create-order answers 403 shop_closed otherwise.

export const NOT_FOR_INFANTS_TAG = 'not_for_infants';
export const NOT_FOR_INFANTS_TEXT = {
  AR: 'مش مناسب للأطفال تحت عمر السنة',
  EN: 'Not suitable for children under 1',
  DE: 'Nicht geeignet für Kinder unter 1 Jahr',
} as const;

export const SELF_ORDER_KEY = 'self_order';
export const QR_ORDER_KEY = 'qr_order';
/** How often the keypad renews keypad_self_busy while a customer is ordering. */
export const SELF_BUSY_RENEW_MS = 30_000;

/** True while a customer is in the middle of a self-order on the keypad. */
export const keypadSelfBusy = (selfBusyUntil: string | null | undefined, now: number = Date.now()): boolean =>
  !!selfBusyUntil && new Date(selfBusyUntil).getTime() > now;

/** @deprecated No distance check since 2026-12-20; create-order never answers these now. Remove when unused. */
export type QrLocationError = 'location_needed' | 'too_far';
/** create-order error for QR and keypad orders while the cash is not open. */
export const SHOP_CLOSED = 'shop_closed';

/** @deprecated The switch is gone (backend 20261220110000); remove when unused. */
export const QR_LOCATION_CHECK_KEY = 'qr_location_check';
