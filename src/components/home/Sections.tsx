import { useEffect, useRef, useState } from "react";
import { ChevronDown, FileText, MessageCircle, ShoppingBag, Star } from "lucide-react";
import {
  FAQS,
  BUNDLES,
  ENTRY,
  FIRST_CARD_BADGE,
  priceLine,
  FREE_TOOLS,
  MORE_SERVICES,
  product,
  READY_TOOLS,
  REVIEWS,
  SALLA_RATING,
  SCHOOLS,
  YEAR_MAP,
  type ProductKey,
} from "@/config/offers";
import { toolUrl } from "@/lib/links";
import { ttqTrack } from "@/lib/nivay";
import { ar, firstRow, isVisible, stationAt, visibleKeys } from "@/lib/season";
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

function Stars() {
  return (
    <span aria-hidden="true" className="flex gap-0.5 text-primary">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className="size-5 fill-current" />
      ))}
    </span>
  );
}

export function Reviews() {
  return (
    <Section id="reviews" title="آراء عملائنا" band>
      {SALLA_RATING ? (
        <div className="mb-5 flex items-center gap-4">
          <b className="text-5xl leading-none tabular-nums">{ar(SALLA_RATING.average)}</b>
          <div>
            <Stars />
            <p className="mt-1 leading-7 text-muted-foreground">
              {ar(SALLA_RATING.fiveStars)} من {ar(SALLA_RATING.count)} تقييمًا في سلة بـ٥ نجوم
            </p>
          </div>
        </div>
      ) : null}
      <ul className="grid gap-4 sm:grid-cols-[2fr_1fr_1fr]">
        {REVIEWS.map((review) => (
          <li key={review.text} className="flex flex-col rounded-3xl border bg-card p-5">
            <blockquote className="flex-1 text-lg leading-8">«{review.text}»</blockquote>
            <p className="mt-3 font-bold">{review.who}</p>
            <p className="text-muted-foreground">{review.source}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const STEPS = [
  { Icon: ShoppingBag, title: "اطلب من سلة", text: "تختار وتدفع من صفحة المنتج." },
  { Icon: MessageCircle, title: "أرسل نتائج فصلك بالواتساب", text: "صورة أو ملف، بدون أسماء." },
  { Icon: FileText, title: "استلم ملفك جاهز", text: "PDF أو Word حسب الخدمة، مرتب للحفظ والطباعة." },
];

export function HowItWorks() {
  return (
    <Section title="كيف تشتغل؟">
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

function Card({ id, badge, place }: { id: ProductKey; badge?: string; place: string }) {
  const item = product(id);
  return (
    <article
      className={`flex flex-col rounded-3xl bg-card p-5 ${badge ? "border-2 border-primary" : "border"}`}
    >
      {badge ? (
        <span className="mb-2 self-start rounded-full bg-blush px-3.5 py-0.5 font-bold text-primary">
          {badge}
        </span>
      ) : null}
      <h3 className="text-xl leading-8">{item.name}</h3>
      <p className="mt-1 leading-7 text-muted-foreground">{item.line}</p>
      <p className="flex-1 font-bold leading-7">{item.extra}</p>
      <div className="mt-4 flex items-end justify-between gap-3">
        <Price item={item} />
        <span className="text-muted-foreground">{item.delivery}</span>
      </div>
      <Buy item={item} place={`${place}_${id}`} className={`${buyClass} mt-4 w-full`}>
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
}

export function MainCards() {
  const { now, season } = useSite();
  return (
    <Section id="offers" title="اختر اللي يناسبك">
      <div className="grid gap-4 md:grid-cols-3">
        {firstRow(season, now).map((key, i) => (
          <Card
            key={key}
            id={key}
            place="card"
            {...(i === 0 && product(key).was ? { badge: FIRST_CARD_BADGE } : {})}
          />
        ))}
      </div>
      <Entry />
    </Section>
  );
}

/** The low-price way in, with a text link to the full service beside it. */
function Entry() {
  const { now } = useSite();
  const item = product(ENTRY.product);
  const next = product(ENTRY.next);
  if (!isVisible(item, now)) return null;
  return (
    <article className="mt-4 grid gap-x-8 gap-y-4 rounded-3xl border bg-blush p-5 md:grid-cols-[1fr_auto] md:items-center">
      <div>
        <h3 className="text-xl leading-8">{item.name}</h3>
        <p className="mt-1 leading-7">{item.line}</p>
        <p className="font-bold leading-7 text-primary">{item.extra}</p>
      </div>
      <div className="md:w-64">
        <Price item={item} />
        <Buy item={item} place={`entry_${ENTRY.product}`} className={`${buyClass} mt-3 w-full`}>
          راجعوا ملفي
        </Buy>
        <Buy item={next} place={`entry_${ENTRY.next}`} className={`${linkClass} mt-1`}>
          {priceLine(next)}
        </Buy>
      </div>
    </article>
  );
}

export function Bundles() {
  const { now, season } = useSite();
  const shown = firstRow(season, now);
  const keys = visibleKeys(BUNDLES, now).filter((key) => !shown.includes(key));
  return (
    <Section id="bundles" title="الباقات" lead="أوفر من طلب كل شي لحاله." band>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {keys.map((key) => (
          <Card key={key} id={key} place="bundle" />
        ))}
      </div>
    </Section>
  );
}

/** NIVAY ONE: the teacher app, free to try with sample data. */
export function NivayOne() {
  return (
    <section className="px-4 py-10 sm:py-14">
      <div className="mx-auto grid max-w-5xl gap-5 rounded-3xl bg-royal p-6 text-primary-foreground sm:grid-cols-[1.3fr_1fr] sm:items-center sm:p-10">
        <div>
          <p className="font-bold text-[#f2c66d]">جديد · تطبيق NIVAY ONE</p>
          <h2 className="mt-2 text-[1.6rem] leading-[1.35] sm:text-4xl">سوّها بنفسك من جوالك</h2>
          <p className="mt-3 text-lg leading-8 opacity-90">
            قياس أثر في دقيقة، وتقارير بهوية مدرستك، وملف أداء يتعبّى من شواهدك. جرّبه الحين ببيانات تجريبية بدون تسجيل.
          </p>
        </div>
        <div className="grid gap-3">
          <a
            href="https://nivay.one/impact?try=1&ref=studio"
            onClick={() => ttqTrack("ClickButton", { content_name: "nivay_one_try" })}
            className="inline-flex min-h-14 items-center justify-center rounded-2xl bg-[#e0b04c] px-6 text-xl font-bold text-[#154644]"
          >
            جرّب NIVAY ONE مجانًا
          </a>
          <p className="text-center leading-7 opacity-90">بعد التسجيل: كل المزايا ٣ أيام مجانًا</p>
        </div>
      </div>
    </section>
  );
}

/** Schools: programs and whole-school impact, shown as cards for leaders. */
export function Schools() {
  const { now } = useSite();
  const keys = visibleKeys(SCHOOLS, now);
  if (!keys.length) return null;
  return (
    <Section id="schools" title="خدمات المدارس" lead="لمدير ومديرة المدرسة والوكيل والوكيلة: أثر برامجك ومدرستك في تقرير واحد.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {keys.map((key) => (
          <Card key={key} id={key} place="schools" />
        ))}
      </div>
    </Section>
  );
}

function List({ title, keys: all, note }: { title: string; keys: ProductKey[]; note: string }) {
  const { now, season } = useSite();
  const shown = firstRow(season, now);
  const keys = visibleKeys(all, now).filter((key) => !shown.includes(key));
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
                <p className="leading-7 text-muted-foreground">
                  {item.line}
                  {item.delivery ? ` · ${item.delivery}` : ""}
                </p>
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
    <Section title="تحتاج شي ثاني؟">
      <div className="grid gap-4">
        <List title="خدمات أكثر" note="نجهّزها عنك" keys={MORE_SERVICES} />
        <List title="أدوات جاهزة" note="ملفات وأدوات بسعر بسيط" keys={READY_TOOLS} />
        <a href="/tools" className={`${linkClass} justify-self-start`}>
          محتار؟ جاوب ٣ أسئلة ونقول لك أي تقرير يناسبك
        </a>
      </div>
    </Section>
  );
}

/** Swipeable line of four stops until the end of the school year; the current one is lit. */
export function YearMap() {
  const { now } = useSite();
  const current = stationAt(now);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = list.current;
    const stop = el?.children[current] as HTMLElement | undefined;
    if (!el || !stop) return;
    // Moves the line only, never the page.
    el.scrollBy({
      left: stop.getBoundingClientRect().right - el.getBoundingClientRect().right + 16,
    });
  }, [current]);
  return (
    <Section title="وش تحتاج لين نهاية السنة؟" band>
      <ol
        ref={list}
        tabIndex={0}
        aria-label="محطات السنة الدراسية"
        className="relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-3 md:grid md:grid-cols-4"
      >
        {YEAR_MAP.map((stop, i) => {
          const on = i === current;
          const main = visibleKeys(stop.products, now)[0] ?? stop.products.at(-1)!;
          const item = product(main);
          return (
            <li
              key={stop.title}
              aria-current={on ? "step" : undefined}
              className={`flex w-[78%] shrink-0 snap-start flex-col rounded-3xl p-5 sm:w-[46%] md:w-auto ${
                on ? "border-2 border-primary bg-card shadow-elegant" : "border bg-card"
              }`}
            >
              <p className="flex items-center gap-2 font-bold text-secondary">
                <span
                  aria-hidden="true"
                  className={`grid size-8 place-items-center rounded-full ${on ? "bg-primary text-primary-foreground" : "bg-sky-soft"}`}
                >
                  {ar(i + 1)}
                </span>
                {stop.when}
                {on ? (
                  <span className="ms-auto rounded-full bg-primary px-3 text-primary-foreground">
                    الحين
                  </span>
                ) : null}
              </p>
              <h3 className="mt-2 text-lg leading-8">{stop.title}</h3>
              <p className="leading-7 text-muted-foreground">{stop.need}</p>
              <p className="mt-3 flex-1 font-bold leading-6">{item.name}</p>
              <Buy item={item} place={`year_${main}`} className={`${buyClass} mt-3 w-full`}>
                اطلب · {ar(item.price)} ر.س
              </Buy>
              <div className="mt-1 flex min-h-22 flex-col items-center">
                {item.sample ? (
                  <SampleLink slug={item.sample} label={`شوف نموذج ${item.name}`}>
                    شوف نموذج
                  </SampleLink>
                ) : null}
                {stop.also ? (
                  <Buy
                    item={product(stop.also.product)}
                    place={`year_${stop.also.product}`}
                    className={linkClass}
                  >
                    {stop.also.label}
                  </Buy>
                ) : null}
                {stop.extraSample ? (
                  <SampleLink slug={stop.extraSample.sample}>{stop.extraSample.label}</SampleLink>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-2 text-muted-foreground">آخر يوم دراسي: الخميس ٢٤ يونيو ٢٠٢٧</p>
    </Section>
  );
}

/** Free calculators on the tools site. */
export function FreeTools() {
  const { campaign, season } = useSite();
  return (
    <Section
      id="tools"
      title="احسبها بنفسك"
      lead="مجانًا وبدون تسجيل. بياناتك ما تطلع من جهازك."
      band
    >
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {FREE_TOOLS.map((tool) => (
          <li key={tool.slug}>
            <a
              href={toolUrl(tool.slug, campaign, season.id)}
              onClick={() => ttqTrack("ClickButton", { content_name: `tool_${tool.slug}` })}
              className="flex h-full flex-col rounded-3xl border bg-card p-4 transition-colors hover:border-primary"
            >
              <b className="text-lg leading-7">{tool.title}</b>
              <span className="flex-1 leading-7 text-muted-foreground">{tool.text}</span>
              <span className="mt-2 font-bold text-primary">جرّبها</span>
            </a>
          </li>
        ))}
      </ul>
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

/** Phone bar and the small WhatsApp button: both appear once the hero is behind the visitor. */
export function Floating() {
  const { offer } = useSite();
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
        <WhatsApp
          place="sticky"
          label="اسألنا على واتساب"
          text={`السلام عليكم، عندي سؤال عن «${offer.name}» قبل ما أطلب`}
          className="inline-flex min-h-12 items-center gap-1.5 rounded-2xl border px-3 font-bold text-primary"
        >
          <WaIcon />
          اسألنا
        </WhatsApp>
      </div>
      <WhatsApp
        place="float"
        label="استفسار على واتساب"
        text={`السلام عليكم، أتصفح صفحة نيفاي ستوديو وعندي استفسار عن «${offer.name}» (${ar(offer.price)} ر.س)`}
        className="fixed bottom-[calc(5.4rem+env(safe-area-inset-bottom))] end-3 z-40 grid size-12 place-items-center rounded-full border bg-card text-primary shadow-elegant sm:bottom-6 sm:end-6"
      >
        <WaIcon />
      </WhatsApp>
    </>
  );
}
