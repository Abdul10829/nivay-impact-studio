// Fixed values and pure logic for the TikTok bio page (studio.nivay.store).
// Everything here is checked by src/lib/studio.test.ts.
import { TIKTOK_DISCOUNT } from "./nivay";

/** The only WhatsApp line on the page (0599904143). */
export const PRIMARY_WA = "966599904143";

/** Start of the second semester: Sunday 17 Jan 2027, 00:00 Riyadh (UTC+3). */
export const SEMESTER_START = new Date("2027-01-17T00:00:00+03:00");

/** Default tags on store links: a visit with no known source counts as direct. */
export const UTM = { source: "direct", medium: "studio", campaign: "evaluation" } as const;

export function storeUrl(base: string, content: string) {
  const url = new URL(base);
  url.searchParams.set("utm_source", UTM.source);
  url.searchParams.set("utm_medium", UTM.medium);
  url.searchParams.set("utm_campaign", UTM.campaign);
  url.searchParams.set("utm_content", content);
  return url.toString();
}

type Campaign = Partial<Record<"utm_source" | "utm_medium" | "utm_campaign", string>>;

/**
 * Store links are built as direct/studio. At click time they take the visit's real source:
 * the visit's own UTM (carried onto the order link), TikTok for tiktok.com, another site as
 * a referral, and direct when there is none. Links shared on WhatsApp carry
 * utm_source=whatsapp, so those visits arrive with their own UTM.
 */
export function attributeStoreLink(href: string, campaign: Campaign, referrer = "") {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return href;
  }
  if (url.hostname !== "nivay.store" || !url.searchParams.has("utm_source")) return href;
  if (campaign.utm_source) {
    url.searchParams.set("utm_source", campaign.utm_source);
    url.searchParams.set("utm_medium", campaign.utm_medium || "referral");
    if (campaign.utm_campaign) url.searchParams.set("utm_campaign", campaign.utm_campaign);
    return url.toString();
  }
  let from = "";
  try {
    from = referrer ? new URL(referrer).hostname.replace(/^www\./, "") : "";
  } catch {
    /* A malformed referrer counts as none. */
  }
  if (!from || /(^|\.)nivay\.store$/.test(from)) return href;
  if (/tiktok\.com$/.test(from)) {
    url.searchParams.set("utm_source", "tiktok");
    url.searchParams.set("utm_medium", "bio");
    return url.toString();
  }
  url.searchParams.set("utm_source", from);
  url.searchParams.set("utm_medium", "referral");
  return url.toString();
}

export function waUrl(text: string, number = PRIMARY_WA) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/** 966599904143 -> "0599904143" */
export function localNumber(number: string) {
  return `0${number.replace(/^966/, "")}`;
}

export function afterCode(price: number) {
  return Math.round(price * (1 - TIKTOK_DISCOUNT) * 100) / 100;
}

/** Western digits to Arabic-Indic ones for text the visitor reads: "149" -> "١٤٩". */
export function ar(value: number | string) {
  return String(value).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]!);
}

