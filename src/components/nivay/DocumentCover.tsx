import { useState } from "react";
import type { SampleDocumentCoverPage } from "./sample-types";

const PREPARED_BY = "إعداد";

function Corner({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute size-[28%] bg-primary/35 ${className}`}
      style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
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
        <Corner className="right-0 top-0" />
        <Corner className="bottom-0 left-0 rotate-180" />
        <div className="relative mx-auto grid size-16 place-items-center rounded-xl border-2 border-dashed border-primary/40 text-[0.62em] font-semibold text-slate-500">
          شعار المدرسة
        </div>
        <p className="relative mt-3 text-[0.8em] font-bold">المملكة العربية السعودية</p>
        <p className="relative text-[0.72em] leading-6 text-slate-600">
          الإدارة العامة للتعليم (اسم افتراضي) · مدرسة الأفق النموذجية (افتراضية)
        </p>
        <h3 className="relative mt-6 font-display text-[2em] font-bold leading-tight">
          {page.title}
        </h3>
        <span className="relative mx-auto mt-3 block h-1 w-16 rounded bg-primary" />
        <p className="relative mt-3 text-[1em] font-semibold leading-7 text-slate-700">
          {page.subtitle}
        </p>
        <dl className="relative mt-6 overflow-hidden rounded-lg border border-primary/30 text-[0.78em]">
          {details.map(([label, value]) => (
            <div
              key={label}
              className="grid grid-cols-[7rem_1fr] border-b border-primary/20 last:border-0"
            >
              <dt className="bg-primary/15 px-3 py-2 text-right font-bold">{label}</dt>
              <dd
                className={`px-3 py-2 text-right ${label === PREPARED_BY && name.trim() ? "font-bold text-primary" : ""}`}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="relative mt-5 rounded-lg bg-primary/10 px-3 py-2 text-[0.68em] leading-5 text-slate-700">
          نموذج تعليمي توضيحي ببيانات افتراضية، وليس وثيقة صادرة عن وزارة التعليم.
        </p>
      </div>
      <label className="mx-auto block max-w-md rounded-xl bg-sky-blue/10 p-3 text-[0.8em]">
        <span className="mb-1.5 block font-bold text-foreground">جرّب اسمك على الغلاف</span>
        <input
          value={name}
          onChange={(event) => setName(event.target.value.slice(0, 40))}
          placeholder="اكتب الاسم كما تريده في الملف"
          aria-label="جرّب اسمك على الغلاف"
          className="min-h-11 w-full rounded-lg border bg-card px-3 text-base outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        <span className="mt-1 block text-[0.85em] text-muted-foreground">
          للمعاينة فقط، ولا يُحفظ أو يُرسل.
        </span>
      </label>
    </div>
  );
}
