import { createFileRoute } from "@tanstack/react-router";
import { OfferProvider } from "@/components/nivay/Offer";
import { isOfferActive, STUDIO_URL } from "@/lib/nivay";
import { Header, CodeBar, SemesterCountdown, Headline } from "@/components/studio/top";
import { Quiz } from "@/components/studio/Quiz";
import {
  Bundle,
  Comparison,
  GuaranteesStrip,
  HowItWorks,
  Milestones,
  PromotionCard,
  ServiceCards,
} from "@/components/studio/sections";
import { Reviews } from "@/components/studio/Reviews";
import { Samples } from "@/components/studio/Samples";
import { Checker, Simulator } from "@/components/studio/Tools";
import { Apps, Contact, Faq, FAQS, Footer, Gift } from "@/components/studio/bottom";
import { Floating } from "@/components/studio/Floating";
import { MoreServices } from "@/components/studio/MoreServices";
import { SectionTitle } from "@/components/studio/common";
import { WaChooser } from "@/components/studio/WaChooser";

const DESCRIPTION =
  "نيفاي ستوديو: خدمات وأدوات للمعلمين والمعلمات. جهّز ملف الإنجاز وتقرير قياس الأثر والمبادرة قبل التقييم، مع خصم 20٪ لزوار تيك توك.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "نيفاي ستوديو | جهّز ملفك قبل التقييم" },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "نيفاي, NIVAY, أدوات المعلمين, قياس الأثر التعليمي, ملف الإنجاز, الشواهد التعليمية, تحليل النتائج, الخطة العلاجية, تطبيق للمعلمين, السعودية",
      },
      { name: "robots", content: "index,follow" },
      { property: "og:title", content: "نيفاي ستوديو | جهّز ملفك قبل التقييم" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${STUDIO_URL}/og.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:url", content: STUDIO_URL },
      { property: "og:locale", content: "ar_SA" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "نيفاي ستوديو | أدوات وخدمات للمعلمين" },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: `${STUDIO_URL}/og.png` },
    ],
    links: [{ rel: "canonical", href: STUDIO_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              name: "نيفاي NIVAY",
              url: STUDIO_URL,
              sameAs: ["https://nivay.store", "https://nivay.one", "https://library.nivay.store"],
            },
            { "@type": "WebSite", name: "نيفاي ستوديو", url: STUDIO_URL, inLanguage: "ar-SA" },
            {
              "@type": "FAQPage",
              mainEntity: FAQS.map(([question, answer]) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: { "@type": "Answer", text: answer },
              })),
            },
          ],
        }),
      },
    ],
  }),
  loader: () => ({ offerActive: isOfferActive() }),
  component: Page,
});

function Page() {
  const { offerActive } = Route.useLoaderData();
  return (
    <OfferProvider initial={offerActive}>
      <LandingPage />
    </OfferProvider>
  );
}

function LandingPage() {
  return (
    <div id="top" className="min-h-screen bg-hero">
      <Header />
      <main>
        <CodeBar />
        <SemesterCountdown />
        <Headline />
        <div className="mx-auto grid max-w-xl gap-6 px-4 pb-12 pt-4">
          <Quiz />
          <PromotionCard />
          <Milestones />
          <div id="services" className="grid scroll-mt-20 gap-6">
            <ServiceCards />
            <Bundle />
          </div>
          <MoreServices />
          <GuaranteesStrip />
          <Comparison />
          <Reviews />
          <Samples />
          <HowItWorks />
          <section aria-labelledby="try-title">
            <SectionTitle>
              <span id="try-title">جرّب مجانًا</span>
            </SectionTitle>
            <div className="grid gap-4">
              <Checker />
              <Simulator />
            </div>
          </section>
          <Gift />
          <Apps />
          <Faq />
          <Contact />
        </div>
      </main>
      <Footer />
      <Floating />
      <WaChooser />
    </div>
  );
}
