import { useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { ttqTrack } from "@/lib/nivay";
import { checkerResult, ELEMENTS, improvement, SERVICES } from "@/lib/studio";
import { btnPrimary, btnWa, card, StoreLink, WaIcon, WaLink } from "./common";

export function Checker() {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [expanded, setExpanded] = useState(false);
  const used = useRef(false);
  const { percent, missing, message } = checkerResult(checked);
  const visible = expanded ? ELEMENTS : ELEMENTS.slice(0, 5);

  const toggle = (id: string) => {
    if (!used.current) {
      used.current = true;
      ttqTrack("ClickButton", { content_name: "checker_use" });
    }
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const waText =
    missing.length === 0
      ? `السلام عليكم، سويت فاحص جاهزية الملف وطلع ملفي مكتمل 100٪، أبيه مرتب بالباركود`
      : `السلام عليكم، سويت فاحص جاهزية الملف وطلعت نسبتي ${percent}٪، والناقص: ${missing
          .map((e) => e.name)
          .join("، ")}`;

  return (
    <section className={card} aria-labelledby="checker-title">
      <h3 id="checker-title" className="font-display text-lg font-bold text-foreground">
        ✅ فاحص جاهزية ملفك
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">علّم على الموجود عندك من العناصر الـ11</p>

      <div className="mt-3 flex items-center gap-3">
        <div
          className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-label="نسبة جاهزية الملف"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${percent}%` }}
          />
        </div>
        <span className="w-12 text-left font-display font-bold tabular-nums text-primary">
          {percent}٪
        </span>
      </div>

      <ul className="mt-3 space-y-1.5">
        {visible.map((element) => (
          <li key={element.id}>
            <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-2 py-1.5 hover:bg-muted/60">
              <input
                type="checkbox"
                checked={checked.has(element.id)}
                onChange={() => toggle(element.id)}
                className="size-5 shrink-0 accent-[var(--primary)]"
              />
              <span className="flex-1 text-sm font-semibold leading-6 text-foreground">
                {element.name}
              </span>
              <span className="text-xs text-muted-foreground">{element.w}٪</span>
            </label>
          </li>
        ))}
      </ul>
      {!expanded && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="mt-1 min-h-10 text-sm font-bold text-primary"
        >
          + 6 عناصر أخرى
        </button>
      )}

      <p
        className="mt-3 rounded-xl bg-accent/60 px-3 py-2.5 text-sm font-semibold leading-7 text-foreground"
        aria-live="polite"
      >
        {message}
      </p>
      <div className="mt-3 grid gap-2">
        <StoreLink service={SERVICES.portfolio} utm="checker" className={btnPrimary}>
          كمّله لي <ArrowLeft className="size-4" aria-hidden="true" />
        </StoreLink>
        <WaLink place="checker" text={waText} className={btnWa}>
          <WaIcon /> أرسل النتيجة واتساب
        </WaLink>
      </div>
    </section>
  );
}

function parse(value: string) {
  const normalized = value
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace("٫", ".");
  const n = Number.parseFloat(normalized);
  return Number.isFinite(n) && n >= 0 && n <= 100 ? n : null;
}

export function Simulator() {
  const [pre, setPre] = useState("");
  const [post, setPost] = useState("");
  const used = useRef(false);
  const a = parse(pre);
  const b = parse(post);
  const pct = a !== null && b !== null ? improvement(a, b) : null;

  const onInput = (setter: (v: string) => void) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setter(event.target.value);
    if (!used.current) {
      used.current = true;
      ttqTrack("ClickButton", { content_name: "simulator_use" });
    }
  };

  const field =
    "mt-1 min-h-12 w-full rounded-xl border-2 border-border bg-background px-3 text-center font-display text-xl font-bold tabular-nums focus:border-primary focus:outline-none";
  const max = Math.max(a ?? 0, b ?? 0, 1);
  const waText =
    pct === null
      ? "السلام عليكم، عندي سؤال عن تقرير قياس الأثر"
      : `السلام عليكم، جربت محاكي قياس الأثر: القبلي ${a} والبعدي ${b} ونسبة التحسن ${pct}٪، أبي أحوله لتقرير`;

  return (
    <section className={card} aria-labelledby="sim-title">
      <h3 id="sim-title" className="font-display text-lg font-bold text-foreground">
        📈 محاكي قياس الأثر
      </h3>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <label className="text-sm font-bold text-foreground">
          متوسط القبلي
          <input
            inputMode="decimal"
            placeholder="مثلًا 55"
            value={pre}
            onChange={onInput(setPre)}
            className={field}
          />
        </label>
        <label className="text-sm font-bold text-foreground">
          متوسط البعدي
          <input
            inputMode="decimal"
            placeholder="مثلًا 72"
            value={post}
            onChange={onInput(setPost)}
            className={field}
          />
        </label>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">من 100</p>

      {pct !== null && a !== null && b !== null ? (
        <div className="mt-3" aria-live="polite">
          <div className="flex h-28 items-end justify-center gap-6" aria-hidden="true">
            {[
              ["قبلي", a, "bg-muted-foreground/40"],
              ["بعدي", b, "bg-primary"],
            ].map(([label, value, color]) => (
              <div key={label as string} className="flex w-16 flex-col items-center gap-1">
                <span className="text-xs font-bold tabular-nums">{value as number}</span>
                <div
                  className={`w-full rounded-t-lg ${color as string} transition-[height] duration-300 motion-reduce:transition-none`}
                  style={{ height: `${Math.max(4, ((value as number) / max) * 88)}px` }}
                />
                <span className="text-xs text-muted-foreground">{label as string}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-center font-display text-2xl font-bold tabular-nums text-foreground">
            نسبة التحسن{" "}
            <bdi dir="ltr">
              {pct > 0 ? "+" : ""}
              {pct}٪
            </bdi>
          </p>
          <p className="mt-2 rounded-xl bg-accent/60 px-3 py-2.5 text-sm font-semibold leading-7 text-foreground">
            {pct > 0
              ? "هذا شاهد قوي لعنصر «تحسين نتائج المتعلمين»"
              : "طبيعي، وهنا تجي الخطة العلاجية. نساعدك فيها"}
          </p>
        </div>
      ) : (
        (pre || post) && (
          <p className="mt-3 text-sm text-muted-foreground">
            اكتب رقمين من 0 إلى 100، والقبلي أكبر من صفر.
          </p>
        )
      )}

      <div className="mt-3 grid gap-2">
        <StoreLink service={SERVICES.impact} utm="simulator" className={btnPrimary}>
          حوّله لتقرير <ArrowLeft className="size-4" aria-hidden="true" />
        </StoreLink>
        <WaLink place="simulator" text={waText} className={btnWa}>
          <WaIcon /> اسأل واتساب
        </WaLink>
      </div>
    </section>
  );
}
