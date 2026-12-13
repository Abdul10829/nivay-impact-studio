import { SectionTitle } from "./common";

// Real words only. Never add invented or edited reviews here.
// - Salla store rating, published 7 Nov 2026 (5 stars).
// - Two WhatsApp messages from teachers, published with their permission and without names.
const REVIEWS = [
  {
    text: "رائع جداً، بارك الله فيك 🌷",
    who: "عميل من الرياض",
    source: "تقييم 5 نجوم في متجر سلة",
  },
  {
    text: "صراحة أبدعتِ في تصميم ملفي، وأبهرتني بجمال تنسيقك ورقي ذوقك وعنايتك بأدق التفاصيل، فكانت النتيجة أجمل مما تخيلت.",
    who: "معلمة — ملف إنجاز",
    source: "رسالة واتساب",
  },
  {
    text: "الله يرضى عليك ويوفقك ويوسع لك في رزقك، عمل رائع والتعامل معك أجمل، الله يجزاك خير 🌷",
    who: "معلمة — تقرير قياس أثر",
    source: "رسالة واتساب",
  },
];

export function Reviews() {
  return (
    <section aria-labelledby="reviews-title">
      <SectionTitle>
        <span id="reviews-title">قالوا عن نيفاي</span>
      </SectionTitle>
      <div
        className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 [scrollbar-width:none]"
        tabIndex={0}
        aria-label="آراء العملاء، اسحب للمزيد"
      >
        {REVIEWS.map((review) => (
          <figure
            key={review.text}
            className="flex w-[82%] shrink-0 snap-center flex-col justify-between rounded-3xl border bg-card p-5 shadow-sm"
          >
            <blockquote className="leading-8 text-foreground">«{review.text}»</blockquote>
            <figcaption className="mt-3">
              <b className="block text-sm text-primary">{review.who}</b>
              <span className="text-xs text-muted-foreground">{review.source}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
