import {
  ArrowLeft,
  Check,
  X,
  Download,
  FileCheck2,
  Gift,
  MessageCircle,
  PencilLine,
  ShieldCheck,
} from "lucide-react";
import { storeUrl } from "@/lib/studio";
import { trackStore } from "./common";

/** Free products in the NIVAY Salla store (price 0). */
const GIFTS = [
  {
    id: "checklist",
    title: "قائمة تنظيم ملف الإنجاز 1448",
    text: "قائمة تحقق ترتّب بها شواهدك على عناصر الأداء قبل التقييم.",
    url: "https://nivay.store/p1029879372-nivay-mini-teacher-portfolio-checklist",
    image:
      "https://cdn.salla.sa/pQAXdX/e55d2016-8e6e-48fe-9ed0-c5941b6bbded-500x500-YJ9X9wkutVXBD9Rfe1dZWnmXItywLOzXm3HccKcP.jpg",
  },
  {
    id: "remedial",
    title: "نموذج خطة علاجية 1448",
    text: "خطة علاجية جاهزة للطباعة، تبدأ بها مع طلابك من الأسبوع الأول.",
    url: "https://nivay.store/p961936258",
    image:
      "https://cdn.salla.sa/pQAXdX/4ea370f5-c507-4a08-b4db-c83473bf323d-500x500-tuXgbxiTmuRJJQANbZ0c6Treyvvykm8FYxO7EAmT.jpg",
  },
];

export function FreeGifts() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {GIFTS.map((gift) => (
        <a
          key={gift.id}
          href={storeUrl(gift.url, `gift_${gift.id}`)}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackStore(`gift_${gift.id}`, 0)}
          className="group flex items-center gap-4 rounded-2xl border bg-card p-3 shadow-sm motion-safe:transition hover:-translate-y-0.5 hover:shadow-elegant sm:p-4"
        >
          <img
            src={gift.image}
            alt=""
            width="112"
            height="112"
            loading="lazy"
            decoding="async"
            className="size-24 shrink-0 rounded-xl object-cover ring-1 ring-border sm:size-28"
          />
          <span className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
              <Gift className="size-3.5" aria-hidden="true" /> مجانًا
            </span>
            <span className="mt-1.5 block font-display text-lg font-bold leading-7 text-foreground">
              {gift.title}
            </span>
            <span className="mt-1 block text-sm leading-6 text-muted-foreground">{gift.text}</span>
            <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
              <Download className="size-4" aria-hidden="true" /> حمّلها من المتجر
              <ArrowLeft
                className="size-4 motion-safe:transition group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </span>
          </span>
        </a>
      ))}
    </div>
  );
}

const STEPS = [
  {
    Icon: MessageCircle,
    title: "اختر الخدمة",
    text: "اطلبها من المتجر مباشرة، أو اسألنا في واتساب قبل الطلب.",
  },
  {
    Icon: PencilLine,
    title: "أرسل بياناتك",
    text: "نرسل لك أسئلة قصيرة في رسالة واحدة، وتكفي الأرقام والمتوسطات بدون أسماء الطلاب.",
  },
  {
    Icon: FileCheck2,
    title: "استلم ملفك",
    text: "يصلك PDF مرتّب باسمك، والتعديل مجاني خلال 7 أيام من التسليم.",
  },
];

export function HowItWorks() {
  return (
    <div>
      <ol className="grid gap-3 md:grid-cols-3">
        {STEPS.map(({ Icon, title, text }, index) => (
          <li key={title} className="relative rounded-2xl border bg-card p-5 shadow-sm">
            <span className="absolute left-4 top-4 font-display text-3xl font-bold text-primary/15">
              {index + 1}
            </span>
            <span className="grid size-11 place-items-center rounded-xl bg-sky-blue/15 text-primary">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 font-display text-lg font-bold text-foreground">{title}</h3>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-4 flex items-start gap-2 rounded-2xl bg-card/70 p-4 text-sm leading-6 text-muted-foreground ring-1 ring-border">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
        الدفع آمن داخل متجر نيفاي على سلة، ونبدأ العمل بعد ظهور الدفع مباشرة. لا نطلب كلمات مرور،
        ولا نحفظ أسماء الطلاب.
      </p>
    </div>
  );
}

/** Season bundle in Salla: 45 SAR instead of 58 (product 122780193). */
const SEASON = {
  url: "https://nivay.store/p122780193",
  price: 45,
  regular: 58,
};

export function SeasonBar() {
  return (
    <a
      href={storeUrl(SEASON.url, "season_bar")}
      target="_blank"
      rel="noreferrer"
      onClick={() => trackStore("season_bar", SEASON.price)}
      className="block bg-primary px-4 py-2 text-center text-xs font-bold leading-6 text-primary-foreground hover:bg-primary/90 sm:text-sm"
    >
      باقة نهاية الفصل: محلل النتائج + تقرير الأثر بـ {SEASON.price} بدل {SEASON.regular} ر.س
      <span className="ms-2 underline underline-offset-4">شوف الباقة</span>
    </a>
  );
}

const TRUST = [
  { value: "+100", label: "عميل وعميلة طلبوا من متجرنا" },
  { value: "سلة", label: "دفع آمن داخل متجر نيفاي" },
  { value: "100%", label: "من بياناتك الحقيقية فقط" },
  { value: "7 أيام", label: "تعديل مجاني بعد التسليم" },
];

export function TrustStrip() {
  return (
    <section aria-label="لماذا نيفاي" className="border-y bg-card px-4 py-5">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-4 text-center md:grid-cols-4">
        {TRUST.map(({ value, label }) => (
          <div key={label}>
            <dt className="sr-only">{label}</dt>
            <dd className="font-display text-2xl font-bold text-primary">{value}</dd>
            <dd className="mt-0.5 text-xs leading-5 text-muted-foreground sm:text-sm">{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const DIY = [
  ["تدوّر قالبًا مناسبًا وتعدّل عليه", "تصميم مرتّب بهوية مدرستك"],
  ["تحسب النسب وترسم الرسوم يدويًا", "نحسب النتائج من درجاتك ونراجعها"],
  ["تجمع الشواهد وتسوي لها باركودات", "شواهدك مربوطة بباركود جاهز"],
  ["تراجع التنسيق والصفحات أكثر من مرة", "ترسل بياناتك، وتستلم ملفك جاهزًا"],
];

export function DoItForYou() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border bg-card p-5">
        <p className="font-display text-lg font-bold text-muted-foreground">تسويه بنفسك</p>
        <ul className="mt-3 space-y-2.5">
          {DIY.map(([self]) => (
            <li
              key={self}
              className="flex items-start gap-2 text-sm leading-6 text-muted-foreground"
            >
              <X className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
              {self}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl border-2 border-primary bg-card p-5 shadow-elegant">
        <p className="font-display text-lg font-bold text-primary">نجهّزه عنك</p>
        <ul className="mt-3 space-y-2.5">
          {DIY.map(([, done]) => (
            <li
              key={done}
              className="flex items-start gap-2 text-sm font-semibold leading-6 text-foreground"
            >
              <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              {done}
            </li>
          ))}
        </ul>
        <a
          href="#services"
          className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-primary px-4 font-bold text-primary-foreground hover:bg-primary/90"
        >
          خلّها علينا: اختر خدمتك
        </a>
      </div>
    </div>
  );
}
