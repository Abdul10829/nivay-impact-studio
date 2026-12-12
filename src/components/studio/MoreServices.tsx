import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { ar, storeUrl } from "@/lib/studio";
import { btnWa, SectionTitle, trackStore, WaIcon, WaLink } from "./common";

const p = (id: number, slug: string) => `https://nivay.store/p${id}-${encodeURIComponent(slug)}`;
const img = (path: string) => `https://cdn.salla.sa/pQAXdX/${path}`;

// Store products teachers order most (Salla orders, Oct–Dec 2026). Prices follow the store (catalog of 11 Dec 2026).
const ITEMS: {
  name: string;
  price: number;
  url: string;
  image: string;
  /** Shown on the card when the product has no photo. */
  label?: string;
  utm: string;
}[] = [
  {
    name: "باقة الأثر والشواهد لمادة وحدة — نجهّزها عنك",
    price: 79,
    url: p(1278999305, "باقة-الأثر-والشواهد-نجهّزها-عنك"),
    image: "",
    label: "تقرير الأثر + الشواهد",
    utm: "more_impact_bundle",
  },
  {
    name: "تقريرا قياس أثر + الشواهد (صفّين)",
    price: 89,
    url: p(764667607, "تقرير-قياس-أثر-الشواهد-لصفّين-تقريرين"),
    image: img(
      "11f4288c-bddc-4c90-8749-6411130dc857-500x500-l0LA2Yv2seGTkfOetAHYvs4MpwHdPGoYT7OkzSbb.jpg",
    ),
    utm: "more_two_reports",
  },
  {
    name: "محلل نتائج الطلاب + خطة علاجية تلقائية",
    price: 29,
    url: "https://nivay.store/p1846278379-teacher-results-analyzer",
    image: img(
      "80f14d06-1610-411e-888d-5b31f37a92ec-500x500-MSL2vDJhL2WY7a5ZArLpDHH7okzqFKcvYM3l6Ycu.jpg",
    ),
    utm: "more_analyzer",
  },
  {
    name: "تقرير درس تطبيقي مع الشواهد بباركود",
    price: 49,
    url: p(1673575216, "تقرير-درس-تطبيقي-مع-الشواهد-بباركود-nivay"),
    image: img(
      "4317c1bc-faba-4e08-8bac-93baf0193b76-500x500-zXkbHlnfaxoUq3Jpl4xkJqK58o88VzGSwG8Cpmff.jpg",
    ),
    utm: "more_lesson",
  },
  {
    name: "قياس أثر البرامج المدرسية — الباقة المختصرة (حتى 3 برامج)",
    price: 149,
    url: "https://nivay.store/p1776751760",
    image: "",
    label: "حتى 3 برامج",
    utm: "more_school_short",
  },
  {
    name: "قياس أثر البرامج المدرسية — الكامل مع باركود الشواهد",
    price: 299,
    url: p(561712267, "عرض-قياس-أثر-البرامج-المدرسية"),
    image: img(
      "0905b23e-54e7-459f-998c-baefd5a59c2a-500x500-MKSZjBHVaYXGfZqHOg9eqsiMJke0Z0vjHZgedAWN.jpg",
    ),
    utm: "more_school",
  },
  {
    name: "ملف الأداء الوظيفي الإلكتروني للإداريات",
    price: 99,
    url: p(241034746, "ملف-الأداء-الوظيفي-الإلكتروني-للإداريات-nivay"),
    image: img(
      "906a0d6a-f463-4159-9f16-b5a1d7e82e94-500x500-UhOKb7zvcpgtOf93FJ0DdBS7w3b86SZiAAO1lAG9.jpg",
    ),
    utm: "more_admin",
  },
  {
    name: "اختباراتك روابط Google Forms مع QR",
    price: 39,
    url: p(2135413250, "تحويل-الاختبارات-إلى-روابط-google-forms-مع-qr-code"),
    image: img(
      "c35cee95-71a2-4b65-95f0-c6d5b50e6556-500x500-Cwr7oBuUZI4vzoG1spa4Y0HnDU4CYCY8OMf8X3mG.png",
    ),
    utm: "more_forms",
  },
  {
    name: "تقرير قياس الأثر + الشواهد بالباركود",
    price: 49,
    url: p(1439490958, "باقة-تقرير-قياس-الأثر-الشواهد-بالباركود-nivay"),
    image: img(
      "c5576583-120a-4033-9d84-ebf01625472f-500x500-HFrUet9szQRYCXHSt3pBMCQj6FNe1EcKbA8tfGL6.jpg",
    ),
    utm: "more_impact_evidence",
  },
  {
    name: "تقرير أثر متقدم: تحليل لكل مهارة وتوصيات",
    price: 79,
    url: p(1804490960, "خدمة-تقرير-أثر-متقدم-تحليل-وتوصيات-نجهّزه-عنك"),
    image: img(
      "ce9425d8-b05d-4813-8d3a-00d0449c138d-500x500-Vyyg7YXvLorI06aWFvAGGFSZ8a7ao5bWICgPW1dC.jpg",
    ),
    utm: "more_impact_advanced",
  },
  {
    name: "ملف إنجاز إبداعي بتصميم خاص",
    price: 199,
    url: p(1092772250, "ملف-إنجاز-إبداعي-بتصميم-خاص-نجهّزه-عنك"),
    image: "/store-assets/creative-portfolio.png",
    utm: "more_creative_portfolio",
  },
  {
    name: "نشرة تربوية أو دعوة درس تطبيقي بهوية المدرسة",
    price: 49,
    url: p(83778300, "تصميم-نشرة-تربوية-أو-دعوة-درس-تطبيقي-بهوية-المدرسة-nivay"),
    image: img(
      "2cb3d6ca-c48e-4e04-95dd-ba16ac3cd797-500x500-fllE1ds0ESIkMR4tgbG5kaEWo2FcvpiWwCq28Eze.png",
    ),
    utm: "more_newsletter",
  },
  {
    name: "استبانة قياس أثر النشاط الطلابي (قبلي وبعدي)",
    price: 29,
    url: p(1700682799, "خدمة-استبانة-قياس-أثر-النشاط-الطلابي-nivay"),
    image: img(
      "16d473c3-8d56-44c4-9bc8-1f17fa3aa59d-500x500-rBTzFlH0DKr0844dVuKjFjVWgQliHqUbhwY9ibit.jpg",
    ),
    utm: "more_survey",
  },
  {
    name: "صفحة تصويت إلكترونية لمسابقات المدرسة",
    price: 49,
    url: p(1398787345, "صفحة-تصويت-إلكترونية-لمسابقات-المدرسة-نجهّزها-عنك"),
    image: img(
      "f3f7da3e-6e32-434a-bb08-46b653ca3ded-500x262.5-IzhUuedU2B6CxittpBZ8l0F1PsQ7OebuMsT7XFPc.jpg",
    ),
    utm: "more_vote",
  },
];

