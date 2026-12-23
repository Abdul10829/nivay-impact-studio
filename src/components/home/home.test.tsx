import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { Hero, TopStrip } from "./Hero";
import { MainCards, MoreLists } from "./Sections";
import { SiteProvider } from "./site";
import { Quiz } from "./Tools";

const NOW = Date.parse("2026-12-14T12:00:00+03:00");
const buys = () =>
  screen
    .getAllByRole("link", { hidden: true })
    .filter((a) => a.getAttribute("href")?.startsWith("https://nivay.store/p"));
const show = (ui: React.ReactNode, now = NOW) =>
  render(<SiteProvider initialNow={now}>{ui}</SiteProvider>);

beforeEach(() => {
  window.sessionStorage.clear();
  window.history.replaceState(null, "", "/");
});

describe("home page", () => {
  it("has one main buy button in the hero, then the portfolio upsell", () => {
    show(<Hero />);
    expect(buys()).toHaveLength(2);
    expect(buys()[1]!.getAttribute("href")).toContain("/p1663764573?");
    expect(buys()[0]!.getAttribute("href")).toContain("/p122780193?");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain("تقرير أثر");
  });
  it("passes the visit's source to the buy button", () => {
    window.history.replaceState(null, "", "/?utm_source=whatsapp&utm_medium=status");
    show(<Hero />);
    const url = new URL(buys()[0]!.getAttribute("href")!);
    expect(url.searchParams.get("utm_source")).toBe("whatsapp");
    expect(url.searchParams.get("utm_medium")).toBe("status");
  });
  it("shows three cards, then thirteen more in the two lists", () => {
    const first = show(<MainCards />);
    expect(buys()).toHaveLength(3);
    first.unmount();
    show(<MoreLists />);
    expect(buys()).toHaveLength(13);
  });
  it("has the season line in the strip", () => {
    show(<TopStrip />);
    expect(screen.getByText("باقة نهاية الفصل ٥٩ بدل ٨٧")).toBeTruthy();
  });
});

describe("quiz", () => {
  it("ends on one product with an order button and a sample button", () => {
    show(<Quiz />);
    fireEvent.click(screen.getByRole("button", { name: "تقرير أثر ومعه الشواهد بالباركود" }));
    fireEvent.click(screen.getByRole("button", { name: "صف واحد أو مادة واحدة" }));
    fireEvent.click(screen.getByRole("button", { name: "جهّزوه عني" }));
    expect(buys()).toHaveLength(1);
    expect(buys()[0]!.getAttribute("href")).toContain("/p1439490958?");
    expect(screen.getByRole("link", { name: "شوف نموذج" }).getAttribute("href")).toContain(
      "/impact-evidence?",
    );
  });
});
