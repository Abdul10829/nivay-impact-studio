// ملف الإعدادات الوحيد للصفحة: الأسعار والروابط والعرض الموسمي.
// عدّل هنا فقط. كل سعر لازم يطابق صفحة المنتج في سلة، ويفحصه src/config/offers.test.ts.
// التواريخ بتوقيت الرياض (+03:00).

/** للتجربة: اكتب تاريخًا مثل "2027-01-05T10:00:00+03:00" وتتصرف الصفحة كأنه اليوم. اتركه null. */
export const PREVIEW_DATE: string | null = null;

/** لتثبيت عرض معيّن يدويًا: "nihaya1448" أو "f2_1448" أو "nafs1448" أو "taqyeem1448". اتركه null عشان يتبدّل لوحده. */
export const FORCE_SEASON: SeasonId | null = null;

export const SAMPLES_SITE = "https://nivay-samples-site.vercel.app"; // بعد تفعيل الدومين: https://samples.nivay.store
export const TOOLS_SITE = "https://nivay-tools.vercel.app"; // بعد تفعيل الدومين: https://tools.nivay.store
export const WHATSAPP = "966599904143";
export const FREELANCE_NO = "FL-715921113";
/** متوسط كل التقييمات المسجلة في سلة يوم ١٣ ديسمبر ٢٠٢٦. حدّثهم مع بعض، أو خلّهم null ويختفي السطر. */
export const SALLA_RATING: { average: string; count: number } | null = {
  average: "4.8",
  count: 15,
};