export function MoreServices() {
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? ITEMS : ITEMS.slice(0, 6);
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {shown.map((item) => (
          <a
            key={item.utm}
            href={storeUrl(item.url, item.utm)}
            target="_blank"
            rel="noreferrer"
            data-store={item.utm}
            onClick={() => trackStore(item.utm, item.price)}
            className="flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-elegant active:scale-[.98]"
          >
            {item.image ? (
              <img
                src={item.image}
                alt=""
                width="250"
                height="250"
                loading="lazy"
                decoding="async"
                className="aspect-square w-full bg-muted object-cover"
              />
            ) : (
              <span
                aria-hidden="true"
                className="grid aspect-square w-full place-items-center bg-royal p-4 text-center font-display text-lg font-bold leading-7 text-primary-foreground"
              >
                {item.label ?? "تصميم خاص باسمك"}
              </span>
            )}
            <span className="flex flex-1 flex-col p-3">
              <span className="flex-1 text-sm font-bold leading-6 text-foreground">
                {item.name}
              </span>
              <span className="mt-2 flex items-center justify-between">
                <b className="font-display text-lg text-primary">
                  {ar(item.price)} <span className="text-xs">ر.س</span>
                </b>
                <ArrowLeft className="size-4 text-primary" aria-hidden="true" />
              </span>
            </span>
          </a>
        ))}
      </div>

      {!showAll && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-2xl border-2 border-primary bg-card px-4 font-bold text-primary hover:bg-primary/5"
        >
          عرض كل الخدمات ({ar(ITEMS.length)})
        </button>
      )}

      <div className="mt-4 rounded-3xl border-2 border-dashed border-primary/40 bg-blush p-5 text-center">
        <h3 className="font-display text-lg font-bold text-foreground">عندك طلب خاص؟</h3>
        <p className="mt-1 text-sm leading-7 text-foreground/85">
          تقرير، خطة، مبادرة، ملف لوكيلة أو قائدة، أو أي شي ثاني. أرسل لنا وش تحتاج ونسعّره لك.
        </p>
        <div className="mx-auto mt-4 max-w-sm">
          <WaLink place="special_order" text="السلام عليكم، عندي طلب خاص: " className={btnWa}>
            <WaIcon /> اطلب طلبك الخاص واتساب
          </WaLink>
        </div>
      </div>
    </div>
  );
}
