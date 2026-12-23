// ملف الإعدادات الوحيد للصفحة: الأسعار والروابط والعرض الموسمي.
// عدّل هنا فقط. كل سعر لازم يطابق صفحة المنتج في سلة، ويفحصه src/config/offers.test.ts.
// التواريخ بتوقيت الرياض (+03:00).
import { ar } from "@/lib/digits";

/** للتجربة: اكتب تاريخًا مثل "2027-01-05T10:00:00+03:00" وتتصرف الصفحة كأنه اليوم. اتركه null. */
export const PREVIEW_DATE: string | null = null;

/** للتجربة فقط: true يعرض المنتجات اللي ما لها رابط في سلة. لازم يبقى false وقت النشر. */
export const PREVIEW_PENDING: boolean = false;

/** لتثبيت عرض معيّن يدويًا: "nihaya1448" أو "f2_1448" أو "nafs1448". اتركه null عشان يتبدّل لوحده. */
export const FORCE_SEASON: SeasonId | null = null;

export const SAMPLES_SITE = "https://nivay-samples-site.vercel.app"; // بعد تفعيل الدومين: https://samples.nivay.store
export const TOOLS_SITE = "https://nivay-tools.vercel.app"; // بعد تفعيل الدومين: https://tools.nivay.store
export const WHATSAPP = "966599904143";
export const FREELANCE_NO = "FL-715921113";
/** متوسط كل التقييمات المسجلة في سلة يوم ١٣ ديسمبر ٢٠٢٦. حدّثهم مع بعض، أو خلّهم null ويختفي السطر. */
export const SALLA_RATING: { average: string; count: number; fiveStars: number } | null = {
  average: "4.8",
  count: 15,
  fiveStars: 14,
};

export type Product = {
  /** رقم المنتج في سلة. null = ما له صفحة في سلة للحين، فيبقى مخفي. */
  id: number | null;
  name: string;
  line: string;
  /** سطر إضافي تحت الوصف. */
  extra?: string;
  price: number;
  /** السعر قبل الخصم، كما هو في سلة. */
  was?: number;
  delivery?: string;
  /** اسم صفحة النموذج في موقع النماذج. */
  sample?: string;
  /** false يخفي المنتج من كل الصفحة. */
  enabled?: boolean;
  /** يظهر من هذا الوقت / يختفي عند هذا الوقت. */
  from?: string;
  until?: string;
};

// ---------- المواعيد ----------
/** بداية كل فترة. العرض الرئيسي والعدّاد والباقات وخريطة السنة كلها تقرأ من هنا. */
export const PERIODS = {
  /** ينتهي عرض نهاية الفصل ٧ يناير ١١:٥٩ م، ويبدأ عرض الفصل الثاني. */
  f2: "2027-01-08T00:00:00+03:00",
  nafs: "2027-02-15T00:00:00+03:00",
  final: "2027-05-01T00:00:00+03:00",
};

// ---------- الأسعار ----------
/** أسعار المفرد. غيّر الرقم هنا فقط، و«قبل الخصم» في الباقات ينحسب لحاله. */
const PRICE = {
  analyzer: 29,
  impact: 39,
  impactEvidence: 49,
  live: 49,
  portfolioSelf: 39,
  initiativeImpact: 99,
  nafs: 39,
  skillsMap: 79,
  portfolio: 99,
};

const DAYS_1_2 = "١–٢ يوم عمل";
const DAYS_5_7 = "٥–٧ أيام عمل";

