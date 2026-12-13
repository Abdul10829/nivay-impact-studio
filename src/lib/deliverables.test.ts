import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { DELIVERABLES, FINDER, finderResult, isFinderAnswers, RECEIVE_ORDER } from "./deliverables";

const items = Object.values(DELIVERABLES);

describe("deliverables", () => {
  it("uses the store prices", () => {
    expect(Object.fromEntries(items.map((i) => [i.id, i.price]))).toEqual({
      impact: 39,
      impactEvidence: 49,
      impactAdvanced: 79,
      impactTwo: 89,
      portfolio: 149,
      creative: 199,
      initiative: 149,
      initiativeFile: 69,
      merge: 49,
      analyzer: 29,
      portfolioSelf: 39,
    });
  });
  it("shows every service once, with a picture that exists, points and a delivery line", () => {
    expect([...RECEIVE_ORDER].sort()).toEqual(Object.keys(DELIVERABLES).sort());
    for (const item of items) {
      expect(item.image.startsWith("/store-assets/")).toBe(true);
      expect(existsSync(join(process.cwd(), "public", item.image))).toBe(true);
      expect(item.gets.length).toBeGreaterThanOrEqual(3);
      expect(item.delivery).not.toBe("");
      expect(item.url).toMatch(/^https:\/\/nivay\.store\/p\d+/);
    }
  });
  it("writes customer text with Arabic-Indic digits only", () => {
    for (const item of items) {
      expect([item.tab, item.name, item.delivery, ...item.gets].join(" ")).not.toMatch(/[0-9]/);
    }
  });
});

describe("finder", () => {
  const pick = (...a: [string, string, string]) => finderResult(a).item.id;
  it("walks up the impact ladder", () => {
    expect(pick("impact", "one", "done")).toBe("impact");
    expect(pick("evidence", "one", "done")).toBe("impactEvidence");
    expect(pick("skills", "one", "done")).toBe("impactAdvanced");
    expect(pick("impact", "two", "done")).toBe("impactTwo");
    expect(pick("evidence", "two", "done")).toBe("impactTwo");
  });
  it("offers a file to fill in when the visitor prefers that", () => {
    expect(pick("impact", "two", "self")).toBe("analyzer");
    expect(pick("portfolio", "one", "self")).toBe("portfolioSelf");
    expect(pick("portfolio", "one", "done")).toBe("portfolio");
  });
  it("says so when the product covers fewer classes than asked", () => {
    expect(finderResult(["impact", "more", "done"]).note).toContain("صفّين");
    expect(finderResult(["impact", "two", "done"]).note).toBeNull();
    expect(finderResult(["skills", "two", "done"]).note).toContain("مادة واحدة");
  });
  it("gives one product for every combination", () => {
    for (const a of FINDER[0].options)
      for (const b of FINDER[1].options)
        for (const c of FINDER[2].options) {
          const { item } = finderResult([a.v, b.v, c.v]);
          expect(DELIVERABLES[item.id]).toBe(item);
          expect(item.kind).toBe(c.v);
        }
  });
  it("ignores saved answers it does not know", () => {
    expect(isFinderAnswers(["impact", "one", "done"])).toBe(true);
    expect(isFinderAnswers(["portfolio", "primary", "none"])).toBe(false);
    expect(isFinderAnswers(null)).toBe(false);
  });
});
