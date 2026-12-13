// Consent, TikTok events and the visit's campaign tags.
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

type Tags = Partial<Record<"utm_source" | "utm_medium" | "utm_campaign", string>>;

/**
 * Tags of this visit. The address wins; sessionStorage only carries them to the site's
 * other pages, so an old campaign never sticks to a later untagged visit.
 */
export function visitCampaign(): Tags {
  if (typeof window === "undefined") return {};
  const search = new URLSearchParams(window.location.search);
  const keys = ["utm_source", "utm_medium", "utm_campaign"] as const;
  const current = Object.fromEntries(
    keys.map((key) => [key, search.get(key)?.trim() ?? ""] as const).filter(([, value]) => value),
  ) as Tags;
  try {
    if (current.utm_source) {
      window.sessionStorage.setItem(CAMPAIGN_STORAGE_KEY, JSON.stringify(current));
      return current;
    }
    const stored: unknown = JSON.parse(
      window.sessionStorage.getItem(CAMPAIGN_STORAGE_KEY) ?? "null",
    );
    return stored && typeof stored === "object" ? (stored as Tags) : {};
  } catch {
    return current;
  }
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
