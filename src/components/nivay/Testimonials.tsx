import { Quote } from "lucide-react";

// Real words only: the Salla store rating (7 Nov 2026) and WhatsApp messages published with permission, without names.
// Never add invented or edited reviews here.
const ITEMS = [
  {
    text: "رائع جداً، بارك الله فيك 🌷",
    who: "عميل من الرياض — تقييم 5 نجوم في متجر سلة",
  },
  {
    text: "صراحة أبدعتِ في تصميم ملفي، وأبهرتني بجمال تنسيقك ورقي ذوقك وعنايتك بأدق التفاصيل، فكانت النتيجة أجمل مما تخيلت.",
    who: "معلمة — ملف إنجاز",
  },
  {
    text: "الله يرضى عليك ويوفقك ويوسع لك في رزقك، عمل رائع والتعامل معك أجمل، الله يجزاك خير 🌷",
    who: "معلمة — تقرير قياس أثر",
  },
];

export function Testimonials() {
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-3">
        {ITEMS.map((it) => (
          <figure key={it.who} className="relative rounded-3xl border bg-card p-6 shadow-elegant">
            <Quote className="absolute left-5 top-5 size-7 text-secondary/25" aria-hidden />
            <blockquote className="text-[15px] leading-8 text-foreground">«{it.text}»</blockquote>
            <figcaption className="mt-4 text-sm font-bold text-secondary">{it.who}</figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        تقييم منشور في متجر سلة، ورسائل حقيقية وصلتنا على واتساب ننشرها بإذن أصحابها وبدون أسماء.
      </p>
    </div>
  );
}
