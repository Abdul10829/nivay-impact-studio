import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MoreServices } from "./MoreServices";

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(tsx?|css)$/.test(name) && !/\.test\./.test(name) ? [path] : [];
  });
}

describe("MoreServices", () => {
  it("shows six store services first, then all fourteen", () => {
    render(<MoreServices />);
    const storeLinks = () =>
      screen
        .getAllByRole("link")
        .filter((link) => link.getAttribute("href")?.includes("nivay.store/p"));
    expect(storeLinks()).toHaveLength(6);
    fireEvent.click(screen.getByRole("button", { name: /عرض كل الخدمات/ }));
    expect(storeLinks()).toHaveLength(14);
    for (const link of storeLinks()) {
      const url = new URL(link.getAttribute("href")!);
      expect(url.host).toBe("nivay.store");
      expect(url.searchParams.get("utm_content")).toMatch(/^more_/);
    }
  });
});

describe("studio page content", () => {
  it("never mentions NIVAY Follow or the old WhatsApp number", () => {
    const offenders = sourceFiles(join(__dirname, "..", "..")).filter((file) =>
      /NIVAY Follow|نيفاي فالو|532420360/i.test(readFileSync(file, "utf8")),
    );
    expect(offenders).toEqual([]);
  });

  it("offers no free downloadable store products", () => {
    const offenders = sourceFiles(join(__dirname, "..", "..")).filter((file) =>
      /1029879372|961936258|#gift|ملفين مجانًا|FreeGifts/.test(readFileSync(file, "utf8")),
    );
    expect(offenders).toEqual([]);
  });
});
