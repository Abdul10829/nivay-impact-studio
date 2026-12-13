import { useEffect, useState } from "react";
import { MARKETING_CONSENT_KEY } from "@/lib/nivay";

/**
 * One slim line above the bottom bar on a first visit, never a box over the
 * page. The footer's privacy link opens it again. The TikTok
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
      className="fixed inset-x-3 bottom-[calc(5.2rem+env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-xl flex-wrap items-center gap-x-2 rounded-2xl border bg-card py-2 pe-2 ps-4 text-base shadow-lg sm:bottom-6"
    >
      <p className="min-w-48 flex-1 leading-6 text-muted-foreground">
        {error || "تحليلات تيك توك تشتغل بموافقتك فقط."}
      </p>
      <button
        type="button"
        onClick={() => choose("accepted")}
        className="min-h-11 shrink-0 rounded-xl border border-primary px-4 font-bold text-primary"
      >
        موافق
      </button>
      <button
        type="button"
        onClick={() => choose("rejected")}
        className="min-h-11 shrink-0 rounded-xl px-3 font-bold text-foreground hover:bg-muted"
      >
        رفض
      </button>
    </aside>
  );
}
