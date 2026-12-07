import { useState } from "react";
import { DocumentCover } from "./DocumentCover";
import type {
  SampleCoverPage,
  SampleEvidencePage,
  SamplePage,
  SampleTheme,
  WorkSample,
} from "./sample-types";

const coverThemes: Record<SampleTheme, string> = {
  emerald: "from-primary via-primary to-emerald-950 text-primary-foreground",
  blue: "from-secondary via-blue-700 to-slate-950 text-secondary-foreground",
  sand: "from-stone-700 via-stone-800 to-primary text-white",
};

function CoverMetrics({ page, compact }: { page: SampleCoverPage; compact: boolean }) {
  return (
    <div className={`relative grid ${compact ? "gap-1" : "gap-3 sm:grid-cols-2"}`}>
      {page.metrics.map((metric) => (
        <div
          key={metric.label}
          className={`rounded-xl border border-white/15 bg-white/10 ${
            compact ? "px-2 py-1.5" : "px-4 py-3"
          }`}
        >
          <p className={`${compact ? "text-[8px]" : "text-xs"} text-white/65`}>{metric.label}</p>
          <p className={`${compact ? "text-[9px]" : "mt-1 text-sm"} font-bold`}>{metric.value}</p>
        </div>
      ))}
    </div>
  );
}

function CoverDisclaimer() {
  return (
    <p className="relative mt-6 text-[0.75em] text-white/65">
      جميع البيانات افتراضية لأغراض العرض فقط
    </p>
  );
}

function CoverBrand({ compact }: { compact: boolean }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-12 -top-10 size-48 rounded-full border border-white/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-5 -top-3 size-32 rounded-full border border-white/20"
      />
      <div className="relative">
        <p
          className={`${compact ? "text-[0.56em]" : "text-[0.75em]"} font-bold tracking-wide text-white/75`}
        >
          NIVAY STUDIO · نموذج توضيحي
        </p>
        <div
          aria-hidden="true"
          className={`mt-4 grid place-items-center rounded-2xl border border-white/25 bg-white/10 ${
            compact ? "size-8" : "size-14"
          }`}
        >
          <span className={`${compact ? "text-[0.875em]" : "text-[1.5em]"} font-display font-bold`}>
            ن
          </span>
        </div>
      </div>
    </>
  );
}

