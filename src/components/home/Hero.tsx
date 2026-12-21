import { useEffect, useState } from "react";
import { HERO_PAGES, priceLine, product, SALLA_RATING } from "@/config/offers";
import { ar, countdownTo, daysWord, timeLeft, today } from "@/lib/season";
import { Buy, Price, SampleLink, StoreHome, useSite } from "./site";

/** Thin top strip: the season's offer with its countdown. */
export function TopStrip() {
  const { now, season, offer } = useSite();
  const ends = countdownTo(season);
  return (
    <div className="flex min-h-11 flex-wrap items-center justify-center gap-x-2 bg-royal px-2 py-1.5 text-center text-base leading-7 text-primary-foreground">
      <b>{priceLine(offer)}</b>
      {ends ? <Countdown to={ends} /> : null}
    </div>
  );
}

function Countdown({ to }: { to: string }) {
  const { now } = useSite();
  const [tick, setTick] = useState(now);
  useEffect(() => {
    setTick(today());
    const id = setInterval(() => setTick(today()), 1000);
    return () => clearInterval(id);
  }, []);
  const left = timeLeft(tick, to);
  if (!left) return null;
  const two = (n: number) => ar(String(n).padStart(2, "0"));
  return (
    <span role="timer" aria-live="off" className="tabular-nums">
      <span className="max-[389px]:sr-only">باقي </span>
      {left.days > 0 ? `${daysWord(left.days)} و` : ""}
      <span dir="ltr" className="inline-block min-w-[4.6em] text-center">
        {two(left.hours)}:{two(left.minutes)}:{two(left.seconds)}
      </span>
    </span>
  );
}

export function Hero() {
  const { season, offer } = useSite();
  return (
    <header className="bg-hero px-4 pb-8 sm:pb-14">
      <div className="mx-auto flex min-h-12 max-w-5xl items-center justify-between">
        <span className="text-xl font-bold text-primary">نيفاي ستوديو</span>
        <StoreHome className="inline-flex min-h-11 items-center font-bold">المتجر</StoreHome>
      </div>
      <div className="mx-auto grid max-w-5xl gap-x-12 sm:mt-6 sm:grid-cols-[1.2fr_.8fr] sm:items-center">
        <div className="sm:col-start-1">
          <h1 className="text-[1.8rem] leading-[1.3] sm:text-5xl">{season.headline}</h1>
          <p className="mt-2 leading-7 text-muted-foreground sm:text-lg">
            للمعلم والمعلمة · من بيانات فصلك · بدون أسماء طلاب
          </p>
        </div>
        <div className="mt-4 grid grid-cols-[132px_1fr] items-center gap-4 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:mt-0 sm:block">
          <Phone />
          <div className="sm:hidden">
            <OfferText />
          </div>
        </div>
        <div className="mt-4 sm:col-start-1 sm:mt-8 sm:max-w-md">
          <div className="mb-5 hidden sm:block">
            <OfferText />
          </div>
          <Buy item={offer} place="hero" className={`${HERO_BUTTON} w-full`}>
            {season.cta}
          </Buy>
          <SampleLink
            slug={offer.sample ?? "impact"}
            className="mx-auto flex min-h-11 w-fit items-center px-4 font-bold text-secondary underline decoration-2 decoration-sky-blue/50 underline-offset-8"
          >
            شوف نموذج
          </SampleLink>
          <p className="text-center leading-7 text-muted-foreground sm:text-start">
            {season.promise}
          </p>
          {SALLA_RATING ? (
            <p className="mt-2 text-center font-bold leading-7 sm:text-start">
              <span aria-hidden="true" className="text-primary">★★★★★</span>{" "}
              {ar(SALLA_RATING.average)} من ٥ · {ar(SALLA_RATING.count)} تقييمًا في سلة
            </p>
          ) : null}
          {offer.id !== product("portfolio").id ? (
            <Buy
              item={product("portfolio")}
              place="hero_upsell"
              className="mx-auto mt-3 flex min-h-11 w-fit items-center rounded-xl bg-card/70 px-4 text-center font-bold text-primary underline decoration-2 underline-offset-8 sm:mx-0"
            >
              تبي ملف إنجاز؟ نرتّبه باسمك بـ{ar(product("portfolio").price)} ر.س
            </Buy>
          ) : null}
        </div>
      </div>
      <div id="hero-end" aria-hidden="true" />
    </header>
  );
}

const HERO_BUTTON =
  "inline-flex min-h-14 items-center justify-center rounded-2xl bg-primary px-6 text-xl font-bold text-primary-foreground transition-colors hover:bg-primary/90 active:bg-primary/85";

function OfferText() {
  const { season, offer } = useSite();
  return (
    <>
      <p className="text-lg font-bold leading-7">{offer.name}</p>
      <p className="mb-3 mt-1 leading-7 text-muted-foreground">{offer.line}</p>
      {offer.extra ? <p className="-mt-2 mb-3 font-bold leading-7">{offer.extra}</p> : null}
      <Price item={offer} big />
      {season.countdownLabel ? (
        <p className="mt-2 font-bold leading-7 text-primary">{season.countdownLabel}</p>
      ) : null}
    </>
  );
}

function Phone() {
  const { offer } = useSite();
  const { pages, alt } = HERO_PAGES[offer.sample ?? ""] ?? HERO_PAGES["default"]!;
  return (
    <div className="mx-auto aspect-[9/17.5] w-full max-w-[132px] overflow-hidden rounded-[1.4rem] border-[5px] border-navy-deep bg-card shadow-elegant sm:max-w-[250px] sm:rounded-[2.4rem] sm:border-8">
      <img
        src={`/samples/${pages[0]}-264.webp`}
        srcSet={`/samples/${pages[0]}-264.webp 264w, /samples/${pages[0]}-800.webp 800w`}
        sizes="(min-width:640px) 236px, 122px"
        width={400}
        height={566}
        alt={alt}
        className="h-auto w-full"
      />
      <img
        src={`/samples/${pages[1]}-264.webp`}
        srcSet={`/samples/${pages[1]}-264.webp 264w, /samples/${pages[1]}-800.webp 800w`}
        sizes="(min-width:640px) 236px, 122px"
        loading="lazy"
        width={400}
        height={566}
        alt=""
        className="h-auto w-full border-t-2"
      />
    </div>
  );
}
