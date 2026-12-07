import { useState } from "react";
import type { SampleDocumentCoverPage } from "./sample-types";

const PREPARED_BY = "إعداد";
const DEFAULT_SCHOOL = "مدرسة الأفق النموذجية (افتراضية)";
/** Cover colours the visitor can try; the first is the NIVAY green. */
const COLORS = [
  { name: "أخضر", value: "#0b6b3a" },
  { name: "أزرق", value: "#1d4f91" },
  { name: "عنابي", value: "#7a1f3d" },
  { name: "رمادي", value: "#3f4a54" },
];

function Corner({ className, color }: { className: string; color?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute size-[28%] ${color ? "" : "bg-primary/35"} ${className}`}
      style={{
        clipPath: "polygon(0 0, 100% 0, 0 100%)",
        ...(color ? { background: color, opacity: 0.4 } : {}),
      }}
    />
  );
}

/**
 * The cover of a formal school document, drawn in HTML so it stays sharp at
 * any size. In the viewer the visitor can type a name and see the cover
 * carry it; nothing typed leaves the page.
 */
export function DocumentCover({
  page,
  compact = false,
}: {
  page: SampleDocumentCoverPage;
  compact?: boolean;
}) {
  const [name, setName] = useState("");
  const [school, setSchool] = useState("");
  const [color, setColor] = useState(COLORS[0]!.value);
  const details = page.details.map(([label, value]) =>
    label === PREPARED_BY && name.trim()
      ? ([label, name.trim()] as const)
      : ([label, value] as const),
  );

  if (compact) {
    return (
      <div className="relative flex h-full flex-col items-center overflow-hidden bg-white px-2 pt-3 text-center text-slate-900">
        <Corner className="right-0 top-0" />
        <Corner className="bottom-0 left-0 rotate-180" />
        <p className="relative mt-2 text-[7px] font-bold leading-3 text-slate-600">
          المملكة العربية السعودية
        </p>
        <div className="relative my-auto">
          <p className="font-display text-[15px] font-bold leading-5">{page.title}</p>
          <span className="mx-auto mt-1.5 block h-0.5 w-8 rounded bg-primary" />
          <p className="mt-1.5 line-clamp-3 text-[8px] leading-3 text-slate-600">{page.subtitle}</p>
        </div>
        <p className="relative mb-2 text-[7px] text-slate-500">نموذج توضيحي</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative mx-auto max-w-md overflow-hidden rounded-xl border border-border bg-white px-5 pb-6 pt-8 text-center text-slate-900 shadow-sm sm:px-8">
        <Corner className="right-0 top-0" color={color} />
        <Corner className="bottom-0 left-0 rotate-180" color={color} />
        <div className="relative mx-auto grid size-16 place-items-center rounded-xl border-2 border-dashed border-primary/40 text-[0.62em] font-semibold text-slate-500">
          شعار المدرسة
        </div>
        <p className="relative mt-3 text-[0.8em] font-bold">المملكة العربية السعودية</p>
        <p className="relative text-[0.72em] leading-6 text-slate-600">
          الإدارة العامة للتعليم (اسم افتراضي) ·{" "}
          <span
            className={school.trim() ? "font-bold" : ""}
            style={school.trim() ? { color } : undefined}
          >
            {school.trim() || DEFAULT_SCHOOL}
          </span>
        </p>
        <h3 className="relative mt-6 font-display text-[2em] font-bold leading-tight">
          {page.title}
        </h3>
        <span
          className="relative mx-auto mt-3 block h-1 w-16 rounded"
          style={{ background: color }}
        />
        <p className="relative mt-3 text-[1em] font-semibold leading-7 text-slate-700">
          {page.subtitle}
        </p>
        <dl
          className="relative mt-6 overflow-hidden rounded-lg border bg-white text-[0.78em]"
          style={{ borderColor: `${color}55` }}
        >
          {details.map(([label, value]) => (
            <div
              key={label}
              className="grid grid-cols-[7rem_1fr] border-b last:border-0"
              style={{ borderColor: `${color}33` }}
            >
              <dt className="px-3 py-2 text-right font-bold" style={{ background: `${color}22` }}>
                {label}
              </dt>
              <dd
                className={`px-3 py-2 text-right ${label === PREPARED_BY && name.trim() ? "font-bold" : ""}`}
                style={label === PREPARED_BY && name.trim() ? { color } : undefined}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="relative mt-5 rounded-lg bg-slate-100 px-3 py-2 text-[0.68em] leading-5 text-slate-700">
          نموذج تعليمي توضيحي ببيانات افتراضية، وليس وثيقة صادرة عن وزارة التعليم.
        </p>
      </div>
      <fieldset className="mx-auto grid max-w-md gap-3 rounded-xl bg-sky-blue/10 p-3 text-[0.8em]">
        <legend className="sr-only">جرّب الغلاف باسمك</legend>
        <label className="block">
          <span className="mb-1.5 block font-bold text-foreground">جرّب اسمك على الغلاف</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value.slice(0, 40))}
            placeholder="اكتب الاسم كما تريده في الملف"
            aria-label="جرّب اسمك على الغلاف"
            className="min-h-11 w-full rounded-lg border bg-card px-3 text-base outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block font-bold text-foreground">واسم مدرستك</span>
          <input
            value={school}
            onChange={(event) => setSchool(event.target.value.slice(0, 50))}
            placeholder="مثال: ابتدائية الرواد"
            aria-label="اسم المدرسة على الغلاف"
            className="min-h-11 w-full rounded-lg border bg-card px-3 text-base outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </label>
        <div>
          <span className="mb-1.5 block font-bold text-foreground">ولون الهوية</span>
          <div className="flex gap-2">
            {COLORS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setColor(option.value)}
                aria-label={`لون ${option.name}`}
                aria-pressed={color === option.value}
                className={`size-11 rounded-full ring-offset-2 ${color === option.value ? "ring-2 ring-foreground" : ""}`}
                style={{ background: option.value }}
              />
            ))}
          </div>
        </div>
        <span className="block text-[0.85em] text-muted-foreground">
          للمعاينة فقط، ولا يُحفظ أو يُرسل.
        </span>
      </fieldset>
    </div>
  );
}