export const PRODUCTS = {
  season: {
    id: 122780193,
    name: "باقة نهاية الفصل",
    line: "محلل النتائج + تقرير أثر لمادة واحدة + خطة علاجية لفصلك",
    price: 59,
    was: 87,
    delivery: DAYS_1_2,
    sample: "season-bundle",
    until: PERIODS.f2,
  },
  midYear: {
    id: null,
    name: "باقة مراجعة منتصف العام",
    line: "تقرير أثر + شواهد بالباركود + ملف الإنجاز الجاهز للتعبئة",
    price: 69,
    was: PRICE.impactEvidence + PRICE.portfolioSelf,
    sample: "impact-evidence",
    enabled: false,
    until: PERIODS.f2,
  },
  secondTerm: {
    id: null,
    name: "باقة بداية الفصل الثاني",
    line: "محلل النتائج + اختبار قبلي وبعدي وتقرير أثر",
    extra: "تشمل الخطة العلاجية",
    price: 109,
    was: PRICE.analyzer + PRICE.initiativeImpact,
    sample: "analyzer",
    enabled: false,
    from: PERIODS.f2,
  },
  nafsBundle: {
    id: null,
    name: "باقة نافس لفصلك",
    line: "محلل نافس + خريطة المهارات وبطاقات التدخل",
    extra: "موعد نافس: متوقع أبريل",
    price: 89,
    was: PRICE.nafs + PRICE.skillsMap,
    sample: "nafs",
    enabled: false,
    from: PERIODS.nafs,
  },
  impactBundle: {
    id: 1278999305,
    name: "باقة الأثر والشواهد",
    line: "تقرير أثر + دمج الشواهد في ملف واحد + استبانة النشاط",
    price: 79,
    was: 117,
    sample: "impact-evidence",
  },
  fileReview: {
    id: null,
    name: "مراجعة ملفك: وش ناقصك؟",
    line: "نراجع ملف إنجازك على العناصر الـ١١، ونرسل لك PDF فيه المكتمل والناقص",
    extra: "الـ١٩ تنخصم إذا طلبت بعدها ملفك جاهز باسمك",
    price: 19,
    enabled: false,
  },
  impact: {
    id: 538112779,
    name: "تقرير قياس الأثر — نجهّزه عنك",
    line: "ترسل نتائج طلابك، ويوصلك تقرير PDF مرتب لمادة واحدة",
    price: PRICE.impact,
    delivery: DAYS_1_2,
    sample: "impact",
  },
  live: {
    id: 247799615,
    name: "الأثر الحي — باركود يعرض فصلك يتحرك",
    line: "ترسل درجات القبلي والبعدي، ونرجّع لك رابط وباركود وورقة للطباعة",
    price: PRICE.live,
    delivery: DAYS_1_2,
  },
  portfolio: {
    id: 1663764573,
    name: "ملفك جاهز باسمك",
    line: "نرتّب ونصمّم ملفك من شواهدك وبياناتك أنت",
    price: PRICE.portfolio,
    delivery: "٣–٥ أيام عمل",
    sample: "portfolio",
  },
  impactEvidence: {
    id: 1439490958,
    name: "تقرير أثر + باركود الشواهد",
    line: "التقرير وشواهده في ملف واحد",
    price: PRICE.impactEvidence,
    delivery: DAYS_1_2,
    sample: "impact-evidence",
  },
  impactAdvanced: {
    id: 1804490960,
    name: "تقرير قياس الأثر المتقدم",
    line: "تحليل لكل مهارة وخطة علاجية مفصّلة",
    price: 79,
    delivery: DAYS_1_2,
    sample: "impact-advanced",
  },
  impactTwo: {
    id: 764667607,
    name: "وفّر لصفّين: تقريرين مع باركود الشواهد",
    line: "تقرير مستقل لكل صف ومعه شواهده",
    price: 89,
    delivery: DAYS_1_2,
    sample: "impact-evidence",
  },
  initiativeImpact: {
    id: 79716572,
    name: "اختبار قبلي وبعدي + تقرير قياس أثر",
    line: "نجهّز الاختبارين، وبعد النتائج نجهّز التقرير",
    price: PRICE.initiativeImpact,
    delivery: DAYS_5_7,
    sample: "impact-evidence",
  },
  programsShort: {
    id: 1776751760,
    name: "قياس أثر البرامج المدرسية — المختصرة",
    line: "حتى ٣ برامج",
    price: 149,
    sample: "school-programs",
  },
  programsFull: {
    id: 561712267,
    name: "قياس أثر البرامج المدرسية — الكاملة مع باركود",
    line: "كل برامجك بتصميم موحّد وباركود للشواهد",
    price: 299,
    sample: "school-programs",
  },
  school: {
    id: 173387322,
    name: "أثر مدرستك كلها",
    line: "لمدير ومديرة المدرسة والوكيل والوكيلة. حتى ٥ صفوف أو مواد، وكل صف زيادة +٢٩ ر.س",
    price: 199,
  },
  analyzer: {
    id: 1846278379,
    name: "محلل النتائج ١٤٤٨ + خطة علاجية تلقائية",
    line: "ملف Excel: تدخل الدرجات ويطلع التحليل",
    price: PRICE.analyzer,
    sample: "analyzer",
  },
  portfolioSelf: {
    id: 1517599883,
    name: "ملف الإنجاز جاهز للتعبئة",
    line: "تعبّيه بنفسك ويقول لك وش ناقص",
    price: PRICE.portfolioSelf,
    was: 49,
    sample: "portfolio",
  },
  completeBundle: {
    id: 2032733739,
    name: "الباقة الشاملة لملف الإنجاز والشواهد",
    line: "١٨ ملفًا: الإنجاز والشواهد والنماذج والمحلل",
    price: 79,
    was: 89,
    sample: "complete-bundle",
  },
  nafs: {
    id: 1346502741,
    name: "محلل نافس",
    line: "ملف Excel يحلّل نتائج التدريب على نافس",
    price: PRICE.nafs,
    sample: "nafs",
  },
  board: {
    id: 1230983768,
    name: "اللوحة الذكية للمعلم والمعلمة",
    line: "متابعة الطلاب والمهام في ملف Excel واحد",
    price: 59,
  },
  survey: {
    id: 1700682799,
    name: "استبانة قياس الأثر",
    line: "استبانة قبلية وبعدية نجهّزها من خطة نشاطك",
    price: 29,
  },
  skillsMap: {
    id: 989592454,
    name: "خريطة المهارات وبطاقات التدخل",
    line: "نجهّزها عنك من نتائج فصلك",
    price: PRICE.skillsMap,
  },
  prompts: {
    id: 970508794,
    name: "أوامر الذكاء الاصطناعي للمعلم والمعلمة",
    line: "أوامر جاهزة لكتابة الشواهد والتقارير",
    price: 19,
  },
  growthPlan: {
    id: 1341439687,
    name: "خطة التطوير المهني",
    line: "أهدافك وأنشطتك ومواعيدها في ملف Excel",
    price: 19,
  },
} satisfies Record<string, Product>;

