import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  FileText,
  QrCode,
  Sparkles,
} from "lucide-react";
import { ImpactSimulator } from "@/components/nivay/ImpactSimulator";
import { Checklist } from "@/components/nivay/Checklist";
import { Samples } from "@/components/nivay/Samples";
import type { SampleRequest } from "@/components/nivay/sample-types";
import { Testimonials } from "@/components/nivay/Testimonials";
import { TrustFooter } from "@/components/nivay/TrustFooter";
import { StickyBar, TimeSaver } from "@/components/nivay/Boosters";
import { GenderProvider } from "@/components/nivay/Gender";
import { SmartBuilder } from "@/components/nivay/SmartBuilder";
import { OfferProvider, useOffer } from "@/components/nivay/Offer";
import { Reveal } from "@/components/nivay/Reveal";
import { Bundle, Milestones, PromotionCard, ServiceCards } from "@/components/studio/sections";
import { MoreServices } from "@/components/studio/MoreServices";
import { Hero } from "@/components/studio/Hero";
import { DoItForYou, HowItWorks, SeasonBar, TrustStrip } from "@/components/studio/Extras";
import { BeforeAfter } from "@/components/nivay/BeforeAfter";
import { isOfferActive, STUDIO_URL, TIKTOK_CODE, ttqTrack, visitCampaign } from "@/lib/nivay";
import { attributeStoreLink, BUNDLE, SERVICES } from "@/lib/studio";

const DESCRIPTION =
  "نيفاي ستوديو مساحة رقمية للمعلمين والمعلمات في السعودية: أدوات تعليمية مجانية، تطبيق NIVAY ONE، وخدمات لإعداد الملفات والتقارير.";

const CODE_FAQ: [string, string] = [
  `كيف أستخدم كود ${TIKTOK_CODE}؟`,
  "اكتبه في خانة كود الخصم عند الدفع في متجر نيفاي على سلة.",
];

const FAQS: [string, string][] = [
  [
    "كيف أطلب خدمة؟",
    "اختر الخدمة من المتجر وادفع، أو املأ نموذج الطلب هنا وأرسله لنا على واتساب لنتفق على التفاصيل قبل البدء.",
  ],
  ["متى أستلم طلبي؟", "نتفق معك على موعد التسليم عند تأكيد الطلب، حسب حجم طلبك، ونبدأ فور الدفع."],
  ["هل أرسل أسماء الطلاب؟", "لا. يكفي المتوسطات أو الدرجات بالأرقام أو الأحرف الأولى بدل الأسماء."],
  ["هل يوجد تعديل؟", "نعم، تعديل مجاني خلال 7 أيام من التسليم."],
  [
    "هل أقدر أقسّط؟",
    "حاليًا الدفع في المتجر بمدى أو البطاقة الائتمانية أو Apple Pay، وما فيه تقسيط.",
  ],
  [
    "هل أستطيع تجربة أداة مجانية؟",
    "نعم، محاكي قياس الأثر وفاحص جاهزية ملف الإنجاز وحاسبة الوقت تعمل مباشرة من الصفحة بدون تسجيل.",
  ],
  [
    "هل أقدر أشوف نماذج قبل الطلب؟",
    "نعم، افتح أي نموذج في قسم «تصفّح الملف قبل ما تطلبه» وتصفّح صفحاته كاملة، ثم اطلب عملًا مشابهًا.",
  ],
  [
    "هل يمكن طلب عمل مخصص؟",
    "نعم، اختر «خدمة أخرى» في نموذج الطلب أو راسلنا على واتساب بما تحتاجه، ونسعّره لك.",
  ],
  [
    "ما الفرق بين نيفاي ستوديو وNIVAY ONE؟",
    "ستوديو ينفّذ لك الملفات والتقارير، أما NIVAY ONE فتطبيق تفاعلي تنظّم فيه أعمالك وتجرّب أدواته بنفسك.",
  ],
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "نيفاي ستوديو | أدوات وخدمات رقمية للمعلمين والمعلمات" },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "نيفاي, NIVAY, أدوات المعلمين, قياس الأثر التعليمي, ملف الإنجاز, الشواهد التعليمية, تحليل النتائج, الخطة العلاجية, تطبيق للمعلمين, السعودية",
      },
      { name: "robots", content: "index,follow" },
      { property: "og:title", content: "نيفاي ستوديو | أدوات ذكية ترتقي بعملك التعليمي" },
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
            ...[...Object.values(SERVICES), BUNDLE].map((service) => ({
              "@type": "Product",
              name: service.name,
              description: service.line,
              brand: { "@type": "Brand", name: "نيفاي NIVAY" },
              offers: {
                "@type": "Offer",
                price: service.price,
                priceCurrency: "SAR",
                availability: "https://schema.org/InStock",
                url: service.url,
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
        }),
      },
    ],
  }),
  loader: () => ({ offerActive: isOfferActive() }),
  component: Page,
});

