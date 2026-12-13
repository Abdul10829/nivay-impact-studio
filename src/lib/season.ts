// Which offer is live now. Pure functions, checked by src/lib/season.test.ts.
import {
  COUPON,
  FORCE_SEASON,
  PREVIEW_DATE,
  product,
  SEASONS,
  YEAR_MAP,
  type Product,
  type Season,
} from "@/config/offers";

/** The date the page behaves as: PREVIEW_DATE in the config, or now. */
export function today(): number {
  return PREVIEW_DATE ? Date.parse(PREVIEW_DATE) : Date.now();
}

export function seasonAt(now: number, forced = FORCE_SEASON): Season {
  const pinned = forced && SEASONS.find((s) => s.id === forced);
  if (pinned) return pinned;
  const started = SEASONS.filter((s) => Date.parse(s.from) <= now);
  return started[started.length - 1] ?? SEASONS[0]!;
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

/** Western digits to Arabic-Indic ones for text the visitor reads: 149 -> "١٤٩". */
export function ar(value: number | string) {
  return String(value)
    .replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]!)
    .replace(/([٠-٩])\.([٠-٩])/g, "$1٫$2");
}

/** Number of the year-map station that is on now (Riyadh days), or -1 between stations. */
export function stationAt(now: number) {
  const day = new Date(now + 3 * 3_600_000).toISOString().slice(0, 10);
  return YEAR_MAP.findIndex((s) => day >= s.from && day <= s.to);
}
