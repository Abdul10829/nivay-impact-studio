// What the buyer receives for each service, and the three-question finder that picks one.
// Prices, names and contents follow the live Salla store (13 Dec 2026).
// Checked by src/lib/deliverables.test.ts.
import { SERVICES } from "./studio";

export type DeliverableId =
  | "impact"
  | "impactEvidence"
  | "impactAdvanced"
  | "impactTwo"
  | "portfolio"
  | "creative"
  | "initiative"
  | "initiativeFile"
  | "merge"
  | "analyzer"
  | "portfolioSelf";

export type Deliverable = {
  id: DeliverableId;
  /** Short label for the picker. */
  tab: string;
  name: string;
  price: number;
  url: string;
  image: string;
  gets: string[];
  delivery: string;
  /** "done" = NIVAY prepares it, "self" = a file the teacher downloads and fills in. */
  kind: "done" | "self";
};

const p = (id: number, slug: string) => `https://nivay.store/p${id}-${encodeURIComponent(slug)}`;

/** Services with no fixed time in the store: the date is agreed on WhatsApp. */
const AGREED = "نبدأ من يوم الدفع، ونأكد لك الموعد على الواتساب";
const expected = (time: string) => `${time} من اكتمال بياناتك (متوقع)`;
const INSTANT = "تحمّله فورًا بعد الدفع";

export const DELIVERABLES: Record<DeliverableId, Deliverable> = {
  impact: {
    id: "impact",
    tab: "تقرير الأثر",
    name: "تقرير قياس الأثر — نجهّزه عنك",
    price: SERVICES.impact.price,
    url: SERVICES.impact.url,
    image: "/store-assets/impact-report.webp",
    gets: [
      "تقرير PDF لمادة واحدة، جاهز للطباعة",
      "تحليل النتائج ونسبة الإتقان",
      "من يحتاج دعم، مع خطة علاجية مقترحة",
      "مقارنة قبل وبعد، إذا توفرت النتائج البعدية",
    ],
    delivery: expected(SERVICES.impact.delivery),
    kind: "done",
  },
  impactEvidence: {
    id: "impactEvidence",
    tab: "أثر + شواهد",
    name: "تقرير قياس الأثر + الشواهد بالباركود",
    price: 49,
    url: p(1439490958, "باقة-تقرير-قياس-الأثر-الشواهد-بالباركود-nivay"),
    image: "/store-assets/impact-evidence.webp",
    gets: [
      "تقرير أثر PDF لمادة واحدة",
      "صفحة شواهد تفتح بالباركود",
      "مقارنة قبل وبعد ومقدار التحسّن",
      "التقرير والشواهد في ملف واحد",
    ],
    delivery: AGREED,
    kind: "done",
  },
  impactAdvanced: {
    id: "impactAdvanced",
    tab: "أثر متقدم",
    name: "تقرير قياس الأثر المتقدم",
    price: 79,
    url: p(1804490960, "خدمة-تقرير-أثر-متقدم-تحليل-وتوصيات-نجهّزه-عنك"),
    image: "/store-assets/impact-advanced.webp",
    gets: [
      "تقرير PDF متقدم لمادة واحدة",
      "تحليل لكل مهارة: القوة والضعف",
      "تحديد من يحتاج دعم",
      "خطة علاجية مفصلة مع توصيات",
    ],
    delivery: AGREED,
    kind: "done",
  },
  impactTwo: {
    id: "impactTwo",
    tab: "أثر لصفّين",
    name: "تقريرين قياس أثر لصفّين + الشواهد",
    price: 89,
    url: p(764667607, "تقرير-قياس-أثر-الشواهد-لصفّين-تقريرين"),
    image: "/store-assets/impact-two-classes.webp",
    gets: [
      "تقريرين PDF، واحد لكل صف",
      "ملحق شواهد بالباركود مع كل تقرير",
      "نسب التحسّن ورسوم بيانية",
      "خطط علاجية وإثرائية",
    ],
    delivery: AGREED,
    kind: "done",
  },
  portfolio: {
    id: "portfolio",
    tab: "ملف الإنجاز",
    name: "ملف إنجازك جاهز باسمك",
    price: SERVICES.portfolio.price,
    url: SERVICES.portfolio.url,
    image: "/store-assets/portfolio-ready.webp",
    gets: [
      "ملف إنجاز (Word) مرتب باسمك",
      "سجل شواهد على عناصر الأداء الـ١١",
      "مؤشر يوضح المكتمل والناقص",
      "تعديل مجاني خلال ٧ أيام",
    ],
    delivery: expected(SERVICES.portfolio.delivery),
    kind: "done",
  },
  creative: {
    id: "creative",
    tab: "ملف إبداعي",
    name: "ملف إنجاز بتصميم خاص فيك",
    price: 199,
    url: p(1092772250, "ملف-إنجاز-إبداعي-بتصميم-خاص-نجهّزه-عنك"),
    image: "/store-assets/creative-portfolio.png",
    gets: ["تصميم خاص مختلف عن المعتاد", "بالألوان والصيغة اللي تختارها", "شواهدك مرتبة داخله"],
    delivery: AGREED,
    kind: "done",
  },
  initiative: {
    id: "initiative",
    tab: "مبادرة كاملة",
    name: "مبادرتك كاملة: اختبارات وتقرير أثر وشواهد",
    price: SERVICES.initiative.price,
    url: SERVICES.initiative.url,
    image: "/store-assets/initiative-full.webp",
    gets: [
      "اختبار قبلي وبعدي (Word) ونموذج الإجابة",
      "تقرير أثر مجمّع بعد ما ترسل النتائج",
      "صفحة شواهد بالباركود",
    ],
    delivery: expected(SERVICES.initiative.delivery),
    kind: "done",
  },
  initiativeFile: {
    id: "initiativeFile",
    tab: "ملف مبادرة",
    name: "ملف المبادرة + إنفوجرافيك",
    price: 69,
    url: "https://nivay.store/p629284977",
    image: "/store-assets/initiative-infographic.png",
    gets: ["ملف المبادرة PDF جاهز للطباعة", "نسخة Word قابلة للتعديل", "إنفوجرافيك يلخصها في صفحة"],
    delivery: AGREED,
    kind: "done",
  },
  merge: {
    id: "merge",
    tab: "دمج الشواهد",
    name: "شواهدك كلها في ملف PDF واحد",
    price: 49,
    url: "https://nivay.store/p1985508052",
    image: "/store-assets/merge-evidence.png",
    gets: [
      "ملف PDF واحد: الاستمارة ثم الملاحق",
      "كل شاهد مرقّم بنفس الترتيب",
      "صفحة فاصلة قبل كل ملحق",
      "حجم مناسب للإيميل",
    ],
    delivery: AGREED,
    kind: "done",
  },
  analyzer: {
    id: "analyzer",
    tab: "محلل النتائج",
    name: "محلل نتائج الطلاب (Excel)",
    price: 29,
    url: "https://nivay.store/p1846278379-teacher-results-analyzer",
    image: "/store-assets/results-analyzer.webp",
    gets: [
      "تدخل الدرجات ويطلع التحليل تلقائيًا",
      "خطة علاجية وصفحة شاهد للطباعة",
      "حتى ٤٠ طالبًا وطالبة و٥ مهارات",
    ],
    delivery: INSTANT,
    kind: "self",
  },
  portfolioSelf: {
    id: "portfolioSelf",
    tab: "ملف تعبّيه بنفسك",
    name: "ملف إنجاز المعلم والمعلمة (جاهز للتعبئة)",
    price: 39,
    url: "https://nivay.store/p1517599883",
    image: "/store-assets/portfolio-self.webp",
    gets: [
      "٩ ملفات قابلة للتعديل Word وExcel",
      "مؤشر يوضح المكتمل والناقص",
      "منظم شواهد وخطة تطوير مهني",
    ],
    delivery: INSTANT,
    kind: "self",
  },
};

