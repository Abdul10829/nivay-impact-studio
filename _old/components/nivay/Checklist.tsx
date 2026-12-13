import { useState } from "react";
import { Check } from "lucide-react";
import { waLink, ttqTrack, codeLine } from "@/lib/nivay";
import { useOffer } from "./Offer";

const ITEMS = [
  "شواهد استراتيجيات التدريس",
  "تحليل النتائج",
  "الدروس التطبيقية",
  "الشهادات والدورات",
  "تفعيل منصة مدرستي",
  "قياس الأثر",
  "التواصل مع أولياء الأمور",
  "الخطة العلاجية والإثرائية",
];

export function Checklist() {
  const offer = useOffer();
  const [have, setHave] = useState<Set<number>>(new Set());
  const pct = Math.round((have.size / ITEMS.length) * 100);
  const missing = ITEMS.filter((_, i) => !have.has(i));
  const toggle = (i: number) =>
    setHave((current) => {
      const next = new Set(current);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  return (
    <div className="rounded-3xl border bg-card p-5 shadow-elegant sm:p-8">
      <div className="grid gap-3 sm:grid-cols-2">
        {ITEMS.map((it, i) => (
          <button
            type="button"
            key={it}
            aria-pressed={have.has(i)}
            onClick={() => toggle(i)}
            className={`flex items-center gap-3 rounded-2xl border p-4 text-right transition ${have.has(i) ? "border-secondary bg-secondary/10" : "bg-background"}`}
          >
            <span
              className={`grid size-6 shrink-0 place-items-center rounded-md border ${have.has(i) ? "border-secondary bg-secondary text-secondary-foreground" : ""}`}
            >
              {have.has(i) && <Check className="size-4" />}
            </span>
            {it}
          </button>
        ))}
      </div>
      <div className="mt-6">
        <div className="mb-2 flex justify-between text-sm">
          <span>جاهزية ملفك</span>
          <b>{have.size ? `${pct}٪` : "—"}</b>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full bg-secondary transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          {!have.size
            ? "اضغط على كل عنصر عندك، ونقول لك وش ينقص ملفك."
            : missing.length
              ? `ينقصك ${missing.length} من ${ITEMS.length} عناصر، ولا تشيل هم، نكمّلها عنك.`
              : "ملفك مكتمل! نقدر نرفعه لمستوى احترافي بهوية مدرستك."}
        </p>
      </div>
      <a
        onClick={() => ttqTrack("Contact", { content_name: "إكمال ملف الإنجاز" })}
        href={waLink(
          `السلام عليكم نيفاي، أبغى أكمّل نواقص ملف الإنجاز:\n${missing.map((m) => "• " + m).join("\n") || "ملفي مكتمل وأبغى تنسيقه باحترافية"}\n${codeLine(offer)}`,
        )}
        target="_blank"
        rel="noreferrer"
        className="mt-6 block rounded-2xl bg-primary px-5 py-4 text-center font-bold text-primary-foreground transition active:scale-[.98]"
      >
        كمّل النواقص مع نيفاي ←
      </a>
    </div>
  );
}
