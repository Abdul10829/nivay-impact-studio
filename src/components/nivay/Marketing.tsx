import { useState } from "react";
import { Copy, Check, Share2 } from "lucide-react";
import { TIKTOK_CODE, ttqTrack, STUDIO_URL } from "@/lib/nivay";
import { useOffer } from "./Offer";

/** Tap-to-copy discount code chip. */
export function CopyCode({ className = "" }: { className?: string }) {
  const offer = useOffer();
  const [done, setDone] = useState(false);
  if (!offer) return null;
  const copy = async () => {
    try { await navigator.clipboard.writeText(TIKTOK_CODE); } catch { /* old browsers: the code is still visible */ }
    setDone(true); ttqTrack("ClickButton", { content_name: "نسخ كود الخصم" });
    setTimeout(() => setDone(false), 2200);
  };
  return (
    <button type="button" data-snd="copy" onClick={copy} className={`inline-flex items-center gap-2 rounded-full border border-dashed border-secondary/60 bg-card/80 px-4 py-1.5 text-sm font-bold text-secondary shadow-sm backdrop-blur transition active:scale-95 ${className}`} aria-live="polite">
      {done ? <Check className="size-4" /> : <Copy className="size-4" />}
      {done ? "تم النسخ ✓ استخدمه عند الدفع" : <>خصم 20٪ بكود <span dir="ltr" className="tracking-wider">{TIKTOK_CODE}</span> · اضغط للنسخ</>}
    </button>
  );
}

/** Share the page with a colleague on WhatsApp (teachers share in school groups). */
export function ShareWithColleague({ text, content = "page", className = "" }: { text: string; content?: string; className?: string }) {
  const url = `${STUDIO_URL}/?utm_source=whatsapp&utm_medium=share&utm_content=${content}`;
  const href = `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`;
  return (
    <a onClick={() => ttqTrack("ClickButton", { content_name: `مشاركة ${content}` })} href={href} target="_blank" rel="noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-primary/40 bg-card px-5 py-3 text-sm font-bold text-primary transition hover:border-primary ${className}`}>
      <Share2 className="size-4" /> أرسلها لزميلتك أو زميلك في قروب المدرسة
    </a>
  );
}