export type ProductKey = keyof typeof PRODUCTS;

export function product(key: ProductKey): Product {
  return PRODUCTS[key];
}

/**
 * الصف الأول: ٣ بطاقات فقط. العرض الرئيسي أولها دائمًا، وبعده الباقي بالترتيب.
 * المنتج اللي يظهر هنا ما يتكرر في القوائم تحت.
 */
export const FIRST_ROW: ProductKey[] = ["impact", "portfolio", "impactEvidence"];
/** المدخل الرخيص تحت الصف الأول، وجنبه رابط للمنتج الثاني. */
export const ENTRY: { product: ProductKey; next: ProductKey } = {
  product: "fileReview",
  next: "portfolio",
};
/** قسم الباقات. كل باقة تظهر وتختفي حسب from وuntil فوق. */
export const BUNDLES: ProductKey[] = [
  "season",
  "midYear",
  "secondTerm",
  "nafsBundle",
  "impactBundle",
  "completeBundle",
];
/** شارة البطاقة الأولى إذا فيها خصم. «الأكثر طلبًا» تُكتب فقط إذا أرقام سلة تثبتها. */
export const FIRST_CARD_BADGE = "الأوفر";
/** قسم المدارس الظاهر: لمدير ومديرة المدرسة والوكيل والوكيلة. */
export const SCHOOLS: ProductKey[] = ["programsShort", "school", "programsFull"];
export const MORE_SERVICES: ProductKey[] = [
  "live",
  "impactEvidence",
  "impactAdvanced",
  "impactTwo",
  "initiativeImpact",
  "skillsMap",
];
export const READY_TOOLS: ProductKey[] = [
  "analyzer",
  "portfolioSelf",
  "nafs",
  "board",
  "survey",
  "prompts",
  "growthPlan",
];

