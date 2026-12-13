import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Product, Season } from "@/config/offers";
import { sampleUrl, storeHome, storeUrl, visitTags, waUrl, type Campaign } from "@/lib/links";
import { ttqTrack, visitCampaign } from "@/lib/nivay";
import { ar, seasonAt, seasonProduct, today } from "@/lib/season";

type Site = { now: number; season: Season; offer: Product; campaign: Campaign };
const Ctx = createContext<Site | null>(null);

/**
 * Starts from the time the server rendered (no hydration mismatch), then follows the visitor's
 * clock so the offer changes by itself, and puts the visit's tags on every store link.
 */
export function SiteProvider({
  initialNow,
  children,
}: {
  initialNow: number;
  children: ReactNode;
}) {
  const [now, setNow] = useState(initialNow);
  const [campaign, setCampaign] = useState<Campaign>({});
  useEffect(() => {
    setCampaign(visitCampaign());
    setNow(today());
    const id = setInterval(() => setNow(today()), 30_000);
    return () => clearInterval(id);
  }, []);
  const season = seasonAt(now);
  const value = useMemo(
    () => ({ now, season, offer: seasonProduct(season), campaign }),
    [now, season, campaign],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSite(): Site {
  const site = useContext(Ctx);
  if (!site) throw new Error("useSite needs SiteProvider");
  return site;
}

export const buyClass =
  "inline-flex min-h-13 items-center justify-center rounded-2xl bg-primary px-5 py-3 text-center text-lg font-bold text-primary-foreground transition-colors hover:bg-primary/90 active:bg-primary/85";
export const linkClass =
  "inline-flex min-h-11 items-center font-bold text-secondary underline decoration-2 decoration-sky-blue/50 underline-offset-8";

/** Every purchase button: opens the product in Salla and reports product + source. */
export function Buy({
  item,
  place,
  className = buyClass,
  children,
}: {
  item: Product;
  place: string;
  className?: string;
  children: ReactNode;
}) {
  const { campaign, season } = useSite();
  return (
    <a
      href={storeUrl(item.id, campaign, season.id, place)}
      data-buy={item.id}
      onClick={() =>
        ttqTrack("ClickButton", {
          content_type: "product",
          content_id: String(item.id),
          content_name: item.name,
          description: `${place} | ${visitTags(campaign, season.id).utm_source}`,
          value: item.price,
        })
      }
      className={className}
    >
      {children}
    </a>
  );
}

export function StoreHome({ className, children }: { className: string; children: ReactNode }) {
  const { campaign, season } = useSite();
  return (
    <a href={storeHome(campaign, season.id, "store_link")} className={className}>
      {children}
    </a>
  );
}

export function SampleLink({
  slug,
  label,
  className = linkClass,
  children,
}: {
  slug: string;
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  const { campaign, season } = useSite();
  return (
    <a href={sampleUrl(slug, campaign, season.id)} aria-label={label} className={className}>
      {children}
    </a>
  );
}

export function WhatsApp({
  text,
  place,
  label,
  className,
  children,
}: {
  text: string;
  place: string;
  label?: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <a
      href={waUrl(text)}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      onClick={() => ttqTrack("Contact", { content_name: `whatsapp_${place}` })}
      className={className}
    >
      {children}
    </a>
  );
}

export function WaIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.2-1.36A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.08.8.82-3-.2-.31a8.2 8.2 0 1 1 6.96 3.84Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.17.25-.64.8-.78.96-.14.17-.29.19-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.31c-.23.25-.86.84-.86 2.04s.88 2.37 1 2.53c.13.17 1.74 2.65 4.2 3.72.59.25 1.05.4 1.4.52.6.19 1.13.16 1.56.1.47-.07 1.46-.6 1.66-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

/** Price with the old one struck through when there is one. */
export function Price({ item, big }: { item: Product; big?: boolean }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-2.5">
      <span className={`font-bold tabular-nums ${big ? "text-5xl leading-none" : "text-2xl"}`}>
        {ar(item.price)}
        <span className={big ? "ms-1.5 text-xl" : "ms-1 text-base"}>ر.س</span>
      </span>
      {item.was ? (
        <span className={`text-muted-foreground ${big ? "text-xl" : "text-base"}`}>
          <span className="sr-only">السعر قبل </span>
          <s>{ar(item.was)}</s>
        </span>
      ) : null}
    </p>
  );
}

export function Section({
  id,
  title,
  lead,
  band,
  children,
}: {
  id?: string;
  title: string;
  lead?: string;
  band?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-16 px-4 py-11 sm:py-16 ${band ? "bg-sky-soft" : ""}`}>
      <div className="rise mx-auto max-w-5xl">
        <h2 className="text-2xl sm:text-3xl">{title}</h2>
        {lead ? <p className="mt-1.5 max-w-2xl text-muted-foreground">{lead}</p> : null}
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}
