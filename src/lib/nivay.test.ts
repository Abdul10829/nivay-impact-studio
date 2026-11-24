import { describe, expect, it, vi } from "vitest";
import { computeImpact, discounted, waLink, IMPACT_REPORT_PRICE, ttqTrack } from "./nivay";

describe("nivay rules", () => {
  it("impact report costs 29 SAR", () => expect(IMPACT_REPORT_PRICE).toBe(29));
  it("TIKTOK20 takes 20% off", () => expect(discounted(100)).toBe(80));
  it("computes gain percent from pre/post", () => {
    const r = computeImpact(50, 80);
    expect(r.gainPct).toBe(60);
    expect(r.normalized).toBeCloseTo(0.6);
    expect(r.level).toBe("مرتفع");
  });
  it("sends orders to 966599904143", () => expect(waLink("x")).toContain("wa.me/966599904143"));

  const trackWith = (props?: Record<string, unknown>) => {
    const track = vi.fn();
    (window as unknown as { ttq: { track: typeof track } }).ttq = { track };
    ttqTrack("ViewContent", props);
    return track.mock.calls[0]?.[1] as Record<string, unknown>;
  };

  it("always sends a numeric value next to currency", () => {
    const p = trackWith({ sample_name: "تقرير قياس أثر التعلم" });
    expect(p["currency"]).toBe("SAR");
    expect(p["value"]).toBe(29);
  });
  it("keeps an explicit value and defaults missing ones to the report price", () => {
    expect(trackWith({ value: 79 })["value"]).toBe(79);
    expect(trackWith()["value"]).toBe(IMPACT_REPORT_PRICE);
    expect(trackWith({ value: "abc" })["value"]).toBe(IMPACT_REPORT_PRICE);
  });
  it("keeps 0 as a real value instead of replacing it", () => {
    expect(trackWith({ value: 0 })["value"]).toBe(0);
  });
});
