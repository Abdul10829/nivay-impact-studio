import { ArrowLeft, ChevronDown } from "lucide-react";
import { TIKTOK_CODE, ttqTrack } from "@/lib/nivay";
import { PRIMARY_WA, SECOND_WA, storeUrl } from "@/lib/studio";
import { btnWa, SectionTitle, WaIcon, WaLink } from "./common";

export function Gift() {
  return (
    <section
      className="rounded-3xl border border-[#0f7a40]/25 bg-blush p-5"
      aria-labelledby="gift-title"
    >
      <h2 id="gift-title" className="font-display text-xl font-bold text-foreground">
        🎁 قائمة شواهد التقييم مجانًا
      </h2>
      <p className="mt-1 leading-7 text-foreground/85">
        قائمة تحقق للعناصر الـ11 تشوف فيها وش ينقص ملفك، توصلك على واتساب.
      </p>
      <WaLink
        place="gift"
        text="السلام عليكم، أبي قائمة شواهد التقييم المجانية 🎁"
        className={`${btnWa} mt-4`}
      >
        <WaIcon /> أرسلها لي على واتساب
      </WaLink>
    </section>
  );
}

export const ONE_HOME =
  "https://nivay.one/?utm_source=tiktok&utm_medium=bio&utm_campaign=evaluation&utm_content=apps_one_title";
const ONE_TRY =
  "https://nivay.one/impact?try=1&utm_source=tiktok&utm_medium=bio&utm_campaign=evaluation&utm_content=apps_one";
const ONE_PLAN = storeUrl(
  `https://nivay.store/p1016650450-${encodeURIComponent("nivay-one-اشتراك-الفصل-الدراسي-120-يومًا")}`,
  "apps_one_plan",
);

export function Apps() {
  return (
    <section aria-labelledby="apps-title">
      <SectionTitle>
        <span id="apps-title">تطبيقنا</span>
      </SectionTitle>
      <div className="rounded-3xl bg-royal p-5 text-primary-foreground shadow-elegant">
        <a
          href={ONE_HOME}
          target="_blank"
          rel="noreferrer"
          onClick={() => ttqTrack("ClickButton", { content_name: "store_apps_one_title" })}
          className="font-display text-2xl font-bold underline-offset-4 hover:underline"
          dir="ltr"
        >
          NIVAY ONE
        </a>
        <p className="mt-1 leading-7 text-primary-foreground/90">
          من الدرجات إلى تقرير قياس الأثر والشاهد في ملف الأداء، بنفسك ومن جوالك.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <a
            href={ONE_TRY}
            target="_blank"
            rel="noreferrer"
            onClick={() => ttqTrack("ClickButton", { content_name: "store_apps_one" })}
            className="inline-flex min-h-12 items-center justify-center gap-1 rounded-xl bg-white px-3 text-sm font-bold text-primary"
          >
            جرّبه مجانًا <ArrowLeft className="size-4" aria-hidden="true" />
          </a>
          <a
            href={ONE_PLAN}
            target="_blank"
            rel="noreferrer"
            onClick={() =>
              ttqTrack("ClickButton", { content_name: "store_apps_one_plan", value: 79 })
            }
            className="inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-white/50 px-3 text-sm font-bold text-primary-foreground"
          >
            اشتراك الفصل 79 ر.س
          </a>
        </div>
      </div>
    </section>
  );
}

export const FAQS: [string, string][] = [
  ["متى أستلم طلبي؟", "نتفق معك على موعد التسليم عند تأكيد الطلب، حسب حجم طلبك."],
  [`كيف أستخدم كود ${TIKTOK_CODE}؟`, "اكتبه في خانة كود الخصم عند الدفع في سلة."],
  [
    "هل أرسل أسماء الطلاب؟",
    "لا، يكفي المتوسطات أو الدرجات بالأحرف الأولى أو بالأرقام بدل الأسماء.",
  ],
  [
    "هل أقدر أقسّط؟",
    "حاليًا الدفع في المتجر بمدى أو البطاقة الائتمانية أو Apple Pay، وما فيه تقسيط.",
  ],
  ["هل يوجد تعديل؟", "نعم، تعديل مجاني خلال 7 أيام."],
];

export function Faq() {
  return (
    <section aria-labelledby="faq-title">
      <SectionTitle>
        <span id="faq-title">أسئلة سريعة</span>
      </SectionTitle>
      <div className="grid gap-2">
        {FAQS.map(([q, a]) => (
          <details key={q} className="group rounded-2xl border bg-card px-4 shadow-sm">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 font-bold text-foreground [&::-webkit-details-marker]:hidden">
              {q}
              <ChevronDown
                className="size-5 shrink-0 text-muted-foreground transition group-open:rotate-180 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </summary>
            <p className="pb-4 leading-7 text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  const text = "السلام عليكم، جيت من تيك توك وعندي سؤال قبل الطلب";
  return (
    <section className="text-center" aria-labelledby="contact-title">
      <h2 id="contact-title" className="font-display text-xl font-bold text-foreground">
        عندك سؤال قبل الطلب؟
      </h2>
      <WaLink place="contact" text={text} className={`${btnWa} mt-4 text-lg`}>
        💬 تواصل على واتساب
      </WaLink>
      <p className="mt-2 text-sm text-muted-foreground">نرد خلال ساعات العمل</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <WaLink
          place="contact_first"
          number={PRIMARY_WA}
          text={text}
          className="flex flex-col items-center gap-1 rounded-2xl border-2 border-[#0f7a40]/30 bg-card px-2 py-3 font-bold text-foreground"
        >
          <WaIcon className="size-5 text-[#0f7a40]" />
          <span dir="ltr">0532420360</span>
        </WaLink>
        <WaLink
          place="contact_second"
          number={SECOND_WA}
          text={text}
          className="flex flex-col items-center gap-1 rounded-2xl border-2 border-[#0f7a40]/30 bg-card px-2 py-3 font-bold text-foreground"
        >
          <WaIcon className="size-5 text-[#0f7a40]" />
          <span dir="ltr">0599904143</span>
        </WaLink>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t bg-card/60 px-4 pb-32 pt-8 text-center">
      <p className="text-sm font-semibold text-foreground">
        وثيقة العمل الحر <span dir="ltr">FL-715921113</span> ·{" "}
        <a
          href={storeUrl("https://nivay.store/", "footer")}
          target="_blank"
          rel="noreferrer"
          onClick={() => ttqTrack("ClickButton", { content_name: "store_footer" })}
          className="text-primary underline underline-offset-4"
        >
          متجر نيفاي في سلة
        </a>
      </p>
      <p className="mt-2 text-sm font-semibold text-foreground">
        واتساب: <span dir="ltr">0532420360</span> · <span dir="ltr">0599904143</span>
      </p>
      <p className="mt-2 text-xs leading-6 text-muted-foreground">
        خدمة تنظيمية مستقلة، والنماذج ببيانات افتراضية.
      </p>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event("nivay:privacy-settings"))}
        className="mt-3 min-h-10 text-xs font-semibold text-muted-foreground underline underline-offset-4"
      >
        إعدادات التحليلات
      </button>
    </footer>
  );
}
