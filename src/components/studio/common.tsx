import type { ReactNode } from "react";
import { ttqTrack } from "@/lib/nivay";
import { afterCode, sar, storeUrl, waUrl, type Service } from "@/lib/studio";
import { useOffer } from "@/components/nivay/Offer";

export function WaIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.2-1.36A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.08.8.82-3-.2-.31a8.2 8.2 0 1 1 6.96 3.84Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.17.25-.64.8-.78.96-.14.17-.29.19-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.31c-.23.25-.86.84-.86 2.04s.88 2.37 1 2.53c.13.17 1.74 2.65 4.2 3.72.59.25 1.05.4 1.4.52.6.19 1.13.16 1.56.1.47-.07 1.46-.6 1.66-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

export function trackWa(place: string) {
  ttqTrack("Contact", { content_name: `whatsapp_${place}` });
}

export function trackStore(utm: string, price = 0) {
  ttqTrack("ClickButton", {
    content_type: "product",
    content_name: `store_${utm}`,
    value: price,
  });
}

export const WA_CHOOSE_EVENT = "nivay:wa-choose";
export type WaChoice = { text: string; place: string };

/**
 * WhatsApp link with a ready message. With `number` it opens that line directly; without it,
 * a tap offers both lines (the href stays on the first line for when scripts are off).
 */
export function WaLink({
  text,
  place,
  className,
  children,
  number,
  label,
}: {
  text: string;
  place: string;
  className: string;
  children: ReactNode;
  number?: string;
  label?: string;
}) {
  return (
    <a
      href={waUrl(text, number)}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      data-wa={place}
      onClick={(event) => {
        if (number) {
          trackWa(place);
          return;
        }
        event.preventDefault();
        window.dispatchEvent(
          new CustomEvent<WaChoice>(WA_CHOOSE_EVENT, { detail: { text, place } }),
        );
      }}
      className={className}
    >
      {children}
    </a>
  );
}

export function StoreLink({
  service,
  utm,
  className,
  children,
}: {
  service: Service;
  utm: string;
  className: string;
  children: ReactNode;
}) {
  const offer = useOffer();
  return (
    <a
      href={storeUrl(service.url, utm)}
      target="_blank"
      rel="noreferrer"
      data-store={utm}
      onClick={() => trackStore(utm, offer ? afterCode(service.price) : service.price)}
      className={className}
    >
      {children}
    </a>
  );
}

/** Old price struck through, new price large, with the «بعد الكود» badge while the offer runs. */
export function Price({ price, size = "lg" }: { price: number; size?: "lg" | "md" }) {
  const offer = useOffer();
  const big = size === "lg" ? "text-3xl" : "text-2xl";
  if (!offer) {
    return (
      <p className={`font-display font-bold text-foreground ${big}`}>
        {sar(price)} <span className="text-base">ر.س</span>
      </p>
    );
  }
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <s className="text-base text-muted-foreground" aria-label={`السعر قبل الخصم ${price} ريال`}>
        {sar(price)} ر.س
      </s>
      <span className={`font-display font-bold text-primary ${big} tabular-nums`}>
        {sar(afterCode(price))} <span className="text-base">ر.س</span>
      </span>
      <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
        بعد الكود
      </span>
    </div>
  );
}

export function SectionTitle({ children, sub }: { children: ReactNode; sub?: ReactNode }) {
  return (
    <div className="mb-5">
      <h2 className="font-display text-2xl font-bold text-foreground">{children}</h2>
      {sub && <p className="mt-1 text-sm leading-7 text-muted-foreground">{sub}</p>}
    </div>
  );
}

export const btnPrimary =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-center text-base font-bold text-primary-foreground shadow-sm transition active:scale-[.98] hover:bg-primary/90";
export const btnWa =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0f7a40] px-4 py-3 text-center text-base font-bold text-white shadow-sm transition active:scale-[.98] hover:bg-[#0b6635]";
export const btnOutline =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-primary/30 bg-card px-4 py-3 text-center text-base font-bold text-primary transition active:scale-[.98] hover:border-primary";
export const card = "rounded-3xl border bg-card p-5 shadow-sm";
