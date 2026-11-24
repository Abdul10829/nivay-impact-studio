export const WHATSAPP_NUMBER = "966599904143";
export const IMPACT_REPORT_PRICE = 29;
export const TIKTOK_CODE = "TIKTOK20";
export const TIKTOK_DISCOUNT = 0.2;

export function computeImpact(pre: number, post: number, maxScore = 100) {
  const gain = post - pre;
  const gainPct = pre > 0 ? (gain / pre) * 100 : 0;
  // Hake normalized gain: share of the possible improvement achieved
  const room = maxScore - pre;
  const normalized = room > 0 ? gain / room : 0;
  let level: "ضعيف" | "متوسط" | "مرتفع" | "مرتفع جدًا" = "ضعيف";
  if (normalized >= 0.7) level = "مرتفع جدًا";
  else if (normalized >= 0.3) level = "مرتفع";
  else if (normalized >= 0.1) level = "متوسط";
  return { gain, gainPct, normalized, level };
}

export function discounted(price: number) {
  return Math.round(price * (1 - TIKTOK_DISCOUNT) * 100) / 100;
}

export function waLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const TIKTOK_PIXEL_ID = "DASQOUBC77U5PB60CN10";

type Ttq = { track?: (e: string, p?: Record<string, unknown>) => void };
export function ttqTrack(event: string, props?: Record<string, unknown>) {
  try {
    if (typeof window === "undefined") return;
    const { value, ...rest } = props ?? {};
    // TikTok warns when an event carries currency without a usable value.
    const parsed = value == null ? Number.NaN : Number(value);
    const safeValue = Number.isFinite(parsed) && parsed >= 0 ? parsed : IMPACT_REPORT_PRICE;
    (window as unknown as { ttq?: Ttq }).ttq?.track?.(event, { currency: "SAR", ...rest, value: safeValue });
  } catch { /* never break the page */ }
}