// ---------- أول شاشة: الأثر الحي ----------
/** null يرجّع أول شاشة لعرض الموسم. الشريط العلوي يبقى لعرض الموسم في الحالتين. */
export const LIVE_HERO: { product: ProductKey; headline: string; line: string; cta: string; watch: string } | null = {
  product: "live",
  headline: "خلّ الإدارة تشوف فصلك يتحرك",
  line: "أرسل درجات القبلي والبعدي، ونرجّع لك باركود يعرض التحسّن.",
  cta: `اطلبه بـ${ar(PRICE.live)} ر.س`,
  watch: "شوف العرض كامل بالصوت",
};

// ---------- العرض الرئيسي ----------
export type SeasonId = "nihaya1448" | "f2_1448" | "nafs1448";
type Offer = {
  product: ProductKey;
  headline: string;
  cta: string;
  /** السطر تحت الزر. */
  promise: string;
  ogImage: string;
  metaDescription: string;
};
export type Season = Offer & {
  /** هو نفسه utm_campaign. */
  id: SeasonId;
  /** يبدأ من هذا الوقت ويستمر إلى بداية العرض اللي بعده. */
  from: string;
  /** true يظهر عدّاد ينتهي عند بداية العرض اللي بعده. */
  countdown?: boolean;
  countdownLabel?: string;
  /** يظهر بداله إذا منتج العرض مخفي (ما له رابط في سلة). */
  fallback?: Offer;
};

const SERVICE_PROMISE = ["تسليم ١–٢ يوم عمل من اكتمال بياناتك", "تعديلات مجانية إلين ترضى", "دفع آمن عبر سلة"].join(" · ");
/** "باقة نهاية الفصل ٥٩ بدل ٨٧": تُكتب من الأسعار فوق. */
export function priceLine(item: Product) {
  return `${item.name} ${ar(item.price)}${item.was ? ` بدل ${ar(item.was)}` : " ر.س"}`;
}
const line = (key: ProductKey) => priceLine(product(key));

/** الصفحتان داخل الجوال في أعلى الصفحة، حسب نموذج منتج العرض. الباقي يأخذ صورة تقرير الأثر. */
export const HERO_PAGES: Record<string, { pages: [string, string]; alt: string }> = {
  nafs: {
    pages: ["nafs-2", "nafs-1"],
    alt: "صفحة من نموذج محلل نافس: إتقان الفصل في كل مجال وكل مستوى",
  },
  analyzer: {
    pages: ["analyzer-2", "analyzer-3"],
    alt: "صفحة من نموذج محلل النتائج: متوسط كل مهارة وتوزيع الفئات",
  },
  default: {
    pages: ["impact-2", "impact-3"],
    alt: "صفحة من نموذج تقرير قياس أثر: متوسط الفصل قبل وبعد ورسم لكل مهارة",
  },
};

