import { ArrowLeft, BarChart3, CheckCircle2, Eye, FolderOpen, Package, Target } from "lucide-react";
import { openSample } from "@/components/nivay/Samples";
import {
  afterCode,
  ar,
  BUNDLE,
  bundleSaving,
  SEPARATE_TOTAL,
  SERVICES,
  sar,
  storeUrl,
  type Service,
} from "@/lib/studio";
import { SEASON } from "./Extras";
import { useOffer } from "@/components/nivay/Offer";
import {
  btnPrimary,
  card,
  Price,
  SectionTitle,
  StoreLink,
  trackStore,
  WaIcon,
  WaLink,
} from "./common";

export function PromotionCard() {
  return (
    <section className="rounded-3xl bg-royal p-5 text-primary-foreground shadow-elegant">
      <h2 className="font-display text-xl font-bold">تقييمك هذا العام يدخل في ترقيتك</h2>
      <p className="mt-2 leading-8 text-primary-foreground/90">
        الترقية إلى معلم متقدم أو خبير تشترط ألا يقل تقويم الأداء الوظيفي في آخر ٣ سنوات عن «جيد
        جدًا». خلّ ملفك جاهز قبل التقييم، وركّز أنت على طلابك.
      </p>
    </section>
  );
}

// Semester dates: Ministry calendar 1448 (mid-year break ends Sat 16 Jan 2027, year ends Thu 24 Jun 2027).
const MILESTONES = [
  ["الأحد ١٧ يناير", "بداية الفصل الثاني", "ابنِ خطتك العلاجية على نتائج الفصل الأول"],
  ["أبريل (متوقع)", "اختبارات نافس", "٣ و٦ ابتدائي و٣ متوسط (رياضيات، علوم، قراءة)"],
  ["أبريل–مايو (متوقع)", "التقييم الذاتي ثم تقييم المدير في فارس", "ملفك لازم يكون جاهز قبلها"],
  ["الخميس ٢٤ يونيو", "نهاية العام الدراسي", ""],
] as const;

