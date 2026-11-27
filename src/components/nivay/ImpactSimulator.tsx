import { useState } from "react";
import { computeImpact, waLink, IMPACT_REPORT_PRICE, ttqTrack, codeLine, discounted } from "@/lib/nivay";
import { useOffer } from "./Offer";
import { ShareWithColleague } from "./Marketing";

function Field({ label, value, onChange, max }: { label: string; value: number; onChange: (n: number) => void; max: number }) {
  return (
    <label className="block">
      <div className="mb-1 flex justify-between text-sm"><span>{label}</span><b className="text-secondary">{value}</b></div>
      <input type="range" min={0} max={max} value={value} onChange={(e) => onChange(+e.target.value)} className="w-full accent-[var(--emerald)]" />
    </label>
  );
}

export function ImpactSimulator() {
  const offer = useOffer();
  const [pre, setPre] = useState(55);
  const [post, setPost] = useState(82);
  const [n, setN] = useState(30);
  const r = computeImpact(pre, post);
  const price = offer ? discounted(IMPACT_REPORT_PRICE) : IMPACT_REPORT_PRICE;
  const msg = `السلام عليكم نيفاي 🌿\nأرغب بتجهيز تقرير قياس أثر احترافي (PDF احترافي باسم المدرسة + باركود شواهد) بـ ${price} ر.س\n\n• عدد الطلاب: ${n}\n• متوسط القبلي: ${pre}\n• متوسط البعدي: ${post}\n• نسبة التحسن: ${r.gainPct.toFixed(1)}٪\n• مستوى الأثر: ${r.level}\n${codeLine(offer)}`;
  return (
    <div className="rounded-3xl border bg-card p-5 shadow-elegant sm:p-8">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-5">
          <Field label="متوسط الاختبار القبلي (من 100)" value={pre} onChange={setPre} max={100} />
          <Field label="متوسط الاختبار البعدي (من 100)" value={post} onChange={setPost} max={100} />
          <Field label="عدد الطلاب" value={n} onChange={setN} max={60} />
          <div className="grid grid-cols-3 gap-2 text-center">
            <Stat t="نسبة التحسن" v={`${r.gainPct.toFixed(1)}٪`} />
            <Stat t="الكسب المعدّل" v={r.normalized.toFixed(2)} />
            <Stat t="مستوى الأثر" v={r.level} />
          </div>
        </div>
        <div className="flex flex-col">
          <div className="flex flex-1 items-end justify-center gap-10 rounded-2xl bg-muted p-6 paper" style={{ minHeight: 220 }}>
            {[{ l: "قبل", v: pre, c: "bg-muted-foreground/50" }, { l: "بعد", v: post, c: "bg-secondary" }].map((b) => (
              <div key={b.l} className="flex h-48 w-16 flex-col items-center justify-end">
                <span className="mb-1 text-sm font-bold">{b.v}</span>
                <div className={`w-full rounded-t-xl ${b.c} transition-all duration-500`} style={{ height: `${b.v}%` }} />
                <span className="mt-2 text-sm">{b.l}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-sm text-muted-foreground">
            {r.gain > 0 ? `طلابك الـ${n} تقدّموا ${r.gain} درجة في المتوسط، وهذا أثر يستحق أن يُوثَّق.` : "حرّك المؤشرات لترى أثرك."}
          </p>
        </div>
      </div>
      <a onClick={() => ttqTrack("InitiateCheckout", { content_name: "تقرير قياس الأثر", value: IMPACT_REPORT_PRICE })} href={waLink(msg)} target="_blank" rel="noreferrer" className="mt-6 block rounded-2xl bg-gold-grad px-5 py-4 text-center font-bold text-accent-foreground shadow-elegant transition active:scale-[.98]">
        جهّز تقرير هذا الأثر رسميًا بملف PDF احترافي باسم مدرستك وبباركود شواهد بـ {price} ر.س{offer ? ` بدل ${IMPACT_REPORT_PRICE}` : ""} ←
      </a>
      <ShareWithColleague className="mt-3 w-full" content="impact_calc" text="جربي حاسبة قياس الأثر المجانية 👇 تحطين متوسط القبلي والبعدي وتطلع لك نسبة التحسن ومستوى الأثر" />
    </div>
  );
}
function Stat({ t, v }: { t: string; v: string }) {
  return <div className="rounded-xl bg-primary p-3 text-primary-foreground"><div className="text-[11px] opacity-80">{t}</div><div className="font-display text-lg text-gold">{v}</div></div>;
}
