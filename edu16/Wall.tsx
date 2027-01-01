import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { product, type Product } from "@/config/offers";
import { ttqTrack } from "@/lib/nivay";
import { ar } from "@/lib/season";
import { Buy, WaIcon, WhatsApp } from "./site";

import { PERIODS } from "@/config/offers";
import { isVisible } from "@/lib/season";
import { useSite } from "./site";

export type SampleFile = {
  /** «اطلبها» بدل «اطلبه». */
  fem?: boolean; id: string; name: string; gets: string; send: string; pages: number; item: Product };
const extra = (id: number, name: string, price: number): Product => ({ id, name, line: "", price });

/** Real sample covers. A tap opens the pages; the price is the one on the store's product page. */
export const FILES: SampleFile[] = [
  {
    id: "season",
    name: "باقة نهاية الفصل",
    gets: "محلل النتائج Excel، وتقرير أثر، وخطة علاجية لفصلك",
    send: "درجاتك بعد الاختبار، بدون أسماء",
    pages: 4,
    item: product("season"),
    fem: true,
  },
  {
    id: "muraja",
    name: "ورقة المراجعة النصفية",
    gets: "إنجازاتك بأرقامها وشواهدها، والعناصر الـ١١، والخطوة الجاية",
    send: "وش سويت هالفصل، ولو نقاط سريعة",
    pages: 2,
    item: product("muraja"),
    fem: true,
  },
  {
    id: "spec",
    name: "جدول مواصفات الاختبار",
    gets: "وزن كل وحدة وعدد أسئلتها، وتوزيعها على المستويات",
    send: "المادة والصف، وعدد الحصص والأسئلة",
    pages: 2,
    item: extra(1454812978, "جدول مواصفات اختبار جاهز", 19),
  },
  {
    id: "certs",
    name: "شهادات فصلك بالأسماء",
    gets: "شهادة باسم كل طالب وطالبة، وملف PDF واحد للطباعة",
    send: "الأسماء الأولى وسبب الشكر",
    pages: 3,
    item: product("certs"),
  },
  {
    id: "impact",
    name: "تقرير قياس الأثر",
    gets: "مقارنة قبل وبعد، ورسوم، وتوصيات لكل فئة",
    send: "درجات القبلي والبعدي، بدون أسماء",
    pages: 5,
    item: product("impact"),
  },
  {
    id: "barcode",
    name: "تقرير أثر بباركود الشواهد",
    gets: "تقرير الأثر نفسه، ومعه صفحة باركود تفتح شواهدك من الجوال",
    send: "درجات القبلي والبعدي بدون أسماء، وروابط شواهدك أو صورها",
    pages: 5,
    item: product("impactEvidence"),
  },
  {
    id: "portfolio",
    name: "ملف الإنجاز باسمك",
    gets: "سيرة، وعناصر الأداء الـ١١، وباركود للشواهد",
    send: "بياناتك المهنية وشواهدك",
    pages: 7,
    item: product("portfolio"),
  },
  {
    id: "analyzer",
    name: "محلل النتائج والخطة العلاجية",
    gets: "ملف Excel: تدخل الدرجات ويطلع التحليل والخطة",
    send: "ما نحتاج منك شيء، تعبّيه بنفسك",
    pages: 3,
    item: product("analyzer"),
  },
  {
    id: "initiative",
    name: "ملف المبادرة",
    gets: "الفكرة والخطة والمؤشرات، ومعه إنفوجرافيك",
    send: "فكرة مبادرتك وما نُفّذ منها",
    pages: 5,
    item: product("initiativeFile"),
  },
  {
    id: "lesson",
    name: "تقرير درس تطبيقي",
    gets: "أهداف الدرس وخطواته وصوره وباركود الشواهد",
    send: "بيانات الدرس وصوره",
    pages: 4,
    item: extra(1673575216, "تقرير درس تطبيقي", 49),
  },
  {
    id: "merge",
    name: "شواهد الأداء الوظيفي",
    gets: "شواهدك في ملف واحد بفهرس وترقيم، وكل شاهد في صفحته",
    send: "صور الشواهد أو ملفاتها",
    pages: 4,
    item: extra(1985508052, "دمج الشواهد في ملف واحد", 49),
    fem: true,
  },
  {
    id: "admin",
    name: "شواهد الأداء للإداري والإدارية",
    gets: "أهدافك وأوزانها والمتحقق، وجداراتك، وكل شاهد في مكانه",
    send: "مهامك وشواهدك وميثاق الأداء",
    pages: 5,
    item: extra(241034746, "شواهد الأداء للإداري", 99),
    fem: true,
  },
  {
    id: "skills",
    name: "خريطة المهارات",
    gets: "المهارات من الأضعف للأقوى، وبطاقة لكل مهارة",
    send: "نتيجة كل سؤال أو مهارة",
    pages: 4,
    item: product("skillsMap"),
  },
  {
    id: "program",
    name: "تقريرا تنفيذ برنامج",
    gets: "تقريران فيهما الأنشطة والنتائج وباركود الشواهد",
    send: "بيانات البرنامجين وصورهما",
    pages: 4,
    item: extra(827812471, "تقريران لتنفيذ برنامج", 69),
  },
  {
    id: "multi",
    name: "أثر المدرسة كلها",
    gets: "مقارنة الصفوف أو المواد في تقرير واحد",
    send: "النتائج مجمّعة، بدون أسماء",
    pages: 4,
    item: product("school"),
  },
  {
    id: "khutta",
    name: "خطة علاجية لفصلك",
    gets: "المهارات الأضعف، والفئة المستهدفة، والإجراء والمدة",
    send: "درجات كل سؤال أو مهارة، بدون أسماء",
    pages: 2,
    item: product("khutta"),
    fem: true,
  },
];
/** What opens first on each date (Riyadh): the end-of-term bundle, then the mid-year review. */
const LEAD: [string, string[]][] = [
  ["2026-01-01T00:00:00+03:00", ["season", "analyzer", "muraja", "barcode", "portfolio", "khutta", "impact", "merge"]],
  [PERIODS.f2, ["muraja", "portfolio", "merge", "barcode", "khutta", "impact", "analyzer"]],
  ["2027-01-17T00:00:00+03:00", ["muraja", "barcode", "portfolio", "merge", "khutta", "impact", "analyzer"]],
  ["2027-02-12T00:00:00+03:00", ["barcode", "portfolio", "merge", "khutta", "impact", "skills", "analyzer"]],
];
export function wallFiles(now: number) {
  const lead = (LEAD.filter(([from]) => Date.parse(from) <= now).at(-1) ?? LEAD[0]!)[1];
  const rank = (f: SampleFile) => (lead.includes(f.id) ? lead.indexOf(f.id) : lead.length);
  const files = FILES.filter((f) => isVisible(f.item, now)).sort((a, b) => rank(a) - rank(b));
  return { first: files.filter((f) => rank(f) < lead.length), rest: files.filter((f) => rank(f) === lead.length) };
}
/** The six asks of these weeks. The short name goes to utm_content. */
const NEEDS: [id: string, label: string, tag: string][] = [
  ["muraja", "المراجعة النصفية", "need_muraja"],
  ["barcode", "شواهد بالباركود", "need_barcode"],
  ["portfolio", "ملف إنجاز", "need_portfolio"],
  ["analyzer", "تحليل نتائج", "need_analysis"],
  ["khutta", "خطة علاجية", "need_remedial"],
  ["impact", "قياس الأثر", "need_impact"],
];
const placeOf = (id: string) => NEEDS.find((n) => n[0] === id)?.[2] ?? `wall_${id}`;
/** Landscape samples take the full row on a phone. */
const WIDE = ["season", "analyzer", "spec", "certs"];
const riyal = (n: number) => `${ar(n)} ريال`;

