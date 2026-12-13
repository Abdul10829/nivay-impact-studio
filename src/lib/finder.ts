// «أي تقرير يناسبك؟»: three answers, always one product. Checked by src/lib/tools.test.ts.
import type { ProductKey } from "@/config/offers";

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
    q: "كم صف أو مادة؟",
    options: [
      { v: "one", label: "صف واحد أو مادة واحدة" },
      { v: "two", label: "صفّين" },
      { v: "more", label: "أكثر من صفّين" },
    ],
  },
  {
    q: "جاهز تعبّيه بنفسك، ولا نجهّزه عنك؟",
    options: [
      { v: "done", label: "جهّزوه عني" },
      { v: "self", label: "ملف جاهز أعبّيه بنفسي" },
    ],
  },
] as const;

export function finderResult(answers: string[]): { key: ProductKey; note: string | null } {
  const [need, classes, how] = answers;
  if (need === "portfolio")
    return { key: how === "self" ? "portfolioSelf" : "portfolio", note: null };
  if (how === "self") return { key: "analyzer", note: null };
  if (need === "skills") {
    return {
      key: "impactAdvanced",
      note: classes === "one" ? null : "الطلب لمادة واحدة. لأكثر من صف كلّمنا قبل ما تطلب.",
    };
  }
  if (classes === "one")
    return { key: need === "evidence" ? "impactEvidence" : "impact", note: null };
  return {
    key: "impactTwo",
    note: classes === "more" ? "هذا الطلب يغطي صفّين. لأكثر من صفّين كلّمنا قبل ما تطلب." : null,
  };
}
