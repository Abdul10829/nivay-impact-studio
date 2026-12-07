import { describe, expect, it } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { WaLink } from "@/components/studio/common";
import { WaChooser } from "@/components/studio/WaChooser";

describe("WhatsApp chooser", () => {
  it("a link without a number offers both lines with the same message", () => {
    render(
      <>
        <WaLink place="header" text="سلام" className="">
          واتساب
        </WaLink>
        <WaChooser />
      </>,
    );
    act(() => {
      fireEvent.click(screen.getByText("واتساب"));
    });
    const links = screen
      .getAllByRole("link")
      .filter((a) => a.getAttribute("data-wa")?.startsWith("header_"));
    expect(links.map((a) => a.getAttribute("href"))).toEqual([
      `https://wa.me/966532420360?text=${encodeURIComponent("سلام")}`,
      `https://wa.me/966599904143?text=${encodeURIComponent("سلام")}`,
    ]);
    expect(screen.getByText("0599904143")).toBeTruthy();
  });

  it("a link with a number opens that line directly", () => {
    render(
      <>
        <WaLink place="x" number="966599904143" text="سلام" className="">
          الثاني
        </WaLink>
        <WaChooser />
      </>,
    );
    const link = screen.getByText("الثاني").closest("a")!;
    expect(link.getAttribute("href")).toContain("wa.me/966599904143");
    fireEvent.click(link);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
