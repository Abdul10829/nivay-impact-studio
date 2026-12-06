import { useEffect } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SampleDocumentPage } from "@/components/nivay/SampleDocument";
import { OfferProvider } from "@/components/nivay/Offer";
import { isOfferActive, STUDIO_URL, ttqTrack } from "@/lib/nivay";
import { SAMPLE_LIST, sampleProduct } from "@/components/studio/sample-links";
import { btnPrimary, btnWa, StoreLink, WaIcon, WaLink } from "@/components/studio/common";

export const Route = createFileRoute("/samples/$id")({
  loader: ({ params }) => {
    const sample = SAMPLE_LIST.find((s) => s.id === params.id);
    if (!sample) throw notFound();
    return { id: sample.id, title: sample.title, offerActive: isOfferActive() };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "نموذج"} | نموذج توضيحي من نيفاي ستوديو` },
      {
        name: "description",
        content: "نموذج توضيحي ببيانات افتراضية من أعمال نيفاي ستوديو للمعلمين والمعلمات.",
      },
      { property: "og:title", content: `${loaderData?.title ?? "نموذج"} | نيفاي ستوديو` },
      { property: "og:image", content: `${STUDIO_URL}/og.png` },
    ],
    links: [{ rel: "canonical", href: `${STUDIO_URL}/samples/${loaderData?.id ?? ""}` }],
  }),
  component: SamplePage,
});

function SamplePage() {
  const { id, offerActive } = Route.useLoaderData();
  const sample = SAMPLE_LIST.find((s) => s.id === id)!;
  const product = sampleProduct(sample.id);
  const index = SAMPLE_LIST.indexOf(sample);
  const next = SAMPLE_LIST[(index + 1) % SAMPLE_LIST.length]!;

  useEffect(() => {
    ttqTrack("ViewContent", { content_name: `sample_${sample.id}` });
  }, [sample.id]);

  // Rendered pages are crisp at any size; the older picture pages come after them.
  const pages = [
    ...sample.pages.filter((p) => p.kind !== "image"),
    ...sample.pages.filter((p) => p.kind === "image"),
  ];

  return (
    <OfferProvider initial={offerActive}>
      <div className="min-h-screen bg-hero pb-28">
        <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur">
          <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-2.5">
            <Link
              to="/"
              hash="samples"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3 text-sm font-bold text-foreground"
            >
              <ArrowRight className="size-4" aria-hidden="true" /> رجوع
            </Link>
            <span className="truncate text-sm font-bold text-muted-foreground">
              نيفاي ستوديو · النماذج
            </span>
          </div>
        </header>

        <main className="mx-auto min-w-0 max-w-2xl px-4 pt-5">
          <p className="text-sm font-bold text-primary">{sample.category}</p>
          <h1 className="mt-1 font-display text-2xl font-bold leading-snug text-foreground">
            {sample.title}
          </h1>
          <p className="mt-2 leading-7 text-muted-foreground">{sample.description}</p>
          <p className="mt-3 inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold text-foreground">
            نموذج توضيحي · كل الأسماء والأرقام افتراضية
          </p>

          <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-5">
            {pages.map((page, i) => (
              <section key={page.id} aria-label={page.label} className="min-w-0">
                <p className="mb-2 text-xs font-bold text-muted-foreground">
                  {i + 1} / {pages.length} · {page.label}
                </p>
                <SampleDocumentPage sample={sample} page={page} pageNumber={i + 1} zoom={1} />
              </section>
            ))}
          </div>

          <div className="mt-8 rounded-3xl border bg-card p-5 text-center shadow-sm">
            <p className="font-bold text-foreground">تبي ملف مثله باسمك وبياناتك؟</p>
            <p className="mt-1 text-sm text-muted-foreground">نجهّزه من بياناتك الحقيقية فقط.</p>
          </div>
          <Link
            to="/samples/$id"
            params={{ id: next.id }}
            className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-primary/30 bg-card px-4 font-bold text-primary"
          >
            النموذج التالي: {next.title} <ArrowLeft className="size-4" aria-hidden="true" />
          </Link>
        </main>

        <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur">
          <div className="mx-auto max-w-2xl">
            {product ? (
              <StoreLink service={product} utm="samples" className={btnPrimary}>
                اطلب مثله <ArrowLeft className="size-4" aria-hidden="true" />
              </StoreLink>
            ) : (
              <WaLink
                place="samples"
                text={`السلام عليكم، أبي أطلب مثل نموذج «${sample.title}» حسب الطلب`}
                className={btnWa}
              >
                <WaIcon /> اطلبه حسب الطلب
              </WaLink>
            )}
          </div>
        </div>
      </div>
    </OfferProvider>
  );
}
