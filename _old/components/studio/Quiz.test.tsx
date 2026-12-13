import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { StickyBar } from "@/components/nivay/Boosters";
import { Quiz } from "./Quiz";
import { Receive } from "./Receive";

const storeLinks = () =>
  screen.getAllByRole("link").filter((a) => a.getAttribute("href")?.includes("nivay.store/p"));

beforeEach(() => window.localStorage.clear());

describe("Quiz", () => {
  it("ends on one product with one tagged order button", () => {
    render(<Quiz />);
    fireEvent.click(screen.getByRole("button", { name: "تقرير أثر ومعه الشواهد بالباركود" }));
    fireEvent.click(screen.getByRole("button", { name: "صف واحد" }));
    fireEvent.click(screen.getByRole("button", { name: "جهّزوه عني" }));
    expect(storeLinks()).toHaveLength(1);
    expect(storeLinks()[0]!.textContent).toContain("اطلبه الحين");
    const url = new URL(storeLinks()[0]!.getAttribute("href")!);
    expect(url.pathname).toMatch(/^\/p1439490958/);
    expect(url.searchParams.get("utm_source")).toBe("direct");
    expect(url.searchParams.get("utm_content")).toBe("quiz_result");
    fireEvent.click(screen.getByRole("button", { name: /أعد الاختبار/ }));
    expect(screen.getByText("وش تحتاج؟")).toBeTruthy();
  });
});

describe("Receive", () => {
  it("switches picture, points and link with the service", () => {
    render(<Receive />);
    expect(storeLinks()[0]!.getAttribute("href")).toContain("/p538112779");
    fireEvent.click(screen.getByRole("button", { name: "دمج الشواهد" }));
    expect(screen.getByRole("img").getAttribute("src")).toBe("/store-assets/merge-evidence.png");
    expect(storeLinks()[0]!.getAttribute("href")).toContain("/p1985508052");
  });
});

describe("StickyBar", () => {
  it("orders the main offer and keeps WhatsApp beside it", () => {
    render(<StickyBar />);
    const url = new URL(storeLinks()[0]!.getAttribute("href")!);
    expect(url.pathname).toMatch(/^\/p538112779/);
    expect(url.searchParams.get("utm_content")).toBe("sticky_offer");
    expect(screen.getByRole("link", { name: /واتساب/ }).getAttribute("href")).toContain(
      "wa.me/966599904143",
    );
  });
});
