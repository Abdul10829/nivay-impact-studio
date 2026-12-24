import re

H = "src/components/home/"

# 1) Reviews: real words only, no names and no cities.
p = "src/config/offers.ts"
s = open(p).read()
new = '''export const REVIEWS: { text: string; who: string; source: string }[] = [
  {
    text: "صراحة أبدعتِ في تصميم ملفي، وأبهرتني بجمال تنسيقك ورقي ذوقك وعنايتك بأدق التفاصيل، فكانت النتيجة أجمل مما تخيلت.",
    who: "معلمة، طلبت ملف إنجاز",
    source: "رسالة واتساب",
  },
  {
    text: "الله يرضى عليك ويوفقك ويوسع لك في رزقك، عمل رائع والتعامل معك أجمل، الله يجزاك خير 🌷",
    who: "معلمة، طلبت تقرير قياس أثر",
    source: "رسالة واتساب",
  },
  { text: "رائع جداً بارك الله فيك 🌷", who: "تقييم ٥ نجوم", source: "متجر سلة" },
];
'''
s, n = re.subn(r"export const REVIEWS:.*?\n\];\n", lambda m: new, s, flags=re.S)
assert n == 1
# The owner's family is not counted: 14 customer ratings, 13 of them 5 stars, average 4.8.
s, n = re.subn(r'average: "4.8",\s*count: 15,\s*fiveStars: 14,', 'average: "4.8",\n  count: 14,\n  fiveStars: 13,', s)
assert n == 1
open(p, "w").write(s)

# 2) The section: each review is a message bubble.
p = H + "Below.tsx"
s = open(p).read()
proof = '''const BUBBLES = [
  "rounded-ss-md bg-primary text-white sm:me-16",
  "rounded-se-md bg-navy-deep text-white sm:ms-16",
  "rounded-ss-md bg-accent sm:me-16",
  "rounded-se-md bg-[#f6b89c] sm:ms-16",
];

export function Proof() {
  return (
    <section id="reviews" className="px-4 py-12 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl lg:text-5xl">وش قالوا بعد ما استلموا؟</h2>
        {SALLA_RATING ? (
          <p className="mt-5 flex items-center gap-4">
            <b className="text-6xl leading-none tabular-nums text-primary lg:text-8xl">
              {ar(SALLA_RATING.average)}
            </b>
            <span className="text-lg font-bold leading-7">
              من ٥ في سلة
              <br />
              {ar(SALLA_RATING.fiveStars)} من {ar(SALLA_RATING.count)} تقييمًا بـ٥ نجوم
            </span>
          </p>
        ) : null}
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 lg:gap-x-6 lg:gap-y-8">
          {REVIEWS.map((review, i) => (
            <li key={review.text} className="col-span-2">
              <figure>
                <blockquote
                  className={`rounded-[1.75rem] font-bold ${BUBBLES[i % BUBBLES.length]} ${
                    i < 2
                      ? "p-6 text-xl leading-9 lg:p-9 lg:text-3xl lg:leading-[1.7]"
                      : "flex min-h-28 items-center p-5 text-lg leading-8 lg:p-7 lg:text-2xl"
                  }`}
                >
                  {review.text}
                </blockquote>
                <figcaption className={`mt-2 px-2 leading-7 ${i === 1 ? "sm:ms-16" : ""}`}>
                  <b className="block">{review.who}</b>
                  <span className="text-muted-foreground">{review.source}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
'''
s, n = re.subn(r"export function Proof\(\) \{\n.*?\n\}\n", lambda m: proof, s, count=1, flags=re.S)
assert n == 1
open(p, "w").write(s)

# 3) Show it earlier: right after the evidence check.
p = "src/routes/index.tsx"
s = open(p).read()
s, n = re.subn(r"\n\s*<Proof />", "", s)
assert n == 1
assert s.count("<Evidence />") == 1
s = s.replace("<Evidence />", "<Evidence />\n        <Proof />")
open(p, "w").write(s)
