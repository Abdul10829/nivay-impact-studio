import { useEffect, useState } from "react";
import { ArrowLeft, Copy, Check, Share2, Sparkles } from "lucide-react";
import { isTikTokVisitor, TIKTOK_CODE, ttqTrack, STUDIO_URL } from "@/lib/nivay";
import { useOffer } from "./Offer";

/** Tap-to-copy discount code chip. */
export function CopyCode({ className = "" }: { className?: string }) {
  const offer = useOffer();
  const [done, setDone] = useState(false);
  if (!offer) return null;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(TIKTOK_CODE);
    } catch {
      /* old browsers: the code is still visible */
    }
    setDone(true);
    ttqTrack("ClickButton", { content_name: "نسخ كود الخصم" });
    setTimeout(() => setDone(false), 2200);
  };
  return (
    <button
      type="button"
      data-snd="copy"
      onClick={copy}
      className={`inline-flex items-center gap-2 rounded-full border border-dashed border-secondary/60 bg-card/80 px-4 py-1.5 text-sm font-bold text-secondary shadow-sm backdrop-blur transition active:scale-95 ${className}`}
      aria-live="polite"
    >
      {done ? <Check className="size-4" /> : <Copy className="size-4" />}
      {done ? (
        "تم النسخ ✓ استخدمه عند الدفع"
      ) : (
        <>
          خصم 20٪ بكود{" "}
          <span dir="ltr" className="tracking-wider">
            {TIKTOK_CODE}
          </span>{" "}
          · اضغط للنسخ
        </>
      )}
    </button>
  );
}

/** Share the page with a colleague on WhatsApp (teachers share in school groups). */
export function ShareWithColleague({
  text,
  content = "page",
  className = "",
}: {
  text: string;
  content?: string;
  className?: string;
}) {
  const url = `${STUDIO_URL}/?utm_source=whatsapp&utm_medium=share&utm_content=${content}`;
  const href = `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`;
  return (
    <a
      onClick={() => ttqTrack("ClickButton", { content_name: `مشاركة ${content}` })}
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-primary/40 bg-card px-5 py-3 text-sm font-bold text-primary transition hover:border-primary ${className}`}
    >
      <Share2 className="size-4" /> أرسلها لزميلتك أو زميلك في قروب المدرسة
    </a>
  );
}

/** A focused bridge for visitors arriving from the creator's TikTok profile. */
export function TikTokLandingBanner() {
  const [fromTikTok, setFromTikTok] = useState(false);
  useEffect(() => setFromTikTok(isTikTokVisitor()), []);
  if (!fromTikTok) return null;

  return (
    <div className="mx-auto mb-6 max-w-6xl px-4">
      <div className="rounded-3xl border border-secondary/20 bg-gradient-to-l from-secondary/10 via-card to-primary/10 p-5 shadow-sm sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-secondary text-secondary-foreground">
            <Sparkles className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold text-secondary">أهلًا بك من TikTok</p>
            <h2 className="mt-1 font-display text-xl font-bold text-foreground">
              ابدئي من هنا، ثم اختاري ما يناسبك
            </h2>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              أداة مجانية للتجربة، أو خدمة جاهزة من متجر نيفاي مع خصم {TIKTOK_CODE} للمنتجات
              المؤهلة.
            </p>
          </div>
        </div>
        <div className="mt-4 grid shrink-0 gap-2 sm:mt-0 sm:min-w-56">
          <a
            href="#tools"
            onClick={() => ttqTrack("ClickButton", { content_name: "TikTok banner tool" })}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground"
          >
            جرّبي الأداة المجانية <ArrowLeft className="size-4" aria-hidden="true" />
          </a>
          <a
            href="https://nivay.store/?utm_source=tiktok&utm_medium=bio&utm_campaign=studio_page&utm_content=tiktok_banner"
            target="_blank"
            rel="noreferrer"
            onClick={() =>
              ttqTrack("ViewContent", { content_name: "TikTok banner store", value: 0 })
            }
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-secondary/40 bg-card px-4 py-3 text-sm font-bold text-foreground"
          >
            تصفحي المتجر <ArrowLeft className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
