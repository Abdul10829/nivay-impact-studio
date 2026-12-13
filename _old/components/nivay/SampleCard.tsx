import {
  BarChart3,
  BookOpenCheck,
  FileCheck2,
  FileText,
  GraduationCap,
  Lightbulb,
  Maximize2,
  MessageCircle,
  School,
} from "lucide-react";
import type { WorkSample } from "./sample-types";
import { SampleCoverVisual } from "./SampleDocument";
import { DocumentCover } from "./DocumentCover";

type Props = {
  sample: WorkSample;
  onPreview: (sample: WorkSample) => void;
  onRequest: (sample: WorkSample) => void;
};

function SampleCardActions({ sample, onPreview, onRequest }: Props) {
  return (
    <div className="mt-3 grid gap-2">
      <button
        type="button"
        onClick={() => onPreview(sample)}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-primary px-3 py-2 text-sm font-bold text-primary motion-safe:transition hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <Maximize2 className="size-4" aria-hidden="true" />
        استكشف النموذج
      </button>
      <a
        href="#order"
        onClick={() => onRequest(sample)}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-3 py-2 text-center text-sm font-bold text-primary-foreground motion-safe:transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        اطلب هذا النموذج
      </a>
    </div>
  );
}

export function SampleCard({ sample, onPreview, onRequest }: Props) {
  const cover = sample.pages[0];
  const CategoryIcon =
    {
      "تقارير وقياس الأثر": BarChart3,
      "ملفات الإنجاز": FileCheck2,
      "تحليل النتائج": FileText,
      "الخطط العلاجية والإثرائية": BookOpenCheck,
      "تقارير البرامج": GraduationCap,
      "المبادرات التعليمية": Lightbulb,
      "القيادة المدرسية": School,
    }[sample.category] ?? FileText;
  return (
    <article className="group grid min-w-0 grid-cols-[7.5rem_minmax(0,1fr)] gap-4 rounded-2xl border bg-card p-3 shadow-sm motion-safe:transition motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-elegant sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-5 sm:p-5">
      <button
        type="button"
        onClick={() => onPreview(sample)}
        aria-label={`استكشف النموذج: ${sample.title}`}
        className="relative aspect-[3/4] overflow-hidden rounded-xl bg-muted ring-1 ring-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        {cover?.kind === "image" ? (
          <img
            src={cover.src}
            alt={cover.alt}
            width="272"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[50%_24%] motion-safe:transition motion-safe:duration-300 group-hover:scale-105"
          />
        ) : cover?.kind === "cover" ? (
          <SampleCoverVisual page={cover} compact />
        ) : cover?.kind === "document" ? (
          <DocumentCover page={cover} compact />
        ) : null}
        <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-background/90 px-2 py-1 text-[11px] font-bold text-foreground">
          <Maximize2 className="size-3" aria-hidden="true" />
          معاينة تفاعلية
        </span>
      </button>

      <div className="flex min-w-0 flex-col">
        <div className="flex items-center gap-2 text-xs font-bold text-primary">
          <span
            className="grid size-8 place-items-center rounded-lg bg-primary/10"
            aria-hidden="true"
          >
            <CategoryIcon className="size-4" />
          </span>
          <span>{sample.category}</span>
        </div>
        <h3 className="mt-1 font-display text-lg font-bold leading-7 text-foreground sm:text-xl">
          {sample.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{sample.description}</p>
        <p className="mt-2 text-xs font-medium text-muted-foreground">
          {sample.pages.length} صفحات توضيحية
        </p>
        <SampleCardActions sample={sample} onPreview={onPreview} onRequest={onRequest} />
      </div>
    </article>
  );
}