export function Pages({ file, onClose }: { file: SampleFile; onClose: () => void }) {
  const box = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(1);
  useEffect(() => {
    box.current?.showModal?.();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      ref={box}
      aria-label={file.name}
      onClose={onClose}
      onClick={(e) => e.target === box.current && box.current?.close()}
      className="m-0 mt-auto h-[94dvh] max-h-none w-full max-w-none rounded-t-[1.6rem] bg-card p-0 text-foreground backdrop:bg-[#003b63]/80 sm:m-auto sm:h-[90dvh] sm:max-w-xl sm:rounded-[1.6rem]"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-3 ps-5 pe-2 pt-2">
          <h3 className="text-xl">{file.name}</h3>
          <button
            type="button"
            aria-label="إغلاق"
            onClick={() => box.current?.close()}
            className="grid size-12 shrink-0 place-items-center"
          >
            <X className="size-7" />
          </button>
        </div>
        <div
          ref={strip}
          tabIndex={0}
          role="group"
          aria-label="صفحات النموذج"
          onScroll={() => {
            const s = strip.current!;
            const one = s.scrollWidth / file.pages;
            setPage(Math.min(file.pages, Math.round(Math.abs(s.scrollLeft) / one) + 1));
          }}
          className="flex min-h-0 flex-1 snap-x snap-mandatory gap-3 overflow-x-auto bg-accent px-6 py-4 [scrollbar-width:none]"
        >
          {Array.from({ length: file.pages }, (_, i) => (
            <img
              key={i}
              src={`/wall/${file.id}-${i + 1}.webp`}
              alt={`${file.name}، صفحة ${ar(i + 1)}`}
              loading={i > 1 ? "lazy" : undefined}
              className="m-auto max-h-full w-full shrink-0 snap-center object-contain"
            />
          ))}
        </div>
        <div className="px-5 pb-5 pt-3">
          <p className="text-center font-bold" aria-live="polite">
            صفحة {ar(page)} من {ar(file.pages)}
            {page === 1 ? "، اسحب وشوف الباقي" : ""}
          </p>
          <p className="mt-1 leading-7">
            <b>يوصلك:</b> {file.gets}.
          </p>
          <p className="leading-7">
            <b>ترسل لنا:</b> {file.send}.
          </p>
          <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
            <Buy
              item={file.item}
              place={placeOf(file.id)}
              className="inline-flex min-h-14 items-center justify-center rounded-2xl bg-primary px-4 text-xl font-bold text-white"
            >
              {file.fem ? "اطلبها" : "اطلبه"} بـ{riyal(file.item.price)}
            </Buy>
            <WhatsApp
              place={placeOf(file.id)}
              label="اسأل عنه بالواتساب"
              text={`السلام عليكم، أسأل عن: ${file.name}`}
              className="grid size-14 place-items-center rounded-2xl bg-[#25d366] text-[#06351c]"
            >
              <WaIcon className="size-8" />
            </WhatsApp>
          </div>
        </div>
      </div>
    </dialog>
  );
}

/** «وش طلبوا منك؟»: each button goes to its sample and lights it up. */
export function Needs() {
  const { now } = useSite();
  const shown = NEEDS.filter(([id]) => FILES.some((f) => f.id === id && isVisible(f.item, now)));
  return (
    <ul className="mt-4 grid max-w-3xl grid-cols-2 gap-2.5 sm:grid-cols-3">
      {shown.map(([id, label, tag]) => (
        <li key={id}>
          <a
            href={`#s-${id}`}
            onClick={(e) => {
              const el = document.getElementById(`s-${id}`);
              if (!el) return;
              e.preventDefault();
              const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
              el.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
              document.querySelectorAll("[data-hot]").forEach((x) => x.removeAttribute("data-hot"));
              requestAnimationFrame(() => el.setAttribute("data-hot", ""));
              el.querySelector("button")?.focus({ preventScroll: true });
              ttqTrack("ViewContent", { content_name: tag });
            }}
            className="flex min-h-14 items-center justify-center rounded-2xl bg-white px-3 text-center text-lg font-bold leading-6 text-[#22508a] active:bg-[#edf4f9]"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Tile({ f, lazy, onOpen }: { f: SampleFile; lazy: boolean; onOpen: () => void }) {
  const wide = WIDE.includes(f.id);
  return (
    <li id={`s-${f.id}`} className={`sample scroll-mt-6 rounded-2xl ${wide ? "col-span-2" : ""}`}>
      <button type="button" onClick={onOpen} className="block w-full text-start">
        <span
          className={`relative block overflow-hidden rounded-xl border border-[#3e6ea5]/30 bg-white shadow-[0_6px_18px_#1d3f6b1f] ${wide ? "aspect-[1000/650]" : "aspect-[1000/1415]"}`}
        >
          <img
            src={`/wall/${f.id}-1.webp`}
            alt={`نموذج ${f.name}`}
            width={1000}
            height={wide ? 650 : 1415}
            loading={lazy ? "lazy" : undefined}
            className="size-full object-cover object-top"
          />
        </span>
        <b className="mt-2.5 block text-lg leading-6">{f.name}</b>
        <span className="mt-0.5 block text-lg font-bold text-[#22508a]">
          {riyal(f.item.price)}
          {f.item.was ? (
            <s className="ms-2 text-base font-normal text-muted-foreground">{ar(f.item.was)}</s>
          ) : null}
        </span>
        <span className="font-bold text-primary underline underline-offset-4">
          شوف وش يوصلك
        </span>
      </button>
    </li>
  );
}

export function Wall() {
  const [open, setOpen] = useState<SampleFile | null>(null);
  const [all, setAll] = useState(false);
  const { now } = useSite();
  const { first, rest } = wallFiles(now);
  const show = (f: SampleFile) => () => {
    setOpen(f);
    ttqTrack("ViewContent", { content_name: placeOf(f.id), value: f.item.price });
  };
  return (
    <section id="files" aria-labelledby="files-title" className="px-4 pb-12 pt-8 lg:pb-20 lg:pt-14">
      <div className="mx-auto max-w-5xl">
        <h2 id="files-title" className="text-2xl lg:text-4xl">
          اضغط النموذج وشوف وش يوصلك
        </h2>
        <p className="leading-7 text-muted-foreground">
          نماذج ببيانات تجريبية، وملفك يطلع باسمك ومدرستك.
        </p>
        <ul className="mt-5 grid grid-flow-dense grid-cols-2 gap-x-3.5 gap-y-7 lg:grid-cols-4 lg:gap-x-6">
          {first.map((f, i) => (
            <Tile key={f.id} f={f} lazy={i > 1} onOpen={show(f)} />
          ))}
          {all ? rest.map((f) => <Tile key={f.id} f={f} lazy onOpen={show(f)} />) : null}
        </ul>
        {all || !rest.length ? null : (
          <button
            type="button"
            onClick={() => setAll(true)}
            className="mt-7 flex min-h-14 w-full items-center justify-center rounded-2xl border-2 border-[#22508a] bg-white px-6 text-xl font-bold text-[#22508a] sm:mx-auto sm:w-auto sm:px-12"
          >
            كل النماذج ({ar(first.length + rest.length)})
          </button>
        )}
      </div>
      {open ? <Pages file={open} onClose={() => setOpen(null)} /> : null}
    </section>
  );
}

export function OrderBanner() {
  return (
    <section className="relative overflow-hidden bg-[#25d366] px-4 py-12 text-[#06351c] lg:py-20">
      <WaIcon className="absolute -bottom-12 -end-12 size-60 text-white/35 lg:size-96" />
      <div className="relative mx-auto max-w-5xl">
        <h2 className="text-4xl leading-[1.25] lg:text-6xl">اطلب ملفك الخاص</h2>
        <p className="mt-2 max-w-md text-lg font-bold leading-8">
          ما لقيته فوق؟ اكتب لنا وش تحتاج، ونعطيك السعر قبل ما نبدأ.
        </p>
        <WhatsApp
          place="banner"
          text="السلام عليكم، أبي أطلب ملف خاص: "
          className="mt-5 inline-flex min-h-15 w-full items-center justify-center gap-2.5 rounded-2xl bg-[#06351c] px-7 text-xl font-bold text-white sm:w-auto"
        >
          <WaIcon className="size-7" /> راسلنا على الواتساب
        </WhatsApp>
      </div>
    </section>
  );
}
