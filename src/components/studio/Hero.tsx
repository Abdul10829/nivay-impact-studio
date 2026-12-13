import { MousePointerClick } from "lucide-react";
import { CopyCode } from "@/components/nivay/Marketing";
import { DocumentCover } from "@/components/nivay/DocumentCover";
import { openSample } from "@/components/nivay/Samples";
import { SAMPLES } from "@/components/nivay/sample-data";
import type { SampleDocumentCoverPage } from "@/components/nivay/sample-types";
import { useOffer } from "@/components/nivay/Offer";
import { ttqTrack } from "@/lib/nivay";
import { ar, SERVICES } from "@/lib/studio";
import { StoreLink } from "./common";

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

export function Hero({ season }: { season: boolean }) {
  const offer = useOffer();
  return (
    <header id="home" className="bg-hero px-4 pb-12 pt-8 sm:pb-20 sm:pt-14">
      <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1.1fr_.9fr] md:gap-12">
        <div className="min-w-0">
          <p className="inline-flex rounded-full border border-primary/15 bg-card/80 px-3 py-1.5 text-sm font-semibold text-primary">
            للمعلمين والمعلمات في السعودية
          </p>
          {season && (
            <p className="mt-3 font-display text-lg font-bold text-primary">
              نهاية الفصل الأول — نجهّزه عنك
            </p>
          )}
          <h1 className="mt-3 font-display text-[2rem] leading-[1.25] text-foreground sm:text-5xl lg:text-[3.4rem]">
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

          <div className="mt-6 rounded-3xl border-2 border-primary bg-card p-5 shadow-elegant">
            <p className="text-sm font-bold text-primary">ابدأ من هنا</p>
            <p className="mt-1 font-display text-2xl font-bold text-foreground">
              تقرير قياس الأثر — {ar(SERVICES.impact.price)} ر.س
            </p>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              تقرير PDF لمادة واحدة من نتائج طلابك الحقيقية. التسليم المتوقع{" "}
              {SERVICES.impact.delivery} من اكتمال بياناتك، والتعديل مجاني خلال ٧ أيام.
            </p>
            <StoreLink
              service={SERVICES.impact}
              utm="hero_offer"
              className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 font-bold text-primary-foreground shadow-elegant hover:bg-primary/90"
            >
              اطلب تقرير قياس الأثر
            </StoreLink>
          </div>
          <a
            href="#quiz"
            onClick={() => ttqTrack("ClickButton", { content_name: "hero_quiz" })}
            className="mt-3 inline-flex min-h-11 items-center text-sm font-bold text-primary underline-offset-4 hover:underline"
          >
            مو متأكد أي تقرير يناسبك؟ جاوب على ٣ أسئلة ↓
          </a>
        </div>

        <CoverFan />
      </div>
    </header>
  );
}