/** Order of the «وش تستلم؟» picker: the main offer first. */
export const RECEIVE_ORDER: DeliverableId[] = [
  "impact",
  "impactEvidence",
  "impactAdvanced",
  "impactTwo",
  "portfolio",
  "creative",
  "initiative",
  "initiativeFile",
  "merge",
  "analyzer",
  "portfolioSelf",
];

// ---------- Finder: «أي تقرير يناسبك؟» ----------
export const FINDER = [
  {
    q: "وش تحتاج؟",
    options: [
      { v: "impact", label: "تقرير يوضح تحسّن طلابي" },
      { v: "evidence", label: "تقرير أثر ومعه الشواهد بالباركود" },
      { v: "skills", label: "تحليل مفصّل لكل مهارة" },
      { v: "portfolio", label: "ملف إنجاز مرتب" },
    ],
  },
  {
    q: "كم صف؟",
    options: [
      { v: "one", label: "صف واحد" },
      { v: "two", label: "صفّين" },
      { v: "more", label: "أكثر من صفّين" },
    ],
  },
  {
    q: "تبيه جاهز تعبّيه بنفسك، ولا نجهّزه عنك؟",
    options: [
      { v: "done", label: "جهّزوه عني" },
      { v: "self", label: "ملف جاهز أعبّيه بنفسي" },
    ],
  },
] as const;

export type FinderAnswers = [string, string, string];

export function isFinderAnswers(value: unknown): value is FinderAnswers {
  return (
    Array.isArray(value) &&
    value.length === FINDER.length &&
    FINDER.every((step, i) => step.options.some((option) => option.v === value[i]))
  );
}

/** Always exactly one product; the note covers what that product does not. */
export function finderResult([need, classes, how]: FinderAnswers): {
  item: Deliverable;
  note: string | null;
} {
  if (need === "portfolio") {
    return { item: DELIVERABLES[how === "self" ? "portfolioSelf" : "portfolio"], note: null };
  }
  if (how === "self") {
    return {
      item: DELIVERABLES.analyzer,
      note:
        need === "evidence"
          ? "المحلل يطلع لك صفحة شاهد للطباعة. تبي الشواهد بالباركود؟ اختر «جهّزوه عني»."
          : null,
    };
  }
  if (need === "skills") {
    return {
      item: DELIVERABLES.impactAdvanced,
      note: classes === "one" ? null : "الطلب لمادة واحدة. لأكثر من صف كلّمنا قبل ما تطلب.",
    };
  }
  if (classes === "one") {
    return { item: DELIVERABLES[need === "evidence" ? "impactEvidence" : "impact"], note: null };
  }
  return {
    item: DELIVERABLES.impactTwo,
    note: classes === "more" ? "هذا الطلب يغطي صفّين. لأكثر من صفّين كلّمنا قبل ما تطلب." : null,
  };
}
