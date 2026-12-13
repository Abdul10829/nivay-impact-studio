import { createFileRoute } from "@tanstack/react-router";
import { FAQS, FIRST_ROW, MORE_SERVICES, product, READY_TOOLS } from "@/config/offers";
import { Footer } from "@/components/home/Footer";
import { Hero, TopStrip } from "@/components/home/Hero";
import { Samples } from "@/components/home/Samples";
import {
  Faq,
  FinalCta,
  Floating,
  HowItWorks,
  MainCards,
  Milestones,
  MoreLists,
  Reviews,
} from "@/components/home/Sections";
import { SiteProvider } from "@/components/home/site";
import { STUDIO_URL } from "@/lib/nivay";
import { seasonAt, today } from "@/lib/season";

const STRUCTURED_DATA = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "نيفاي NIVAY",
      url: STUDIO_URL,
      sameAs: ["https://nivay.store"],
    },
    { "@type": "WebSite", name: "نيفاي ستوديو", url: STUDIO_URL, inLanguage: "ar-SA" },
    ...[...FIRST_ROW, ...MORE_SERVICES, ...READY_TOOLS].map(product).map((item) => ({
      "@type": "Product",
      name: item.name,
      description: item.line,
      brand: { "@type": "Brand", name: "نيفاي NIVAY" },
      offers: {
        "@type": "Offer",
        price: item.price,
        priceCurrency: "SAR",
        availability: "https://schema.org/InStock",
        url: `https://nivay.store/p${item.id}`,
      },
    })),
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
});

export const Route = createFileRoute("/")({
  loader: () => ({ now: today() }),
  head: ({ loaderData }) => {
    // Title, description and share picture always follow the offer that is live now.
    const season = seasonAt(loaderData?.now ?? today());
    const image = `${STUDIO_URL}${season.ogImage}`;
    return {
      meta: [
        { title: season.metaTitle },
        { name: "description", content: season.metaDescription },
        { property: "og:title", content: season.metaTitle },
        { property: "og:description", content: season.metaDescription },
        { property: "og:type", content: "website" },
        { property: "og:image", content: image },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:url", content: STUDIO_URL },
        { property: "og:locale", content: "ar_SA" },
        { name: "twitter:title", content: season.metaTitle },
        { name: "twitter:description", content: season.metaDescription },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: `${STUDIO_URL}/` }],
      scripts: [{ type: "application/ld+json", children: STRUCTURED_DATA }],
    };
  },
  component: Page,
});

function Page() {
  const { now } = Route.useLoaderData();
  return (
    <SiteProvider initialNow={now}>
      <TopStrip />
      <Hero />
      <main>
        <Reviews />
        <HowItWorks />
        <MainCards />
        <Samples />
        <MoreLists />
        <Milestones />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <Floating />
    </SiteProvider>
  );
}
