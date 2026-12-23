import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  BUNDLES,
  ENTRY,
  FAQS,
  FIRST_ROW,
  FORCE_SEASON,
  FREE_TOOLS,
  MORE_SERVICES,
  PREVIEW_DATE,
  PREVIEW_PENDING,
  product,
  PRODUCTS,
  READY_TOOLS,
  REVIEWS,
  SEASONS,
  YEAR_MAP,
  type Product, SCHOOLS } from "./offers";

const all = Object.values(PRODUCTS) as Product[];

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(tsx?|css)$/.test(name) && !/\.test\./.test(name) ? [path] : [];
  });
}
const source = sourceFiles(join(process.cwd(), "src"));
const offenders = (pattern: RegExp) => source.filter((f) => pattern.test(readFileSync(f, "utf8")));

describe("prices", () => {
  it("match the store (Salla, 13 Dec 2026)", () => {
    expect(
      Object.fromEntries(all.filter((p) => p.id).map((p) => [p.id, [p.price, p.was ?? null]])),
    ).toEqual({
      122780193: [59, 87],
      538112779: [39, null],
      1663764573: [99, null],
      1439490958: [49, null],
      247799615: [49, null],
      1804490960: [79, null],
      764667607: [89, null],
      79716572: [99, null],
      1776751760: [149, null],
      561712267: [299, null],
      173387322: [199, null],
      1278999305: [79, 117],
      989592454: [79, null],
      1846278379: [29, null],
      1517599883: [39, 49],
      2032733739: [79, 89],
      1346502741: [39, null],
      1230983768: [59, null],
      1700682799: [29, null],
      970508794: [19, null],
      1341439687: [19, null],
    });
  });
  it("match the approved price card for products without a Salla page yet", () => {
    expect([PRODUCTS.fileReview.price, (PRODUCTS.fileReview as Product).was]).toEqual([
      19,
      undefined,
    ]);
    expect([PRODUCTS.midYear.price, PRODUCTS.midYear.was]).toEqual([69, 88]);
    expect([PRODUCTS.secondTerm.price, PRODUCTS.secondTerm.was]).toEqual([109, 128]);
    expect([PRODUCTS.nafsBundle.price, PRODUCTS.nafsBundle.was]).toEqual([89, 118]);
    expect(PRODUCTS.nafsBundle.was).toBe(PRODUCTS.nafs.price + PRODUCTS.skillsMap.price);
  });
  it("have no price written outside the settings file", () => {
    expect(offenders(/[0-9٠-٩]+\s*ر\.س/).map((f) => f.split("/").pop())).toEqual(["offers.ts"]);
  });
  it("never bring back old prices or a free remedial plan", () => {
    expect(offenders(/باقة نافس ١٠٩|٤٩ بدل ٦٨|علاجية[^"]{0,12}مجان|مجان[^"]{0,12}علاجية/)).toEqual(
      [],
    );
    expect(PRODUCTS.portfolio.price).toBe(99);
  });
  it("are the same on the live demo page, which is a plain file", () => {
    const html = readFileSync(join(process.cwd(), "public/live.html"), "utf8");
    const digits = String(PRODUCTS.live.price).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]!);
    expect(html).toContain(`اطلبه بـ${digits} ر.س`);
    expect(html).toContain(`nivay.store/p${PRODUCTS.live.id}`);
  });
  it("all end in 9", () => {
    for (const p of all) expect(p.price % 10).toBe(9);
  });
});

describe("page lists", () => {
  it("puts every product in exactly one list", () => {
    const listed = [
      ...new Set([...FIRST_ROW, ...MORE_SERVICES]),
      ...SCHOOLS,
      ...BUNDLES,
      ...READY_TOOLS,
      ENTRY.product,
    ];
    expect(new Set(listed).size).toBe(listed.length);
    expect([...listed].sort()).toEqual(Object.keys(PRODUCTS).sort());
  });
  it("hides every product without a Salla link", () => {
    for (const p of all) if (p.id === null) expect(p.enabled).toBe(false);
  });
  it("keeps the retired offers off the page", () => {
    expect(offenders(/1305267236|136214682|ملف الإنجاز المهني/)).toEqual([]);
  });
  it("asks at most six questions", () => expect(FAQS.length).toBeLessThanOrEqual(6));
});

describe("copy rules", () => {
  it("writes Arabic-Indic digits in everything the visitor reads", () => {
    const texts = [
      ...all.flatMap((p) => [p.name, p.line, p.extra ?? "", p.delivery ?? ""]),
      ...SEASONS.flatMap((s) => [s.headline, s.promise, s.metaDescription]),
      ...YEAR_MAP.flatMap((m) => [m.when, m.title, m.need]),
      ...FREE_TOOLS.flatMap((t) => [t.title, t.text]),
      ...REVIEWS.flatMap((r) => [r.text, r.who, r.source]),
      ...FAQS.flat(),
    ];
    for (const text of texts) expect(text).not.toMatch(/[0-9]/);
  });
  it("never promises a promotion or a ministry approval, and has no shipping", () => {
    expect(
      offenders(/يدخل في ترقيتك|معتمد من الوزارة|تضمن الامتياز|الدفع عند الاستلام|شحن/),
    ).toEqual([]);
  });
  it("never mentions NIVAY Follow or the old WhatsApp number", () => {
    expect(offenders(/NIVAY Follow|نيفاي فالو|532420360/i)).toEqual([]);
  });
  it("offers no free downloadable store products", () => {
    expect(offenders(/1029879372|961936258|#gift|ملفين مجانًا|FreeGifts/)).toEqual([]);
  });
  it("loads no remote fonts and fixes no link to TikTok outside /tt", () => {
    expect(offenders(/fonts\.(googleapis|gstatic)\.com/)).toEqual([]);
    expect(offenders(/utm_source(=|: ")tiktok/).map((f) => f.split("/").pop())).toEqual(["tt.tsx"]);
  });
});

describe("season settings", () => {
  it("are on automatic when published", () => {
    expect(PREVIEW_DATE).toBeNull();
    expect(FORCE_SEASON).toBeNull();
    expect(PREVIEW_PENDING).toBe(false);
  });
  it("have a product and a share picture that exist", () => {
    for (const s of SEASONS.flatMap((x) => [x, ...(x.fallback ? [x.fallback] : [])])) {
      expect(product(s.product).price).toBeGreaterThan(0);
      expect(existsSync(join(process.cwd(), "public", s.ogImage))).toBe(true);
    }
  });
});
