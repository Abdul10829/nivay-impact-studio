import { describe, expect, it } from "vitest";
import {
  ar,
  countdownTo,
  couponActive,
  daysWord,
  seasonAt,
  stationAt,
  timeLeft,
  visibleKeys,
} from "./season";

const at = (date: string) => Date.parse(`${date}+03:00`);

describe("season by Riyadh date", () => {
  it.each([
    ["2026-12-13T12:00:00", "season", "season"],
    ["2027-01-03T00:00:00", "season", "season"],
    ["2027-01-07T23:59:59", "season", "season"],
    ["2027-01-08T00:00:00", "secondTerm", "impact"],
    ["2027-02-14T23:59:59", "secondTerm", "impact"],
    ["2027-02-15T00:00:00", "nafsBundle", "nafs"],
    ["2027-06-01T00:00:00", "nafsBundle", "nafs"],
  ])("%s sells %s, or %s until it has a Salla page", (date, key, fallback) => {
    expect(seasonAt(at(date), null, true).product).toBe(key);
    expect(seasonAt(at(date), null, false).product).toBe(fallback);
  });
  it.each([
    ["2026-12-13T12:00:00", ["season", "midYear"]],
    ["2027-01-07T23:59:59", ["season", "midYear"]],
    ["2027-01-08T00:00:00", ["secondTerm"]],
    ["2027-02-14T23:59:59", ["secondTerm"]],
    ["2027-02-15T00:00:00", ["secondTerm", "nafsBundle"]],
  ])("%s has the season bundles %s", (date, keys) => {
    const timed = ["season", "midYear", "secondTerm", "nafsBundle"] as const;
    expect(visibleKeys(timed, at(date), true)).toEqual(keys);
    expect(visibleKeys(timed, at(date), false)).toEqual(keys.filter((k) => k === "season"));
  });
  it("ends the countdown when the next offer starts", () => {
    expect(countdownTo(seasonAt(at("2026-12-13T12:00:00")))).toBe("2027-01-08T00:00:00+03:00");
    expect(countdownTo(seasonAt(at("2027-01-09T12:00:00")))).toBeNull();
  });
  it("can be pinned by hand", () => {
    expect(seasonAt(at("2026-12-13T12:00:00"), "nafs1448").id).toBe("nafs1448");
  });
});

describe("coupon strip", () => {
  it("shows from 3 to 7 January only", () => {
    expect(couponActive(at("2027-01-02T23:59:59"))).toBe(false);
    expect(couponActive(at("2027-01-03T00:00:00"))).toBe(true);
    expect(couponActive(at("2027-01-07T23:59:59"))).toBe(true);
    expect(couponActive(at("2027-01-08T00:00:00"))).toBe(false);
  });
});

describe("countdown", () => {
  const end = "2027-01-08T00:00:00+03:00";
  it("ends with Thursday 7 January in Riyadh", () => {
    expect(timeLeft(at("2027-01-07T23:59:00"), end)).toEqual({
      days: 0,
      hours: 0,
      minutes: 1,
      seconds: 0,
    });
    expect(timeLeft(at("2027-01-08T00:00:00"), end)).toBeNull();
  });
  it("writes days in Arabic", () => {
    expect([1, 2, 5, 25].map(daysWord)).toEqual(["يوم", "يومين", "٥ أيام", "٢٥ يوم"]);
    expect(ar("4.8")).toBe("٤٫٨");
  });
});

describe("year map", () => {
  const at = (day: string) => stationAt(Date.parse(`${day}+03:00`));
  it("lights the station of the Riyadh day, first and last days included", () => {
    expect(at("2026-12-13T12:00:00")).toBe(0);
    expect(at("2027-01-07T23:59:00")).toBe(0);
    expect(at("2027-01-08T00:00:00")).toBe(1);
    expect(at("2027-02-15T00:00:00")).toBe(2);
    expect(at("2027-06-24T23:59:00")).toBe(3);
    expect(at("2027-06-25T00:00:00")).toBe(-1);
  });
});