export function SampleCoverVisual({
  page,
  compact = false,
}: {
  page: SampleCoverPage;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative flex h-full min-h-0 flex-col justify-between overflow-hidden bg-gradient-to-br ${coverThemes[page.theme]} ${
        compact ? "p-3 text-right" : "min-h-[34rem] rounded-2xl p-6 text-right sm:p-10"
      }`}
      dir="rtl"
    >
      <CoverBrand compact={compact} />
      <div className="relative my-auto py-6">
        <h3
          className={`${
            compact
              ? "text-[0.875em] leading-5"
              : "max-w-xl text-[2em] leading-tight sm:text-[2.5em]"
          } font-display font-bold`}
        >
          {page.title}
        </h3>
        {!compact && (
          <p className="mt-4 max-w-xl text-[1em] leading-7 text-white/80">{page.subtitle}</p>
        )}
      </div>
      {!compact && <CoverMetrics page={page} compact={compact} />}
      {!compact && <CoverDisclaimer />}
    </div>
  );
}

function Table({ columns, rows }: { columns: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[34rem] border-collapse text-right text-[0.86em]">
        <thead className="bg-primary text-primary-foreground">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-3 py-2.5 font-bold">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={`${row[0]}-${rowIndex}`}
              className="border-t border-border odd:bg-card even:bg-muted/40"
            >
              {row.map((cell, cellIndex) => (
                <td key={`${cell}-${cellIndex}`} className="px-3 py-2.5 leading-6 text-foreground">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PageIntro({ title, intro }: { title: string; intro: string }) {
  return (
    <div>
      <p className="text-[0.76em] font-bold text-primary">نموذج توضيحي · بيانات افتراضية</p>
      <h3 className="mt-2 font-display text-[1.55em] font-bold leading-tight text-foreground">
        {title}
      </h3>
      <p className="mt-3 text-[0.95em] leading-7 text-muted-foreground">{intro}</p>
    </div>
  );
}

function SummaryContent({ page }: { page: Extract<SamplePage, { kind: "summary" }> }) {
  return (
    <div className="space-y-6">
      <PageIntro title={page.title} intro={page.intro} />
      {page.metrics.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {page.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-border bg-card p-4 shadow-sm"
            >
              <p className="text-[0.78em] font-medium text-muted-foreground">{metric.label}</p>
              <p className="mt-2 font-display text-[1.25em] font-bold text-primary">
                {metric.value}
              </p>
              {metric.detail && (
                <p className="mt-1 text-[0.74em] text-muted-foreground">{metric.detail}</p>
              )}
            </div>
          ))}
        </div>
      )}
      <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
        <h4 className="font-display text-[1.05em] font-bold text-foreground">نقاط العمل</h4>
        <ul className="mt-3 space-y-3">
          {page.points.map((point, index) => (
            <li key={point} className="flex gap-3 text-[0.9em] leading-6 text-foreground">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                {index + 1}
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
      {page.note && (
        <p className="rounded-xl border border-sky-blue/20 bg-sky-blue/5 p-3 text-[0.8em] leading-6 text-muted-foreground">
          {page.note}
        </p>
      )}
    </div>
  );
}

function ChartContent({ page }: { page: Extract<SamplePage, { kind: "chart" }> }) {
  const [visibleSeries, setVisibleSeries] = useState<string[]>(
    page.series.map((series) => series.key),
  );
  const maxValue = Math.max(
    100,
    ...page.data.flatMap((point) => page.series.map((series) => point[series.key] ?? 0)),
  );

  return (
    <div className="space-y-6">
      <PageIntro title={page.title} intro={page.intro} />
      <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
        <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="إظهار سلاسل الرسم">
          {page.series.map((series) => {
            const isVisible = visibleSeries.includes(series.key);
            return (
              <button
                key={series.key}
                type="button"
                aria-pressed={isVisible}
                onClick={() =>
                  setVisibleSeries((current) =>
                    isVisible
                      ? current.filter((key) => key !== series.key)
                      : [...current, series.key],
                  )
                }
                className={`min-h-10 rounded-full border px-3 text-[0.82em] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                  isVisible
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground"
                }`}
              >
                {series.label}
              </button>
            );
          })}
        </div>
        <div className="space-y-5" role="group" aria-label={page.title}>
          {page.data.map((point) => (
            <div key={point.label} className="space-y-2">
              <p className="text-[0.9em] font-bold text-foreground">{point.label}</p>
              {page.series.map((series) => {
                if (!visibleSeries.includes(series.key)) return null;
                const value = point[series.key] ?? 0;
                return (
                  <div
                    key={series.key}
                    className="grid grid-cols-[5.5rem_minmax(0,1fr)_2.75rem] items-center gap-2"
                  >
                    <span className="text-[0.72em] text-muted-foreground">{series.label}</span>
                    <div
                      role="meter"
                      aria-label={`${point.label} — ${series.label}`}
                      aria-valuemin={0}
                      aria-valuemax={maxValue}
                      aria-valuenow={value}
                      className="h-3 overflow-hidden rounded-full bg-muted"
                    >
                      <div
                        className={`h-full rounded-full motion-safe:transition-[width] motion-safe:duration-500 motion-reduce:transition-none ${
                          series.color === "primary" ? "bg-primary" : "bg-secondary"
                        }`}
                        style={{ width: `${(value / maxValue) * 100}%` }}
                      />
                    </div>
                    <span className="text-left text-[0.75em] font-bold tabular-nums text-foreground">
                      {value}٪
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <Table columns={page.columns} rows={page.rows} />
      {page.note && (
        <p className="rounded-xl border border-sky-blue/20 bg-sky-blue/5 p-3 text-[0.8em] leading-6 text-muted-foreground">
          {page.note}
        </p>
      )}
    </div>
  );
}

function EvidenceContent({ page }: { page: SampleEvidencePage }) {
  const [activeEvidence, setActiveEvidence] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <PageIntro title={page.title} intro={page.intro} />
      <div className="grid gap-3 sm:grid-cols-2">
        {page.items.map((item) => {
          const isOpen = activeEvidence === item.id;
          return (
            <article
              key={item.id}
              className="rounded-2xl border border-border bg-card p-4 shadow-sm"
            >
              <p className="text-[0.74em] font-bold text-primary">{item.type}</p>
              <h4 className="mt-2 font-display text-[1.02em] font-bold text-foreground">
                {item.title}
              </h4>
              <p className="mt-2 text-[0.82em] leading-6 text-muted-foreground">
                {item.description}
              </p>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`evidence-${item.id}`}
                onClick={() => setActiveEvidence(isOpen ? null : item.id)}
                className="mt-4 min-h-10 rounded-lg border border-primary px-3 text-[0.82em] font-bold text-primary motion-safe:transition hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                {isOpen ? "إغلاق المعاينة" : "معاينة الشاهد"}
              </button>
              {isOpen && (
                <div
                  id={`evidence-${item.id}`}
                  role="region"
                  aria-label={`معاينة ${item.title}`}
                  className="mt-4 rounded-xl border border-dashed border-primary/40 bg-muted/40 p-4"
                >
                  <p className="text-[0.8em] font-bold text-foreground">{item.title}</p>
                  <p className="mt-2 text-[0.78em] leading-6 text-muted-foreground">
                    {item.preview}
                  </p>
                  <p className="mt-3 text-[0.68em] font-medium text-primary">
                    شاهد تجريبي داخل المعاينة — لا يفتح ملفًا أو رابطًا خارجيًا.
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

function TablePageContent({ page }: { page: Extract<SamplePage, { kind: "table" }> }) {
  return (
    <div className="space-y-6">
      <PageIntro title={page.title} intro={page.intro} />
      <Table columns={page.columns} rows={page.rows} />
      {page.note && (
        <p className="rounded-xl border border-sky-blue/20 bg-sky-blue/5 p-3 text-[0.8em] leading-6 text-muted-foreground">
          {page.note}
        </p>
      )}
    </div>
  );
}

function TimelineContent({ page }: { page: Extract<SamplePage, { kind: "timeline" }> }) {
  return (
    <div className="space-y-6">
      <PageIntro title={page.title} intro={page.intro} />
      <ol className="relative space-y-3 before:absolute before:bottom-4 before:right-4 before:top-4 before:w-px before:bg-border">
        {page.steps.map((step, index) => (
          <li
            key={`${step.timeframe}-${step.title}`}
            className="relative grid grid-cols-[2rem_minmax(0,1fr)] gap-3"
          >
            <span className="z-10 grid size-8 place-items-center rounded-full border border-primary/20 bg-primary/10 text-[0.68em] font-bold text-primary">
              {index + 1}
            </span>
            <div className="rounded-xl border border-border bg-card p-3 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-[0.98em] font-bold text-foreground">
                  {step.title}
                </h4>
                <span className="rounded-full bg-muted px-2.5 py-1 text-[0.68em] font-semibold text-primary">
                  {step.timeframe}
                </span>
              </div>
              <p className="mt-2 text-[0.82em] leading-6 text-muted-foreground">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

type ContentPage = Exclude<SamplePage, { kind: "image" }>;

function PageContent({ page }: { page: ContentPage }) {
  switch (page.kind) {
    case "cover":
      return <SampleCoverVisual page={page} />;
    case "document":
      return <DocumentCover page={page} />;
    case "summary":
      return <SummaryContent page={page} />;
    case "chart":
      return <ChartContent page={page} />;
    case "table":
      return <TablePageContent page={page} />;
    case "timeline":
      return <TimelineContent page={page} />;
    case "evidence":
      return <EvidenceContent page={page} />;
  }
}

function ImageDocumentPage({
  sample,
  page,
  zoom,
}: {
  sample: WorkSample;
  page: Extract<SamplePage, { kind: "image" }>;
  zoom: number;
}) {
  return (
    <article
      className="mx-auto w-fit max-w-full rounded-2xl bg-white p-2 shadow-elegant sm:p-4"
      aria-label={`${sample.title} — ${page.label}`}
      dir="rtl"
    >
      <img
        src={page.src}
        alt={page.alt}
        width="272"
        loading="eager"
        decoding="async"
        className="h-auto max-w-none rounded-lg"
        style={{ width: `${272 * zoom}px`, maxWidth: `${100 * zoom}%` }}
      />
      <p className="mt-3 text-center text-xs text-muted-foreground">
        أصل مرئي محفوظ من معاينات NIVAY Studio السابقة
      </p>
    </article>
  );
}

function ContentDocumentPage({
  sample,
  page,
  pageNumber,
  zoom,
}: {
  sample: WorkSample;
  page: ContentPage;
  pageNumber: number;
  zoom: number;
}) {
  return (
    <article
      className="mx-auto w-full max-w-[48rem] rounded-2xl border border-border bg-background p-4 shadow-elegant motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-1 motion-reduce:animate-none sm:p-7"
      aria-label={`${sample.title} — ${page.label}`}
      dir="rtl"
      style={{ fontSize: `${zoom}rem` }}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <span className="text-[0.72em] font-bold text-primary">{sample.category}</span>
        <span className="rounded-full bg-muted px-3 py-1 text-[0.68em] font-semibold text-muted-foreground">
          بيانات افتراضية · صفحة {pageNumber}
        </span>
      </div>
      <PageContent key={page.id} page={page} />
      <footer className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-3 text-[0.65em] text-muted-foreground">
        <span>NIVAY STUDIO · نموذج استرشادي</span>
        <span>
          {pageNumber} / {sample.pages.length}
        </span>
      </footer>
    </article>
  );
}

export function SampleDocumentPage({
  sample,
  page,
  pageNumber,
  zoom,
}: {
  sample: WorkSample;
  page: SamplePage;
  pageNumber: number;
  zoom: number;
}) {
  return page.kind === "image" ? (
    <ImageDocumentPage sample={sample} page={page} zoom={zoom} />
  ) : (
    <ContentDocumentPage sample={sample} page={page} pageNumber={pageNumber} zoom={zoom} />
  );
}
