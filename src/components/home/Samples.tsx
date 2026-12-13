import { useEffect, useRef, useState } from "react";
import { ttqTrack } from "@/lib/nivay";
import { SampleLink, Section } from "./site";

type Sample = { id: string; title: string; alt: string; image: string; slug: string };

const SAMPLES: Sample[] = [
  {
    id: "impact",
    title: "تقرير قياس أثر",
    alt: "نتائج الفصل قبل وبعد، ورسم يقارن خمس مهارات، وتوزيع الطلاب على الفئات",
    image: "impact-2",
    slug: "impact",
  },
  {
    id: "portfolio",
    title: "ملف إنجاز",
    alt: "مؤشر جاهزية ملف الإنجاز: عناصر الأداء الوظيفي والمكتمل والناقص",
    image: "portfolio-2",
    slug: "portfolio",
  },
  {
    id: "plan",
    title: "خطة علاجية",
    alt: "قائمة من يحتاج دعم، وخطة علاجية لأربعة أسابيع",
    image: "impact-3",
    slug: "impact",
  },
];
const ANALYZER: Sample = {
  id: "analyzer",
  title: "محلل النتائج",
  alt: "لوحة نتائج في ملف Excel: متوسط الفصل وأضعف مهارة",
  image: "analyzer-2",
  slug: "analyzer",
};

const EVENT = "nivay:sample";
/** Opens a sample in the dialog from anywhere on the page. */
export function openSample(id: string) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: id }));
}

export function Samples() {
  return (
    <Section
      id="samples"
      title="شوف شكل الملف قبل ما تطلب"
      lead="بيانات افتراضية للعرض. اضغط النموذج يكبر."
    >
      <div className="grid grid-cols-3 gap-3 sm:gap-6">
        {SAMPLES.map((sample) => (
          <button
            key={sample.id}
            type="button"
            onClick={() => openSample(sample.id)}
            className="group text-center"
          >
            <img
              src={`/samples/${sample.image}-264.webp`}
              srcSet={`/samples/${sample.image}-264.webp 264w, /samples/${sample.image}-800.webp 800w`}
              sizes="(min-width:640px) 320px, 30vw"
              width={400}
              height={566}
              loading="lazy"
              decoding="async"
              alt={sample.alt}
              className="h-auto w-full rounded-lg border bg-card transition-colors group-hover:border-primary"
            />
            <span className="mt-2 inline-flex min-h-11 items-center font-bold leading-6">
              {sample.title}
            </span>
          </button>
        ))}
      </div>
      <SampleDialog />
    </Section>
  );
}

function SampleDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [sample, setSample] = useState<Sample | null>(null);
  useEffect(() => {
    const open = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const next = [...SAMPLES, ANALYZER].find((s) => s.id === id);
      if (!next) return;
      setSample(next);
      dialog.current?.showModal?.();
      ttqTrack("ViewContent", { content_name: `sample_${id}` });
    };
    window.addEventListener(EVENT, open);
    return () => window.removeEventListener(EVENT, open);
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-label={sample ? `نموذج ${sample.title}` : "نموذج"}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current?.close();
      }}
      className="m-auto max-h-[94dvh] w-[min(94vw,720px)] overflow-hidden rounded-2xl bg-card p-0 text-foreground backdrop:bg-navy-deep/80"
    >
      {sample ? (
        <div className="flex max-h-[94dvh] flex-col">
          <div className="flex items-center justify-between gap-3 border-b px-4 py-2">
            <b>نموذج {sample.title}</b>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="min-h-11 rounded-xl border px-4 font-bold"
            >
              إغلاق
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">
            <img
              src={`/samples/${sample.image}-${sample.id === "analyzer" ? 400 : 800}.webp`}
              width={800}
              height={1131}
              alt={sample.alt}
              className="h-auto w-full"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 border-t px-4 py-1.5">
            <span className="text-muted-foreground">بيانات افتراضية للعرض</span>
            <SampleLink slug={sample.slug}>افتح النموذج كامل</SampleLink>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
