// Which offer is live now. Pure functions, checked by src/lib/season.test.ts.
import { ar } from "./digits";
import {
  COUPON,
  FIRST_ROW,
  FORCE_SEASON,
  PREVIEW_DATE,
  PREVIEW_PENDING,
  product,
  SCHOOL_YEAR_END,
  SEASONS,
  YEAR_MAP,
  type Product,
  type ProductKey,
  type Season,
} from "@/config/offers";

/** The date the page behaves as: PREVIEW_DATE in the config, or now. */
export function today(): number {
  return PREVIEW_DATE ? Date.parse(PREVIEW_DATE) : Date.now();
}

/** Only products with a live Salla page are shown, inside their own dates. */
export function isVisible(item: Product, now: number, pending = PREVIEW_PENDING) {
  if (!pending && (item.enabled === false || item.id === null)) return false;
  return (
    (!item.from || now >= Date.parse(item.from)) && (!item.until || now < Date.parse(item.until))
  );
}

export function visibleKeys(keys: readonly ProductKey[], now: number, pending = PREVIEW_PENDING) {
  return keys.filter((key) => isVisible(product(key), now, pending));
}

export function seasonAt(now: number, forced = FORCE_SEASON, pending = PREVIEW_PENDING): Season {
  const season =
    (forced && SEASONS.find((s) => s.id === forced)) ||
    SEASONS.filter((s) => Date.parse(s.from) <= now).at(-1) ||
    SEASONS[0]!;
  // A pinned season ignores the dates, so only the missing link counts there.
  const item = product(season.product);
  const sellable = pending || (item.enabled !== false && item.id !== null);
  return !sellable && season.fallback ? { ...season, ...season.fallback } : season;
}

/** The countdown ends when the next offer in the table starts. */
export function countdownTo(season: Season) {
  return season.countdown ? SEASONS[SEASONS.findIndex((s) => s.id === season.id) + 1]?.from : null;
}

/** Three cards: the live offer first, then the fixed ones, none twice. */
export function firstRow(season: Season, now: number) {
  return [...new Set([season.product, ...visibleKeys(FIRST_ROW, now)])].slice(0, 3);
}

export function seasonProduct(season: Season): Product {
  return product(season.product);
}

/** The coupon strip runs on exam days only. */
export function couponActive(now: number) {
  return now >= Date.parse(COUPON.from) && now < Date.parse(COUPON.to);
}

export function timeLeft(now: number, target: string) {
  const s = Math.floor((Date.parse(target) - now) / 1000);
  if (s <= 0) return null;
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

/** 1 -> "يوم", 2 -> "يومين", 5 -> "٥ أيام", 25 -> "٢٥ يوم" */
export function daysWord(n: number) {
  if (n === 1) return "يوم";
  if (n === 2) return "يومين";
  return `${ar(n)} ${n <= 10 ? "أيام" : "يوم"}`;
}

/** Number of the year-map station that is on now, or -1 after the school year. */
export function stationAt(now: number) {
  if (now >= Date.parse(SCHOOL_YEAR_END)) return -1;
  return YEAR_MAP.filter((s) => Date.parse(s.from) <= now).length - 1;
}

export { ar };
