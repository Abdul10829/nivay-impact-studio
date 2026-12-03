import { useEffect, useState } from "react";
import { MARKETING_CONSENT_KEY } from "@/lib/nivay";

type ConsentChoice = "accepted" | "rejected" | null;

export function AnalyticsConsent() {
  const [choice, setChoice] = useState<ConsentChoice>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(MARKETING_CONSENT_KEY);
      if (saved === "accepted" || saved === "rejected") setChoice(saved);
    } catch {
      setError("تعذر حفظ اختيارك في هذا المتصفح؛ لن يتم تفعيل التحليلات.");
    }

    const openSettings = () => setChoice(null);
    window.addEventListener("nivay:privacy-settings", openSettings);
    return () => window.removeEventListener("nivay:privacy-settings", openSettings);
  }, []);

  const choose = (next: Exclude<ConsentChoice, null>) => {
    try {
      window.localStorage.setItem(MARKETING_CONSENT_KEY, next);
      window.location.reload();
    } catch {
      setError("تعذر حفظ اختيارك؛ لن يتم تفعيل التحليلات.");
    }
  };

  if (choice === "accepted" || choice === "rejected") return null;

  return (
    <aside
      role="region"
      aria-label="اختيارات التحليلات"
      className="fixed inset-x-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[70] mx-auto max-w-xl rounded-2xl border bg-card p-4 shadow-elegant sm:inset-x-5 sm:bottom-5 sm:p-5"
    >
      <p className="font-bold text-foreground">خيارات الخصوصية</p>
      <p className="mt-1 text-sm leading-6 text-muted-foreground">
        لا يعمل TikTok Pixel إلا بموافقتك. لا نرسل إليه بيانات نموذج الطلب أو معلومات الطلاب.
      </p>
      {error && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="min-h-11 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
        >
          موافق على التحليلات
        </button>
        <button
          type="button"
          onClick={() => choose("rejected")}
          className="min-h-11 rounded-xl border px-4 py-2 text-sm font-bold text-foreground"
        >
          رفض التحليلات
        </button>
      </div>
    </aside>
  );
}
