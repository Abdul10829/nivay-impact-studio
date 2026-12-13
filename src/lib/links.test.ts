import { describe, expect, it } from "vitest";
import { sampleUrl, storeUrl, waUrl, whatsappShare } from "./links";

const tags = (href: string) => Object.fromEntries(new URL(href).searchParams);

describe("store links", () => {
  it("pass the visit's own tags as they came", () => {
    const href = storeUrl(
      538112779,
      { utm_source: "tiktok", utm_medium: "bio", utm_campaign: "abc" },
      "nihaya1448",
      "hero",
    );
    expect(new URL(href).pathname).toBe("/p538112779");
    expect(tags(href)).toEqual({
      utm_source: "tiktok",
      utm_medium: "bio",
      utm_campaign: "abc",
      utm_content: "hero",
    });
  });
  it("count a visit without tags as direct/studio with the season's campaign", () => {
    expect(tags(storeUrl(1, {}, "f2_1448", "x"))).toEqual({
      utm_source: "direct",
      utm_medium: "studio",
      utm_campaign: "f2_1448",
      utm_content: "x",
    });
  });
  it("fill only what a tagged visit is missing", () => {
    expect(tags(storeUrl(1, { utm_source: "whatsapp" }, "nihaya1448", "x"))).toMatchObject({
      utm_source: "whatsapp",
      utm_medium: "web",
      utm_campaign: "nihaya1448",
    });
  });
});

describe("other links", () => {
  it("carry the tags to the samples site", () => {
    const href = sampleUrl("impact", { utm_source: "x", utm_medium: "post" }, "nihaya1448");
    expect(new URL(href).pathname).toBe("/impact");
    expect(tags(href)["utm_source"]).toBe("x");
  });
  it("open the one WhatsApp number, and tag shared pages as whatsapp", () => {
    expect(waUrl("أهلًا")).toBe(`https://wa.me/966599904143?text=${encodeURIComponent("أهلًا")}`);
    expect(decodeURIComponent(whatsappShare("nihaya1448"))).toContain("utm_source=whatsapp");
  });
});
