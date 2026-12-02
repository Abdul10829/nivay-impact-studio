import { describe, expect, it, vi } from "vitest";
import {
  computeImpact,
  discounted,
  waLink,
  assistantLink,
  supportLink,
  IMPACT_REPORT_PRICE,
  ttqTrack,
  isOfferActive,
  MARKETING_CONSENT_KEY,
} from "./nivay";

describe("nivay rules", () => {
  it("impact report costs 29 SAR", () => expect(IMPACT_REPORT_PRICE).toBe(29));
  it("TIKTOK20 takes 20% off", () => expect(discounted(100)).toBe(80));
  it("computes gain percent from pre/post", () => {
    const r = computeImpact(50, 80);
    expect(r.gainPct).toBe(60);
    expect(r.normalized).toBeCloseTo(0.6);
    expect(r.level).toBe("مرتفع");
  });
  it("sends orders to the assistant", () => expect(waLink("x")).toContain("wa.me/966532420360"));
  it("support reaches the owner", () => expect(supportLink("x")).toContain("wa.me/966532420360"));
  it("assistant line is 966532420360", () =>
    expect(assistantLink("x")).toContain("wa.me/966532420360"));

  const trackWith = (props?: Record<string, unknown>) => {
    window.localStorage.setItem(MARKETING_CONSENT_KEY, "accepted");
    const track = vi.fn();
    (window as unknown as { ttq: { track: typeof track } }).ttq = { track };
    ttqTrack("ViewContent", props);
    return track.mock.calls[0]?.[1] as Record<string, unknown>;
  };

  it("does not track events before marketing consent", () => {
    window.localStorage.removeItem(MARKETING_CONSENT_KEY);
    const track = vi.fn();
    (window as unknown as { ttq: { track: typeof track } }).ttq = { track };
    ttqTrack("ViewContent");
    expect(track).not.toHaveBeenCalled();
  });

  it("always sends a numeric value next to currency", () => {
    const p = trackWith({ sample_name: "تقرير قياس أثر التعلم" });
    expect(p["currency"]).toBe("SAR");
    expect(p["value"]).toBe(0);
  });
  it("keeps an explicit value and defaults missing or invalid values to zero", () => {
    expect(trackWith({ value: 79 })["value"]).toBe(79);
    expect(trackWith()["value"]).toBe(0);
    expect(trackWith({ value: "abc" })["value"]).toBe(0);
    expect(trackWith({ value: "79" })["value"]).toBe(0);
  });
  it("keeps 0 as a real value instead of replacing it", () => {
    expect(trackWith({ value: 0 })["value"]).toBe(0);
  });
  it("always reports SAR even if a caller provides another currency", () => {
    expect(trackWith({ currency: "" })["currency"]).toBe("SAR");
  });
});

describe("TIKTOK20 offer window", () => {
  it("runs until the end of Thursday 31 Dec 2026 Riyadh time", () => {
    expect(isOfferActive(new Date("2026-12-31T23:59:00+03:00").getTime())).toBe(true);
    expect(isOfferActive(new Date("2027-01-01T00:00:01+03:00").getTime())).toBe(false);
  });
});