export const SEASONS: Season[] = [
  {
    id: "nihaya1448",
    from: "2026-01-01T00:00:00+03:00",
    product: "season",
    headline: "نتائجك القبلية والبعدية تتحول لتقرير أثر وخطة علاجية خلال ١–٢ يوم عمل",
    cta: "اطلبها الحين",
    countdown: true,
    countdownLabel: "تنتهي الخميس ٧ يناير",
    promise: SERVICE_PROMISE,
    ogImage: "/og-nihaya1448.jpg",
    metaDescription: `${line("season")}: محلل نتائج وتقرير قياس أثر وخطة علاجية لفصلك. نجهّزها عنك من نتائج طلابك خلال ١–٢ يوم عمل، للمعلم والمعلمة.`,
  },
  {
    id: "f2_1448",
    from: PERIODS.f2,
    product: "secondTerm",
    headline: "ابدأ الفصل الثاني وأنت تعرف مستوى فصلك",
    cta: "اطلبها الحين",
    promise: "تعديلات مجانية إلين ترضى · دفع آمن عبر سلة",
    ogImage: "/og-f2-bundle-1448.jpg",
    metaDescription: `${line("secondTerm")}: محلل النتائج واختبار قبلي وبعدي وتقرير أثر، وتشمل الخطة العلاجية. للمعلم والمعلمة.`,
    fallback: {
      product: "impact",
      headline: "ابدأ الفصل الثاني وشواهدك جاهزة",
      cta: "اطلبه الحين",
      promise: SERVICE_PROMISE,
      ogImage: "/og-f2_1448.jpg",
      metaDescription: `${line("impact")}: PDF من نتائج طلابك، نجهّزه عنك خلال ١–٢ يوم عمل، للمعلم والمعلمة.`,
    },
  },
  {
    id: "nafs1448",
    from: PERIODS.nafs,
    product: "nafsBundle",
    headline: "اعرف وين يحتاج طلابك قبل نافس",
    cta: "اطلبها الحين",
    promise: "تعديلات مجانية إلين ترضى · دفع آمن عبر سلة",
    ogImage: "/og-nafs-bundle-1448.jpg",
    metaDescription: `${line("nafsBundle")}: محلل نافس مع خريطة المهارات وبطاقات التدخل لفصلك. للمعلم والمعلمة.`,
    fallback: {
      product: "nafs",
      headline: "اعرف وين يحتاج طلابك قبل نافس",
      cta: "اطلبه الحين",
      promise: "تحميل فوري بعد الدفع · ملف Excel · دفع آمن عبر سلة",
      ogImage: "/og-nafs1448.jpg",
      metaDescription: `${line("nafs")}: ملف Excel يحلّل نتائج التدريب ويوضح المهارات الأضعف، تحمّله فورًا بعد الدفع، للمعلم والمعلمة.`,
    },
  },
];

// ---------- خريطة السنة ----------
// المحطات تتبدّل مع الفترات فوق. آخر يوم دراسي ٢٤ يونيو ٢٠٢٧ من تقويم وزارة التعليم.
// نافس ما أُعلن موعده، فنكتب «متوقع». لا تضف تاريخ اختبارات بدون مصدر رسمي.
export type Station = {
  from: string;
  when: string;
  title: string;
  need: string;
  /** أول منتج ظاهر اليوم من هالقائمة يصير زر الطلب. */
  products: ProductKey[];
  /** منتج ثاني كرابط تحت الزر. */
  also?: { product: ProductKey; label: string };
  /** نموذج إضافي في موقع النماذج. */
  extraSample?: { label: string; sample: string };
};
export const SCHOOL_YEAR_END = "2027-06-25T00:00:00+03:00";
export const YEAR_MAP: Station[] = [
  {
    from: "2026-01-01T00:00:00+03:00",
    when: "الحين – ١١ فبراير",
    title: "المراجعة النصفية للأداء الوظيفي",
    need: "موعدها ١٧ يناير – ١١ فبراير: جهّز شاهد واضح لكل عنصر قبلها.",
    products: ["midYear", "impactEvidence"],
    also: { product: "portfolioSelf", label: "ملف إنجاز للتعبئة" },
  },
  {
    from: PERIODS.f2,
    when: "٨ يناير – منتصف فبراير",
    title: "تحليل النتائج والخطط العلاجية",
    need: "تعرف مين يحتاج دعم، وفي أي مهارة.",
    products: ["secondTerm", "analyzer"],
    extraSample: { label: "نموذج الخطة العلاجية", sample: "remedial" },
  },
  {
    from: PERIODS.nafs,
    when: "منتصف فبراير – أبريل",
    title: "الاستعداد لنافس (متوقع أبريل)",
    need: "تقفل فجوات المؤشرات قبل الاختبار.",
    products: ["nafsBundle", "nafs"],
  },
  {
    from: PERIODS.final,
    when: "١١ أبريل – ٢٤ يونيو",
    title: "تقييم الأداء الوظيفي وتقارير الأثر",
    need: "توضّح تحسّن طلابك وطالباتك بالأرقام.",
    products: ["impact"],
    also: { product: "completeBundle", label: "الباقة الشاملة" },
  },
];

