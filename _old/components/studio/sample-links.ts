import { SAMPLES } from "@/components/nivay/sample-data";
import type { WorkSample } from "@/components/nivay/sample-types";
import { SERVICES, type Service } from "@/lib/studio";

const ORDER = [
  "portfolio",
  "impact",
  "initiative",
  "nafes",
  "therapy",
  "results",
  "program",
  "leadership",
];

/** All illustrative samples, in the order the page shows them. */
export const SAMPLE_LIST: WorkSample[] = ORDER.map((id) => SAMPLES.find((s) => s.id === id)).filter(
  (s): s is WorkSample => Boolean(s),
);

const PRODUCT_FOR: Record<string, Service> = {
  portfolio: SERVICES.portfolio,
  impact: SERVICES.impact,
  initiative: SERVICES.initiative,
};

/** The store product a sample is ordered with, or undefined for custom work (WhatsApp). */
export function sampleProduct(id: string): Service | undefined {
  return PRODUCT_FOR[id];
}
