import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut, Maximize2 } from "lucide-react";
import { waLink, TIKTOK_CODE, IMPACT_REPORT_PRICE } from "@/lib/nivay";

type Page = { kind: "photo"; src: string } | { kind: "a4"; title: string; variant: "chart" | "table" | "goals" | "qr" | "sign" | "track" | "event" };
type Sample = { id: string; tab: string; title: string; desc: string; photo?: string; pages: Page[] };

const S = "https://cdn.salla.sa/pQAXdX/";
export const SAMPLES: Sample[] = [
  { id: "impact", tab: "تقرير قياس أثر", title: "تقرير قياس الأثر المعتمد", desc: "قبلي وبعدي ورسوم بيانية ونسب تحسن",
    photo: S + "51b21302-f711-4384-9ada-1f4a35516deb-500x500-xHDF8b2kIfJ09HwTFu3RNei5yy7pucXqliSWTNAX.jpg",
    pages: [{ kind: "a4", title: "تقرير قياس أثر التعلّم", variant: "chart" }, { kind: "a4", title: "تحليل المهارات قبل وبعد", variant: "table" }, { kind: "a4", title: "الاعتماد والتوقيع", variant: "sign" }] },
  { id: "lesson", tab: "تقرير درس تطبيقي", title: "تقرير الدرس التطبيقي", desc: "الأهداف والاستراتيجيات والشواهد المصوّرة",
    photo: S + "6d567f30-4d62-4ebd-bba9-90a001b1a727-500x500-ulMhitcyGDQ3M39APb5W2CF01f7LgCyIp01tn6hc.jpg",
    pages: [{ kind: "a4", title: "تقرير درس تطبيقي", variant: "goals" }, { kind: "a4", title: "شواهد تنفيذ الدرس", variant: "qr" }, { kind: "a4", title: "الاعتماد والتوقيع", variant: "sign" }] },
  { id: "portfolio", tab: "ملف إنجاز المعلم الشامل", title: "ملف إنجاز المعلم الشامل", desc: "ملف متكامل بمعايير الأداء الوظيفي",
    photo: S + "1e009c83-fa4b-4784-a728-7b724496c69a-500x500-uWzOs9zmfFvitPssnQjK5DmgVog10UHGKND9mppz.jpg",
    pages: [{ kind: "a4", title: "ملف إنجاز المعلم", variant: "table" }, { kind: "a4", title: "المبادرات والإنجازات", variant: "goals" }, { kind: "a4", title: "شواهد المعايير", variant: "qr" }] },
  { id: "nafes", tab: "تحليل نافس والخطة العلاجية", title: "تحليل نتائج نافس والخطة العلاجية", desc: "تحليل نواتج التعلم وخطة علاجية مرتبة",
    photo: S + "135ff533-6bbe-4975-81cb-39618c9f1862-500x500-7ZMSchSGHd1sjDuZP6bIeUOaUElG4TGWPoJJojfp.jpg",
    pages: [{ kind: "a4", title: "تحليل نتائج اختبارات نافس", variant: "chart" }, { kind: "a4", title: "الخطة العلاجية", variant: "table" }, { kind: "a4", title: "الاعتماد والتوقيع", variant: "sign" }] },
  { id: "qr", tab: "شواهد الأداء بالباركود", title: "شواهد الأداء الوظيفي (11 عنصرًا) بالباركود", desc: "11 عنصرًا، لكل شاهد باركود QR يفتح مباشرة للمشرف",
    photo: S + "4317c1bc-faba-4e08-8bac-93baf0193b76-500x500-zXkbHlnfaxoUq3Jpl4xkJqK58o88VzGSwG8Cpmff.jpg",
    pages: [{ kind: "a4", title: "شواهد الأداء الوظيفي", variant: "qr" }, { kind: "a4", title: "جدول المعايير والشواهد", variant: "table" }, { kind: "a4", title: "الاعتماد والتوقيع", variant: "sign" }] },
  { id: "track", tab: "متابعة الطلاب والفاقد التعليمي", title: "سجل متابعة الطلاب والفاقد التعليمي والخطة العلاجية", desc: "مؤشرات تقدّم لكل طالب وباركودات الشواهد",
    pages: [{ kind: "a4", title: "سجل متابعة الطلاب", variant: "track" }, { kind: "a4", title: "الخطة العلاجية للفاقد التعليمي", variant: "goals" }, { kind: "a4", title: "شواهد المتابعة", variant: "qr" }] },
  { id: "initiative", tab: "مبادرة نوعية وشراكة مجتمعية", title: "تقرير مبادرة نوعية وشراكة مجتمعية", desc: "وفق المعيار الوزاري للأداء المتميز",
    pages: [{ kind: "a4", title: "تقرير مبادرة نوعية", variant: "goals" }, { kind: "a4", title: "مؤشرات أثر المبادرة", variant: "chart" }, { kind: "a4", title: "الاعتماد والتوقيع", variant: "sign" }] },
  { id: "events", tab: "الإذاعة ويوم التأسيس", title: "توثيق الإذاعة المدرسية والمناسبات الوطنية ويوم التأسيس", desc: "توثيق مصوّر أنيق للفعاليات والمناسبات",
    pages: [{ kind: "a4", title: "توثيق يوم التأسيس", variant: "event" }, { kind: "a4", title: "توثيق الإذاعة المدرسية", variant: "event" }, { kind: "a4", title: "شواهد الفعالية", variant: "qr" }] },
];