export function Milestones() {
  return (
    <section className={card} aria-labelledby="milestones-title">
      <h2 id="milestones-title" className="font-display text-xl font-bold text-foreground">
        📅 أهم محطات الفصل الثاني
      </h2>
      <ol className="mt-4 space-y-3 border-r-2 border-primary/25 pr-4">
        {MILESTONES.map(([date, title, detail]) => (
          <li key={date} className="relative">
            <span
              aria-hidden="true"
              className="absolute -right-[1.4rem] top-2 size-3 rounded-full bg-primary ring-4 ring-card"
            />
            <p className="text-sm font-bold text-primary">{date}</p>
            <p className="font-bold leading-7 text-foreground">{title}</p>
            {detail && <p className="text-sm leading-6 text-muted-foreground">{detail}</p>}
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs leading-6 text-muted-foreground">
        مواعيد نافس والتقييم حسب جدول العام الماضي، وتتأكد عند إعلان الوزارة.
      </p>
    </section>
  );
}

/** The interactive sample that shows what each service delivers. */
const SAMPLE_FOR = {
  portfolio: "portfolio",
  impact: "impact",
  initiative: "initiative",
  bundle: "portfolio",
};

const ICONS = { portfolio: FolderOpen, impact: BarChart3, initiative: Target, bundle: Package };

function ServiceCard({ service }: { service: Service }) {
  const Icon = ICONS[service.id];
  return (
    <article
      id={`service-${service.id}`}
      className={`${card} flex scroll-mt-24 flex-col transition hover:-translate-y-1 hover:shadow-elegant`}
      aria-labelledby={`svc-${service.id}`}
    >
      <h3
        id={`svc-${service.id}`}
        className="flex items-start gap-3 font-display text-xl font-bold leading-8 text-foreground"
      >
        <span
          className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-blue/15 text-primary"
          aria-hidden="true"
        >
          <Icon className="size-5" />
        </span>
        <span>{service.name}</span>
      </h3>
      <p className="mt-1 text-sm leading-7 text-muted-foreground">{service.line}</p>
      <p className="mt-4 flex items-center gap-2 text-sm font-bold leading-7 text-foreground">
        <CheckCircle2 className="size-4 shrink-0 text-primary" aria-hidden="true" />
        يشمل:
      </p>
      <ol className="mt-2 space-y-2">
        {service.points.map((point, index) => (
          <li key={point} className="flex gap-2.5 text-sm leading-7 text-foreground">
            <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
              {ar(index + 1)}
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={() => openSample(SAMPLE_FOR[service.id])}
        className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-sky-blue/10 px-4 text-sm font-bold text-primary hover:bg-sky-blue/20"
      >
        <Eye className="size-4" aria-hidden="true" /> تصفّح نموذجًا تفاعليًا قبل الطلب
      </button>
      <div className="mt-auto pt-4">
        <Price price={service.price} />
        <p className="mt-1 text-sm font-semibold text-muted-foreground">
          التسليم المتوقع: {service.delivery} من اكتمال بياناتك
        </p>
      </div>
      <div className="mt-3 grid gap-2">
        <StoreLink service={service} utm={service.utm} className={btnPrimary}>
          اطلب من المتجر <ArrowLeft className="size-4" aria-hidden="true" />
        </StoreLink>
        <WaLink
          place={service.utm}
          text={`السلام عليكم، عندي سؤال عن ${service.name}`}
          className="inline-flex min-h-11 items-center justify-center gap-1.5 text-sm font-bold text-[#0f7a40]"
        >
          <WaIcon className="size-4" /> عندك سؤال عن هذي الخدمة؟ اسألنا واتساب
        </WaLink>
      </div>
    </article>
  );
}

/** The season bundle, moved here from the top bar and the hero. */
export function SeasonCard() {
  return (
    <a
      href={storeUrl(SEASON.url, "season_card")}
      target="_blank"
      rel="noreferrer"
      onClick={() => trackStore("season_card", SEASON.price)}
      className="mb-4 flex flex-col gap-3 rounded-3xl bg-royal p-5 text-primary-foreground shadow-elegant motion-safe:transition hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between"
    >
      <span>
        <span className="block text-xs font-bold opacity-85">
          عرض موسمي لين آخر يوم في الفصل ({SEASON.until})
        </span>
        <span className="mt-1 block font-display text-xl font-bold">باقة نهاية الفصل الأول</span>
        <span className="mt-1 block text-sm leading-6 opacity-90">
          محلل نتائج الطلاب + تقرير قياس الأثر + خطة علاجية لفصلك
        </span>
      </span>
      <span className="flex items-center justify-between gap-4">
        <span>
          <b className="font-display text-2xl">{ar(SEASON.price)}</b>{" "}
          <span className="text-sm">ر.س</span>{" "}
          <s className="text-sm opacity-75">{ar(SEASON.regular)} ر.س</s>
        </span>
        <span className="inline-flex min-h-11 items-center rounded-full bg-primary-foreground px-4 text-sm font-bold text-primary">
          اطلب الباقة
        </span>
      </span>
    </a>
  );
}

export function ServiceCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <ServiceCard service={SERVICES.portfolio} />
      <ServiceCard service={SERVICES.impact} />
      <ServiceCard service={SERVICES.initiative} />
    </div>
  );
}

export function Bundle() {
  const offer = useOffer();
  const final = offer ? afterCode(BUNDLE.price) : BUNDLE.price;
  const saving = bundleSaving();
  return (
    <section
      id="bundle"
      className="relative scroll-mt-20 rounded-3xl border-2 border-primary bg-card p-5 shadow-elegant"
      aria-labelledby="bundle-title"
    >
      {saving && (
        <span className="absolute -top-3.5 left-5 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
          الأوفر
        </span>
      )}
      <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
        <div>
          <h2
            id="bundle-title"
            className="flex items-center gap-3 font-display text-xl font-bold text-foreground"
          >
            <span
              className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-blue/15 text-primary"
              aria-hidden="true"
            >
              <Package className="size-5" />
            </span>
            {BUNDLE.name}
          </h2>
          <ul className="mt-3 grid gap-1.5 sm:grid-cols-3 md:grid-cols-1">
            {BUNDLE.points.map((point) => (
              <li key={point} className="flex items-center gap-2 font-semibold text-foreground">
                <CheckCircle2 className="size-4 shrink-0 text-primary" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="md:min-w-72">
          <dl className="grid gap-1.5 rounded-2xl bg-muted/60 p-3 text-sm">
            {saving && (
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">لو طلبتها منفصلة</dt>
                <dd>
                  <s className="text-muted-foreground">
                    {ar(sar(offer ? afterCode(SEPARATE_TOTAL) : SEPARATE_TOTAL))} ر.س
                  </s>
                </dd>
              </div>
            )}
            <div className="flex justify-between gap-3">
              <dt className="font-bold text-foreground">بالباقة{offer ? " بعد الكود" : ""}</dt>
              <dd className="font-display text-2xl font-bold tabular-nums text-primary">
                {ar(sar(final))} <span className="text-base">ر.س</span>
              </dd>
            </div>
          </dl>
          {saving && (
            <p className="mt-2 flex flex-wrap items-center gap-2 text-sm font-bold text-[#0f7a40]">
              <span className="rounded-full bg-[#0f7a40]/10 px-2.5 py-0.5">
                توفّر {ar(sar(offer ? afterCode(saving.amount) : saving.amount))} ر.س
              </span>
              <span className="rounded-full bg-[#0f7a40]/10 px-2.5 py-0.5">
                يعني {ar(saving.percent)}٪ أقل
              </span>
            </p>
          )}
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            طلب واحد ودفعة واحدة للخدمات الثلاث بدل ثلاث طلبات. التسليم المتوقع: {BUNDLE.delivery}.
          </p>
          <StoreLink service={BUNDLE} utm="bundle" className={`${btnPrimary} mt-4 w-full`}>
            اطلب الباقة <ArrowLeft className="size-4" aria-hidden="true" />
          </StoreLink>
        </div>
      </div>
    </section>
  );
}

export function GuaranteesStrip() {
  const items = [
    ["✏️", "تعديل مجاني خلال 7 أيام"],
    ["✅", "على عناصر الأداء الـ11"],
    ["🤝", "نبدأ بعد تأكيد الطلب"],
  ] as const;
  return (
    <ul className="grid grid-cols-3 gap-2" aria-label="مزايا الطلب">
      {items.map(([icon, text]) => (
        <li
          key={text}
          className="flex flex-col items-center gap-1 rounded-2xl bg-card px-2 py-3 text-center text-xs font-bold leading-5 text-foreground shadow-sm ring-1 ring-border"
        >
          <span className="text-xl" aria-hidden="true">
            {icon}
          </span>
          {text}
        </li>
      ))}
    </ul>
  );
}

export function Comparison() {
  const template = ["تحمّله وتعبّيه بنفسك", "تدوّر على الشواهد", "تنسّق كل صفحة", "ساعات من وقتك"];
  const nivay = [
    "نجهّزه باسمك وبياناتك",
    "مرتب على العناصر الـ11",
    "شواهد بالباركود",
    "تعديل مجاني 7 أيام",
  ];
  return (
    <section>
      <SectionTitle>ليش نيفاي ستوديو؟</SectionTitle>
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-2xl border bg-muted/50 p-3.5">
          <p className="font-bold text-muted-foreground">قالب جاهز</p>
          <ul className="mt-2 space-y-2 text-sm leading-6 text-muted-foreground">
            {template.map((t) => (
              <li key={t}>✕ {t}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border-2 border-[#0f7a40] bg-card p-3.5">
          <p className="font-bold text-foreground">نيفاي ستوديو ✅</p>
          <ul className="mt-2 space-y-2 text-sm font-semibold leading-6 text-foreground">
            {nivay.map((t) => (
              <li key={t}>
                <span className="text-[#0f7a40]">✓</span> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = ["اطلب من المتجر بالكود", "أرسل بياناتك على واتساب", "استلم ملفك جاهزًا"];
  return (
    <section>
      <SectionTitle>كيف تعمل؟</SectionTitle>
      <ol className="grid gap-2.5">
        {steps.map((step, index) => (
          <li
            key={step}
            className="flex items-center gap-3 rounded-2xl bg-card p-3.5 shadow-sm ring-1 ring-border"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary font-display font-bold text-primary-foreground">
              {index + 1}
            </span>
            <span className="font-bold text-foreground">{step}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
