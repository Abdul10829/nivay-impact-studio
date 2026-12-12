import { describe, expect, it } from "vitest";
import {
  attributeStoreLink,
  ar,
  bundleSaving,
  afterCode,
  BUNDLE,
  checkerResult,
  countWord,
  ELEMENTS,
  improvement,
  quizResult,
  sar,
  SEPARATE_TOTAL,
  SERVICES,
  storeUrl,
  timeLeft,
  localNumber,
  PRIMARY_WA,
  waUrl,
} from "./studio";

describe("bundle saving", () => {
  it("shows the amount and the percent against the three services", () => {
    expect(bundleSaving()).toEqual({ amount: 38, percent: 11 });
  });
  it("writes Arabic-Indic digits", () => expect(ar("149 و 7")).toBe("١٤٩ و ٧"));
  it("gives every service an expected delivery time", () => {
    for (const s of [...Object.values(SERVICES), BUNDLE]) expect(s.delivery).toMatch(/[٠-٩]/);
  });
});

describe("prices", () => {
  it("matches the store prices", () => {
    expect(SERVICES.portfolio.price).toBe(149);
    expect(SERVICES.impact.price).toBe(39);
    expect(SERVICES.initiative.price).toBe(149);
    expect(BUNDLE.price).toBe(299);
    expect(SEPARATE_TOTAL).toBe(337);
  });
  it("applies 20% and formats two decimals", () => {
    expect(sar(afterCode(149))).toBe("119.20");
    expect(sar(afterCode(29))).toBe("23.20");
    expect(sar(afterCode(299))).toBe("239.20");
    expect(sar(Math.round((327 - afterCode(299)) * 100) / 100)).toBe("87.80");
  });
  it("bundle after code is cheaper than the three services after code", () => {
    expect(afterCode(299)).toBeLessThan(afterCode(149) * 2 + afterCode(29));
  });
});

describe("links", () => {
  it("adds the campaign tags", () => {
    const u = new URL(storeUrl(SERVICES.impact.url, "quiz_result"));
    expect(u.searchParams.get("utm_source")).toBe("direct");
    expect(u.searchParams.get("utm_medium")).toBe("studio");
    expect(u.searchParams.get("utm_campaign")).toBe("evaluation");
    expect(u.searchParams.get("utm_content")).toBe("quiz_result");
    expect(u.pathname.startsWith("/p538112779-")).toBe(true);
  });
  it("opens WhatsApp on the one number with the message", () => {
    expect(waUrl("أهلًا")).toBe(`https://wa.me/966599904143?text=${encodeURIComponent("أهلًا")}`);
    expect(localNumber(PRIMARY_WA)).toBe("0599904143");
  });
  it("every store link is a full nivay.store address", () => {
    for (const s of [...Object.values(SERVICES), BUNDLE]) {
      expect(s.url.startsWith("https://nivay.store/p")).toBe(true);
    }
  });
  it("store links point at the right products", () => {
    expect(SERVICES.portfolio.url).toContain("/p1663764573-");
    expect(SERVICES.initiative.url).toContain("/p1305267236-");
    expect(BUNDLE.url).toContain("/p136214682-");
  });
});

describe("quiz", () => {
  it("maps the main concern", () => {
    expect(quizResult(["portfolio", "secondary", "scattered"]).service).toBe("portfolio");
    expect(quizResult(["results", "secondary", "almost"]).service).toBe("impact");
    expect(quizResult(["initiative", "secondary", "almost"]).service).toBe("initiative");
    expect(quizResult(["all", "secondary", "almost"]).service).toBe("bundle");
  });
  it("sends a file not started yet to the bundle", () =>
    expect(quizResult(["impact", "secondary", "none"]).service).toBe("bundle"));
  it("adds the Nafes line for primary and middle only", () => {
    expect(quizResult(["portfolio", "primary", "almost"]).nafesLine).toContain("صفوف نافس");
    expect(quizResult(["portfolio", "middle", "almost"]).nafesLine).toContain("ثالث متوسط");
    expect(quizResult(["portfolio", "secondary", "almost"]).nafesLine).toBeNull();
  });
});

