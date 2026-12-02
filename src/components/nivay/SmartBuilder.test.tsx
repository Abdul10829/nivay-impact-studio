import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SmartBuilder } from "./SmartBuilder";
import { OfferProvider } from "./Offer";
import { MARKETING_CONSENT_KEY } from "@/lib/nivay";

describe("SmartBuilder", () => {
  it("reviews the request without placing personal details in the WhatsApp URL", () => {
    render(
      <OfferProvider initial={false}>
        <SmartBuilder />
      </OfferProvider>,
    );

    fireEvent.change(screen.getByLabelText("الاسم"), { target: { value: "نورة" } });
    fireEvent.change(screen.getByLabelText("رقم الجوال"), { target: { value: "0532420361" } });
    fireEvent.change(screen.getByLabelText("التخصص أو المادة"), {
      target: { value: "رياضيات" },
    });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.change(screen.getByLabelText("وصف مختصر للطلب"), {
      target: { value: "تنسيق ملف الإنجاز" },
    });
    fireEvent.click(screen.getByRole("button", { name: /راجع تفاصيل الطلب/ }));

    const link = screen.getByRole("link", { name: /افتح واتساب/ });
    const href = decodeURIComponent(link.getAttribute("href") ?? "");

    expect(href).toContain("wa.me/966532420360");
    expect(href).toContain("ملف إنجاز");
    expect(href).not.toContain("نورة");
    expect(href).not.toContain("0532420361");
    expect((screen.getByLabelText("ملخص الطلب") as HTMLTextAreaElement).value).toContain("نورة");
  });

  it("prefills a selected sample and names it in the generic WhatsApp message", () => {
    render(
      <OfferProvider initial={false}>
        <SmartBuilder preset={{ type: "قياس أثر", sample: "تقرير قياس أثر برنامج" }} />
      </OfferProvider>,
    );

    fireEvent.change(screen.getByLabelText("الاسم"), { target: { value: "نورة" } });
    fireEvent.change(screen.getByLabelText("رقم الجوال"), { target: { value: "0532420361" } });
    fireEvent.change(screen.getByLabelText("التخصص أو المادة"), {
      target: { value: "رياضيات" },
    });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: /راجع تفاصيل الطلب/ }));

    const link = screen.getByRole("link", { name: /افتح واتساب/ });
    const href = decodeURIComponent(link.getAttribute("href") ?? "");

    expect((screen.getByLabelText("ملخص الطلب") as HTMLTextAreaElement).value).toContain(
      "الخدمة: قياس أثر",
    );
    expect(href).toContain("wa.me/966532420360");
    expect(href).toContain("تقرير قياس أثر برنامج");
    expect(href).not.toContain("نورة");
    expect(href).not.toContain("0532420361");
    expect(href).not.toContain("تنسيق ملف الإنجاز");
  });

  it("tracks Contact only when the user opens WhatsApp, not while reviewing", () => {
    const track = vi.fn();
    window.localStorage.setItem(MARKETING_CONSENT_KEY, "accepted");
    (window as unknown as { ttq: { track: typeof track } }).ttq = { track };

    render(
      <OfferProvider initial={false}>
        <SmartBuilder />
      </OfferProvider>,
    );
    fireEvent.change(screen.getByLabelText("الاسم"), { target: { value: "نورة" } });
    fireEvent.change(screen.getByLabelText("رقم الجوال"), { target: { value: "0532420361" } });
    fireEvent.change(screen.getByLabelText("التخصص أو المادة"), {
      target: { value: "رياضيات" },
    });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: /راجع تفاصيل الطلب/ }));
    expect(track).not.toHaveBeenCalledWith(
      "Contact",
      expect.objectContaining({ content_name: "بدء محادثة طلب" }),
    );

    fireEvent.click(screen.getByRole("link", { name: /افتح واتساب/ }));
    expect(track).toHaveBeenCalledTimes(2);
    expect(track).toHaveBeenCalledWith(
      "Contact",
      expect.objectContaining({ content_name: "بدء محادثة طلب", currency: "SAR", value: 0 }),
    );

    window.localStorage.removeItem(MARKETING_CONSENT_KEY);
    delete (window as unknown as { ttq?: { track: typeof track } }).ttq;
  });
});