function QR({ seed = 1 }: { seed?: number }) {
  const cells = Array.from({ length: 81 }, (_, i) => ((i * 7 + seed * 13) % 5 < 2) || [0,1,2,9,11,18,19,20,6,7,8,15,17,24,25,26,54,55,56,63,65,72,73,74].includes(i));
  return <div className="grid aspect-square w-full grid-cols-9 gap-px bg-card p-1">{cells.map((c, i) => <span key={i} className={c ? "bg-primary" : ""} />)}</div>;
}

export function A4({ page, school = "مدرسة ............ " }: { page: Extract<Page, { kind: "a4" }>; school?: string }) {
  return (
    <div className="aspect-[1/1.414] w-full overflow-hidden rounded-sm bg-card text-[clamp(6px,1.6cqw,11px)] text-foreground shadow-elegant ring-1 ring-border [container-type:inline-size]">
      <div className="flex items-center justify-between bg-royal px-[4%] py-[3%] text-primary-foreground">
        <div className="leading-tight"><b>المملكة العربية السعودية</b><div className="opacity-80">وزارة التعليم</div><div className="opacity-80">{school}</div><div className="opacity-70">العام الدراسي 1447هـ / 1448هـ</div></div>
        <div className="grid size-[11cqw] place-items-center rounded-full border border-gold font-display text-gold">وزارة</div>
      </div>
      <div className="h-[0.6cqw] bg-gold-grad" />
      <div className="relative space-y-[3cqw] p-[5%]">
        <div aria-hidden className="absolute left-[5%] top-[3cqw] grid size-[13cqw] -rotate-12 place-items-center rounded-full border-2 border-double border-secondary text-center text-[0.8em] leading-tight text-secondary opacity-80">معتمد<br />1447هـ</div>
        <h4 className="text-center font-display text-[1.6em] text-primary">{page.title}</h4>
        <div className="grid grid-cols-3 gap-[1.5cqw] text-center">{["المعلم/ة","المادة","الفصل"].map((t) => <div key={t} className="rounded bg-muted p-[1cqw]">{t}: ......</div>)}</div>
        {page.variant === "chart" && <div className="flex h-[40cqw] items-end justify-around rounded bg-muted p-[3cqw]">{[48,79,55,86,61,90].map((h, i) => <div key={i} style={{ height: `${h}%` }} className={`w-[8%] rounded-t ${i % 2 ? "bg-secondary" : "bg-muted-foreground/40"}`} />)}</div>}
        {(page.variant === "table" || page.variant === "chart") && <table className="w-full border-collapse text-center">
          <thead><tr className="bg-primary text-primary-foreground">{["المهارة","قبلي","بعدي","التحسن"].map((h) => <th key={h} className="border border-border p-[0.8cqw]">{h}</th>)}</tr></thead>
          <tbody>{[["الفهم القرائي",52,81],["حل المسائل",47,78],["التفكير الناقد",58,84],["التواصل",61,88]].map(([s,a,b]) => <tr key={s as string} className="odd:bg-muted"><td className="border border-border p-[0.8cqw]">{s}</td><td className="border border-border">{a}</td><td className="border border-border">{b}</td><td className="border border-border font-bold text-secondary">+{(b as number)-(a as number)}</td></tr>)}</tbody></table>}
        {page.variant === "goals" && <ul className="space-y-[1.5cqw]">{["أن يحدد الطالب الفكرة الرئيسة","أن يوظف المفهوم في مواقف حياتية","استراتيجية التعلم التعاوني","التقويم الختامي وبطاقة الخروج"].map((g) => <li key={g} className="flex gap-[1.5cqw] rounded border-r-4 border-secondary bg-muted p-[1.5cqw]">✓ {g}</li>)}</ul>}
        {page.variant === "qr" && <div className="grid grid-cols-3 gap-[3cqw]">{[1,2,3,4,5,6].map((i) => <div key={i} className="text-center"><QR seed={i} /><div className="mt-[1cqw]">شاهد {i}</div></div>)}</div>}
        {page.variant === "track" && <table className="w-full border-collapse text-center"><thead><tr className="bg-primary text-primary-foreground">{["الطالب","المستوى","المؤشر","الإجراء"].map((h) => <th key={h} className="border border-border p-[0.8cqw]">{h}</th>)}</tr></thead><tbody>{[["طالب 1",40,"علاج"],["طالب 2",65,"دعم"],["طالب 3",85,"إثراء"],["طالب 4",55,"دعم"],["طالب 5",30,"علاج"]].map(([n,v,a]) => <tr key={n as string} className="odd:bg-muted"><td className="border border-border p-[0.8cqw]">{n}</td><td className="border border-border">{v}٪</td><td className="border border-border p-[0.8cqw]"><div className="h-[1.2cqw] rounded bg-muted"><div className="h-full rounded bg-secondary" style={{ width: `${v}%` }} /></div></td><td className="border border-border">{a}</td></tr>)}</tbody></table>}
        {page.variant === "event" && <div className="grid grid-cols-2 gap-[2cqw]">{["الافتتاح","الفقرات","مشاركة الطلاب","الختام"].map((x) => <div key={x} className="grid aspect-video place-items-center rounded bg-royal text-primary-foreground">{x}</div>)}<p className="col-span-2 rounded bg-muted p-[2cqw]">الهدف: تعزيز الانتماء والهوية الوطنية · الفئة المستهدفة: جميع الطلاب</p></div>}
        {page.variant === "sign" && <div className="space-y-[3cqw]"><p className="rounded bg-muted p-[2cqw] leading-relaxed">نشهد بأن ما ورد في هذا التقرير يعكس الأداء الفعلي وفق الشواهد المرفقة، ويُعتمد ضمن ملف الأداء الوظيفي.</p><div className="mx-auto w-[25%]"><QR seed={9} /></div></div>}
        <div className="grid grid-cols-2 gap-[4cqw] pt-[2cqw] text-center">{["المعلم/ة","قائد/ة المدرسة"].map((t) => <div key={t}><div>{t}</div><div className="mx-auto mt-[3cqw] w-3/4 border-t border-dashed border-muted-foreground pt-[1cqw] font-display text-secondary">التوقيع</div></div>)}</div>
      </div>
    </div>
  );
}

