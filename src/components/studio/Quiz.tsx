import { useEffect, useState } from "react";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { ttqTrack } from "@/lib/nivay";
import { QUIZ, quizResult, serviceById, type QuizAnswers } from "@/lib/studio";
import { btnOutline, btnPrimary, btnWa, card, Price, StoreLink, WaIcon, WaLink } from "./common";

const KEY = "nivay-quiz-v1";

function load(): QuizAnswers | null {
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY) ?? "null");
    return Array.isArray(saved) && saved.length === 3 && saved.every((x) => typeof x === "string")
      ? (saved as QuizAnswers)
      : null;
  } catch {
    return null;
  }
}

export function Quiz() {
  const [answers, setAnswers] = useState<string[]>([]);
  const [done, setDone] = useState<QuizAnswers | null>(null);

  useEffect(() => setDone(load()), []);

  const pick = (value: string) => {
    const next = [...answers, value];
    if (next.length < 3) {
      setAnswers(next);
      return;
    }
    const final = next as QuizAnswers;
    setDone(final);
    setAnswers([]);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(final));
    } catch {
      /* private mode: the result still shows now */
    }
    ttqTrack("SubmitForm", { content_name: "quiz_complete" });
  };

  const restart = () => {
    setDone(null);
    setAnswers([]);
    try {
      window.localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
  };

  if (done) {
    const { service: id, nafesLine } = quizResult(done);
    const service = serviceById(id);
    return (
      <section id="quiz" aria-label="نتيجة الاختبار" className={`${card} scroll-mt-20`}>
        <p className="text-sm font-bold text-primary">الأنسب لك:</p>
        <h2 className="mt-1 font-display text-xl font-bold text-foreground">
          {service.emoji} {service.name}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">{service.line}</p>
        <div className="mt-3">
          <Price price={service.price} size="md" />
        </div>
        {nafesLine && (
          <p className="mt-3 rounded-xl bg-accent/60 px-3 py-2 text-sm font-semibold leading-6 text-foreground">
            {nafesLine}
          </p>
        )}
        <div className="mt-4 grid gap-2">
          <StoreLink service={service} utm="quiz_result" className={btnPrimary}>
            اطلبها من المتجر <ArrowLeft className="size-4" aria-hidden="true" />
          </StoreLink>
          <WaLink
            place="quiz_result"
            text={`السلام عليكم، سويت اختبار نيفاي وطلع لي ${service.name}، أبي أعرف أكثر`}
            className={btnWa}
          >
            <WaIcon /> اسألنا عنها واتساب
          </WaLink>
          <button type="button" onClick={restart} className={btnOutline}>
            <RotateCcw className="size-4" aria-hidden="true" /> أعد الاختبار
          </button>
        </div>
      </section>
    );
  }

  const step = answers.length;
  const current = QUIZ[step]!;
  return (
    <section id="quiz" aria-label="اختبار وش تحتاج" className={`${card} scroll-mt-20`}>
      <h2 className="font-display text-lg font-bold text-foreground">
        🧭 مو متأكد وش تحتاج؟ 3 أسئلة فقط
      </h2>
      <div className="mt-3 flex items-center gap-3">
        <div
          className="h-2 flex-1 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={3}
          aria-valuenow={step + 1}
          aria-label="تقدم الاختبار"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${((step + 1) / 3) * 100}%` }}
          />
        </div>
        <span className="text-sm font-bold tabular-nums text-muted-foreground" dir="ltr">
          {step + 1} / 3
        </span>
      </div>
      <div
        key={step}
        className="mt-4 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-left-6 motion-safe:duration-300"
      >
        <p className="font-bold text-foreground" id={`quiz-q-${step}`}>
          {current.q}
        </p>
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
      </div>
    </section>
  );
}
