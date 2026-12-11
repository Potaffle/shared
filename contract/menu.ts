/** Menu, pricing and stock keys. Single source of truth for what can be ordered. */

import type { OptionGroup } from './options';

/* ---------- Languages and menu translations ---------- */

/** UI languages of the apps. */
export type Lang = 'EN' | 'AR' | 'DE';
export const LANGS: Lang[] = ['EN', 'AR', 'DE'];
export const isRtl = (lang: Lang) => lang === 'AR';
/** Key used in the database's `translations` jsonb: lowercase language code; English has no key (it is the canonical column). */
export const langKey = (lang: Lang) => lang.toLowerCase();

/** Fields a menu row can translate. Items have all four; modifiers and categories only `name`. */
export type TranslatedField = 'name' | 'line_name' | 'description' | 'blurb';
/**
 * Shape of the `translations` column on menu_items, menu_modifiers and menu_categories:
 * `{ ar: { name, line_name?, description?, blurb? }, de: { ... } }`. Every key is optional and a missing
 * one means "show the English". Keyed by an open string so a new language needs no schema change.
 */
export type Translations = Record<string, Partial<Record<TranslatedField, string>> | undefined>;

/**
 * Display text of a menu row in a language: the translation when present and non-empty, else the English
 * `fallback` (the row's own column). English order-line snapshots stay the keys for everything.
 */
export function tr(translations: Translations | null | undefined, lang: Lang, field: TranslatedField, fallback: string): string;
export function tr(translations: Translations | null | undefined, lang: Lang, field: TranslatedField, fallback: string | null): string | null;
export function tr(translations: Translations | null | undefined, lang: Lang, field: TranslatedField, fallback: string | null): string | null {
  if (lang === 'EN' || !translations) return fallback;
  const v = translations[langKey(lang)]?.[field];
  return typeof v === 'string' && v.trim() ? v : fallback;
}

/* ---------- Catalog ---------- */

export type Category = 'main' | 'offers' | 'sauces' | 'drinks';
export const CATEGORIES: Category[] = ['main', 'offers', 'sauces', 'drinks'];

export type KnownKind = 'fries' | 'waffle' | 'student' | 'sauce' | 'water' | 'cola' | 'sprite' | 'fanta';
/**
 * The known kinds plus any the owner creates later: an offer added through the Admin app gets its slug as
 * its kind ('combo'), so treat kind as an open string and never as a closed list.
 */
export type ItemKind = KnownKind | (string & {});

export type ItemConfig = 'sauces' | 'tops';

/**
 * A base item an offer is made of (menu_item_components in the database). An offer is out of stock when
 * any component is out, counts as its components on the dashboard (a Student Offer is one waffle) and
 * takes the modifiers of its components (sauces for a fries component, toppings for a waffle component).
 */
export interface Component {
  kind: ItemKind;
  /** Stock key of the component ('fries', 'waffle', 'sauce:<name>'). */
  stockKey: string;
  /** How many of the component one offer contains. */
  qty: number;
  /** The component's own configurator, if any. */
  cfg?: ItemConfig;
}

export interface CatalogItem {
  kind: ItemKind;
  name: string;
  /** Secondary line shown under the name (and copied into the order line as a modifier). */
  sub?: string;
  price: number;
  /** Items that open a configurator before being added. Use itemConfigs(): an offer adds its components' configurators. */
  cfg?: ItemConfig;
  /** Base items this offer is made of; absent for a base item. */
  components?: Component[];
}

/** Configurators an item needs: its own plus its components'. A fries + waffle combo gives ['sauces', 'tops']. */
export function itemConfigs(item: Pick<CatalogItem, 'cfg' | 'components'>): ItemConfig[] {
  const out: ItemConfig[] = [];
  for (const c of [item.cfg, ...(item.components ?? []).map((x) => x.cfg)]) if (c && !out.includes(c)) out.push(c);
  return out;
}

export const SAUCES = ['Potaffle Sauce', 'Golden Onion Sauce', 'Spicy Ninja Sauce', 'Ketchup', 'Mayonnaise', 'Mustard'];
/** Price of each sauce beyond the first free one, and of a sauce in a separate container. */
export const SAUCE_EXTRA = 0.5;

export const CLASSIC = 'Classic';
export const TOPPINGS: { name: string; price: number }[] = [
  { name: CLASSIC, price: 0 },
  { name: 'Nutella', price: 0.5 },
  { name: 'Lotus', price: 0.5 },
  { name: 'Strawberries', price: 0.5 },
  { name: 'Banana', price: 0.25 },
  { name: 'Whipped cream', price: 0.25 },
];

export const CATALOG: Record<Category, CatalogItem[]> = {
  main: [
    { kind: 'fries', name: 'Belgian Fries', price: 1, cfg: 'sauces' },
    { kind: 'waffle', name: 'Belgian Waffle', price: 2, cfg: 'tops' },
  ],
  offers: [
    {
      kind: 'student',
      name: 'Student Offer',
      sub: 'Classic waffle',
      price: 1.5,
      cfg: 'tops',
      components: [{ kind: 'waffle', stockKey: 'waffle', qty: 1, cfg: 'tops' }],
    },
  ],
  sauces: SAUCES.map((s) => ({ kind: 'sauce' as const, name: s, sub: 'Separate container', price: SAUCE_EXTRA })),
  drinks: [
    { kind: 'water', name: 'Water', price: 0.5 },
    { kind: 'cola', name: 'Soft Drink', price: 0.5 },
  ],
};

/**
 * Kinds counted as fries / waffles. Order lines carry a `components` snapshot ({ waffle: 1 } for a Student
 * Offer) and countKinds() uses it; these lists only matter for lines without one (mock data), where
 * 'student' still has to count as a waffle.
 */