function orderMsg(s: Sample) { return `السلام عليكم نيفاي 🌿\nأبغى نفس نموذج «${s.title}» باسم مدرستي بـ ${IMPACT_REPORT_PRICE} ر.س\nكود الخصم: ${TIKTOK_CODE}`; }

function Lightbox({ s, start, onClose }: { s: Sample; start: number; onClose: () => void }) {
  const pages: Page[] = s.photo ? [{ kind: "photo", src: s.photo }, ...s.pages] : s.pages;
  const [i, setI] = useState(start);
  const [z, setZ] = useState(1);
  const go = (d: number) => { setZ(1); setI((p) => (p + d + pages.length) % pages.length); };
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowLeft") go(1); if (e.key === "ArrowRight") go(-1); };
    document.body.style.overflow = "hidden"; window.addEventListener("keydown", k);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", k); };
  });
  const p = pages[i]!;
  return (
    <div role="dialog" aria-modal aria-label={s.title} className="fixed inset-0 z-[60] flex flex-col bg-navy-deep/95 text-primary-foreground backdrop-blur">
      <div className="flex items-center justify-between p-3">
        <button aria-label="إغلاق" onClick={onClose} className="rounded-full bg-primary-foreground/10 p-2"><X /></button>
        <b className="truncate px-2 font-display">{s.title} — صفحة {i + 1}/{pages.length}</b>
        <div className="flex gap-1"><button aria-label="تكبير" onClick={() => setZ((v) => Math.min(v + 0.5, 3))} className="rounded-full bg-primary-foreground/10 p-2"><ZoomIn /></button><button aria-label="تصغير" onClick={() => setZ((v) => Math.max(v - 0.5, 1))} className="rounded-full bg-primary-foreground/10 p-2"><ZoomOut /></button></div>
      </div>
      <div className="relative flex-1 overflow-auto">
        <div className="mx-auto w-full max-w-md px-6 py-2 transition-transform duration-300" style={{ transform: `scale(${z})`, transformOrigin: "top center" }}>
          {p.kind === "photo" ? <img src={p.src} alt={s.title} className="w-full rounded-lg shadow-elegant" /> : <A4 page={p} />}
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 p-3">
        <button aria-label="السابقة" onClick={() => go(-1)} className="rounded-full bg-primary-foreground/10 p-3"><ChevronRight /></button>
        <a href={waLink(orderMsg(s))} target="_blank" rel="noreferrer" className="flex-1 rounded-2xl bg-gold-grad py-3 text-center text-sm font-bold text-accent-foreground">اطلب هذا النموذج باسم مدرستك بـ {IMPACT_REPORT_PRICE} ر.س</a>
        <button aria-label="التالية" onClick={() => go(1)} className="rounded-full bg-primary-foreground/10 p-3"><ChevronLeft /></button>
      </div>
    </div>
  );
}