function Page() {
  const { offerActive } = Route.useLoaderData();
  useEffect(() => {
    // Rewrite a store link's source just before it opens (see attributeStoreLink).
    const onClick = (event: MouseEvent) => {
      const a = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (a) a.href = attributeStoreLink(a.href, visitCampaign(), document.referrer);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return (
    <OfferProvider initial={offerActive}>
      <GenderProvider>
        <LandingPage />
      </GenderProvider>
    </OfferProvider>
  );
}

function Section({
  id,
  eyebrow,
  title,
  description,
  tone,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  tone?: "sky" | "mint";
  children: React.ReactNode;
}) {
  const band = tone === "sky" ? " bg-sky-soft" : tone === "mint" ? " bg-mint-soft" : "";
  return (
    <section id={id} className={`scroll-mt-24 px-4 py-14 sm:py-20${band}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-8 max-w-2xl">
            <p className="text-sm font-bold text-primary">{eyebrow}</p>
            <h2 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">{title}</h2>
            <p className="mt-3 leading-7 text-muted-foreground">{description}</p>
          </div>
          {children}
        </Reveal>
      </div>
    </section>
  );
}

function LandingPage() {
  const offer = useOffer();
  const [requestPreset, setRequestPreset] = useState<SampleRequest>();
  const [faqQuery, setFaqQuery] = useState("");
  // The code question shows only while the coupon is live in Salla.
  const faqs = offer ? [FAQS[0]!, FAQS[1]!, CODE_FAQ, ...FAQS.slice(2)] : FAQS;
  const matches = faqs.filter(([question, answer]) =>
    `${question} ${answer}`.includes(faqQuery.trim()),
  );

  return (
    <main className="min-h-screen pb-28">
      <SeasonBar />
      <nav className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
          <a
            href="#home"
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 font-display text-lg font-bold text-primary"
            aria-label="نيفاي ستوديو - الرئيسية"
          >
            نيفاي{" "}
            <span className="text-xs font-medium tracking-widest text-muted-foreground">
              NIVAY STUDIO
            </span>
          </a>
          <div className="flex items-center gap-2 text-xs font-semibold sm:gap-5 sm:text-sm">
            <a
              href="#services"
              className="inline-flex min-h-11 items-center text-foreground hover:text-primary"
            >
              الخدمات
            </a>
            <a
              href="#samples"
              className="inline-flex min-h-11 items-center text-foreground hover:text-primary"
            >
              النماذج
            </a>
            <a
              href="#faq"
              className="hidden min-h-11 items-center text-foreground hover:text-primary md:inline-flex"
            >
              الأسئلة
            </a>
            <a
              href="#order"
              className="inline-flex min-h-10 items-center rounded-full bg-primary px-3 text-primary-foreground hover:bg-primary/90 sm:px-4"
            >
              اطلب الآن
            </a>
          </div>
        </div>
      </nav>

      <Hero />
      <TrustStrip />

      <Section
        id="services"
        eyebrow="خدمات نيفاي ستوديو"
        title="نجهّز ملفك، وأنت تركّز على طلابك"
        description="الأسعار والدفع في متجر نيفاي على سلة. نبدأ بعد الدفع مباشرة، والتعديل مجاني خلال 7 أيام."
      >
        <ServiceCards />
        <div className="mt-6">
          <Bundle />
        </div>
      </Section>

      <Section
        id="samples"
        tone="sky"
        eyebrow="نماذج تفاعلية"
        title="تصفّح الملف قبل ما تطلبه"
        description="كل نموذج يفتح كاملًا: قلّب صفحاته، وجرّب الرسوم والشواهد، واكتب اسمك على الغلاف. البيانات افتراضية للعرض."
      >
        <Samples onRequest={setRequestPreset} />
      </Section>

      <Section
        id="why"
        eyebrow="ليش «نجهّزه عنك»؟"
        title="وقتك أثمن من التنسيق"
        description="نفس بياناتك، بإخراج مختلف. اسحب الشريط وشوف الفرق، ثم قارن بنفسك."
      >
        <BeforeAfter />
        <div className="mt-6">
          <DoItForYou />
        </div>
      </Section>

      <Section
        id="testimonials"
        eyebrow="آراء العملاء"
        title="كلمات وصلتنا بعد التسليم"
        description="رسائل حقيقية من معلمات تعاملن مع نيفاي، ننشرها بإذن أصحابها وبدون أسماء."
      >
        <Testimonials />
      </Section>

      <Section
        id="tools"
        tone="sky"
        eyebrow="أدوات مجانية"
        title="جرّب بنفسك، بدون تسجيل"
        description="أدوات تقديرية للتجربة، لا تُرسل ولا تُحفظ نتائجها."
      >
        <div className="grid gap-3 md:grid-cols-2">
          <ToolPanel title="محاكي قياس الأثر" Icon={BarChart3} track="فتح محاكي قياس الأثر">
            <ImpactSimulator />
          </ToolPanel>
          <ToolPanel
            title="فاحص جاهزية ملف الإنجاز"
            Icon={CheckCircle2}
            track="فتح فاحص جاهزية الملف"
          >
            <Checklist />
          </ToolPanel>
          <ToolPanel title="حاسبة توفير الوقت" Icon={Sparkles} track="فتح حاسبة توفير الوقت">
            <TimeSaver />
          </ToolPanel>
          <ToolPanel title="محطات العام الدراسي" Icon={CalendarDays} track="فتح محطات العام">
            <div className="grid gap-4">
              <PromotionCard />
              <Milestones />
            </div>
          </ToolPanel>
        </div>
      </Section>

      <Section
        id="how"
        tone="sky"
        eyebrow="كيف نشتغل"
        title="ثلاث خطوات وملفك جاهز"
        description="بدون تسجيل ولا تعقيد."
      >
        <HowItWorks />
      </Section>

      <Section
        id="more"
        eyebrow="خدمات أخرى"
        title="تحتاج شي ثاني؟"
        description="خدمات يطلبها المعلمون والمعلمات كثيرًا من متجر نيفاي."
      >
        <MoreServices />
      </Section>

      <Section
        id="order"
        tone="mint"
        eyebrow="اطلب في أقل من دقيقة"
        title="اكتب طلبك، ونكمل معك على واتساب"
        description="اختر الخدمة واكتب تخصصك، وتجهز الرسالة تلقائيًا. ترسلها بنفسك من واتساب، ونرد عليك بالتفاصيل والسعر."
      >
        <SmartBuilder preset={requestPreset} />
      </Section>

      <Section
        id="faq"
        eyebrow="أسئلة شائعة"
        title="قبل ما تطلب"
        description="ما لقيت جوابك؟ راسلنا على واتساب."
      >
        <label className="mb-4 block">
          <span className="mb-1.5 block text-sm font-bold text-foreground">ابحث في الأسئلة</span>
          <input
            type="search"
            value={faqQuery}
            onChange={(event) => setFaqQuery(event.target.value)}
            placeholder="مثال: التسليم أو التعديل أو الدفع"
            className="min-h-12 w-full rounded-xl border bg-card px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </label>
        <div className="space-y-3">
          {matches.map(([question, answer]) => (
            <details
              key={question}
              onToggle={(event) => {
                if (event.currentTarget.open) {
                  ttqTrack("ClickButton", { content_name: `فتح سؤال: ${question}` });
                }
              }}
              className="rounded-2xl border bg-card p-4 shadow-sm"
            >
              <summary className="min-h-7 cursor-pointer font-bold text-foreground">
                {question}
              </summary>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{answer}</p>
            </details>
          ))}
          {faqQuery.trim() && !matches.length && (
            <p className="rounded-2xl border bg-card p-5 text-sm text-muted-foreground">
              ما لقينا جوابًا مطابقًا. راسلنا على واتساب ونجاوبك.
            </p>
          )}
        </div>
      </Section>

      <Section
        id="nivay-one"
        eyebrow="التطبيق الرقمي"
        title="NIVAY ONE: نظّم شغلك بنفسك"
        description="تطبيق مستقل عن خدمات ستوديو، تجرّب فيه قياس الأثر وتحليل النتائج والشواهد بنفسك."
      >
        <div className="grid items-center gap-6 rounded-3xl border bg-card p-4 shadow-sm sm:p-6 md:grid-cols-2">
          <img
            src="/nivay-one-preview.jpg"
            alt="لقطة من واجهة NIVAY ONE التجريبية لقياس الأثر؛ البيانات المعروضة توضيحية."
            width="1280"
            height="720"
            loading="lazy"
            decoding="async"
            className="aspect-video w-full rounded-2xl object-cover ring-1 ring-border"
          />
          <div>
            <ul className="grid grid-cols-2 gap-2 text-sm font-semibold text-foreground">
              {[
                ["قياس الأثر", BarChart3],
                ["تحليل النتائج", FileText],
                ["الشواهد وQR", QrCode],
                ["ملف الأداء والخطط", FileCheck2],
              ].map(([title, Icon]) => {
                const FeatureIcon = Icon as typeof BarChart3;
                return (
                  <li
                    key={title as string}
                    className="flex items-center gap-2 rounded-xl bg-sky-blue/10 p-3"
                  >
                    <FeatureIcon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    {title as string}
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href="https://nivay.one/?try=1"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground"
              >
                جرّب التطبيق <ExternalLink className="size-4" aria-hidden="true" />
              </a>
              <a
                href="https://nivay.one/upgrade"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center rounded-xl border px-4 text-sm font-bold text-foreground hover:border-primary"
              >
                الخطط والاشتراكات
              </a>
            </div>
          </div>
        </div>
      </Section>

      <div className="mx-auto max-w-6xl px-4 pb-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-royal p-6 text-primary-foreground sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-sm opacity-85">التقييم قريب</p>
              <h2 className="mt-1 font-display text-2xl font-bold">خلّ ملفك جاهز من الحين</h2>
            </div>
            <a
              href="#services"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-primary"
            >
              اختر خدمتك <ArrowLeft className="size-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>

      <TrustFooter />
      <StickyBar />
    </main>
  );
}

function ToolPanel({
  title,
  Icon,
  track,
  children,
}: {
  title: string;
  Icon: typeof BarChart3;
  track: string;
  children: React.ReactNode;
}) {
  return (
    <details
      onToggle={(event) => {
        if (event.currentTarget.open) ttqTrack("ClickButton", { content_name: track });
      }}
      className="group rounded-2xl border bg-card p-4 shadow-sm open:md:col-span-2 sm:p-5"
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 font-bold text-foreground">
        <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <span className="flex-1">{title}</span>
        <span className="text-sm font-semibold text-primary group-open:hidden">افتح</span>
        <span className="hidden text-sm font-semibold text-muted-foreground group-open:inline">
          إغلاق
        </span>
      </summary>
      <div className="mt-4">{children}</div>
    </details>
  );
}
