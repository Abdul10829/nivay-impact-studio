import { useEffect, useRef } from "react";
import { type LIVE_HERO, product, SALLA_RATING } from "@/config/offers";
import { visitTags } from "@/lib/links";
import { ar } from "@/lib/season";
import { Buy, buyClass, linkClass, StoreHome, useSite } from "./site";

type Stage = { t: number; total: number; size: () => void; draw: () => void };
type LiveEngine = { DEMO: unknown; Stage: new (canvas: HTMLCanvasElement, data: unknown) => Stage };

/** First screen for «الأثر الحي»: the same moving class the buyer receives, with made-up scores. */
export function LiveHero({ hero }: { hero: NonNullable<typeof LIVE_HERO> }) {
  const { campaign, season } = useSite();
  const item = product(hero.product);
  const demo = `/live.html?${new URLSearchParams(visitTags(campaign, season.id))}`;
  return (
    <header className="bg-hero px-4 pb-8 sm:pb-14">
      <div className="mx-auto flex min-h-12 max-w-5xl items-center justify-between">
        <span className="text-xl font-bold text-primary">نيفاي ستوديو</span>
        <StoreHome className="inline-flex min-h-11 items-center font-bold">المتجر</StoreHome>
      </div>
      <div className="mx-auto grid max-w-5xl gap-x-12 gap-y-4 sm:mt-6 sm:grid-cols-2 sm:items-center">
        <div>
          <h1 className="text-[1.8rem] leading-[1.3] sm:text-5xl">{hero.headline}</h1>
          <p className="mt-2 text-lg leading-8 text-muted-foreground">{hero.line}</p>
        </div>
        <figure className="sm:col-start-2 sm:row-span-2 sm:row-start-1">
          <a href={demo} aria-label={hero.watch} className="block overflow-hidden rounded-2xl">
            <MovingClass />
          </a>
          <figcaption className="mt-1 text-center text-base text-muted-foreground">
            كل دائرة طالب أو طالبة. بيانات تجريبية.
          </figcaption>
        </figure>
        <div className="sm:max-w-md">
          <Buy item={item} place="hero_live" className={`${buyClass} min-h-14 w-full text-xl`}>
            {hero.cta}
          </Buy>
          <p className="text-center sm:text-start">
            <a href={demo} className={linkClass}>
              {hero.watch}
            </a>
          </p>
          <p className="text-center leading-7 text-muted-foreground sm:text-start">
            فصل واحد ومادة واحدة، بدون أسماء. تسليم {item.delivery} من اكتمال بياناتك.
          </p>
          {SALLA_RATING ? (
            <p className="mt-1 text-center font-bold leading-7 sm:text-start">
              <span aria-hidden="true" className="text-primary">★★★★★</span> متجر نيفاي{" "}
              {ar(SALLA_RATING.average)} من ٥ في سلة
            </p>
          ) : null}
        </div>
      </div>
      <div id="hero-end" aria-hidden="true" />
    </header>
  );
}

/** Draws with public/live/engine.js, the file the delivered page uses, and replays while visible. */
function MovingClass() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let stopped = false;
    let resize: ResizeObserver | undefined;
    const script = document.createElement("script");
    script.src = "/live/engine.js";
    script.async = true;
    script.onload = () => {
      const engine = (window as unknown as { Live?: LiveEngine }).Live;
      if (stopped || !engine) return;
      const stage = new engine.Stage(canvas, engine.DEMO);
      resize = new ResizeObserver(() => stage.size());
      resize.observe(canvas);
      let start = performance.now() + 900;
      const tick = (now: number) => {
        // Hold the last frame for four seconds, then start again.
        if (now - start > stage.total + 4000) start = now + 900;
        stage.t = still ? stage.total : Math.max(0, now - start);
        if (canvas.getBoundingClientRect().bottom > 0) stage.draw();
        if (!still) frame = requestAnimationFrame(tick);
      };
      void Promise.all(
        ["400", "700"].map((w) => document.fonts.load(`${w} 20px "IBM Plex Sans Arabic"`, "متقن ١٢")),
      ).finally(() => {
        if (!stopped) frame = requestAnimationFrame(tick);
      });
    };
    document.head.append(script);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      resize?.disconnect();
      script.remove();
    };
  }, []);
  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="دوائر مرقمة تطلع من منطقة يحتاج دعم إلى منطقة متقن"
      className="block h-[300px] w-full bg-sky-soft sm:h-[440px]"
    />
  );
}
