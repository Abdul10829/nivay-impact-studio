// Every outgoing link: store (with UTM), samples site and WhatsApp. Checked by src/lib/links.test.ts.
import { SAMPLES_SITE, TOOLS_SITE, WHATSAPP, type SeasonId } from "@/config/offers";

export type Campaign = Partial<Record<"utm_source" | "utm_medium" | "utm_campaign", string>>;

/**
 * The visit's own tags pass through as they came. A visit with no source counts as
 * direct/studio, and the season fills in a missing campaign.
 */
export function visitTags(campaign: Campaign, season: SeasonId) {
  const tagged = Boolean(campaign.utm_source);
  return {
    utm_source: campaign.utm_source || "direct",
    utm_medium: tagged ? campaign.utm_medium || "web" : "studio",
    utm_campaign: (tagged && campaign.utm_campaign) || season,
  };
}

function withTags(base: string, campaign: Campaign, season: SeasonId, content: string) {
  const url = new URL(base);
  for (const [key, value] of Object.entries(visitTags(campaign, season))) {
    url.searchParams.set(key, value);
  }
  url.searchParams.set("utm_content", content);
  return url.toString();
}

export function storeUrl(id: number | null, campaign: Campaign, season: SeasonId, content: string) {
  // Only PREVIEW_PENDING shows a product without an id; its button then opens the store home.
  return withTags(`https://nivay.store/${id ? `p${id}` : ""}`, campaign, season, content);
}

export function storeHome(campaign: Campaign, season: SeasonId, content: string) {
  return withTags("https://nivay.store/", campaign, season, content);
}

export function sampleUrl(slug: string, campaign: Campaign, season: SeasonId) {
  return withTags(`${SAMPLES_SITE}/${slug}`, campaign, season, "studio");
}

export function toolUrl(slug: string, campaign: Campaign, season: SeasonId) {
  return withTags(`${TOOLS_SITE}/${slug}`, campaign, season, "studio");
}

export function waUrl(text: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
}

/** Opens WhatsApp to send the page to a colleague; those visits arrive as utm_source=whatsapp. */
export function whatsappShare(season: SeasonId) {
  const page = `https://studio.nivay.store/?utm_source=whatsapp&utm_medium=share&utm_campaign=${season}`;
  return `https://wa.me/?text=${encodeURIComponent(`صفحة نيفاي للمعلم والمعلمة: تقارير وملفات ونماذجها\n${page}`)}`;
}
