import { describe, expect, it, vi } from "vitest";
import { computeImpact, MARKETING_CONSENT_KEY, ttqTrack, visitCampaign } from "./nivay";

describe("nivay rules", () => {
  it("computes gain percent from pre/post", () => {
    const r = computeImpact(50, 80);
    expect(r.gainPct).toBe(60);
    expect(r.normalized).toBeCloseTo(0.6);
    expect(r.level).toBe("مرتفع");
  });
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

describe("visit tags", () => {
  it("reads the address, keeps it for this session, and starts clean without one", () => {
    window.sessionStorage.clear();
    window.history.replaceState(null, "", "/");
    expect(visitCampaign()).toEqual({});
    window.history.replaceState(null, "", "/?utm_source=whatsapp&utm_medium=status");
    expect(visitCampaign()).toEqual({ utm_source: "whatsapp", utm_medium: "status" });
    window.history.replaceState(null, "", "/tools");
    expect(visitCampaign()["utm_source"]).toBe("whatsapp");
    window.sessionStorage.clear();
    window.history.replaceState(null, "", "/");
  });
});
