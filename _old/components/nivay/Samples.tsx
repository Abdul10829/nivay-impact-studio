import { useEffect, useState, type ReactNode } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
  Minimize2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SampleCard } from "./SampleCard";
import { SampleDocumentPage } from "./SampleDocument";
import { SAMPLES } from "./sample-data";
import type { SamplePage, SampleRequest, WorkSample } from "./sample-types";
import { ttqTrack } from "@/lib/nivay";

const CATEGORIES = ["الكل", ...SAMPLES.map((sample) => sample.category)];

type SamplesProps = {
  onRequest: (request: SampleRequest) => void;
};

type ActiveSample = { sample: WorkSample; page: number };
type RequestHandler = (sample?: WorkSample) => void;

function SampleFilters({
  value,
  onChange,
}: {
  value: string;
  onChange: (category: string) => void;
}) {
  return (
    <div
      role="group"
      aria-label="تصنيفات نماذج الأعمال"
      className="-mx-1 mb-5 flex gap-2 overflow-x-auto px-1 pb-2"
    >
      {CATEGORIES.map((item) => (
        <button
          key={item}
          type="button"
          aria-pressed={value === item}
          onClick={() => onChange(item)}
          className={`min-h-10 shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${
            value === item
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-foreground hover:border-primary"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

function SampleNotice({ onRequest }: { onRequest: RequestHandler }) {
  return (
    <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-sky-blue/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <p className="text-sm leading-6 text-foreground">
        جميع الصفحات المعروضة أمثلة استرشادية ببيانات افتراضية، وليست نتائج عميل أو طالب أو وثائق
        رسمية.
      </p>
      <a
        href="#order"
        onClick={() => onRequest()}
        className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
      >
        اطلب عملًا مخصصًا <MessageCircle className="size-4" aria-hidden="true" />
      </a>
    </div>
  );
}

type SampleViewerHeaderProps = {
  sample: WorkSample;
  pageLabel: string;
  pageNumber: number;
  totalPages: number;
  zoom: number;
  isFullScreen: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onToggleFullScreen: () => void;
  onReset: () => void;
};

type SampleViewerControlsProps = Pick<
  SampleViewerHeaderProps,
  "zoom" | "isFullScreen" | "onZoomIn" | "onZoomOut" | "onToggleFullScreen" | "onReset"
>;

function ViewerIconButton({
  label,
  onClick,
  pressed,
  children,
}: {
  label: string;
  onClick: () => void;
  pressed?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      onClick={onClick}
      className="grid size-10 place-items-center rounded-lg border text-foreground motion-safe:transition hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      {children}
    </button>
  );
}

function SampleViewerControls(props: SampleViewerControlsProps) {
  const { zoom, isFullScreen, onZoomIn, onZoomOut, onToggleFullScreen, onReset } = props;
  return (
    <div className="flex shrink-0 flex-wrap justify-end gap-1">
      <ViewerIconButton label="تكبير المعاينة" onClick={onZoomIn}>
        <ZoomIn className="size-4" aria-hidden="true" />
      </ViewerIconButton>
      <ViewerIconButton label="تصغير المعاينة" onClick={onZoomOut}>
        <ZoomOut className="size-4" aria-hidden="true" />
      </ViewerIconButton>
      <span className="hidden self-center text-[10px] text-muted-foreground sm:inline">
        {Math.round(zoom * 100)}٪
      </span>
      <ViewerIconButton
        label={isFullScreen ? "عرض بحجم النافذة" : "عرض ملء الشاشة"}
        pressed={isFullScreen}
        onClick={onToggleFullScreen}
      >
        {isFullScreen ? (
          <Minimize2 className="size-4" aria-hidden="true" />
        ) : (
          <Maximize2 className="size-4" aria-hidden="true" />
        )}
      </ViewerIconButton>
      <ViewerIconButton label="إعادة المعاينة إلى البداية" onClick={onReset}>
        <RotateCcw className="size-4" aria-hidden="true" />
      </ViewerIconButton>
    </div>
  );
}

function SampleViewerHeader(props: SampleViewerHeaderProps) {
  const { sample, pageLabel, pageNumber, totalPages } = props;
  return (
    <div className="flex items-center justify-between gap-3 border-b px-3 py-3 pr-12 sm:px-5 sm:pr-14">
      <DialogHeader className="min-w-0 text-right">
        <p className="text-[11px] font-bold text-primary sm:text-xs">{sample.category}</p>
        <DialogTitle className="font-display text-base font-bold text-foreground sm:text-lg">
          {sample.title}
        </DialogTitle>
        <DialogDescription className="text-xs leading-5">
          {pageLabel} · صفحة {pageNumber} من {totalPages} · بيانات افتراضية
        </DialogDescription>
      </DialogHeader>
      <SampleViewerControls
        zoom={props.zoom}
        isFullScreen={props.isFullScreen}
        onZoomIn={props.onZoomIn}
        onZoomOut={props.onZoomOut}
        onToggleFullScreen={props.onToggleFullScreen}
        onReset={props.onReset}
      />
    </div>
  );
}

function PageThumbnail({
  page,
  index,
  active,
  onSelect,
}: {
  page: SamplePage;
  index: number;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={`صفحة ${index + 1}: ${page.label}`}
      aria-current={active ? "page" : undefined}
      onClick={onSelect}
      className={`flex w-[5.25rem] shrink-0 flex-col items-center gap-1 rounded-xl p-1.5 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
        active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
      }`}
    >
      <span className="grid h-14 w-12 place-items-center overflow-hidden rounded-md border border-border bg-card text-xs font-bold">
        {page.kind === "image" ? (
          <img
            src={page.src}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        )}
      </span>
      <span className="line-clamp-2 text-[10px] leading-4">{page.label}</span>
    </button>
  );
}

function SampleViewer({
  active,
  zoom,
  isFullScreen,
  actions,
}: {
  active: ActiveSample | null;
  zoom: number;
  isFullScreen: boolean;
  actions: {
    close: () => void;
    zoomIn: () => void;
    zoomOut: () => void;
    toggleFullScreen: () => void;
    reset: () => void;
    previous: () => void;
    next: () => void;
    selectPage: (page: number) => void;
    request: RequestHandler;
  };
}) {
  const page = active?.sample.pages[active.page];
  const pageNumber = active ? active.page + 1 : 0;

  return (
    <Dialog open={active !== null} onOpenChange={(open) => !open && actions.close()}>
      {active && page && (
        <DialogContent
          className={`flex flex-col overflow-hidden p-0 ${
            isFullScreen
              ? "left-0 top-0 h-dvh max-h-dvh w-screen max-w-none translate-x-0 translate-y-0 rounded-none sm:rounded-none"
              : "h-[95dvh] max-h-[95dvh] w-[calc(100%-1rem)] max-w-6xl"
          }`}
        >
          <div className="flex min-h-0 flex-1 flex-col">
            <SampleViewerHeader
              sample={active.sample}
              pageLabel={page.label}
              pageNumber={pageNumber}
              totalPages={active.sample.pages.length}
              zoom={zoom}
              isFullScreen={isFullScreen}
              onZoomIn={actions.zoomIn}
              onZoomOut={actions.zoomOut}
              onToggleFullScreen={actions.toggleFullScreen}
              onReset={actions.reset}
            />
            <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden lg:grid-cols-[15rem_minmax(0,1fr)]">
              <aside className="hidden min-h-0 overflow-y-auto border-l bg-background p-3 lg:block">
                <h3 className="mb-3 text-sm font-bold text-foreground">فهرس النموذج</h3>
                <nav aria-label={`فهرس ${active.sample.title}`} className="space-y-1">
                  {active.sample.pages.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-current={active.page === index ? "page" : undefined}
                      onClick={() => actions.selectPage(index)}
                      className={`flex min-h-10 w-full items-center gap-2 rounded-lg px-2 text-right text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        active.page === index
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground hover:bg-muted"
                      }`}
                    >
                      <span className="grid size-6 shrink-0 place-items-center rounded-full border border-current/20 text-[10px]">
                        {index + 1}
                      </span>
                      <span className="line-clamp-2">{item.label}</span>
                    </button>
                  ))}
                </nav>
              </aside>
              <div
                className="min-h-0 overflow-auto bg-muted/40 p-3 sm:p-5"
                aria-live="polite"
                aria-label={`صفحة ${pageNumber} من ${active.sample.pages.length}`}
              >
                <SampleDocumentPage
                  key={`${active.sample.id}-${page.id}`}
                  sample={active.sample}
                  page={page}
                  pageNumber={pageNumber}
                  zoom={zoom}
                />
              </div>
            </div>
            <div className="shrink-0 border-t bg-background">
              <div className="flex gap-1 overflow-x-auto border-b px-2 py-2 sm:justify-center sm:px-4">
                {active.sample.pages.map((item, index) => (
                  <PageThumbnail
                    key={item.id}
                    page={item}
                    index={index}
                    active={active.page === index}
                    onSelect={() => actions.selectPage(index)}
                  />
                ))}
              </div>
              <div className="px-3 py-3 sm:px-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={actions.previous}
                    className="inline-flex min-h-10 items-center gap-1 rounded-lg border px-3 text-sm font-semibold text-foreground motion-safe:transition hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ChevronRight className="size-4" aria-hidden="true" />
                    السابقة
                  </button>
                  <div className="min-w-0 flex-1 px-2">
                    <div
                      className="h-1.5 overflow-hidden rounded-full bg-muted"
                      role="progressbar"
                      aria-label="تقدم المعاينة"
                      aria-valuemin={1}
                      aria-valuemax={active.sample.pages.length}
                      aria-valuenow={pageNumber}
                    >
                      <div
                        className="h-full rounded-full bg-primary motion-safe:transition-[width] motion-safe:duration-300 motion-reduce:transition-none"
                        style={{ width: `${(pageNumber / active.sample.pages.length) * 100}%` }}
                      />
                    </div>
                    <p className="mt-1 text-center text-[11px] text-muted-foreground">
                      صفحة {pageNumber} من {active.sample.pages.length}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={actions.next}
                    className="inline-flex min-h-10 items-center gap-1 rounded-lg border px-3 text-sm font-semibold text-foreground motion-safe:transition hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    التالية
                    <ChevronLeft className="size-4" aria-hidden="true" />
                  </button>
                </div>
                <a
                  href="#order"
                  onClick={() => actions.request(active.sample)}
                  className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-center text-sm font-bold text-primary-foreground motion-safe:transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  اطلب هذا النموذج عبر واتساب{" "}
                  <MessageCircle className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}

const FIRST_SAMPLES = 4;

export const OPEN_SAMPLE_EVENT = "nivay:open-sample";

/** Opens the interactive viewer on a sample from anywhere on the page. */
export function openSample(id: string) {
  window.dispatchEvent(new CustomEvent(OPEN_SAMPLE_EVENT, { detail: id }));
}

export function Samples({ onRequest }: SamplesProps) {
  const [category, setCategory] = useState("الكل");
  const [active, setActive] = useState<ActiveSample | null>(null);
  const [zoom, setZoom] = useState(1);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const filtered =
    category === "الكل" ? SAMPLES : SAMPLES.filter((sample) => sample.category === category);
  const visibleSamples = showAll ? filtered : filtered.slice(0, FIRST_SAMPLES);

  // Other parts of the page (hero, service cards) open a sample by its id.
  useEffect(() => {
    const open = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const sample = SAMPLES.find((item) => item.id === id);
      if (sample) openPreview(sample);
    };
    window.addEventListener(OPEN_SAMPLE_EVENT, open);
    return () => window.removeEventListener(OPEN_SAMPLE_EVENT, open);
  });

  useEffect(() => {
    if (!active) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(target.tagName))
      ) {
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActive((current) =>
          current
            ? { ...current, page: (current.page + 1) % current.sample.pages.length }
            : current,
        );
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setActive((current) =>
          current
            ? {
                ...current,
                page:
                  (current.page - 1 + current.sample.pages.length) % current.sample.pages.length,
              }
            : current,
        );
      } else if (event.key === "Home") {
        event.preventDefault();
        setActive((current) => (current ? { ...current, page: 0 } : current));
        setZoom(1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [active]);

  const openPreview = (sample: WorkSample) => {
    setActive({ sample, page: 0 });
    setZoom(1);
    setIsFullScreen(false);
    ttqTrack("ViewContent", {
      content_id: sample.id,
      content_name: sample.title,
      content_type: "product",
      value: 0,
    });
  };
  const requestSample = (sample?: WorkSample) => {
    ttqTrack("ClickButton", {
      content_id: sample?.id ?? "custom-work",
      content_name: sample?.title ?? "طلب عمل مخصص",
      value: 0,
    });
    onRequest(sample ? { type: sample.service, sample: sample.title } : { type: "خدمة أخرى" });
    setActive(null);
    setIsFullScreen(false);
  };
  const changePage = (direction: number) => {
    if (!active) return;
    setActive({
      ...active,
      page: (active.page + direction + active.sample.pages.length) % active.sample.pages.length,
    });
  };

  return (
    <div>
      <SampleFilters value={category} onChange={setCategory} />
      <div className="grid gap-4 lg:grid-cols-2">
        {visibleSamples.map((sample) => (
          <SampleCard
            key={sample.id}
            sample={sample}
            onPreview={openPreview}
            onRequest={requestSample}
          />
        ))}
      </div>
      {filtered.length > visibleSamples.length && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="mx-auto mt-4 flex min-h-12 w-full max-w-sm items-center justify-center gap-2 rounded-xl border border-primary bg-card px-5 py-3 font-bold text-primary hover:bg-primary/5"
        >
          عرض كل النماذج ({filtered.length})
        </button>
      )}
      <SampleNotice onRequest={requestSample} />
      <SampleViewer
        active={active}
        zoom={zoom}
        isFullScreen={isFullScreen}
        actions={{
          close: () => {
            setActive(null);
            setZoom(1);
            setIsFullScreen(false);
          },
          zoomIn: () => setZoom((value) => Math.min(Number((value + 0.1).toFixed(1)), 1.6)),
          zoomOut: () => setZoom((value) => Math.max(Number((value - 0.1).toFixed(1)), 0.8)),
          toggleFullScreen: () => setIsFullScreen((value) => !value),
          reset: () => {
            if (active) setActive({ ...active, page: 0 });
            setZoom(1);
            setIsFullScreen(false);
          },
          previous: () => changePage(-1),
          next: () => changePage(1),
          selectPage: (page) => {
            setActive((current) => (current ? { ...current, page } : current));
          },
          request: requestSample,
        }}
      />
    </div>
  );
}