describe("checker", () => {
  it("has 11 elements weighing 100", () => {
    expect(ELEMENTS).toHaveLength(11);
    expect(ELEMENTS.reduce((s, e) => s + e.w, 0)).toBe(100);
    expect(ELEMENTS.filter((e) => e.w === 5)).toHaveLength(2);
  });
  it("starts positive and names the missing count", () => {
    const r = checkerResult(new Set());
    expect(r.percent).toBe(0);
    expect(r.message.startsWith("بداية موفقة")).toBe(true);
    expect(r.message).toContain("11 عنصرًا");
    expect(r.message).toContain("20٪");
  });
  it("praises a file that is far along", () => {
    const ids = ELEMENTS.slice(0, 7).map((e) => e.id);
    const r = checkerResult(new Set(ids));
    expect(r.percent).toBe(70);
    expect(r.message.startsWith("ممتاز! ملفك قطع شوط.")).toBe(true);
    expect(r.message).toContain("ينقصك 4 عناصر");
  });
  it("shows the complete message at 100%", () => {
    const r = checkerResult(new Set(ELEMENTS.map((e) => e.id)));
    expect(r.percent).toBe(100);
    expect(r.message).toBe("ملفك مكتمل 👏 تبيه مرتب بالباركود؟");
  });
  it("skips the 20% note when both results elements are present", () => {
    const r = checkerResult(new Set(["analysis", "improve"]));
    expect(r.message).not.toContain("20٪");
  });
  it("words counts in Arabic", () => {
    expect(countWord(1)).toBe("عنصر واحد");
    expect(countWord(2)).toBe("عنصران");
    expect(countWord(6)).toBe("6 عناصر");
  });
});

describe("simulator", () => {
  it("computes improvement", () => {
    expect(improvement(50, 75)).toBe(50);
    expect(improvement(60, 54)).toBe(-10);
    expect(improvement(0, 50)).toBeNull();
  });
});

describe("countdown", () => {
  it("counts to Sunday 17 Jan 2027 Riyadh", () => {
    const now = new Date("2027-01-15T22:30:00+03:00").getTime();
    expect(timeLeft(now)).toEqual({ days: 1, hours: 1, minutes: 30 });
    expect(new Date("2027-01-17T00:00:00+03:00").getUTCDay()).toBe(6); // Sat 21:00 UTC = Sun Riyadh
    expect(timeLeft(new Date("2027-01-17T00:00:00+03:00").getTime())).toBeNull();
  });
});

describe("checker wording", () => {
  it("names one missing element without «أهمها»", () => {
    const all = ELEMENTS.map((e) => e.id).filter((id) => id !== "analysis");
    const r = checkerResult(new Set(all));
    expect(r.message).toContain("ينقصك عنصر واحد: تحليل نتائج المتعلمين");
    expect(r.message).not.toContain("أهمها");
  });
});

describe("attributeStoreLink", () => {
  const link = storeUrl("https://nivay.store/p1", "card");
  it("counts a visit with no source as direct", () => {
    expect(attributeStoreLink(link, {}, "")).toBe(link);
    expect(new URL(link).searchParams.get("utm_source")).toBe("direct");
  });
  it("credits tiktok.com as TikTok", () => {
    const u = new URL(attributeStoreLink(link, {}, "https://www.tiktok.com/@nivay"));
    expect(u.searchParams.get("utm_source")).toBe("tiktok");
  });
  it("keeps a WhatsApp share visit as WhatsApp", () => {
    const u = new URL(attributeStoreLink(link, { utm_source: "whatsapp", utm_medium: "share" }));
    expect(u.searchParams.get("utm_source")).toBe("whatsapp");
    expect(u.searchParams.get("utm_medium")).toBe("share");
  });
  it("uses the visit's own UTM", () => {
    const u = new URL(attributeStoreLink(link, { utm_source: "snapchat", utm_medium: "story" }));
    expect(u.searchParams.get("utm_source")).toBe("snapchat");
    expect(u.searchParams.get("utm_medium")).toBe("story");
    expect(u.searchParams.get("utm_content")).toBe("card");
  });
  it("credits another site as a referral", () => {
    const u = new URL(attributeStoreLink(link, {}, "https://www.google.com/"));
    expect(u.searchParams.get("utm_source")).toBe("google.com");
    expect(u.searchParams.get("utm_medium")).toBe("referral");
  });
  it("leaves other links alone", () => {
    expect(attributeStoreLink("https://wa.me/1", { utm_source: "x" })).toBe("https://wa.me/1");
  });
});
