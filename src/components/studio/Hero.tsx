import { BarChart3, FolderOpen, MousePointerClick, Target } from "lucide-react";
import { CopyCode } from "@/components/nivay/Marketing";
import { DocumentCover } from "@/components/nivay/DocumentCover";
import { openSample } from "@/components/nivay/Samples";
import { SAMPLES } from "@/components/nivay/sample-data";
import type { SampleDocumentCoverPage } from "@/components/nivay/sample-types";
import { useOffer } from "@/components/nivay/Offer";
import { ttqTrack } from "@/lib/nivay";
import { SERVICES, storeUrl } from "@/lib/studio";
import { StoreLink, trackStore } from "./common";
import { SEASON } from "./Extras";

const PICKS = [
  {
    id: "portfolio",
    label: "ملف الإنجاز",
    price: `${SERVICES.portfolio.price} ر.س`,
    Icon: FolderOpen,
  },
  { id: "impact", label: "قياس الأثر", price: `${SERVICES.impact.price} ر.س`, Icon: BarChart3 },
  {
    id: "initiative",
    label: "مبادرة كاملة",
    price: `${SERVICES.initiative.price} ر.س`,
    Icon: Target,
  },
] as const;

const COVER_IDS = ["impact", "portfolio", "nafes"];

function coverOf(id: string) {
  const page = SAMPLES.find((sample) => sample.id === id)?.pages[0];
  return page?.kind === "document" ? (page as SampleDocumentCoverPage) : null;
}

function CoverFan() {
  const covers = COVER_IDS.map((id) => [id, coverOf(id)] as const).filter(
    (entry): entry is readonly [string, SampleDocumentCoverPage] => entry[1] !== null,
  );
  const tilt = ["-rotate-6 translate-x-6", "z-10 -translate-y-3", "rotate-6 -translate-x-6"];
  return (
    <div className="relative">
      <div className="flex items-end justify-center">
        {covers.map(([id, page], index) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              ttqTrack("ClickButton", { content_name: `hero_sample_${id}` });
              openSample(id);
            }}
            aria-label={`تصفّح نموذج: ${page.title}`}
            className={`relative aspect-[210/297] w-[30%] max-w-44 overflow-hidden rounded-xl bg-white shadow-elegant ring-1 ring-border motion-safe:transition hover:z-20 hover:-translate-y-5 hover:rotate-0 focus-visible:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${tilt[index]}`}
          >
            <DocumentCover page={page} compact />
          </button>
        ))}
      </div>
      <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-sm font-semibold text-primary">
        <MousePointerClick className="size-4" aria-hidden="true" />
        اضغط على أي ملف وتصفّحه كاملًا
      </p>
    </div>
  );
}

export function Hero() {
  const offer = useOffer();
  return (
    <header id="home" className="bg-hero px-4 pb-12 pt-8 sm:pb-20 sm:pt-14">
      <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1.1fr_.9fr] md:gap-12">
        <div className="min-w-0">
          <p className="inline-flex rounded-full border border-primary/15 bg-card/80 px-3 py-1.5 text-sm font-semibold text-primary">
            للمعلمين والمعلمات في السعودية
          </p>
          <h1 className="mt-4 font-display text-[2rem] leading-[1.25] text-foreground sm:text-5xl lg:text-[3.4rem]">
            ملف إنجازك وتقرير قياس الأثر
            <span className="mt-1 block text-primary">جاهز باسمك قبل التقييم</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            نجهّزه عنك من بياناتك، مرتّبًا على عناصر الأداء الوظيفي، ويصلك PDF جاهز مع الباركود.
          </p>
          {offer && (
            <div className="mt-4">
              <CopyCode />
            </div>
          )}

          <nav aria-label="اختر الخدمة" className="mt-6 grid grid-cols-3 gap-2 sm:gap-2.5">
            {PICKS.map(({ id, label, price, Icon }) => (
              <a
                key={id}
                href={`#service-${id}`}
                onClick={() => ttqTrack("ClickButton", { content_name: `hero_pick_${id}` })}
                className="group flex min-h-16 flex-col items-center gap-1.5 rounded-2xl border border-primary/15 bg-card px-2 py-3 text-center shadow-sm motion-safe:transition hover:-translate-y-0.5 hover:border-primary hover:shadow-elegant sm:items-start sm:gap-2 sm:px-4 sm:text-start"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-blue/15 text-primary sm:size-11">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-[0.95rem] font-bold leading-6 text-foreground sm:text-lg">
                    {label}
                  </span>
                  <span className="text-sm font-semibold text-muted-foreground">{price}</span>
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold">
            <StoreLink
              service={SERVICES.impact}
              utm="hero_start"
              className="inline-flex min-h-11 items-center rounded-full border-2 border-primary px-4 text-primary transition hover:bg-primary hover:text-primary-foreground"
            >
              متردد؟ ابدأ بتقرير قياس الأثر بـ {SERVICES.impact.price} ر.س
            </StoreLink>
            <span className="inline-flex min-h-11 items-center font-normal text-muted-foreground">
              تعديل مجاني خلال 7 أيام من التسليم
            </span>
          </div>

          <a
            href={storeUrl(SEASON.url, "hero_season")}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackStore("hero_season", SEASON.price)}
            className="mt-5 block rounded-3xl bg-royal p-5 text-primary-foreground shadow-elegant motion-safe:transition hover:-translate-y-0.5"
          >
            <span className="block text-xs font-bold opacity-85">
              متاحة لين آخر يوم في الفصل ({SEASON.until})
            </span>
            <span className="mt-1 block font-display text-xl font-bold">
              باقة نهاية الفصل الأول
            </span>
            <span className="mt-1 block text-sm leading-6 opacity-90">
              محلل نتائج الطلاب + تقرير قياس الأثر لمادة وحدة
            </span>
            <span className="mt-3 flex items-center justify-between gap-3">
              <span>
                <b className="font-display text-2xl">{SEASON.price}</b>{" "}
                <span className="text-sm">ر.س</span>{" "}
                <s className="text-sm opacity-75">{SEASON.regular} ر.س</s>
              </span>
              <span className="inline-flex min-h-11 items-center rounded-full bg-primary-foreground px-4 text-sm font-bold text-primary">
                اطلب الباقة
              </span>
            </span>
          </a>
        </div>

        <CoverFan />
      </div>
    </header>
  );
}