export const FRIES_KINDS: ItemKind[] = ['fries'];
export const WAFFLE_KINDS: ItemKind[] = ['waffle', 'student'];

/**
 * Stock map: key -> true when out of stock / disabled.
 * Keys: an ItemKind for whole items ('fries', 'waffle', 'student', 'water', ...),
 * 'sauce:<name>' for a sauce, 'top:<name>' for a topping.
 */
export type Stock = Record<string, boolean>;
export const sauceKey = (name: string) => `sauce:${name}`;
export const topKey = (name: string) => `top:${name}`;
export const isOut = (out: Stock, key: string) => !!out[key];

/** Stock key of a catalog item: its kind, or 'sauce:<name>' for a separate-container sauce. */
export const itemStockKey = (item: Pick<CatalogItem, 'kind' | 'name'>) => (item.kind === 'sauce' ? sauceKey(item.name) : item.kind);

/**
 * Whether a catalog item can currently be ordered: its own stock key is in, and so is every component's
 * (the database's menu_availability view applies the same rule). The old hard-coded "student needs waffle"
 * rule is now the Student Offer's component.
 */
export function isItemOut(out: Stock, item: Pick<CatalogItem, 'kind' | 'name' | 'components'>): boolean {
  if (isOut(out, itemStockKey(item))) return true;
  return (item.components ?? []).some((c) => isOut(out, c.stockKey));
}

/** Names of the components that put an item out of stock (for a "disabled: fries out" hint). */
export const outComponents = (out: Stock, item: Pick<CatalogItem, 'components'>) =>
  (item.components ?? []).filter((c) => isOut(out, c.stockKey)).map((c) => c.kind);

/* ---------- Menu v2 (backend 20261207100000 / 20261207100100) ---------- */

/** Which menu an item is on (menu_items.channel). Apps that show our own menu read 'store' only. */
export type MenuChannel = 'store' | 'talabat' | 'mythings';
export const MENU_CHANNELS: MenuChannel[] = ['store', 'talabat', 'mythings'];
/** The menu an order with this delivery value uses (orders.delivery null = store). See menuChannelFor for the switch-over. */
export const channelOf = (delivery: string | null | undefined): MenuChannel => (delivery === 'talabat' || delivery === 'mythings' ? delivery : 'store');
/**
 * The menu an order's lines must come from: the delivery app's own once it has an active item, else store (while the
 * app's menu is still being set up). Same rule as the database's menu_channel_for() and create-order.
 */
export function menuChannelFor(delivery: string | null | undefined, items: readonly { channel: string; active: boolean }[]): MenuChannel {
  const c = channelOf(delivery);
  return c !== 'store' && items.some((i) => i.channel === c && i.active) ? c : 'store';
}

/**
 * Whether a database menu item is sold out (Yazeed, 2026-12-07): its own stock key, its family key (stock key = kind,
 * "all fries" / "all waffles"), or any component's stock key is out. Same rule as the menu_availability view.
 */
export function isMenuItemOut(out: Stock, item: { stock_key: string; kind: string }, components: readonly { stock_key: string; kind: string }[] = []): boolean {
  if (isOut(out, item.stock_key) || isOut(out, item.kind)) return true;
  return components.some((c) => isOut(out, c.stock_key) || isOut(out, c.kind));
}

/**
 * The cheapest way to order the item: its base price with the cheapest active option of every active required
 * top-level group (a replace group's option price takes the place of the base; an add group's adds; a group with free
 * picks adds nothing), and no optional groups. Classic Fries with base 0 and a required Size (Small 1, Medium 2) is 1.
 * Also what a free item for points takes off (backend 20261208100000): the rest (a dearer size, extras) is paid.
 */
export function cheapestPrice(item: { price: number | string }, groups: readonly OptionGroup[] = []): number {
  let base = Number(item.price);
  let extras = 0;
  for (const g of groups) {
    if (!g.active || !g.required || g.parent_group_id) continue;
    const prices = g.options.filter((o) => o.active).map((o) => (o.price ?? (g.price_mode === 'replace' ? Number(item.price) : g.extra_price)));
    if (!prices.length) continue;
    const cheapest = Math.min(...prices.map(Number));
    if (g.price_mode === 'replace') base = cheapest;
    else if (!(g.free_count > 0)) extras += cheapest;
  }
  return Math.round((base + extras) * 1000) / 1000;
}

/**
 * Prices shown side by side on the QR and keypad main menus (backend 20261211140000): menu_items.display_prices
 * (up to 3, in order, for example fries 1 | 2 | 4) when set, else one price, cheapestPrice. display_price is always
 * the first of display_prices (kept by trigger).
 */
export function displayPrices(
  item: { price: number | string; display_price?: number | string | null; display_prices?: readonly (number | string)[] | null },
  groups: readonly OptionGroup[] = [],
): number[] {
  const set = (item.display_prices ?? []).map(Number).filter((n) => Number.isFinite(n)).slice(0, 3);
  if (set.length) return set;
  return [fromPrice(item, groups)];
}

/** Price shown on menus and the self-order grid: menu_items.display_price when set, else cheapestPrice. */
export function fromPrice(item: { price: number | string; display_price?: number | string | null }, groups: readonly OptionGroup[] = []): number {
  if (item.display_price !== null && item.display_price !== undefined) return Number(item.display_price);
  return cheapestPrice(item, groups);
}

/**
 * Unit price of a free item for points: the line's unit less the item's cheapest price, never below 0
 * (backend 20261208100000). A reward Classic Fries picked Medium (2) with cheapest Small (1) pays 1.
 */
export const rewardUnit = (unit: number, cheapest: number): number => Math.round(Math.max(0, unit - cheapest) * 1000) / 1000;
