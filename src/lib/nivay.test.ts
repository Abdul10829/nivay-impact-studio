import { describe, expect, it } from "vitest";
import { computeImpact, discounted, waLink, IMPACT_REPORT_PRICE } from "./nivay";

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
});
