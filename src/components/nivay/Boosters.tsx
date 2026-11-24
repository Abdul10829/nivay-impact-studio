import { useEffect, useState } from "react";
import { ShieldCheck, Clock, BadgeCheck, MessageCircle, X } from "lucide-react";
import { waLink, TIKTOK_CODE } from "@/lib/nivay";
import { useGender, t } from "./Gender";

const PROOF = [
  ["أ. فهد", "الرياض", "طلب تقرير قياس أثر", 12], ["أ. منيرة", "جدة", "استلمت ملف إنجاز معتمد", 25],
  ["أ. سلطان", "الدمام", "طلب شواهد الأداء بالباركود", 7], ["أ. ريم", "القصيم", "طلبت تقرير مبادرة نوعية", 18],
  ["أ. خالد", "أبها", "استلم تحليل نافس والخطة العلاجية", 33], ["أ. أمل", "مكة", "طلبت توثيق يوم التأسيس", 4],
] as const;

export function ProofToast() {
  const [i, setI] = useState(-1);
  const [off, setOff] = useState(false);
  useEffect(() => {
    if (off) return;
    const first = setTimeout(() => setI(0), 6000);
    const id = setInterval(() => setI((v) => (v + 1) % PROOF.length), 9000);
    return () => { clearTimeout(first); clearInterval(id); };
  }, [off]);
  if (i < 0 || off) return null;
  const [n, c, a, m] = PROOF[i]!;
  return (
    <div key={i} className="fixed right-3 top-3 z-50 flex max-w-[18rem] animate-in fade-in slide-in-from-top-4 items-center gap-2 rounded-2xl border bg-card/95 p-3 text-xs shadow-elegant backdrop-blur">
      <BadgeCheck className="size-6 shrink-0 text-secondary" />
      <p><b>{n}</b> ({c}) {a} <span className="text-muted-foreground">· منذ {m} دقيقة</span></p>
      <button aria-label="إخفاء" onClick={() => setOff(true)} className="text-muted-foreground"><X className="size-3" /></button>
    </div>
  );
}

export function Countdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => { const e = new Date(); e.setHours(23, 59, 59, 999); setLeft(e.getTime() - Date.now()); };
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, []);
  const p = (x: number) => String(Math.floor(x)).padStart(2, "0");
  const s = (left ?? 0) / 1000;
  return (
    <div className="mx-auto mt-6 flex max-w-sm items-center justify-center gap-3 rounded-2xl border border-gold/40 bg-navy-deep/40 px-4 py-3">
      <span className="text-xs opacity-80">ينتهي عرض {TIKTOK_CODE} اليوم خلال</span>
      <div dir="ltr" className="flex gap-1 font-display text-xl text-gold tabular-nums" aria-live="off">
        {left === null ? "--:--:--" : `${p(s / 3600)}:${p((s % 3600) / 60)}:${p(s % 60)}`}
      </div>
    </div>
  );
}

export function hoursSaved(classes: number, files: number) { return Math.round(classes * 0.25 + files * 3); }

export function TimeSaver() {
  const { g } = useGender();
  const [c, setC] = useState(24); const [f, setF] = useState(4);
  const h = hoursSaved(c, f);
  return (
    <div className="rounded-3xl border bg-card p-5 shadow-elegant sm:p-8">
      <div className="grid gap-6 md:grid-cols-2 md:items-center">
        <div className="space-y-5">
          {([["عدد حصصك الأسبوعية", c, setC, 30], ["عدد الملفات والتقارير المطلوبة", f, setF, 12]] as const).map(([l, v, s, max]) => (
            <label key={l} className="block"><div className="mb-1 flex justify-between text-sm"><span>{l}</span><b className="text-secondary">{v}</b></div>
              <input type="range" min={0} max={max} value={v} onChange={(e) => s(+e.target.value)} className="w-full accent-[var(--emerald)]" /></label>
          ))}
        </div>
        <div className="rounded-2xl bg-royal p-6 text-center text-primary-foreground">
          <div className="text-sm opacity-80">{t(g, "ستوفّر", "ستوفّرين")} تقريبًا</div>
          <div className="font-display text-6xl text-gold">{h}</div>
          <div className="text-sm">ساعة أسبوعيًا {t(g, "ترتاح", "ترتاحين")} فيها من أعباء التنسيق</div>
        </div>
      </div>
      <a href={waLink(`السلام عليكم نيفاي 🌿\nأبغى أوفر ${h} ساعة أسبوعيًا وأطلب ملفي\nكود الخصم: ${TIKTOK_CODE}`)} target="_blank" rel="noreferrer" className="mt-6 block rounded-2xl bg-gold-grad py-4 text-center font-bold text-accent-foreground shadow-elegant">{t(g, "وفّر وقتك واطلب ملفك الآن", "وفّري وقتك واطلبي ملفك الآن")} ←</a>
    </div>
  );
}

export function Guarantees() {
  const items = [
    [ShieldCheck, "تعديل مجاني مفتوح", "نعدّل بلا حدود حتى يرضى المشرف/المشرفة"],
    [Clock, "تسليم خلال 24 ساعة", "ملفك جاهز قبل ما تحتاجه"],
    [BadgeCheck, "مطابقة 100٪", "لتعاميم وزارة التعليم ومعايير الأداء الوظيفي"],
  ] as const;
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {items.map(([I, h, d]) => (
        <div key={h} className="rounded-3xl border-2 border-gold/60 bg-card p-5 text-center shadow-elegant">
          <div className="mx-auto grid size-12 place-items-center rounded-full bg-gold-grad text-accent-foreground"><I className="size-6" /></div>
          <b className="mt-3 block font-display text-lg text-primary">{h}</b><p className="text-sm text-muted-foreground">{d}</p>
        </div>
      ))}
    </div>
  );
}

export function StickyBar() {
  const { g } = useGender();
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t bg-card/95 p-3 backdrop-blur sm:inset-x-auto sm:bottom-4 sm:left-6 sm:rounded-2xl sm:border">
      <a href="#builder" className="flex-1 rounded-xl bg-gold-grad px-4 py-3 text-center text-sm font-bold text-accent-foreground">{t(g, "اطلب", "اطلبي")} ملفك المعتمد بخصم 20٪</a>
      <a aria-label="واتساب" href={waLink(`السلام عليكم نيفاي، جيت من تيك توك 👋 كود ${TIKTOK_CODE}`)} target="_blank" rel="noreferrer" className="grid place-items-center rounded-xl bg-secondary px-4 text-secondary-foreground"><MessageCircle className="size-5" /></a>
    </div>
  );
}
