import { ArrowLeft } from "lucide-react";
import { storeUrl } from "@/lib/studio";
import { PRIMARY_WA, SECOND_WA } from "@/lib/studio";
import { btnWa, SectionTitle, trackStore, WaIcon, WaLink } from "./common";

const p = (id: number, slug: string) => `https://nivay.store/p${id}-${encodeURIComponent(slug)}`;
const img = (path: string) => `https://cdn.salla.sa/pQAXdX/${path}`;

// Store products teachers order most (Salla orders, Oct–Dec 2026). Prices are the store's own.
const ITEMS = [
  {
    name: "تقريرا قياس أثر + الشواهد (صفّين)",
    price: 60,
    url: p(764667607, "تقرير-قياس-أثر-الشواهد-تقريرين"),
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
    name: "قياس أثر البرامج المدرسية (للمدرسة)",
    price: 300,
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
];

export function MoreServices() {
  return (
    <section aria-labelledby="more-title">
      <SectionTitle sub="من أكثر الخدمات طلبًا في متجر نيفاي.">
        <span id="more-title">خدمات ثانية يطلبها المعلمون</span>
      </SectionTitle>
      <div className="grid grid-cols-2 gap-3">
        {ITEMS.map((item) => (
          <a
            key={item.utm}
            href={storeUrl(item.url, item.utm)}
            target="_blank"
            rel="noreferrer"
            data-store={item.utm}
            onClick={() => trackStore(item.utm, item.price)}
            className="flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition active:scale-[.98]"
          >
            <img
              src={item.image}
              alt=""
              width="250"
              height="250"
              loading="lazy"
              decoding="async"
              className="aspect-square w-full bg-muted object-cover"
            />
            <span className="flex flex-1 flex-col p-3">
              <span className="flex-1 text-sm font-bold leading-6 text-foreground">
                {item.name}
              </span>
              <span className="mt-2 flex items-center justify-between">
                <b className="font-display text-lg text-primary">
                  {item.price} <span className="text-xs">ر.س</span>
                </b>
                <ArrowLeft className="size-4 text-primary" aria-hidden="true" />
              </span>
            </span>
          </a>
        ))}
      </div>

      <div className="mt-4 rounded-3xl border-2 border-dashed border-primary/40 bg-blush p-5 text-center">
        <h3 className="font-display text-lg font-bold text-foreground">عندك طلب خاص؟</h3>
        <p className="mt-1 text-sm leading-7 text-foreground/85">
          تقرير، خطة، مبادرة، ملف لوكيلة أو قائدة، أو أي شي ثاني. أرسل لنا وش تحتاج ونسعّره لك.
        </p>
        <div className="mt-4 grid gap-2">
          <WaLink
            place="special_order"
            number={PRIMARY_WA}
            text="السلام عليكم، جيت من تيك توك وعندي طلب خاص: "
            className={btnWa}
          >
            <WaIcon /> اطلب طلبك الخاص واتساب
          </WaLink>
          <WaLink
            place="special_order_second"
            number={SECOND_WA}
            text="السلام عليكم، جيت من تيك توك وعندي طلب خاص: "
            className="inline-flex min-h-11 items-center justify-center gap-1.5 text-sm font-bold text-[#0f7a40]"
          >
            <WaIcon className="size-4" /> أو على الرقم الثاني <span dir="ltr">0599904143</span>
          </WaLink>
        </div>
      </div>
    </section>
  );
}
