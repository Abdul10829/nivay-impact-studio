import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Samples } from "./Samples";

describe("Samples", () => {
  it("navigates the therapeutic plan, its contents, zoom, and reset controls", () => {
    render(<Samples onRequest={vi.fn()} />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "استكشف النموذج: خطة علاجية للرياضيات — الصف الثالث الابتدائي",
      }),
    );

    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText("صفحة 1 من 7")).toBeInTheDocument();
    expect(
      within(dialog).getByRole("heading", {
        name: "خطة علاجية للرياضيات — الصف الثالث الابتدائي",
      }),
    ).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: "صفحة 2: تشخيص المهارات" }));
    expect(within(dialog).getByText("تشخيص قبلي للمهارات المستهدفة")).toBeInTheDocument();
    expect(within(dialog).getByText("صفحة 2 من 7")).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: "عرض ملء الشاشة" }));
    expect(within(dialog).getByRole("button", { name: "عرض بحجم النافذة" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    fireEvent.keyDown(window, { key: "Home" });
    expect(within(dialog).getByText("صفحة 1 من 7")).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: "تكبير المعاينة" }));
    fireEvent.click(within(dialog).getByRole("button", { name: "إعادة المعاينة إلى البداية" }));
    expect(within(dialog).getByText("صفحة 1 من 7")).toBeInTheDocument();
  });

  it("opens a sample evidence preview and routes requests to the existing order flow", () => {
    const onRequest = vi.fn();
    render(<Samples onRequest={onRequest} />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "استكشف النموذج: تقرير قياس أثر برنامج",
      }),
    );
    const dialog = screen.getByRole("dialog");
    fireEvent.click(within(dialog).getByRole("button", { name: "صفحة 6: الشواهد والتوصيات" }));
    fireEvent.click(within(dialog).getAllByRole("button", { name: "معاينة الشاهد" })[0]!);
    expect(
      within(dialog).getByRole("region", { name: "معاينة سجل تنفيذ البرنامج" }),
    ).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("link", { name: /اطلب هذا النموذج عبر واتساب/ }));
    expect(onRequest).toHaveBeenCalledWith({
      type: "قياس أثر",
      sample: "تقرير قياس أثر برنامج",
    });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("draws every sample page in HTML and puts a typed name on the cover", () => {
    render(<Samples onRequest={vi.fn()} />);
    expect(document.querySelector("img")).toBeNull();

    fireEvent.click(
      screen.getByRole("button", { name: "استكشف النموذج: ملف الإنجاز المهني والشواهد" }),
    );
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).queryByRole("img")).toBeNull();
    fireEvent.change(within(dialog).getByLabelText("جرّب اسمك على الغلاف"), {
      target: { value: "أ. هيا" },
    });
    expect(within(dialog).getByText("أ. هيا")).toBeInTheDocument();
  });

  it("shows the first samples and reveals the rest on request", () => {
    render(<Samples onRequest={vi.fn()} />);
    expect(screen.getAllByRole("button", { name: /^استكشف النموذج: / })).toHaveLength(4);
    fireEvent.click(screen.getByRole("button", { name: /عرض كل النماذج/ }));
    expect(screen.getAllByRole("button", { name: /^استكشف النموذج: / }).length).toBeGreaterThan(4);
    expect(screen.queryByRole("button", { name: /عرض كل النماذج/ })).not.toBeInTheDocument();
  });

  it("shows a real page count and an interactive chart for student results", () => {
    render(<Samples onRequest={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: /عرض كل النماذج/ }));

    fireEvent.click(
      screen.getByRole("button", {
        name: "استكشف النموذج: تحليل نتائج الطلاب ومهاراتهم",
      }),
    );
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText("صفحة 1 من 6")).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: "صفحة 3: توزيع مستويات التحصيل" }));
    expect(
      within(dialog).getByRole("meter", { name: "متمكن — نسبة افتراضية" }),
    ).toBeInTheDocument();
    const seriesButton = within(dialog).getByRole("button", { name: "نسبة افتراضية" });
    fireEvent.click(seriesButton);
    expect(seriesButton).toHaveAttribute("aria-pressed", "false");
    expect(
      within(dialog).queryByRole("meter", { name: "متمكن — نسبة افتراضية" }),
    ).not.toBeInTheDocument();
  });
});
