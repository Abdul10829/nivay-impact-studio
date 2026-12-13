import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { TIKTOK_CODE, ttqTrack } from "@/lib/nivay";
import { timeLeft } from "@/lib/studio";
import { useOffer } from "@/components/nivay/Offer";
import { WaIcon, WaLink } from "./common";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-xl items-center justify-between gap-3 px-4 py-2.5">
        <a href="#top" className="flex min-w-0 items-center gap-2.5" aria-label="نيفاي ستوديو">
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-2xl bg-royal font-display text-xl font-bold text-primary-foreground shadow-sm"
          >
            ن
          </span>
          <span className="min-w-0 leading-tight">
            <b className="block font-display text-base text-foreground">نيفاي ستوديو</b>
            <span className="block truncate text-xs text-muted-foreground">
              خدمات وأدوات للمعلمين والمعلمات
            </span>
          </span>
        </a>
        <WaLink
          place="header"
          text="السلام عليكم، جيت من تيك توك وعندي سؤال عن خدماتكم"
          className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#0f7a40] px-3.5 py-2 text-sm font-bold text-white"
        >
          <WaIcon className="size-4" /> واتساب
        </WaLink>
      </div>
    </header>
  );
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export function CodeBar() {
  const offer = useOffer();
  const [state, setState] = useState<"idle" | "done" | "manual">("idle");
  const codeRef = useRef<HTMLSpanElement>(null);
  if (!offer) return null;

  const onCopy = async () => {
    const ok = await copyText(TIKTOK_CODE);
    ttqTrack("ClickButton", { content_name: "copy_code" });
    if (ok) {
      try {
        navigator.vibrate?.(30);
      } catch {
        /* not supported */
      }
      setState("done");
      setTimeout(() => setState("idle"), 2000);
    } else {
      // Inside some in-app browsers copying is blocked: select the code so it can be held and copied.
      const node = codeRef.current;
      if (node) {
        const range = document.createRange();
        range.selectNodeContents(node);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
      setState("manual");
    }
  };

  return (
    <section aria-label="كود الخصم" className="mx-auto max-w-xl px-4 pt-4">
      <div className="flex items-center gap-3 rounded-2xl border-2 border-dashed border-primary/40 bg-blush px-4 py-3">
        <div className="min-w-0 flex-1">
          <p className="font-bold leading-7 text-foreground">
            خصم 20٪ لزوار تيك توك ·{" "}
            <span
              ref={codeRef}
              dir="ltr"
              className="select-all font-display tracking-wider text-primary"
            >
              {TIKTOK_CODE}
            </span>
          </p>
          <p className="text-xs text-muted-foreground" aria-live="polite">
            {state === "manual" ? "اضغط مطولًا على الكود وانسخه" : "استخدمه عند الدفع في المتجر"}
          </p>
        </div>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition active:scale-95"
        >
          {state === "done" ? (
            <>
              <Check className="size-4" aria-hidden="true" /> تم النسخ
            </>
          ) : (
            <>
              <Copy className="size-4" aria-hidden="true" /> نسخ
            </>
          )}
        </button>
      </div>
    </section>
  );
}

function Box({ value, label }: { value: number | null; label: string }) {
  return (
    <div className="flex-1 rounded-2xl bg-card py-2.5 text-center shadow-sm ring-1 ring-border">
      <span className="block font-display text-3xl font-bold tabular-nums text-foreground">
        {value === null ? "--" : value}
      </span>
      <span className="text-xs font-semibold text-muted-foreground">{label}</span>
    </div>
  );
}

export function SemesterCountdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    let interval: ReturnType<typeof setInterval> | undefined;
    // Align ticks to the start of each minute so the minutes box changes on time.
    const first = setTimeout(
      () => {
        setNow(Date.now());
        interval = setInterval(() => setNow(Date.now()), 60_000);
      },
      60_000 - (Date.now() % 60_000) + 50,
    );
    return () => {
      clearTimeout(first);
      if (interval) clearInterval(interval);
    };
  }, []);

  const left = now === null ? undefined : timeLeft(now);
  if (left === null) {
    return (
      <section className="mx-auto max-w-xl px-4 pt-4">
        <p className="rounded-2xl bg-royal px-4 py-4 text-center font-bold leading-7 text-primary-foreground">
          الفصل الثاني بدأ، جهّز ملفك قبل التقييم الذاتي
        </p>
      </section>
    );
  }
  return (
    <section aria-label="العد التنازلي لبداية الفصل الثاني" className="mx-auto max-w-xl px-4 pt-4">
      <div className="rounded-3xl bg-accent/60 p-4">
        <p className="text-center font-bold text-foreground">⏳ باقي على بداية الفصل الثاني</p>
        <p className="text-center text-sm text-muted-foreground">الأحد 17 يناير</p>
        <div className="mt-3 flex gap-2" aria-live="off">
          <Box value={left?.days ?? null} label="يوم" />
          <Box value={left?.hours ?? null} label="ساعة" />
          <Box value={left?.minutes ?? null} label="دقيقة" />
        </div>
      </div>
    </section>
  );
}

export function Headline() {
  return (
    <div className="mx-auto max-w-xl px-4 pb-2 pt-7 text-center">
      <h1 className="font-display text-[2rem] font-bold leading-tight text-foreground">
        جهّز ملفك قبل التقييم
      </h1>
      <p className="mt-2 text-base text-muted-foreground">اختر الخدمة، وكمّل طلبك في متجر نيفاي.</p>
      <div className="mt-4 grid grid-cols-3 gap-2 text-sm font-bold">
        <a
          href="#quiz"
          className="rounded-xl bg-card px-2 py-2.5 text-foreground shadow-sm ring-1 ring-border"
        >
          وش أحتاج؟
        </a>
        <a
          href="#samples"
          className="rounded-xl bg-card px-2 py-2.5 text-foreground shadow-sm ring-1 ring-border"
        >
          شوف النماذج
        </a>
        <a
          href="#services"
          className="rounded-xl bg-primary px-2 py-2.5 text-primary-foreground shadow-sm"
        >
          الأسعار
        </a>
      </div>
      <a
        href={ONE_HOME_TOP}
        target="_blank"
        rel="noreferrer"
        onClick={() => ttqTrack("ClickButton", { content_name: "store_headline_one" })}
        className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary underline underline-offset-4"
      >
        تطبيق <span dir="ltr">NIVAY ONE</span>: جرّبه مجانًا ←
      </a>
    </div>
  );
}

const ONE_HOME_TOP =
  "https://nivay.one/impact?try=1&utm_source=tiktok&utm_medium=bio&utm_campaign=evaluation&utm_content=headline_one";