export function Samples() {
  const [tab, setTab] = useState(SAMPLES[0]!.id);
  const [open, setOpen] = useState<{ s: Sample; i: number } | null>(null);
  const s = SAMPLES.find((x) => x.id === tab)!;
  return (
    <div>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2">
        {SAMPLES.map((x) => <button key={x.id} onClick={() => setTab(x.id)} className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${tab === x.id ? "border-primary bg-primary text-primary-foreground" : "bg-card"}`}>{x.tab}</button>)}
      </div>
      <div className="mt-4 grid gap-6 rounded-3xl border bg-card p-5 shadow-elegant sm:p-8 md:grid-cols-2">
        <button onClick={() => setOpen({ s, i: 1 })} className="group relative mx-auto w-full max-w-xs" aria-label="معاينة الصفحة">
          <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-sm bg-muted ring-1 ring-border" />
          <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 rotate-1 rounded-sm bg-card ring-1 ring-border" />
          <div className="relative transition group-hover:-translate-y-1"><A4 page={s.pages[0] as Extract<Page, { kind: "a4" }>} /></div>
        </button>
        <div className="flex flex-col">
          <h3 className="font-display text-2xl text-primary">{s.title}</h3>
          <div className="mt-2 flex flex-wrap gap-2 text-xs">{["تنسيق 1447هـ / 1448هـ","مطابق للأداء الوظيفي","باركود شواهد"].map((b) => <span key={b} className="rounded-full border border-gold bg-gold/10 px-2 py-0.5">✓ {b}</span>)}</div>
          <p className="mt-1 text-muted-foreground">{s.desc}</p>
          {s.photo && <button onClick={() => setOpen({ s, i: 0 })} className="mt-4 overflow-hidden rounded-2xl ring-1 ring-border" aria-label="تكبير صورة المنتج"><img src={s.photo} alt={s.title} loading="lazy" className="aspect-square w-full object-cover transition hover:scale-105" /></button>}
          <div className="mt-auto space-y-2 pt-4">
            <button onClick={() => setOpen({ s, i: 0 })} className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-primary py-3 font-bold text-primary"><Maximize2 className="size-4" /> تكبير ومعاينة النموذج بالكامل</button>
            <a href={waLink(orderMsg(s))} target="_blank" rel="noreferrer" className="block rounded-2xl bg-gold-grad py-3 text-center font-bold text-accent-foreground shadow-elegant">اطلب نفس هذا النموذج باسم مدرستك بـ {IMPACT_REPORT_PRICE} ر.س</a>
          </div>
        </div>
      </div>
      {open && <Lightbox s={open.s} start={open.i} onClose={() => setOpen(null)} />}
    </div>
  );
}
