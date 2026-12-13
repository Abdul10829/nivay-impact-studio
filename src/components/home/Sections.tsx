import { useEffect, useState } from "react";
import { ChevronDown, FileText, MessageCircle, ShoppingBag } from "lucide-react";
import {
  FAQS,
  FIRST_CARD_BADGE,
  FIRST_ROW,
  MILESTONES,
  MORE_SERVICES,
  product,
  READY_TOOLS,
  REVIEWS,
  SALLA_RATING,
  type ProductKey,
} from "@/config/offers";
import { ttqTrack } from "@/lib/nivay";
import { ar } from "@/lib/season";
import {
  Buy,
  buyClass,
  linkClass,
  Price,
  SampleLink,
  Section,
  useSite,
  WaIcon,
  WhatsApp,
} from "./site";

export function Reviews() {
  return (
    <Section
      title="آراء المعلمين والمعلمات"
      lead={
        SALLA_RATING
          ? `${ar(SALLA_RATING.average)} من ٥، متوسط ${ar(SALLA_RATING.count)} تقييمًا في متجرنا على سلة.`
          : "تقييمات حقيقية من متجرنا في سلة."
      }
    >
      <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-3">
        {REVIEWS.map((review) => (
          <li key={review.text} className="border-s-4 border-sky-blue/50 ps-4">
            <blockquote className="text-lg leading-8">{review.text}</blockquote>
            <p className="mt-1 text-muted-foreground">
              {review.who} · {review.source}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const STEPS = [
  { Icon: ShoppingBag, title: "اطلب من سلة", text: "تختار وتدفع من صفحة المنتج." },
  { Icon: MessageCircle, title: "أرسل نتائج فصلك بالواتساب", text: "صورة أو ملف، بدون أسماء." },
  { Icon: FileText, title: "استلم ملفك PDF جاهز", text: "مرتب للحفظ والطباعة." },
];

export function HowItWorks() {
  return (
    <Section title="كيف تشتغل؟" band>
      <ol className="grid gap-5 sm:grid-cols-3 sm:gap-8">
        {STEPS.map(({ Icon, title, text }, i) => (
          <li key={title} className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-card text-primary shadow-sm">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <span>
              <b className="block text-lg leading-7">
                {ar(i + 1)}. {title}
              </b>
              <span className="text-muted-foreground">{text}</span>
            </span>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function MainCards() {
  return (
    <Section id="offers" title="اختر اللي يناسبك">
      <div className="grid gap-4 md:grid-cols-3">
        {FIRST_ROW.map((key, i) => {
          const item = product(key);
          return (
            <article
              key={key}
              className={`flex flex-col rounded-3xl bg-card p-5 ${i === 0 ? "border-2 border-primary" : "border"}`}
            >
              {i === 0 ? (
                <span className="mb-2 self-start rounded-full bg-blush px-3.5 py-0.5 font-bold text-primary">
                  {FIRST_CARD_BADGE}
                </span>
              ) : null}
              <h3 className="text-xl leading-8">{item.name}</h3>
              <p className="mt-1 flex-1 leading-7 text-muted-foreground">{item.line}</p>
              <div className="mt-4 flex items-end justify-between gap-3">
                <Price item={item} />
                <span className="text-muted-foreground">{item.delivery}</span>
              </div>
              <Buy item={item} place={`card_${key}`} className={`${buyClass} mt-4 w-full`}>
                اطلب<span className="sr-only"> {item.name}</span>
              </Buy>
              {item.sample ? (
                <SampleLink
                  slug={item.sample}
                  label={`شوف نموذج ${item.name}`}
                  className={`${linkClass} mx-auto mt-1`}
                >
                  شوف نموذج
                </SampleLink>
              ) : null}
            </article>
          );
        })}
      </div>
    </Section>
  );
}

function List({ title, keys, note }: { title: string; keys: ProductKey[]; note: string }) {
  return (
    <details
      className="group rounded-3xl border bg-card"
      onToggle={(event) => {
        if (event.currentTarget.open) ttqTrack("ClickButton", { content_name: `فتح ${title}` });
      }}
    >
      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 px-5 py-3 [&::-webkit-details-marker]:hidden">
        <span>
          <b className="block text-xl leading-8">{title}</b>
          <span className="text-muted-foreground">{note}</span>
        </span>
        <ChevronDown
          className="size-6 shrink-0 text-primary transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <ul className="px-5 pb-3">
        {keys.map((key) => {
          const item = product(key);
          return (
            <li key={key} className="grid grid-cols-[1fr_auto] items-center gap-x-4 border-t py-4">
              <div>
                <h3 className="text-lg leading-7">{item.name}</h3>
                <p className="leading-7 text-muted-foreground">{item.line}</p>
                <div className="flex flex-wrap items-center gap-x-5">
                  <Price item={item} />
                  {item.sample ? (
                    <SampleLink slug={item.sample} label={`شوف نموذج ${item.name}`}>
                      شوف نموذج
                    </SampleLink>
                  ) : null}
                </div>
              </div>
              <Buy
                item={item}
                place={`list_${key}`}
                className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-primary px-5 text-lg font-bold text-primary-foreground hover:bg-primary/90"
              >
                اطلب<span className="sr-only"> {item.name}</span>
              </Buy>
            </li>
          );
        })}
      </ul>
    </details>
  );
}

export function MoreLists() {
  return (
    <Section title="تحتاج شي ثاني؟" band>
      <div className="grid gap-4">
        <List title="خدمات أكثر" note="نجهّزها عنك" keys={MORE_SERVICES} />
        <List title="أدوات جاهزة" note="ملفات وأدوات بسعر بسيط" keys={READY_TOOLS} />
        <a href="/tools" className={`${linkClass} justify-self-start`}>
          محتار؟ جرّب «أي تقرير يناسبك؟» والأدوات المجانية
        </a>
      </div>
    </Section>
  );
}

export function Milestones() {
  return (
    <Section title="محطات العام">
      <ol className="grid gap-6 sm:grid-cols-3">
        {MILESTONES.map((stop) => {
          const item = product(stop.product);
          return (
            <li
              key={stop.title}
              className="border-s-4 border-primary/70 ps-4 sm:border-s-0 sm:border-t-4 sm:ps-0 sm:pt-4"
            >
              <span className="font-bold text-secondary">{stop.when}</span>
              <h3 className="text-lg leading-8">{stop.title}</h3>
              <p className="leading-7 text-muted-foreground">{stop.text}</p>
              <Buy item={item} place={`stop_${stop.product}`} className={linkClass}>
                {item.name} · {ar(item.price)} ر.س
              </Buy>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

export function Faq() {
  return (
    <Section id="faq" title="أسئلة قبل ما تطلب" band>
      <div className="max-w-3xl divide-y rounded-3xl border bg-card px-5">
        {FAQS.map(([question, answer]) => (
          <details key={question} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-2 text-lg font-bold [&::-webkit-details-marker]:hidden">
              {question}
              <ChevronDown
                className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="pb-4 text-muted-foreground">{answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function FinalCta() {
  const { season, offer } = useSite();
  return (
    <section className="px-4 py-11 sm:py-16">
      <div className="mx-auto max-w-5xl rounded-3xl bg-card p-6 text-center ring-2 ring-primary sm:p-12">
        <h2 className="text-2xl sm:text-3xl">{offer.name}</h2>
        <p className="mt-1.5 text-muted-foreground">{offer.line}</p>
        <div className="mt-4 flex justify-center">
          <Price item={offer} big />
        </div>
        <Buy item={offer} place="final" className={`${buyClass} mt-5 w-full max-w-sm`}>
          {season.cta}
        </Buy>
        <p className="mt-3 leading-7 text-muted-foreground">{season.promise}</p>
      </div>
    </section>
  );
}

/** Phone bar and the small WhatsApp button: both appear once the hero is behind the visitor. */
export function Floating() {
  const { season, offer } = useSite();
  const [past, setPast] = useState(false);
  useEffect(() => {
    const end = document.getElementById("hero-end");
    if (!end || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setPast(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(end);
    return () => observer.disconnect();
  }, []);
  if (!past) return null;
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-4 border-t bg-card px-4 pb-[calc(.5rem+env(safe-area-inset-bottom))] pt-2 sm:hidden">
        <Price item={offer} />
        <Buy item={offer} place="sticky" className={`${buyClass} flex-1`}>
          اطلب الحين
        </Buy>
      </div>
      <WhatsApp
        place="float"
        label="استفسار على واتساب"
        text={`السلام عليكم، أتصفح صفحة نيفاي ستوديو وعندي استفسار عن «${offer.name}» (${ar(offer.price)} ر.س)`}
        className="fixed bottom-[calc(5.4rem+env(safe-area-inset-bottom))] end-3 z-40 grid size-12 place-items-center rounded-full border bg-card text-primary shadow-elegant sm:bottom-6 sm:end-6"
      >
        <WaIcon />
      </WhatsApp>
      <span className="sr-only">{season.strip}</span>
    </>
  );
}