/** 119.2 -> "119.20", 149 -> "149" */
export function sar(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

export type ServiceId = "portfolio" | "impact" | "initiative" | "bundle";

export type Service = {
  id: ServiceId;
  emoji: string;
  /** Name as it appears in the Salla store. */
  name: string;
  line: string;
  price: number;
  url: string;
  utm: string;
  /** Expected working days from the day the payment and all the data arrive. */
  delivery: string;
  points: string[];
};

const slug = (id: number, text: string) => `https://nivay.store/p${id}-${encodeURIComponent(text)}`;

export const SERVICES: Record<Exclude<ServiceId, "bundle">, Service> = {
  portfolio: {
    id: "portfolio",
    emoji: "📁",
    name: "خدمة «ملفك جاهز باسمك» — ملف الإنجاز المهني",
    line: "ملف مرتّب باسمك على عناصر الأداء الوظيفي الـ11",
    price: 149,
    url: "https://nivay.store/p1663764573-portfolio-done-for-you",
    utm: "card_portfolio",
    delivery: "٣–٥ أيام عمل",
    points: [
      "العناصر الـ11 مرتبة بأوزانها الرسمية (9 عناصر بـ10٪ وعنصران بـ5٪)",
      "شاهد مؤرخ لكل عنصر من الفصلين، وليس الفصل الأول فقط",
      "تحليل نتائج الفصل الأول مع خطة علاجية وإثرائية",
      "توثيق التواصل مع أولياء الأمور ومجتمعات التعلم والتطوير المهني",
      "باركود لكل شاهد، والملف جاهز قبل التقييم الذاتي",
    ],
  },
  impact: {
    id: "impact",
    emoji: "📊",
    name: "خدمة تقرير قياس أثر جاهز",
    line: "تقرير PDF لمادة واحدة من نتائج طلابك",
    price: 39,
    url: slug(538112779, "خدمة-تقرير-قياس-أثر-جاهز-نجهّزه-عنك"),
    utm: "card_impact",
    delivery: "١–٢ يوم عمل",
    points: [
      "اختبار قبلي وبعدي لنفس الطلاب ونفس المهارات",
      "متوسط كل اختبار ونسبة التحسن برسم بياني واضح",
      "تصنيف الطلاب: متقدم، متوسط، يحتاج دعم",
      "قرار علاجي أو إثرائي مبني على النتائج",
      "ربط التقرير بعنصري تحليل النتائج وتحسينها (20٪ من التقييم)",
    ],
  },
  initiative: {
    id: "initiative",
    emoji: "🎯",
    name: "خدمة مبادرة كاملة: اختبارات وتقرير أثر وشواهد",
    line: "اختبارات قبلي وبعدي، تقرير أثر، وشواهد بالباركود",
    price: 149,
    url: slug(1305267236, "خدمة-مبادرة-كاملة-اختبارات-وتقرير-أثر-وشواهد-نجهّزه-عنك"),
    utm: "card_initiative",
    delivery: "٥–٧ أيام عمل",
    points: [
      "مشكلة محددة من نتائج الفصل الأول أو مهارات نافس",
      "هدف قابل للقياس ومدة زمنية واضحة",
      "اختبار قبلي قبل بدء المبادرة",
      "تنفيذ موثق بالصور والتواريخ واستراتيجيات متنوعة",
      "اختبار بعدي وتقرير أثر وشواهد بالباركود",
    ],
  },
};

export const BUNDLE: Service = {
  id: "bundle",
  emoji: "📦",
  name: "الباقة الكاملة",
  line: "ملف الإنجاز + تقرير قياس الأثر + مبادرة كاملة",
  price: 299,
  url: slug(136214682, "الباقة-الكاملة-ملف-الإنجاز-تقرير-قياس-الأثر-مبادرة-كاملة-نجهّزها-عنك"),
  utm: "bundle",
  delivery: "٧–١٠ أيام عمل",
  points: ["ملف الإنجاز المهني", "تقرير قياس الأثر", "مبادرة بقبلي وبعدي وشواهد"],
};

/** Sum of the three services before any discount. */
export const SEPARATE_TOTAL =
  SERVICES.portfolio.price + SERVICES.impact.price + SERVICES.initiative.price;

/** What the bundle saves against ordering the three services one by one. */
export function bundleSaving(final = BUNDLE.price) {
  const amount = Math.round((SEPARATE_TOTAL - final) * 100) / 100;
  return { amount, percent: Math.round((amount / SEPARATE_TOTAL) * 100) };
}

export function serviceById(id: ServiceId): Service {
  return id === "bundle" ? BUNDLE : SERVICES[id];
}

// ---------- Quiz ----------
export type QuizAnswers = [string, string, string];

export const QUIZ = [
  {
    q: "وش أكثر شيء شاغلك هالفصل؟",
    options: [
      { v: "portfolio", label: "ملف الأداء الوظيفي قبل التقييم" },
      { v: "results", label: "نتائج طلابي وقياس الأثر" },
      { v: "initiative", label: "مبادرة أو خطة علاجية (نافس)" },
      { v: "all", label: "كلها 😅" },
    ],
  },
  {
    q: "وش تدرّس؟",
    options: [
      { v: "primary", label: "ابتدائي" },
      { v: "middle", label: "متوسط" },
      { v: "secondary", label: "ثانوي" },
    ],
  },
  {
    q: "وش وضع ملفك الحين؟",
    options: [
      { v: "none", label: "ما بدأت" },
      { v: "scattered", label: "عندي أشياء متفرقة" },
      { v: "almost", label: "شبه جاهز وأبي ترتيب" },
    ],
  },
] as const;

export function quizResult([concern, stage, status]: QuizAnswers): {
  service: ServiceId;
  nafesLine: string | null;
} {
  let service: ServiceId =
    concern === "portfolio"
      ? "portfolio"
      : concern === "results"
        ? "impact"
        : concern === "initiative"
          ? "initiative"
          : "bundle";
  if (status === "none") service = "bundle";
  const nafesLine =
    stage === "primary"
      ? "إذا تدرّس ثالث أو سادس ابتدائي: صفّك من صفوف نافس، والمبادرة العلاجية تفيدك"
      : stage === "middle"
        ? "إذا تدرّس ثالث متوسط: صفّك من صفوف نافس، والمبادرة العلاجية تفيدك"
        : null;
  return { service, nafesLine };
}

// ---------- Readiness checker ----------
export const ELEMENTS = [
  { id: "duties", name: "أداء الواجبات الوظيفية", w: 10 },
  { id: "community", name: "التفاعل مع المجتمع المهني", w: 10 },
  { id: "parents", name: "التفاعل مع أولياء الأمور", w: 10 },
  { id: "strategies", name: "التنويع في استراتيجيات التدريس", w: 10 },
  { id: "improve", name: "تحسين نتائج المتعلمين", w: 10 },
  { id: "plan", name: "إعداد وتنفيذ خطة التعلم", w: 10 },
  { id: "tech", name: "توظيف تقنيات ووسائل التعلم المناسبة", w: 10 },
  { id: "environment", name: "تهيئة البيئة التعليمية", w: 5 },
  { id: "classroom", name: "الإدارة الصفية", w: 5 },
  { id: "analysis", name: "تحليل نتائج المتعلمين وتشخيص مستوياتهم", w: 10 },
  { id: "assessment", name: "تنوع أساليب التقويم", w: 10 },
] as const;

/** Which missing elements to name first: the results pair, then the most evidence-heavy ones. */
const PRIORITY = [
  "analysis",
  "improve",
  "strategies",
  "assessment",
  "plan",
  "parents",
  "community",
];

export function countWord(n: number) {
  if (n === 1) return "عنصر واحد";
  if (n === 2) return "عنصران";
  if (n <= 10) return `${n} عناصر`;
  return `${n} عنصرًا`;
}

export function checkerResult(checked: ReadonlySet<string>) {
  const percent = ELEMENTS.reduce((sum, e) => sum + (checked.has(e.id) ? e.w : 0), 0);
  const missing = ELEMENTS.filter((e) => !checked.has(e.id));
  if (missing.length === 0) {
    return { percent, missing, message: "ملفك مكتمل 👏 تبيه مرتب بالباركود؟" };
  }
  const opener =
    percent >= 70
      ? "ممتاز! ملفك قطع شوط."
      : percent >= 30
        ? "حلو! عندك أساس تبني عليه."
        : "بداية موفقة، وكل ملف يبدأ بخطوة.";
  const rank = (id: string) => {
    const i = PRIORITY.indexOf(id);
    return i === -1 ? PRIORITY.length : i;
  };
  const top = [...missing].sort((a, b) => b.w - a.w || rank(a.id) - rank(b.id)).slice(0, 2);
  const names = top.map((e) => e.name).join(" و");
  let message =
    missing.length <= 2
      ? `${opener} ينقصك ${countWord(missing.length)}: ${names}.`
      : `${opener} ينقصك ${countWord(missing.length)}، أهمها: ${names}.`;
  const results = missing.filter((e) => e.id === "analysis" || e.id === "improve");
  if (results.length) {
    message += " وتحليل النتائج وتحسينها معًا 20٪ من التقييم.";
  }
  return { percent, missing, message };
}

// ---------- Impact simulator ----------
export function improvement(pre: number, post: number) {
  if (!(pre > 0) || !Number.isFinite(post)) return null;
  return Math.round(((post - pre) / pre) * 1000) / 10;
}

// ---------- Countdown ----------
export function timeLeft(now: number, target = SEMESTER_START.getTime()) {
  const ms = target - now;
  if (ms <= 0) return null;
  const minutes = Math.floor(ms / 60000);
  return {
    days: Math.floor(minutes / 1440),
    hours: Math.floor((minutes % 1440) / 60),
    minutes: minutes % 60,
  };
}
