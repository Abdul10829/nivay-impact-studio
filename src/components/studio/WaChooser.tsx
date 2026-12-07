import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { localNumber, WA_LINES, waUrl } from "@/lib/studio";
import { trackWa, WA_CHOOSE_EVENT, WaIcon, type WaChoice as Choice } from "./common";

/** Bottom sheet that offers both WhatsApp numbers for the same ready message. */
export function WaChooser() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const firstRef = useRef<HTMLAnchorElement>(null);
  const openerRef = useRef<Element | null>(null);

  useEffect(() => {
    const onOpen = (event: Event) => {
      openerRef.current = document.activeElement;
      setChoice((event as CustomEvent<Choice>).detail);
    };
    window.addEventListener(WA_CHOOSE_EVENT, onOpen);
    return () => window.removeEventListener(WA_CHOOSE_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!choice) return;
    firstRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setChoice(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      (openerRef.current as HTMLElement | null)?.focus?.();
    };
  }, [choice]);

  if (!choice) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <button
        type="button"
        aria-label="إغلاق"
        tabIndex={-1}
        onClick={() => setChoice(null)}
        className="absolute inset-0 bg-black/45"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="wa-chooser-title"
        className="relative w-full max-w-xl rounded-t-3xl bg-background px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-5 shadow-2xl motion-safe:animate-in motion-safe:slide-in-from-bottom-4"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 id="wa-chooser-title" className="font-display text-lg font-bold text-foreground">
            تواصل معنا على واتساب
          </h2>
          <button
            type="button"
            onClick={() => setChoice(null)}
            aria-label="إغلاق"
            className="grid size-10 place-items-center rounded-full text-muted-foreground hover:bg-muted"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">اختر أي رقم، ورسالتك جاهزة.</p>
        <div className="mt-4 grid gap-2">
          {WA_LINES.map((line, i) => (
            <a
              key={line.number}
              ref={i === 0 ? firstRef : undefined}
              href={waUrl(choice.text, line.number)}
              target="_blank"
              rel="noreferrer"
              data-wa={`${choice.place}_${i + 1}`}
              onClick={() => {
                trackWa(`${choice.place}_${i + 1}`);
                setChoice(null);
              }}
              className="flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-[#0f7a40] px-4 text-white shadow-sm transition active:scale-[.98] hover:bg-[#0b6635]"
            >
              <span className="flex items-center gap-2 font-bold">
                <WaIcon /> {line.label}
              </span>
              <span dir="ltr" className="font-display text-lg font-bold tracking-wide">
                {localNumber(line.number)}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
