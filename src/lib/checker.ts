// Readiness checker for the 11 performance elements. Checked by src/lib/tools.test.ts.
import { ar } from "./season";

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

function countWord(n: number) {
  if (n === 1) return "عنصر واحد";
  if (n === 2) return "عنصران";
  return `${ar(n)} ${n <= 10 ? "عناصر" : "عنصرًا"}`;
}

export function checkerResult(checked: ReadonlySet<string>) {
  const percent = ELEMENTS.reduce((sum, e) => sum + (checked.has(e.id) ? e.w : 0), 0);
  const missing = ELEMENTS.filter((e) => !checked.has(e.id));
  if (missing.length === 0) {
    return { percent, missing, message: "ملفك مكتمل 👏 باقي الترتيب والإخراج." };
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
    message += " تقرير قياس الأثر يخدم تحليل النتائج وتحسينها معًا.";
  }
  return { percent, missing, message };
}
