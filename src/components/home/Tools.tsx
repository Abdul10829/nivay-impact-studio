import { useRef, useState, type ReactNode } from "react";
import { product, type ProductKey } from "@/config/offers";
import { checkerResult, ELEMENTS } from "@/lib/checker";
import { FINDER, finderResult } from "@/lib/finder";
import { computeImpact, ttqTrack } from "@/lib/nivay";
import { ar } from "@/lib/season";
import { Buy, buyClass, linkClass, Price, SampleLink, useSite } from "./site";

const choice =
  "min-h-13 w-full rounded-2xl border-2 bg-card px-4 py-2.5 text-start text-lg font-bold transition-colors hover:border-primary active:border-primary";

/** The paid product that takes the tool's result further. */
function Next({ id, place, lead }: { id: ProductKey; place: string; lead: string }) {
  const item = product(id);
  return (
    <div className="mt-6 rounded-2xl bg-blush p-4">
      <p className="leading-7">{lead}</p>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <span>
          <b className="block text-lg leading-7">{item.name}</b>
          <Price item={item} />
        </span>
        <Buy item={item} place={place} className={`${buyClass} max-sm:w-full`}>
          اطلبه الحين
        </Buy>
      </div>
    </div>
  );
}

export function Quiz() {
  const [answers, setAnswers] = useState<string[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const go = (next: string[]) => {
    setAnswers(next);
    if (next.length === FINDER.length) ttqTrack("SubmitForm", { content_name: "quiz_complete" });
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));
  };
  const step = FINDER[answers.length];
  if (!step) {
    const { key, note } = finderResult(answers);
    const item = product(key);
    return (
      <div>
        <p className="font-bold text-primary">الأنسب لك</p>
        <h2 ref={heading} tabIndex={-1} className="text-2xl outline-none">
          {item.name}
        </h2>
        <p className="mb-3 text-muted-foreground">{item.line}</p>
        <Price item={item} big />
        {item.delivery ? <p className="mt-2">التسليم: {item.delivery}</p> : null}
        {note ? <p className="mt-2 font-bold">{note}</p> : null}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Buy item={item} place="quiz_result">
            اطلبه الحين
          </Buy>
          {item.sample ? (
            <SampleLink
              slug={item.sample}
              className="inline-flex min-h-13 items-center justify-center rounded-2xl border-2 border-primary/40 text-lg font-bold"
            >
              شوف نموذج
            </SampleLink>
          ) : null}
        </div>
        <button type="button" onClick={() => go([])} className={`${linkClass} mt-2`}>
          أعد الاختبار
        </button>
      </div>
    );
  }
  return (
    <div>
      <p className="text-muted-foreground">
        سؤال {ar(answers.length + 1)} من {ar(FINDER.length)}
      </p>
      <h2 ref={heading} tabIndex={-1} className="mb-4 text-2xl outline-none">
        {step.q}
      </h2>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {step.options.map((option) => (
          <button
            key={option.v}
            type="button"
            onClick={() => go([...answers, option.v])}
            className={choice}
          >
            {option.label}
          </button>
        ))}
      </div>
      {answers.length > 0 ? (
        <button
          type="button"
          onClick={() => go(answers.slice(0, -1))}
          className={`${linkClass} mt-2`}
        >
          السؤال السابق
        </button>
      ) : null}
    </div>
  );
}

function Slider({
  label,
  value,
  max,
  min = 0,
  onChange,
}: {
  label: string;
  value: number;
  max: number;
  min?: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex justify-between gap-3 text-lg">
        {label} <b className="tabular-nums">{ar(value)}</b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-11 w-full accent-primary"
      />
    </label>
  );
}

export function ImpactSimulator() {
  const [pre, setPre] = useState(55);
  const [post, setPost] = useState(78);
  const { gain, level } = computeImpact(pre, post);
  return (
    <div>
      <Slider label="متوسط القبلي من ١٠٠" value={pre} max={100} onChange={setPre} />
      <Slider label="متوسط البعدي من ١٠٠" value={post} max={100} onChange={setPost} />
      <p aria-live="polite" className="mt-3 text-xl font-bold leading-9">
        {gain > 0
          ? `تحسّن ${ar(gain)} نقطة مئوية، ومستوى الأثر ${level}.`
          : gain === 0
            ? "ما تغيّر المتوسط. ابدأ بخطة علاجية لأضعف مهارة."
            : `نزل المتوسط ${ar(-gain)} نقطة. ابدأ بخطة علاجية لأضعف مهارة.`}
      </p>
      <p className="text-muted-foreground">
        المستوى محسوب بالكسب المعدّل: التحسّن مقسومًا على أقصى تحسّن ممكن.
      </p>
      <Next id="impact" place="tool_impact" lead="تبي هالأرقام في تقرير مرتب من نتائج طلابك؟" />
    </div>
  );
}

export function Checklist() {
  const [checked, setChecked] = useState<ReadonlySet<string>>(new Set());
  const { percent, message } = checkerResult(checked);
  return (
    <div>
      <p className="mb-2 text-muted-foreground">علّم كل عنصر عندك له شاهد.</p>
      <div className="grid gap-x-6 sm:grid-cols-2">
        {ELEMENTS.map((element) => (
          <label key={element.id} className="flex min-h-12 items-center gap-3 text-lg">
            <input
              type="checkbox"
              checked={checked.has(element.id)}
              onChange={() => {
                const next = new Set(checked);
                if (!next.delete(element.id)) next.add(element.id);
                setChecked(next);
              }}
              className="size-6 shrink-0 accent-primary"
            />
            {element.name}
          </label>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 text-xl font-bold leading-9">
        جاهزية ملفك {ar(percent)}٪. {message}
      </p>
      <Next
        id="portfolio"
        place="tool_checklist"
        lead="نرتّب ونصمّم ملفك من شواهدك وبياناتك أنت."
      />
    </div>
  );
}

export function TimeSaver() {
  const [files, setFiles] = useState(4);
  const [hours, setHours] = useState(3);
  const { season } = useSite();
  return (
    <div>
      <Slider label="كم ملف أو تقرير عليك؟" value={files} min={1} max={12} onChange={setFiles} />
      <Slider label="كم ساعة ياخذ منك الواحد؟" value={hours} min={1} max={10} onChange={setHours} />
      <p aria-live="polite" className="mt-3 text-xl font-bold leading-9">
        هذي {ar(files * hours)} ساعة تنسيق. خلّها علينا.
      </p>
      <Next id={season.product} place="tool_time" lead="عرضنا الحالي:" />
    </div>
  );
}

export function ToolPanel({
  title,
  open,
  children,
}: {
  title: string;
  open?: boolean;
  children: ReactNode;
}) {
  return (
    <details open={open} className="rounded-3xl border bg-card px-5">
      <summary className="flex min-h-16 cursor-pointer items-center text-xl font-bold">
        {title}
      </summary>
      <div className="pb-6 pt-1">{children}</div>
    </details>
  );
}
