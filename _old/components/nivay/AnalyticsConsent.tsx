import { useEffect, useState } from "react";
import { MARKETING_CONSENT_KEY } from "@/lib/nivay";

/**
 * One slim line above the bottom bar on a first visit, never a box over the
 * page. The footer's analytics-settings link opens it again. The TikTok
 * Pixel stays off until the visitor agrees.
 */
export function AnalyticsConsent() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setOpen(true);
      window.removeEventListener("scroll", onScroll);
    };
    try {
      const saved = window.localStorage.getItem(MARKETING_CONSENT_KEY);
      if (saved !== "accepted" && saved !== "rejected") {
        // Wait for the first scroll, so the line never covers the first screen's buttons.
        window.addEventListener("scroll", onScroll, { passive: true });
      }
    } catch {
      /* Storage blocked: stay closed, and the pixel stays off. */
    }
    const openSettings = () => setOpen(true);
    window.addEventListener("nivay:privacy-settings", openSettings);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("nivay:privacy-settings", openSettings);
    };
  }, []);

  const choose = (next: "accepted" | "rejected") => {
    try {
      window.localStorage.setItem(MARKETING_CONSENT_KEY, next);
      if (next === "accepted") window.location.reload();
      else setOpen(false);
    } catch {
      setError("تعذر حفظ الاختيار؛ التحليلات تبقى متوقفة.");
    }
  };

  if (!open) return null;

  return (
    <aside
      role="region"
      aria-label="اختيارات التحليلات"
      className="fixed inset-x-2 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-[70] mx-auto flex max-w-xl items-center gap-2 rounded-full border bg-card/95 py-1.5 pe-1.5 ps-4 text-xs shadow-lg backdrop-blur sm:bottom-28 lg:bottom-5"
    >
      <p className="min-w-0 flex-1 leading-5 text-muted-foreground">
        {error || "نستخدم تحليلات تيك توك لتحسين إعلاناتنا، بعد موافقتك فقط."}
      </p>
      <button
        type="button"
        onClick={() => choose("accepted")}
        className="min-h-9 shrink-0 rounded-full bg-primary px-3 font-bold text-primary-foreground"
      >
        موافق
      </button>
      <button
        type="button"
        onClick={() => choose("rejected")}
        className="min-h-9 shrink-0 rounded-full px-2 font-bold text-foreground hover:bg-muted"
      >
        رفض
      </button>
    </aside>
  );
}
