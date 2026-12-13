import { describe, expect, it } from "vitest";
import { ar, couponActive, daysWord, seasonAt, seasonProduct, stationAt, timeLeft } from "./season";

const at = (date: string) => Date.parse(`${date}+03:00`);

describe("season by Riyadh date", () => {
  it.each([
    ["2026-12-13T12:00:00", "nihaya1448", 122780193],
    ["2027-01-07T23:59:59", "nihaya1448", 122780193],
    ["2027-01-08T00:00:00", "f2_1448", 538112779],
    ["2027-02-28T23:59:59", "f2_1448", 538112779],
    ["2027-03-01T00:00:00", "nafs1448", 1346502741],
    ["2027-04-30T23:59:59", "nafs1448", 1346502741],
    ["2027-05-01T00:00:00", "taqyeem1448", 538112779],
  ])("%s shows %s", (date, id, productId) => {
    const season = seasonAt(at(date), null);
    expect(season.id).toBe(id);
    expect(seasonProduct(season).id).toBe(productId);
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
    expect(at("2027-01-16T23:30:00")).toBe(0);
    expect(at("2027-01-17T00:30:00")).toBe(1);
    expect(at("2027-03-01T00:00:00")).toBe(2);
    expect(at("2027-06-24T23:59:00")).toBe(3);
    expect(at("2027-06-25T00:00:00")).toBe(-1);
  });
});
