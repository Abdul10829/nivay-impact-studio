import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  FileText,
  MessageCircle,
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
import { PRODUCTS, storeLink } from "@/lib/products";
import { isOfferActive, STUDIO_URL, ttqTrack } from "@/lib/nivay";

const DESCRIPTION =
  "نيفاي ستوديو مساحة رقمية للمعلمين والمعلمات في السعودية: أدوات تعليمية مجانية، تطبيق NIVAY ONE، وخدمات لإعداد الملفات والتقارير.";

const FAQS: [string, string][] = [
  [
    "ما الفرق بين نيفاي ستوديو وNIVAY ONE؟",
    "ستوديو يعرض الأدوات المجانية والخدمات والمنتجات التعليمية، أما NIVAY ONE فهو التطبيق التفاعلي لإدارة أعمال المعلم وتجربة أدواته.",
  ],
  [
    "هل أستطيع تجربة أداة مجانية؟",
    "نعم، استخدم محاكي قياس الأثر وفاحص ملف الإنجاز وحاسبة الوقت مباشرة من الصفحة.",
  ],
  [
    "كيف أطلب خدمة؟",
    "اختر الخدمة واملأ النموذج، ثم راجع ملخصك وانسخه وافتح محادثة واتساب لإرساله بنفسك.",
  ],
  [
    "أين أجد الأسعار والتفاصيل المعتمدة؟",
    "تظهر تفاصيل المنتجات وأسعارها الحالية في متجر نيفاي عند فتح صفحة المنتج.",
  ],
  [
    "هل أرسل بيانات الطلاب في النموذج؟",
    "لا. لا تضع أسماء الطلاب أو درجاتهم أو أي معلومات شخصية حساسة في نموذج الطلب.",
  ],
  [
    "هل يمكن استخدام الأدوات من الجوال؟",
    "نعم، الأدوات والمراجعات مصممة للاستخدام من الجوال ومتطلبات النموذج تعمل داخل المتصفح.",
  ],
  [
    "كيف يتم الدفع وموعد التسليم؟",
    "يُتفق على تفاصيل الطلب والسعر وموعد التسليم عبر واتساب قبل البدء، وتظهر الأسعار المعتمدة في صفحة المتجر عند توفرها.",
  ],
  [
    "هل يمكن طلب عمل مخصص؟",
    "نعم، اختر «خدمة أخرى» في النموذج ووضّح ما تحتاجه باختصار، ثم تواصل معنا عبر واتساب لمراجعة المتطلبات.",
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
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 px-4 py-14 sm:py-20">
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
  const services = [
    {
      title: "ملف الإنجاز المهني",
      description: "بياناتك وشواهدك في ملف مرتب باسمك، جاهز للمراجعة.",
      product: PRODUCTS[0]!,
      icon: FileCheck2,
    },
    {
      title: "قياس الأثر والتقارير",
      description: "تقرير PDF لمادة واحدة، مبني على نتائج طلابك التي تزودنا بها.",
      product: PRODUCTS[1]!,
      icon: BarChart3,
    },
    {
      title: "المبادرات والشواهد",
      description: "اختبارات وتقرير أثر وشواهد تساعدك على توثيق أثر مبادرتك.",
      product: PRODUCTS[7]!,
      icon: QrCode,
    },
  ];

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
            <a href="#nivay-one" className="hidden text-foreground hover:text-primary sm:inline">
              NIVAY ONE
            </a>
            <a href="#tools" className="text-foreground hover:text-primary">
              الأدوات
            </a>
            <a href="#samples" className="text-foreground hover:text-primary">
              النماذج
            </a>
            <a href="#services" className="hidden text-foreground hover:text-primary sm:inline">
              الخدمات
            </a>
            <a href="#faq" className="hidden text-foreground hover:text-primary lg:inline">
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
                href="#tools"
                onClick={() => ttqTrack("ClickButton", { content_name: "تجربة أداة مجانية" })}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-primary/90"
              >
                جرّب أداة مجانية <ArrowLeft className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#services"
                onClick={() => ttqTrack("ClickButton", { content_name: "استكشاف الخدمات" })}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-secondary/50 bg-card px-5 py-3 font-bold text-foreground transition hover:border-secondary"
              >
                استكشف الخدمات والأسعار <ArrowLeft className="size-4" aria-hidden="true" />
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
        id="nivay-one"
        eyebrow="التطبيق الرقمي"
        title="من الدرجات إلى الشاهد، في مساحة واحدة"
        description="NIVAY ONE تطبيق مستقل عن خدمات ستوديو، يساعد المعلم على تنظيم أعماله التعليمية وتجربة الأدوات التفاعلية."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["قياس الأثر", "تابع التحسن من خلال نتائج ما قبل وما بعد.", BarChart3],
            ["تحليل النتائج", "استكشف ملخصات أداء الفصل والمهارات.", FileText],
            ["الشواهد وQR", "نظّم الشواهد واربطها بعناصر الأداء.", QrCode],
            ["ملف الأداء والخطط", "رتّب ملفك وخطط التحسين في التطبيق.", FileCheck2],
          ].map(([title, text, Icon]) => {
            const FeatureIcon = Icon as typeof BarChart3;
            return (
              <article key={title as string} className="rounded-2xl border bg-card p-5 shadow-sm">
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

      <section className="px-4 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mb-8 rounded-3xl border border-primary/10 bg-sky-blue/10 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
              <div>
                <p className="text-sm font-bold text-primary">خدمات ستوديو — ينفذها فريق نيفاي</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
                  دعم عملي يخفف عنك أعمال التوثيق
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
                  اختر الخدمة المناسبة، وتحقق من السعر والتفاصيل الحالية في صفحة المنتج الرسمية.
                </p>
              </div>
              <a
                href="https://nivay.store"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground sm:mt-0"
              >
                تصفح متجر نيفاي <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </div>
            <div id="services" className="grid scroll-mt-24 gap-4 md:grid-cols-3">
              {services.map(({ title, description, product, icon: Icon }) => (
                <article
                  key={title}
                  className="flex min-w-0 flex-col rounded-2xl border bg-card p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-elegant"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-foreground">{title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-7 text-muted-foreground">
                    {description}
                  </p>
                  <p className="mt-3 text-sm font-bold text-primary">
                    تبدأ الخدمة من {product.price} ر.س
                  </p>
                  <div className="mt-5 grid gap-2">
                    <a
                      href={storeLink(product.url, title)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() =>
                        ttqTrack("ClickButton", {
                          content_id: product.url,
                          content_type: "product",
                          content_name: title,
                        })
                      }
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-center text-sm font-bold text-primary-foreground"
                    >
                      التفاصيل والشراء <ArrowLeft className="size-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#order"
                      onClick={() => ttqTrack("ClickButton", { content_name: title })}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-center text-sm font-bold text-foreground hover:border-primary"
                    >
                      اسأل عن الخدمة <MessageCircle className="size-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <Section
        id="tools"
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
        id="samples"
        eyebrow="معاينات"
        title="نماذج من أعمال نيفاي"
        description="استعرض أغلفة وصفحات داخلية حقيقية من نماذج منشورة، ثم اطلب عملًا مشابهًا أو مخصصًا."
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
        id="testimonials"
        eyebrow="آراء العملاء"
        title="كلمات وصلتنا بعد إنجاز الأعمال"
        description="رسائل حقيقية من معلمات جرّبن خدمات نيفاي."
      >
        <Testimonials />
      </Section>

      <Section
        id="order"
        eyebrow="طلب واضح وآمن"
        title="أرسل طلبك على واتساب بعد مراجعته"
        description="أدخل معلومات التواصل، راجع الملخص، ثم انسخه وافتح محادثة واتساب بنفسك. لا تُرسل بيانات الطلاب أو الملفات الحساسة عبر النموذج."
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
          {FAQS.filter(([question, answer]) =>
            `${question} ${answer}`.includes(faqQuery.trim()),
          ).map(([question, answer]) => (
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
            !FAQS.some(([question, answer]) =>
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
