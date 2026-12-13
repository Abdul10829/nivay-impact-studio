import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SmartBuilder, requestMessage } from "./SmartBuilder";
import { OfferProvider } from "./Offer";
import { MARKETING_CONSENT_KEY } from "@/lib/nivay";

const renderBuilder = (preset?: { type: string; sample?: string }) =>
  render(
    <OfferProvider initial={false}>
      <SmartBuilder preset={preset} />
    </OfferProvider>,
  );

const sendLink = () => screen.getByRole("link", { name: /إرسال الطلب عبر واتساب/ });
const sendButton = () => screen.getByRole("button", { name: /إرسال الطلب عبر واتساب/ });

describe("SmartBuilder", () => {
  it("keeps WhatsApp disabled until the subject is written", () => {
    renderBuilder();
    expect(sendButton()).toBeDisabled();
    expect(screen.queryByRole("link", { name: /إرسال الطلب/ })).toBeNull();

    fireEvent.change(screen.getByLabelText("التخصص أو المادة"), { target: { value: "رياضيات" } });
    expect(sendLink()).toHaveAttribute("href");
  });

  it("writes the whole request into the WhatsApp message", () => {
    renderBuilder();
    fireEvent.change(screen.getByLabelText("الخدمة المطلوبة"), { target: { value: "قياس أثر" } });
    fireEvent.change(screen.getByLabelText("التخصص أو المادة"), { target: { value: "علوم" } });
    fireEvent.change(screen.getByLabelText("الموعد المطلوب"), { target: { value: "2027-01-20" } });
    fireEvent.change(screen.getByLabelText("وصف مختصر للطلب"), {
      target: { value: "تقرير للصف الخامس" },
    });

    const href = decodeURIComponent(sendLink().getAttribute("href") ?? "");
    expect(href).toContain("wa.me/966599904143");
    expect(href).toContain("الخدمة: قياس أثر");
    expect(href).toContain("التخصص أو المادة: علوم");
    expect(href).toContain("أحتاجه قبل: 20/01/2027");
    expect(href).toContain("التفاصيل: تقرير للصف الخامس");
    expect(href).not.toContain("كود الخصم");
  });

  it("names the chosen sample and lets the visitor clear it", () => {
    renderBuilder({ type: "قياس أثر", sample: "تقرير قياس أثر برنامج" });
    fireEvent.change(screen.getByLabelText("التخصص أو المادة"), { target: { value: "رياضيات" } });
    expect(decodeURIComponent(sendLink().getAttribute("href") ?? "")).toContain(
      "الخدمة: قياس أثر (مثل نموذج: تقرير قياس أثر برنامج)",
    );

    fireEvent.click(screen.getByRole("button", { name: "إلغاء اختيار النموذج" }));
    expect(decodeURIComponent(sendLink().getAttribute("href") ?? "")).not.toContain("مثل نموذج");
  });

  it("adds the discount code and the visit source only when they apply", () => {
    const fields = {
      type: "ملف إنجاز",
      specialization: "لغتي",
      deadline: "",
      details: "",
      sample: "",
    };
    expect(requestMessage(fields, true, "تيك توك")).toContain("كود الخصم: TIKTOK20");
    expect(requestMessage(fields, true, "تيك توك")).toContain("عرفتكم من: تيك توك");
    expect(requestMessage(fields, false)).not.toMatch(/كود الخصم|عرفتكم من|التفاصيل|أحتاجه قبل/);
  });

  it("tracks Contact only when WhatsApp is opened", () => {
    const track = vi.fn();
    window.localStorage.setItem(MARKETING_CONSENT_KEY, "accepted");
    (window as unknown as { ttq: { track: typeof track } }).ttq = { track };

    renderBuilder();
    fireEvent.click(sendButton());
    expect(track).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText("التخصص أو المادة"), { target: { value: "رياضيات" } });
    fireEvent.click(sendLink());
    expect(track).toHaveBeenCalledWith(
      "Contact",
      expect.objectContaining({ content_name: "بدء محادثة طلب", currency: "SAR", value: 0 }),
    );

    window.localStorage.removeItem(MARKETING_CONSENT_KEY);
    delete (window as unknown as { ttq?: { track: typeof track } }).ttq;
  });
});
