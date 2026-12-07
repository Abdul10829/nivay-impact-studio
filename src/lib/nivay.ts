/** Every order and inquiry button opens the smart assistant. */
export const WHATSAPP_NUMBER = "966599904143";
/** A person (the owner), when the assistant is not enough. */
export const SUPPORT_NUMBER = WHATSAPP_NUMBER;
/** Second line: the NIVAY smart assistant (instant replies around the clock, owner takes over when needed). */
export const ASSISTANT_NUMBER = WHATSAPP_NUMBER;
export const IMPACT_REPORT_PRICE = 29;
export const TIKTOK_CODE = "TIKTOK20";
export const TIKTOK_DISCOUNT = 0.2;
// End of the TIKTOK20 offer on the studio page (Sunday 31 Jan 2027, Riyadh time).
// Must match the coupon's expiry date in Salla.
// Must match the TIKTOK20 coupon expiry in Salla. Extend both together.
export const OFFER_END = new Date("2026-11-29T23:59:00+03:00");
export const OFFER_END_LABEL = "الأحد 29 نوفمبر";
export function isOfferActive(now: number = Date.now()) {
  return now < OFFER_END.getTime();
}
/** WhatsApp line with the discount code, only while the offer runs. */
export function codeLine(active: boolean, label = "كود الخصم") {
  return active ? `\n${label}: ${TIKTOK_CODE}` : "";
}
export const SALLA_RATING = "4.8";
// From Salla reports (2026): average 4.79 over 14 ratings, 102 ordering customers. Update when they change.
export const SALLA_RATINGS_COUNT = 14;
export const CUSTOMERS_THIS_YEAR = 100; // shown as "+100"; real count was 102 on 27 Nov 2026
export const STUDIO_URL = "https://studio.nivay.store";
export const MARKETING_CONSENT_KEY = "nivay-marketing-consent";
export const CAMPAIGN_STORAGE_KEY = "nivay-campaign-attribution";

export function hasMarketingConsent() {
  try {
    return (
      typeof window !== "undefined" &&
      window.localStorage.getItem(MARKETING_CONSENT_KEY) === "accepted"
    );
  } catch {
    return false;
  }
}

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

export function assistantLink(text: string) {
  return `https://wa.me/${ASSISTANT_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function supportLink(text: string) {
  return `https://wa.me/${SUPPORT_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function waLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function getCampaignParams() {
  if (typeof window === "undefined") return {};
  const search = new URLSearchParams(window.location.search);
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;
  const current = Object.fromEntries(
    keys.map((key) => [key, search.get(key)?.trim() ?? ""] as const).filter(([, value]) => value),
  ) as Partial<Record<(typeof keys)[number], string>>;
  try {
    const stored = JSON.parse(window.localStorage.getItem(CAMPAIGN_STORAGE_KEY) ?? "null");
    return { ...(stored && typeof stored === "object" ? stored : {}), ...current } as Partial<
      Record<(typeof keys)[number], string>
    >;
  } catch {
    return current;
  }
}

export function captureCampaignParams(
  overrides?: Partial<Record<"utm_source" | "utm_medium" | "utm_campaign" | "utm_content", string>>,
) {
  if (typeof window === "undefined") return;
  const current = { ...visitCampaign(), ...overrides };
  if (!Object.keys(current).length) return;
  try {
    window.localStorage.setItem(CAMPAIGN_STORAGE_KEY, JSON.stringify(current));
  } catch {
    /* Attribution is helpful but must never block the page. */
  }
}

/** TikTok's in-app browser sends no referrer, but its user agent names the app. */
export function inTikTokApp(
  userAgent = typeof navigator === "undefined" ? "" : navigator.userAgent,
) {
  return /musical_ly|BytedanceWebview|TikTok/i.test(userAgent);
}

/** Campaign tags for this visit: the link's own UTM, or TikTok when opened inside its app. */
export function visitCampaign() {
  const current = getCampaignParams();
  if (!current.utm_source && inTikTokApp()) {
    return { utm_source: "tiktok", utm_medium: "inapp", ...current };
  }
  return current;
}

export function isTikTokVisitor() {
  if (typeof window === "undefined") return false;
  const campaign = getCampaignParams();
  return (
    campaign.utm_source?.toLowerCase() === "tiktok" ||
    /tiktok/i.test(document.referrer) ||
    inTikTokApp()
  );
}

export const TIKTOK_PIXEL_ID = "DASQOUBC77U5PB60CN10";

type Ttq = { track?: (e: string, p?: Record<string, unknown>) => void };
export function ttqTrack(event: string, props?: Record<string, unknown>) {
  try {
    if (typeof window === "undefined" || !hasMarketingConsent()) return;
    const { value, ...rest } = props ?? {};
    // TikTok warns when an event carries currency without a usable value.
    const parsed = typeof value === "number" ? value : Number.NaN;
    const safeValue = Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
    (window as unknown as { ttq?: Ttq }).ttq?.track?.(event, {
      ...rest,
      value: safeValue,
      currency: "SAR",
    });
  } catch {
    /* never break the page */
  }
}
