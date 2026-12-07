import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  FileText,
  QrCode,
  Sparkles,
} from "lucide-react";
import { ImpactSimulator } from "@/components/nivay/ImpactSimulator";
import { Checklist } from "@/components/nivay/Checklist";
import { BeforeAfter } from "@/components/nivay/BeforeAfter";
import { Samples } from "@/components/nivay/Samples";
import type { SampleRequest } from "@/components/nivay/sample-types";
import { Testimonials } from "@/components/nivay/Testimonials";
import { TrustFooter } from "@/components/nivay/TrustFooter";
import { FloatingWhatsApp, Guarantees, StickyBar, TimeSaver } from "@/components/nivay/Boosters";
import { GenderProvider } from "@/components/nivay/Gender";
import { SmartBuilder } from "@/components/nivay/SmartBuilder";
import { OfferProvider, useOffer } from "@/components/nivay/Offer";
import { CopyCode, TikTokLandingBanner } from "@/components/nivay/Marketing";
import { Reveal } from "@/components/nivay/Reveal";
import { Bundle, Milestones, PromotionCard, ServiceCards } from "@/components/studio/sections";
import { MoreServices } from "@/components/studio/MoreServices";
import { isOfferActive, STUDIO_URL, TIKTOK_CODE, ttqTrack } from "@/lib/nivay";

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
    "نعم، افتح أي نموذج في قسم «نماذج من أعمال نيفاي» وتصفّح صفحاته كاملة، ثم اطلب عملًا مشابهًا.",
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

  return (
    <main className="min-h-screen pb-28">
      <nav className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <a
            href="#home"
            className="shrink-0 font-display text-lg font-bold text-primary"
            aria-label="نيفاي ستوديو - الرئيسية"
          >
            نيفاي{" "}
            <span className="text-xs font-medium tracking-widest text-muted-foreground">
              NIVAY STUDIO
            </span>
          </a>
          <div className="flex items-center gap-2 text-xs font-semibold sm:gap-5 sm:text-sm">
            <a
              href="#samples"
              className="inline-flex min-h-11 items-center text-foreground hover:text-primary"
            >
              النماذج
            </a>
            <a
              href="#services"
              className="inline-flex min-h-11 items-center text-foreground hover:text-primary"
            >
              الخدمات
            </a>
            <a
              href="#tools"
              className="hidden min-h-11 items-center text-foreground hover:text-primary sm:inline-flex"
            >
              الأدوات
            </a>
            <a
              href="#nivay-one"
              className="hidden min-h-11 items-center text-foreground hover:text-primary md:inline-flex"
            >
              NIVAY ONE
            </a>
            <a
              href="#faq"
              className="hidden min-h-11 items-center text-foreground hover:text-primary lg:inline-flex"
            >
              الأسئلة الشائعة
            </a>
            <a
              href="#order"
              className="rounded-full bg-primary px-3 py-2 text-primary-foreground hover:bg-primary/90 sm:px-4"
            >
              ابدأ طلبك
            </a>
          </div>
        </div>
      </nav>

      <TikTokLandingBanner />

      <header id="home" className="bg-hero px-4 pb-14 pt-10 sm:pb-20 sm:pt-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.05fr_.95fr]">
          <Reveal className="min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/80 px-3 py-1.5 text-sm font-semibold text-primary">
              <Sparkles className="size-4" aria-hidden="true" />
              أدوات وخدمات صُممت لواقع المعلم
            </div>
            <h1 className="mt-5 max-w-2xl font-display text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl">
              أنجز أعمالك التعليمية
              <span className="mt-2 block text-primary">بوقت أقل</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              ابدأ بأداة مجانية، استكشف نماذج أعمالنا، أو اطلب ملف إنجاز أو تقريرًا يناسب احتياجك
              التعليمي.
            </p>
            <ul className="mt-5 grid gap-2 text-sm font-semibold text-foreground sm:grid-cols-3">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-primary" /> أدوات مجانية بلا تسجيل
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-primary" /> عاين نماذج قبل الطلب
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-primary" /> الأسعار في المتجر الرسمي
              </li>
            </ul>
            <div className="mt-7 flex flex-col gap-3 min-[480px]:flex-row">
              <a
                href="#services"
                onClick={() => ttqTrack("ClickButton", { content_name: "الخدمات والأسعار" })}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-primary/90"
              >
                الخدمات والأسعار <ArrowLeft className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#samples"
                onClick={() => ttqTrack("ClickButton", { content_name: "تصفح النماذج" })}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-secondary/50 bg-card px-5 py-3 font-bold text-foreground transition hover:border-secondary"
              >
                تصفّح نماذج أعمالنا <ArrowLeft className="size-4" aria-hidden="true" />
              </a>
            </div>
            {offer && (
              <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-secondary/25 bg-card/80 p-3">
                <span className="text-sm font-semibold text-foreground">زوار تيك توك: خصم 20٪</span>
                <CopyCode />
                <span className="text-xs text-muted-foreground">
                  يُطبّق على المنتجات المؤهلة في المتجر.
                </span>
              </div>
            )}
          </Reveal>

          <Reveal className="relative mx-auto w-full max-w-xl">
            <div className="overflow-hidden rounded-[2rem] border border-white bg-card p-2 shadow-elegant">
              <img
                src="/nivay-one-preview.jpg"
                alt="لقطة من واجهة NIVAY ONE التجريبية لقياس الأثر؛ البيانات المعروضة توضيحية."
                width="1280"
                height="720"
                fetchPriority="high"
                decoding="async"
                className="aspect-video w-full rounded-[1.5rem] object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-4 sm:px-5">
                <div>
                  <p className="font-display text-lg font-bold text-foreground">NIVAY ONE</p>
                  <p className="text-sm text-muted-foreground">
                    تطبيق تفاعلي لأعمال المعلم التعليمية
                  </p>
                </div>
                <a
                  href="https://nivay.one/?try=1"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-sky-blue/15 px-4 py-2 text-sm font-bold text-foreground hover:bg-sky-blue/25"
                >
                  ابدأ التجربة <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <p className="mt-2 text-center text-xs text-muted-foreground">
              معاينة توضيحية من التطبيق الرسمي — لا تمثل بيانات مستخدمين.
            </p>
          </Reveal>
        </div>
      </header>

      <Section
        id="samples"
        tone="sky"
        eyebrow="معاينات"
        title="نماذج من أعمال نيفاي"
        description="افتح أي نموذج وتصفّح صفحاته كاملة كأنه بين يديك، ثم اطلب عملًا مشابهًا باسمك وبيانات مدرستك."
      >
        <Samples onRequest={setRequestPreset} />
        <details className="mt-3 rounded-2xl border bg-card p-5 shadow-sm">
          <summary className="cursor-pointer font-bold text-primary">
            شاهد مقارنة توضيحية قبل وبعد
          </summary>
          <div className="mt-5">
            <BeforeAfter />
          </div>
        </details>
      </Section>

      <Section
        id="services"
        eyebrow="خدمات ستوديو — ينفذها فريق نيفاي"
        title="جهّز ملفك قبل التقييم، وركّز على طلابك"
        description="الأسعار من متجر نيفاي على سلة، والدفع آمن هناك. نبدأ فور الدفع، والتعديل مجاني خلال 7 أيام."
      >
        <ServiceCards />
        <div className="mt-6">
          <Bundle />
        </div>
        <div className="mt-12">
          <MoreServices />
        </div>
      </Section>

      <section id="why-now" className="scroll-mt-24 px-4 pb-6">
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
          <Reveal>
            <PromotionCard />
          </Reveal>
          <Reveal>
            <Milestones />
          </Reveal>
        </div>
      </section>

      <Section
        id="tools"
        tone="mint"
        eyebrow="ابدأ مجانًا"
        title="أدوات مفيدة، بدون تسجيل"
        description="جرّب المحاكي الآن. النتائج تقديرية للتجربة ولا تُرسل أو تُحفظ في الموقع."
      >
        <div className="rounded-3xl border bg-card p-4 shadow-sm sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
              <BarChart3 className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-xl font-bold text-foreground">محاكي قياس الأثر</h3>
              <p className="text-sm text-muted-foreground">استكشف التغير بين متوسطين قبلي وبعدي.</p>
            </div>
          </div>
          <ImpactSimulator />
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <details
            onToggle={(event) => {
              if (event.currentTarget.open)
                ttqTrack("ClickButton", { content_name: "فتح حاسبة توفير الوقت" });
            }}
            className="rounded-2xl border bg-card p-5 shadow-sm"
          >
            <summary className="flex cursor-pointer list-none items-center gap-3 font-bold text-foreground">
              <Sparkles className="size-5 text-primary" aria-hidden="true" /> حاسبة توفير الوقت
            </summary>
            <p className="mb-4 mt-2 text-sm text-muted-foreground">
              تقدير توضيحي يعتمد على افتراضات ظاهرة داخل الحاسبة.
            </p>
            <TimeSaver />
          </details>
          <details
            onToggle={(event) => {
              if (event.currentTarget.open)
                ttqTrack("ClickButton", { content_name: "فتح فاحص جاهزية الملف" });
            }}
            className="rounded-2xl border bg-card p-5 shadow-sm"
          >
            <summary className="flex cursor-pointer list-none items-center gap-3 font-bold text-foreground">
              <CheckCircle2 className="size-5 text-primary" aria-hidden="true" /> فاحص جاهزية ملف
              الإنجاز
            </summary>
            <p className="mb-4 mt-2 text-sm text-muted-foreground">
              قائمة تحقق محلية تساعدك على معرفة العناصر التي قد تحتاج إلى استكمال.
            </p>
            <Checklist />
          </details>
        </div>
      </Section>

      <Section
        id="testimonials"
        tone="sky"
        eyebrow="آراء العملاء"
        title="كلمات وصلتنا بعد إنجاز الأعمال"
        description="رسائل حقيقية من معلمات جرّبن خدمات نيفاي."
      >
        <Testimonials />
      </Section>

      <Section
        id="order"
        eyebrow="اطلب في أقل من دقيقة"
        title="اكتب طلبك، ونكمل معك على واتساب"
        description="اختر الخدمة واكتب تخصصك، وتجهز رسالتك تلقائيًا. ترسلها بنفسك من واتساب، ونرد عليك بالتفاصيل والسعر."
      >
        <SmartBuilder preset={requestPreset} />
      </Section>

      <section className="px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Guarantees />
          </Reveal>
        </div>
      </section>

      <Section
        id="nivay-one"
        tone="mint"
        eyebrow="التطبيق الرقمي"
        title="من الدرجات إلى الشاهد، في مساحة واحدة"
        description="NIVAY ONE تطبيق مستقل عن خدمات ستوديو، يساعد المعلم على تنظيم أعماله التعليمية وتجربة الأدوات التفاعلية."
      >
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            ["قياس الأثر", "تابع التحسن من خلال نتائج ما قبل وما بعد.", BarChart3],
            ["تحليل النتائج", "استكشف ملخصات أداء الفصل والمهارات.", FileText],
            ["الشواهد وQR", "نظّم الشواهد واربطها بعناصر الأداء.", QrCode],
            ["ملف الأداء والخطط", "رتّب ملفك وخطط التحسين في التطبيق.", FileCheck2],
          ].map(([title, text, Icon]) => {
            const FeatureIcon = Icon as typeof BarChart3;
            return (
              <article
                key={title as string}
                className="rounded-2xl border bg-card p-4 shadow-sm sm:p-5"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-sky-blue/15 text-primary">
                  <FeatureIcon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  {title as string}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text as string}</p>
              </article>
            );
          })}
        </div>
        <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-royal p-5 text-primary-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-7">
            ابدأ بالتجربة التفاعلية، أو راجع تفاصيل الاشتراكات في الموقع الرسمي للتطبيق.
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href="https://nivay.one/?try=1"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-white px-4 py-3 text-center text-sm font-bold text-primary"
            >
              جرّب التطبيق
            </a>
            <a
              href="https://nivay.one/upgrade"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/40 px-4 py-3 text-center text-sm font-bold text-primary-foreground"
            >
              الخطط والاشتراكات
            </a>
          </div>
        </div>
      </Section>

      <Section
        id="faq"
        eyebrow="أسئلة شائعة"
        title="معلومات تساعدك قبل البدء"
        description="إذا كان لديك سؤال آخر، تواصل معنا عبر واتساب."
      >
        <label className="mb-4 block">
          <span className="mb-1.5 block text-sm font-bold text-foreground">ابحث في الأسئلة</span>
          <input
            type="search"
            value={faqQuery}
            onChange={(event) => setFaqQuery(event.target.value)}
            placeholder="مثال: السعر أو التسليم أو الخصوصية"
            className="min-h-12 w-full rounded-xl border bg-card px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </label>
        <div className="space-y-3">
          {faqs
            .filter(([question, answer]) => `${question} ${answer}`.includes(faqQuery.trim()))
            .map(([question, answer]) => (
              <details
                key={question}
                onToggle={(event) => {
                  if (event.currentTarget.open) {
                    ttqTrack("ClickButton", { content_name: `فتح سؤال: ${question}` });
                  }
                }}
                className="rounded-2xl border bg-card p-4 shadow-sm"
              >
                <summary className="cursor-pointer font-bold text-foreground">{question}</summary>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{answer}</p>
              </details>
            ))}
          {faqQuery.trim() &&
            !faqs.some(([question, answer]) =>
              `${question} ${answer}`.includes(faqQuery.trim()),
            ) && (
              <p className="rounded-2xl border bg-card p-5 text-sm text-muted-foreground">
                لم نجد إجابة مطابقة. تواصل معنا عبر واتساب وسنساعدك في الوصول إلى الإجابة الصحيحة.
              </p>
            )}
        </div>
      </Section>

      <div className="mx-auto max-w-6xl px-4 pb-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-royal p-6 text-primary-foreground sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-sm opacity-85">ابدأ بما يناسب احتياجك</p>
              <h2 className="mt-1 font-display text-2xl font-bold">
                تطبيق، أداة مجانية، أو خدمة تعليمية
              </h2>
            </div>
            <a
              href="#order"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-primary"
            >
              ابدأ طلبك <ArrowLeft className="size-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>

      <TrustFooter />
      <StickyBar />
      <FloatingWhatsApp />
    </main>
  );
}
