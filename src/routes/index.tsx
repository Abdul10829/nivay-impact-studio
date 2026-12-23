import { createFileRoute } from "@tanstack/react-router";
import { FAQS, LIVE_HERO, priceLine, product, PRODUCTS, type ProductKey } from "@/config/offers";
import { Footer } from "@/components/home/Footer";
import { Hero, TopStrip } from "@/components/home/Hero";
import { LiveHero } from "@/components/home/LiveHero";
import { Samples } from "@/components/home/Samples";
import {
  Bundles,
  Faq,
  Floating,
  FreeTools,
  HowItWorks,
  MainCards,
  MoreLists,
  NivayOne,
  Reviews,
  Schools,
  YearMap,
} from "@/components/home/Sections";
import { SiteProvider } from "@/components/home/site";
import { STUDIO_URL } from "@/lib/nivay";
import { seasonAt, today, visibleKeys } from "@/lib/season";

const structuredData = (now: number) =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "نيفاي NIVAY",
        url: STUDIO_URL,
        sameAs: ["https://nivay.store"],
      },
      { "@type": "WebSite", name: "نيفاي ستوديو", url: STUDIO_URL, inLanguage: "ar-SA" },
      ...visibleKeys(Object.keys(PRODUCTS) as ProductKey[], now)
        .map(product)
        .map((item) => ({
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
    const now = loaderData?.now ?? today();
    const season = seasonAt(now);
    const title = `${priceLine(product(season.product))} | نيفاي ستوديو`;
    const image = `${STUDIO_URL}${season.ogImage}`;
    return {
      meta: [
        { title: title },
        { name: "description", content: season.metaDescription },
        { property: "og:title", content: title },
        { property: "og:description", content: season.metaDescription },
        { property: "og:type", content: "website" },
        { property: "og:image", content: image },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:url", content: STUDIO_URL },
        { property: "og:locale", content: "ar_SA" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: season.metaDescription },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: `${STUDIO_URL}/` }],
      scripts: [{ type: "application/ld+json", children: structuredData(now) }],
    };
  },
  component: Page,
});

function Page() {
  const { now } = Route.useLoaderData();
  return (
    <SiteProvider initialNow={now}>
      <TopStrip />
      {LIVE_HERO ? <LiveHero hero={LIVE_HERO} /> : <Hero />}
      <main>
        <YearMap />
        <MainCards />
        <Bundles />
        <Schools />
        <Samples />
        <Reviews />
        <HowItWorks />
        <NivayOne />
        <FreeTools />
        <MoreLists />
        <Faq />
      </main>
      <Footer />
      <Floating />
    </SiteProvider>
  );
}
