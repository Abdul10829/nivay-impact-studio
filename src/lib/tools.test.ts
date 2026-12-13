import { describe, expect, it } from "vitest";
import { product } from "@/config/offers";
import { checkerResult, ELEMENTS } from "./checker";
import { FINDER, finderResult } from "./finder";

describe("finder", () => {
  const pick = (...a: string[]) => product(finderResult(a).key).id;
  it("walks up the impact ladder", () => {
    expect(pick("impact", "one", "done")).toBe(538112779);
    expect(pick("evidence", "one", "done")).toBe(1439490958);
    expect(pick("skills", "one", "done")).toBe(1804490960);
    expect(pick("impact", "two", "done")).toBe(764667607);
    expect(pick("impact", "two", "self")).toBe(1846278379);
    expect(pick("portfolio", "one", "self")).toBe(1517599883);
    expect(pick("portfolio", "one", "done")).toBe(1663764573);
  });
  it("says so when the product covers fewer classes than asked", () => {
    expect(finderResult(["impact", "more", "done"]).note).toContain("صفّين");
    expect(finderResult(["impact", "two", "done"]).note).toBeNull();
    expect(finderResult(["skills", "two", "done"]).note).toContain("مادة واحدة");
  });
  it("gives one product with a sample for every combination", () => {
    for (const a of FINDER[0].options)
      for (const b of FINDER[1].options)
        for (const c of FINDER[2].options)
          expect(product(finderResult([a.v, b.v, c.v]).key).sample).toBeTruthy();
  });
});

describe("readiness checker", () => {
  it("has 11 elements weighing 100", () => {
    expect(ELEMENTS).toHaveLength(11);
    expect(ELEMENTS.reduce((sum, e) => sum + e.w, 0)).toBe(100);
  });
  it("counts the weights and names what is missing in Arabic digits", () => {
    expect(checkerResult(new Set()).percent).toBe(0);
    expect(checkerResult(new Set(ELEMENTS.map((e) => e.id))).percent).toBe(100);
    expect(checkerResult(new Set(["duties"])).message).toContain("١٠ عناصر");
    expect(checkerResult(new Set(["duties"])).message).not.toMatch(/[0-9]/);
  });
});
