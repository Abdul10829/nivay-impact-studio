import { useEffect, useRef, useState } from "react";
import { ArrowLeft, CheckCircle2, RotateCcw } from "lucide-react";
import { ttqTrack } from "@/lib/nivay";
import { FINDER, finderResult, isFinderAnswers, type FinderAnswers } from "@/lib/deliverables";
import { ar } from "@/lib/studio";
import { btnPrimary, card, Price, StoreLink, WaIcon, WaLink } from "./common";

const KEY = "nivay-finder-v1";

function load(): FinderAnswers | null {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "null");
    return isFinderAnswers(saved) ? saved : null;
  } catch {
    return null;
  }
}

function save(answers: FinderAnswers | null) {
  try {
    if (answers) window.localStorage.setItem(KEY, JSON.stringify(answers));
    else window.localStorage.removeItem(KEY);
  } catch {
    /* Private mode: the result still shows now. */
  }
}

/** Three questions, one product, one order button. */
export function Quiz() {
  const [answers, setAnswers] = useState<string[]>([]);
  const [done, setDone] = useState<FinderAnswers | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => setDone(load()), []);
  // After a tap the pressed button is gone, so hand focus to the new heading.
  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
  }, [answers, done]);

  const pick = (value: string) => {
    moved.current = true;
    const next = [...answers, value];
    if (!isFinderAnswers(next)) {
      setAnswers(next);
      return;
    }
    setDone(next);
    setAnswers([]);
    save(next);
    ttqTrack("SubmitForm", { content_name: "quiz_complete" });
  };

  const restart = () => {
    moved.current = true;
    setDone(null);
    setAnswers([]);
    save(null);
  };

  if (done) {
    const { item, note } = finderResult(done);
    return (
      <div className={`${card} mx-auto max-w-2xl border-2 border-primary shadow-elegant`}>
        <p className="text-sm font-bold text-primary">الأنسب لك</p>
        <h3
          ref={heading}
          tabIndex={-1}
          className="mt-1 font-display text-xl font-bold leading-8 text-foreground outline-none"
        >
          {item.name}
        </h3>
        <div className="mt-2">
          <Price price={item.price} size="md" />
        </div>
        <ul className="mt-3 grid gap-1.5">
          {item.gets.map((line) => (
            <li key={line} className="flex gap-2 text-sm leading-7 text-foreground">
              <CheckCircle2 className="mt-1.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              {line}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm font-semibold leading-7 text-muted-foreground">
          التسليم: {item.delivery}
        </p>
        {note && (
          <p className="mt-3 rounded-xl bg-accent/60 px-3 py-2 text-sm font-semibold leading-7 text-foreground">
            {note}
          </p>
        )}
        <StoreLink service={item} utm="quiz_result" className={`${btnPrimary} mt-4`}>
          اطلبه الحين <ArrowLeft className="size-4" aria-hidden="true" />
        </StoreLink>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4">
          <button
            type="button"
            onClick={restart}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary"
          >
            <RotateCcw className="size-4" aria-hidden="true" /> أعد الاختبار
          </button>
          <WaLink
            place="quiz_result"
            text={`السلام عليكم، طلع لي في الاختبار: ${item.name}. عندي سؤال قبل ما أطلب`}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#0f7a40]"
          >
            <WaIcon className="size-4" /> عندي سؤال
          </WaLink>
        </div>
      </div>
    );
  }

  const step = answers.length;
  const current = FINDER[step]!;
  return (
    <div className={`${card} mx-auto max-w-2xl`}>
      <div className="flex items-center gap-3">
        <div
          className="h-2 flex-1 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={FINDER.length}
          aria-valuenow={step + 1}
          aria-label="تقدم الاختبار"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${((step + 1) / FINDER.length) * 100}%` }}
          />
        </div>
        <span className="text-sm font-bold tabular-nums text-muted-foreground">
          {ar(step + 1)} من {ar(FINDER.length)}
        </span>
      </div>
      <div
        key={step}
        className="mt-4 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-left-6 motion-safe:duration-300"
      >
        <h3
          ref={heading}
          tabIndex={-1}
          id={`quiz-q-${step}`}
          className="font-display text-lg font-bold text-foreground outline-none"
        >
          {current.q}
        </h3>
        <div className="mt-3 grid gap-2" role="group" aria-labelledby={`quiz-q-${step}`}>
          {current.options.map((option) => (
            <button
              key={option.v}
              type="button"
              onClick={() => pick(option.v)}
              className="min-h-12 rounded-xl border-2 border-border bg-background px-4 py-3 text-right font-semibold text-foreground transition hover:border-primary active:scale-[.98] active:border-primary"
            >
              {option.label}
            </button>
          ))}
        </div>
        {step > 0 && (
          <button
            type="button"
            onClick={() => {
              moved.current = true;
              setAnswers(answers.slice(0, -1));
            }}
            className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-primary"
          >
            رجوع للسؤال السابق
          </button>
        )}
      </div>
    </div>
  );
}