export type Product = {
  id: number;
  name: string;
  line: string;
  price: number;
  /** السعر قبل الخصم، كما هو في سلة. */
  was?: number;
  delivery?: string;
  /** اسم صفحة النموذج في موقع النماذج. */
  sample?: string;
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
  },
  impact: {
    id: 538112779,
    name: "تقرير قياس الأثر — نجهّزه عنك",
    line: "ترسل نتائج طلابك، ويوصلك تقرير PDF مرتب لمادة واحدة",
    price: 39,
    delivery: DAYS_1_2,
    sample: "impact",
  },
  portfolio: {
    id: 1663764573,
    name: "ملف إنجازك جاهز باسمك",
    line: "نرتّب ونصمّم ملفك من شواهدك وبياناتك أنت",
    price: 99,
    delivery: "٣–٥ أيام عمل",
    sample: "portfolio",
  },
  impactEvidence: {
    id: 1439490958,
    name: "تقرير أثر + باركود الشواهد",
    line: "التقرير وشواهده في ملف واحد",
    price: 49,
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
    price: 99,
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
    name: "تقرير أثر المدرسة",
    line: "للقائد والقائدة والوكيل والوكيلة. حتى ٥ صفوف، وكل صف زيادة ٢٩ ر.س",
    price: 199,
  },
  analyzer: {
    id: 1846278379,
    name: "محلل النتائج ١٤٤٨ + خطة علاجية تلقائية",
    line: "ملف Excel: تدخل الدرجات ويطلع التحليل",
    price: 29,
    sample: "analyzer",
  },
  portfolioSelf: {
    id: 1517599883,
    name: "ملف الإنجاز جاهز للتعبئة",
    line: "تعبّيه بنفسك ويقول لك وش ناقص",
    price: 39,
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
    price: 39,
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

/** الصف الأول: ٣ بطاقات فقط. */
export const FIRST_ROW: ProductKey[] = ["season", "impact", "portfolio"];
/** شارة البطاقة الأولى. «الأكثر طلبًا» تُكتب فقط إذا أرقام سلة تثبتها. */
export const FIRST_CARD_BADGE = "الأوفر";
export const MORE_SERVICES: ProductKey[] = [
  "impactEvidence",
  "impactAdvanced",
  "impactTwo",
  "initiativeImpact",
  "programsShort",
  "programsFull",
  "school",
];
export const READY_TOOLS: ProductKey[] = [
  "analyzer",
  "portfolioSelf",
  "completeBundle",
  "nafs",
  "board",
  "survey",
  "prompts",
  "growthPlan",
];

// ---------- العرض الموسمي ----------
export type SeasonId = "nihaya1448" | "f2_1448" | "nafs1448" | "taqyeem1448";
export type Season = {
  /** هو نفسه utm_campaign. */
  id: SeasonId;
  /** يبدأ من هذا الوقت ويستمر إلى بداية العرض اللي بعده. */
  from: string;
  product: ProductKey;
  headline: string;
  strip: string;
  cta: string;
  /** ينتهي العدّاد هنا. بدون تاريخ ما يظهر عدّاد. */
  countdownTo?: string;
  countdownLabel?: string;
  /** السطر تحت الزر. */
  promise: string;
  ogImage: string;
  metaTitle: string;
  metaDescription: string;
};

const SERVICE_PROMISE = ["تسليم ١–٢ يوم عمل", "تعديل مجاني ٧ أيام", "دفع آمن عبر سلة"].join(" · ");

export const SEASONS: Season[] = [
  {
    id: "nihaya1448",
    from: "2026-01-01T00:00:00+03:00",
    product: "season",
    headline: "نتائجك تتحول لتقرير أثر وخطة علاجية خلال يومين",
    strip: "باقة نهاية الفصل ٥٩ بدل ٨٧",
    cta: "اطلبها الحين",
    countdownTo: "2027-01-08T00:00:00+03:00",
    countdownLabel: "تنتهي الخميس ٧ يناير",
    promise: SERVICE_PROMISE,
    ogImage: "/og-nihaya1448.jpg",
    metaTitle: "باقة نهاية الفصل ٥٩ بدل ٨٧ | نيفاي ستوديو",
    metaDescription:
      "محلل نتائج وتقرير قياس أثر وخطة علاجية لفصلك بـ٥٩ ر.س بدل ٨٧. نجهّزها عنك من نتائج طلابك خلال ١–٢ يوم عمل، للمعلم والمعلمة.",
  },
  {
    id: "f2_1448",
    from: "2027-01-08T00:00:00+03:00",
    product: "impact",
    headline: "ابدأ الفصل الثاني وشواهدك جاهزة",
    strip: "تقرير قياس الأثر، نجهّزه عنك بـ٣٩",
    cta: "اطلبه الحين",
    promise: SERVICE_PROMISE,
    ogImage: "/og-f2_1448.jpg",
    metaTitle: "تقرير قياس الأثر نجهّزه عنك بـ٣٩ | نيفاي ستوديو",
    metaDescription:
      "ابدأ الفصل الثاني وشواهدك جاهزة: تقرير قياس أثر PDF من نتائج طلابك بـ٣٩ ر.س، نجهّزه عنك خلال ١–٢ يوم عمل، للمعلم والمعلمة.",
  },
  {
    id: "nafs1448",
    from: "2027-03-01T00:00:00+03:00",
    product: "nafs",
    headline: "اعرف وين يحتاج طلابك قبل نافس",
    strip: "محلل نافس بـ٣٩، تحمّله فورًا",
    cta: "اطلبه الحين",
    promise: "تحميل فوري بعد الدفع · ملف Excel · دفع آمن عبر سلة",
    ogImage: "/og-nafs1448.jpg",
    metaTitle: "محلل نافس بـ٣٩ | نيفاي ستوديو",
    metaDescription:
      "محلل نافس: ملف Excel يحلّل نتائج التدريب ويوضح المهارات الأضعف بـ٣٩ ر.س، تحمّله فورًا بعد الدفع، للمعلم والمعلمة.",
  },
  {
    id: "taqyeem1448",
    from: "2027-05-01T00:00:00+03:00",
    product: "impact",
    headline: "أثبت أثر سنتك بالأرقام قبل التقييم النهائي",
    strip: "تقرير قياس الأثر، نجهّزه عنك بـ٣٩",
    cta: "اطلبه الحين",
    promise: SERVICE_PROMISE,
    ogImage: "/og-taqyeem1448.jpg",
    metaTitle: "تقرير قياس الأثر نجهّزه عنك بـ٣٩ | نيفاي ستوديو",
    metaDescription:
      "تقرير قياس أثر PDF من نتائج طلابك بـ٣٩ ر.س، نجهّزه عنك خلال ١–٢ يوم عمل قبل التقييم النهائي، للمعلم والمعلمة.",
  },
];

/** كود أيام الاختبارات: يظهر في الشريط العلوي بهالفترة بس، وما يشتغل على الباقات. */
export const COUPON = {
  code: "NIHAYA15",
  text: "خصم ١٥٪ على المنتجات المفردة",
  from: "2027-01-03T00:00:00+03:00",
  to: "2027-01-08T00:00:00+03:00",
};

// ---------- خريطة السنة ----------
// المحطة تضيء لحالها بين from و to بتوقيت الرياض (اليومان داخلان في المحطة).
// المصدر: تقويم وزارة التعليم (إجازة منتصف العام ٨–١٦ يناير، آخر يوم ٢٤ يونيو ٢٠٢٧).
// نافس ما أُعلن موعده، فنكتب «متوقع». لا تضف تاريخ اختبارات بدون مصدر رسمي.
export type Station = {
  from: string;
  to: string;
  when: string;
  title: string;
  need: string;
  /** صفحة النموذج في موقع النماذج. */
  sample: string;
  /** زر الطلب. */
  product: ProductKey;
  /** منتج ثاني كرابط تحت الزر. */
  also?: { product: ProductKey; label: string };
  /** نموذج مجاني في موقع النماذج. */
  free?: { label: string; sample: string };
};
export const YEAR_MAP: Station[] = [
  {
    from: "2026-12-01",
    to: "2027-01-16",
    when: "ديسمبر – يناير",
    title: "مراجعة منتصف العام والشواهد",
    need: "شاهد واضح لكل عنصر قبل المراجعة.",
    sample: "impact-evidence",
    product: "impactEvidence",
    also: { product: "portfolioSelf", label: "ملف إنجاز للتعبئة" },
  },
  {
    from: "2027-01-17",
    to: "2027-02-28",
    when: "يناير – فبراير",
    title: "تحليل النتائج والخطط العلاجية",
    need: "تعرف مين يحتاج دعم، وفي أي مهارة.",
    sample: "analyzer",
    product: "analyzer",
    free: { label: "خطة علاجية مجانية", sample: "remedial" },
  },
  {
    from: "2027-03-01",
    to: "2027-04-30",
    when: "مارس – أبريل",
    title: "الاستعداد لنافس (متوقع)",
    need: "تقفل فجوات المؤشرات قبل الاختبار.",
    sample: "nafs",
    product: "nafs",
  },
  {
    from: "2027-05-01",
    to: "2027-06-24",
    when: "مايو – ٢٤ يونيو",
    title: "التقييم النهائي وتقارير الأثر",
    need: "تثبت أثر شغلك بالأرقام.",
    sample: "impact",
    product: "impact",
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
// الأول والثاني نص تقييمات في سلة. الثالث رسالة واتساب منشورة بإذن صاحبتها.
// لا تضف رأيًا ما وصلنا فعلًا.
export const REVIEWS: { text: string; who: string; source: string }[] = [
  { text: "رائع جدًا، بارك الله فيك 🌷", who: "من الرياض", source: "تقييم ٥ نجوم في سلة" },
  { text: "رائع واحترافي ❤️", who: "من جدة", source: "تقييم ٥ نجوم في سلة" },
  {
    text: "صراحة أبدعتِ في تصميم ملفي، وأبهرتني بجمال تنسيقك ورقي ذوقك وعنايتك بأدق التفاصيل، فكانت النتيجة أجمل مما تخيلت.",
    who: "معلمة — ملف إنجاز",
    source: "رسالة واتساب بعد التسليم",
  },
];

export const FAQS: [string, string][] = [
  [
    "كيف أطلب؟",
    "اضغط «اطلب» وادفع من صفحة المنتج في سلة، وبعدها نتواصل معك على الواتساب ونستلم بياناتك.",
  ],
  [
    "كم تاخذ المدة؟",
    "باقة نهاية الفصل وتقرير قياس الأثر ١–٢ يوم عمل، وملف الإنجاز ٣–٥، والمبادرة ٥–٧، والباقة الكاملة ٧–١٠ أيام عمل، من اكتمال بياناتك. وملفات Excel تحمّلها فورًا بعد الدفع.",
  ],
  ["هل تطلبون أسماء الطلاب؟", "لا. تكفي الدرجات بالأرقام أو الأحرف الأولى بدل الأسماء."],
  ["أقدر أطلب تعديل؟", "نعم، تعديل مجاني خلال ٧ أيام من التسليم."],
  ["كيف أدفع؟", "الدفع إلكتروني وآمن عبر متجرنا في سلة: مدى والبطاقة الائتمانية وApple Pay."],
  [
    "وش الفرق بين ستوديو والمتجر؟",
    "ستوديو يعرض لك الأنسب ويوضح النماذج، والمتجر في سلة هو المكان اللي تطلب وتدفع فيه.",
  ],
];
