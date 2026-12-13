import { useEffect, useState } from "react";
import { ShieldCheck, Clock, BadgeCheck, MessageCircle } from "lucide-react";
import { waLink, TIKTOK_CODE, ttqTrack, OFFER_END, OFFER_END_LABEL, codeLine } from "@/lib/nivay";
import { useGender, t } from "./Gender";
import { useOffer } from "./Offer";
import { StoreLink, WaIcon, WaLink } from "@/components/studio/common";
import { afterCode, ar, sar, SERVICES } from "@/lib/studio";

export function Countdown() {
  const offer = useOffer();
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, OFFER_END.getTime() - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const p = (x: number) => String(Math.floor(x)).padStart(2, "0");
  const s = (left ?? 0) / 1000;
  const days = Math.floor(s / 86400);
  if (!offer || left === null || left <= 0) return null;
  return (
    <div className="mx-auto mt-6 flex max-w-sm flex-col items-center justify-center gap-1 rounded-2xl border border-primary/15 bg-card/75 px-4 py-3 text-center shadow-sm backdrop-blur md:mx-0">
      <span className="text-xs text-muted-foreground">
        عرض {TIKTOK_CODE} ينتهي مع نهاية الإجازة ({OFFER_END_LABEL})، باقي
      </span>
      <div
        className="flex items-baseline gap-2 font-display text-secondary tabular-nums"
        aria-live="off"
      >
        {days > 0 && (
          <span className="whitespace-nowrap text-xl">
            {days === 1 ? "يوم" : days === 2 ? "يومين" : `${days} ${days <= 10 ? "أيام" : "يومًا"}`}{" "}
            و
          </span>
        )}
        <span
          dir="ltr"
          className="whitespace-nowrap text-xl"
        >{`${p((s % 86400) / 3600)}:${p((s % 3600) / 60)}:${p(s % 60)}`}</span>
      </div>
    </div>
  );
}

/** Conservative: about 3 hours of formatting per file or report, over the semester. */
export function hoursSaved(files: number) {
  return files * 3;
}

export function TimeSaver() {
  const offer = useOffer();
  const { g } = useGender();
  const [f, setF] = useState(4);
  const h = hoursSaved(f);
  return (
    <div className="rounded-3xl border bg-card p-5 shadow-elegant sm:p-8">
      <div className="grid gap-6 md:grid-cols-2 md:items-center">
        <div className="space-y-5">
          {([["عدد الملفات والتقارير المطلوبة منك هذا الفصل", f, setF, 12]] as const).map(
            ([l, v, s, max]) => (
              <label key={l} className="block">
                <div className="mb-1 flex justify-between text-sm">
                  <span>{l}</span>
                  <b className="text-secondary">{v}</b>
                </div>
                <input
                  type="range"
                  min={0}
                  max={max}
                  value={v}
                  onChange={(e) => s(+e.target.value)}
                  className="w-full accent-[var(--emerald)]"
                />
              </label>
            ),
          )}
        </div>
        <div className="rounded-2xl bg-royal p-6 text-center text-primary-foreground">
          <div className="text-sm opacity-80">{t(g, "ستوفّر", "ستوفّرين")} تقريبًا</div>
          <div className="font-display text-6xl text-gold">{h}</div>
          <div className="text-sm">ساعة خلال الفصل {t(g, "ترتاح", "ترتاحين")} فيها من التنسيق</div>
          <p className="mt-3 text-xs opacity-75">
            طريقة الحساب: نحو 3 ساعات تنسيق لكل ملف أو تقرير. تقدير تقريبي.
          </p>
        </div>
      </div>
      <a
        onClick={() => ttqTrack("Contact", { content_name: "طلب من حاسبة توفير الوقت" })}
        href={waLink(
          `السلام عليكم نيفاي\nأبغى أوفر ${h} ساعة هذا الفصل وأطلب ملفي${codeLine(offer)}`,
        )}
        target="_blank"
        rel="noreferrer"
        className="mt-6 block rounded-2xl bg-gold-grad py-4 text-center font-bold text-accent-foreground shadow-elegant"
      >
        {t(g, "وفّر وقتك واطلب ملفك الآن", "وفّري وقتك واطلبي ملفك الآن")} ←
      </a>
    </div>
  );
}

export function Guarantees() {
  const items = [
    [ShieldCheck, "نعدّل حتى يطابق طلبك", "نعدّل على طلبك حتى يطابق ما اتفقنا عليه"],
    [Clock, "نبدأ فور الدفع", "نتفق على المتطلبات أولًا، وبعد الدفع نشتغل على ملفك مباشرة"],
    [
      BadgeCheck,
      "مبنية على عناصر الأداء الوظيفي",
      "نرتّب شواهدك على عناصر الأداء الوظيفي الأحد عشر",
    ],
  ] as const;
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {items.map(([I, h, d]) => (
        <div
          key={h}
          className="rounded-3xl border-2 border-gold/60 bg-card p-5 text-center shadow-elegant"
        >
          <div className="mx-auto grid size-12 place-items-center rounded-full bg-gold-grad text-accent-foreground">
            <I className="size-6" />
          </div>
          <b className="mt-3 block font-display text-lg text-primary">{h}</b>
          <p className="text-sm text-muted-foreground">{d}</p>
        </div>
      ))}
    </div>
  );
}

/** Hidden while the order form is on screen, so it never covers a field being typed in. */
function useOrderInView() {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const order = document.getElementById("order");
    if (!order || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setInView(!!entry?.isIntersecting), {
      rootMargin: "0px 0px -20% 0px",
    });
    observer.observe(order);
    return () => observer.disconnect();
  }, []);
  return inView;
}

/** The main offer, always one tap from the store, with a small WhatsApp button beside it. */
export function StickyBar() {
  const offer = useOffer();
  const hidden = useOrderInView();
  return (
    <div
      inert={hidden}
      className={`fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t bg-card/95 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 motion-reduce:transition-none sm:inset-x-auto sm:bottom-4 sm:left-6 sm:rounded-2xl sm:border sm:pb-3 ${hidden ? "pointer-events-none translate-y-[calc(100%+2rem)]" : ""}`}
    >
      <StoreLink
        service={SERVICES.impact}
        utm="sticky_offer"
        className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-center text-sm font-bold text-primary-foreground sm:px-6"
      >
        اطلب تقرير الأثر —{" "}
        {ar(sar(offer ? afterCode(SERVICES.impact.price) : SERVICES.impact.price))} ر.س
      </StoreLink>
      <WaLink
        place="sticky"
        text="السلام عليكم نيفاي، عندي سؤال عن خدماتكم"
        label="تواصل معنا على واتساب"
        className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#0f7a40] text-white"
      >
        <WaIcon className="size-6" />
      </WaLink>
    </div>
  );
}

export function FloatingWhatsApp() {
  const offer = useOffer();
  return (
    <a
      onClick={() => ttqTrack("Contact", { content_name: "واتساب عائم" })}
      aria-label="تواصل مع نيفاي عبر واتساب"
      title="تواصل معنا عبر واتساب"
      href={waLink(`السلام عليكم نيفاي، أبغى أعرف أنسب خدمة لي.${codeLine(offer, " كود الخصم")}`)}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 hidden size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl ring-2 ring-white transition hover:scale-105 active:scale-95 sm:grid"
    >
      <MessageCircle className="size-7" aria-hidden="true" />
    </a>
  );
}