// ---------- احسبها بنفسك ----------
export const FREE_TOOLS: { slug: string; title: string; text: string }[] = [
  { slug: "improvement", title: "نسبة التحسّن", text: "قبلي وبعدي، وجملة جاهزة للتقرير" },
  { slug: "readiness", title: "جاهزية الأداء الوظيفي", text: "وش ناقصك من العناصر الـ١١" },
  { slug: "mastery", title: "نسبة الإتقان", text: "كم طالب أتقن المهارة" },
  { slug: "nafs", title: "فجوات نافس", text: "خريطة أحمر وأصفر وأخضر" },
];

// ---------- آراء حقيقية، بدون أسماء ----------
// الأول رسالة واتساب منشورة بإذن صاحبتها. الثاني والثالث نص التقييمات المكتوبة في سلة كاملًا.
// لا تضف رأيًا ما وصلنا فعلًا.
export const REVIEWS: { text: string; who: string; source: string }[] = [
  {
    text: "صراحة أبدعتِ في تصميم ملفي، وأبهرتني بجمال تنسيقك ورقي ذوقك وعنايتك بأدق التفاصيل، فكانت النتيجة أجمل مما تخيلت.",
    who: "معلمة، طلبت ملف إنجاز",
    source: "رسالة واتساب بعد التسليم",
  },
  { text: "رائع و احترافي ❤️❤️❤️❤️", who: "من جدة", source: "تقييم ٥ نجوم في سلة" },
  { text: "رائع جداً بارك الله فيك 🌷", who: "من الرياض", source: "تقييم ٥ نجوم في سلة" },
];

export const FAQS: [string, string][] = [
  ["لازم يكون عندي نتائج قبلية وبعدية؟", "لتقرير الأثر نعم، ولنفس المهارات. إذا عندك القبلية بس، نجهّز لك تقرير تشخيص وخطة علاجية."],
  ["وش أرسل لكم؟ وتحتاجون أسماء الطلاب والطالبات؟", "ترسل الدرجات صورة أو Excel، وتكفي الأرقام أو الأحرف الأولى. ولا ترسل صورًا تظهر فيها الوجوه."],
  [
    "متى أستلم؟ وأقدر أعدّل؟",
    "تقرير الأثر وباقة نهاية الفصل ١–٢ يوم عمل، وملف الإنجاز ٣–٥، والمبادرة ٥–٧، والباقة الكاملة ٧–١٠ أيام عمل، من اكتمال بياناتك. وملفات Excel تحمّلها فورًا بعد الدفع. والتعديلات على نفس طلبك مجانية إلين ترضى.",
  ],
  ["تكتبون شواهد أو أرقام من عندكم؟", "لا. نرتّب ونحلّل اللي ترسله فقط، والناقص نوضحه لك."],
  ["ملفاتكم معتمدة من الوزارة؟ وتضمن درجة التقييم؟", "لا. نيفاي خدمة تنظيمية مستقلة، والتقييم عند مدرستك."],
  ["كيف أطلب وأدفع؟", "اضغط «اطلب» وادفع من صفحة المنتج في سلة (مدى والبطاقة الائتمانية وApple Pay)، وبعدها نتواصل معك على الواتساب ونستلم بياناتك."],
];
