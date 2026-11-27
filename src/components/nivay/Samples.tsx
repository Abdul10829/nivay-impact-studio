import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut, Maximize2 } from "lucide-react";
import adminImg from "@/assets/admin-performance-file.jpg.asset.json";
import { waLink, IMPACT_REPORT_PRICE, ttqTrack, codeLine, discounted, STUDIO_URL } from "@/lib/nivay";
import { useOffer } from "./Offer";
import { RealQR } from "./RealQR";

type Page = { kind: "photo"; src: string } | { kind: "a4"; title: string; variant: "chart" | "table" | "goals" | "qr" | "sign" | "track" | "event" | "kwl" | "remedial" | "index7" | "matrix" | "observe" | "levels" | "timeline" | "rationale" | "radio" | "parents" | "pd" | "plc" | "admin" | "survey" | "surveybar" | "newsletter" | "certificate" };
type Sample = { id: string; tab: string; title: string; desc: string; photo?: string; pages: Page[] };

const S = "https://cdn.salla.sa/pQAXdX/";
export const SAMPLES: Sample[] = [
  { id: "impact", tab: "قياس أثر التعلم", title: "تقرير قياس أثر التعلم", desc: "قبلي وبعدي، معادلة الكسب، رسم بياني ملون، تحليل مهارات وباركود شواهد",
    photo: S + "51b21302-f711-4384-9ada-1f4a35516deb-500x500-xHDF8b2kIfJ09HwTFu3RNei5yy7pucXqliSWTNAX.jpg",
    pages: [{ kind: "a4", title: "تقرير قياس أثر التعلم", variant: "chart" }, { kind: "a4", title: "تحليل المهارات قبل وبعد", variant: "table" }, { kind: "a4", title: "الشواهد والتوقيع", variant: "sign" }] },
  { id: "portfolio", tab: "ملف الإنجاز الشامل", title: "ملف الإنجاز الشامل وفق معايير الأداء الوظيفي", desc: "فهرس الأقسام السبعة، مصفوفة الشواهد وباركودات تفاعلية",
    photo: S + "1e009c83-fa4b-4784-a728-7b724496c69a-500x500-uWzOs9zmfFvitPssnQjK5DmgVog10UHGKND9mppz.jpg",
    pages: [{ kind: "a4", title: "فهرس ملف الإنجاز", variant: "index7" }, { kind: "a4", title: "مصفوفة الشواهد", variant: "matrix" }, { kind: "a4", title: "باركودات الشواهد", variant: "qr" }] },
  { id: "lesson", tab: "درس تطبيقي", title: "تقرير الدرس التطبيقي", desc: "استراتيجيات التعلم النشط، جدول KWL، شواهد التنفيذ وبطاقة الملاحظة الصفية",
    photo: S + "6d567f30-4d62-4ebd-bba9-90a001b1a727-500x500-ulMhitcyGDQ3M39APb5W2CF01f7LgCyIp01tn6hc.jpg",
    pages: [{ kind: "a4", title: "تقرير درس تطبيقي", variant: "goals" }, { kind: "a4", title: "جدول KWL والتعلم النشط", variant: "kwl" }, { kind: "a4", title: "شواهد تنفيذ الدرس", variant: "event" }, { kind: "a4", title: "بطاقة الملاحظة الصفية", variant: "observe" }] },
  { id: "nafes", tab: "تحليل نافس والخطة العلاجية", title: "تحليل نتائج نافس والخطة العلاجية", desc: "تصنيف الطلاب حسب المستويات، تشخيص الفاقد وجدول الإجراءات ونسب التحسن",
    photo: S + "135ff533-6bbe-4975-81cb-39618c9f1862-500x500-7ZMSchSGHd1sjDuZP6bIeUOaUElG4TGWPoJJojfp.jpg",
    pages: [{ kind: "a4", title: "تصنيف الطلاب حسب مستويات الأداء", variant: "levels" }, { kind: "a4", title: "الإجراءات العلاجية ونسب التحسن", variant: "remedial" }, { kind: "a4", title: "الشواهد والتوقيع", variant: "sign" }] },
  { id: "qr", tab: "شواهد الأداء الـ 11", title: "شواهد الأداء الوظيفي الـ 11 بالباركود", desc: "كل معيار مرتبط بشاهده المصوّر وملف Drive عبر باركود",
    photo: S + "4317c1bc-faba-4e08-8bac-93baf0193b76-500x500-zXkbHlnfaxoUq3Jpl4xkJqK58o88VzGSwG8Cpmff.jpg",
    pages: [{ kind: "a4", title: "شواهد الأداء الوظيفي", variant: "matrix" }, { kind: "a4", title: "باركودات المعايير", variant: "qr" }, { kind: "a4", title: "الشواهد والتوقيع", variant: "sign" }] },
  { id: "track", tab: "خطة علاجية وإثرائية", title: "الخطة العلاجية والإثرائية للفاقد التعليمي", desc: "مؤشرات تقدم الطلاب وجدول زمني للتنفيذ",
    pages: [{ kind: "a4", title: "سجل متابعة الطلاب", variant: "track" }, { kind: "a4", title: "الجدول الزمني للخطة", variant: "timeline" }, { kind: "a4", title: "الإجراءات العلاجية", variant: "remedial" }] },
  { id: "initiative", tab: "مبادرة نوعية وشراكة مجتمعية", title: "تقرير مبادرة نوعية وشراكة مجتمعية", desc: "مبررات المبادرة، خطة التنفيذ، مؤشرات الأثر والشواهد",
    pages: [{ kind: "a4", title: "مبررات المبادرة وأهدافها", variant: "rationale" }, { kind: "a4", title: "خطة التنفيذ", variant: "timeline" }, { kind: "a4", title: "مؤشرات أثر المبادرة", variant: "chart" }] },
  { id: "radio", tab: "إذاعة ويوم التأسيس", title: "توثيق الإذاعة المدرسية ويوم التأسيس", desc: "فقرات الإذاعة، صور الشواهد، الأثر على الطلاب وتوقيع القائد",
    pages: [{ kind: "a4", title: "تقرير الإذاعة المدرسية", variant: "radio" }, { kind: "a4", title: "شواهد يوم التأسيس", variant: "event" }, { kind: "a4", title: "الشواهد والتوقيع", variant: "sign" }] },
  { id: "parents", tab: "تواصل أولياء الأمور", title: "سجل التواصل مع أولياء الأمور", desc: "سجل منظم للتواصل، نوع التواصل، النتيجة وباركود الشواهد",
    pages: [{ kind: "a4", title: "سجل التواصل مع أولياء الأمور", variant: "parents" }, { kind: "a4", title: "باركودات الشواهد", variant: "qr" }] },
  { id: "pd", tab: "خطة النمو المهني", title: "خطة النمو المهني والدورات", desc: "الاحتياجات التدريبية، الدورات المنجزة والساعات وأثرها على الأداء",
    pages: [{ kind: "a4", title: "خطة النمو المهني", variant: "pd" }, { kind: "a4", title: "الجدول الزمني للتطوير", variant: "timeline" }] },
  { id: "plc", tab: "مجتمع التعلم المهني", title: "تقرير مجتمع التعلم المهني وتبادل الزيارات", desc: "محضر اللقاء، الزيارات التبادلية، التوصيات والأثر",
    pages: [{ kind: "a4", title: "محضر مجتمع التعلم المهني", variant: "plc" }, { kind: "a4", title: "بطاقة الزيارة التبادلية", variant: "observe" }, { kind: "a4", title: "الشواهد والتوقيع", variant: "sign" }] },
  { id: "admin", tab: "ملف الأداء للإداريات", title: "ملف الأداء الوظيفي الإلكتروني للإداريات", desc: "مرتب حسب أهدافك وعناصر تقييمك، كل عنصر بزر يفتح مجلد شواهده، وتضيفين شواهد جديدة بنفسك في أي وقت",
    photo: adminImg.url,
    pages: [{ kind: "a4", title: "الأهداف وعناصر التقييم", variant: "admin" }, { kind: "a4", title: "مصفوفة الشواهد", variant: "matrix" }, { kind: "a4", title: "باركودات مجلدات الشواهد", variant: "qr" }] },
  { id: "survey", tab: "استبانة رضا", title: "استبانة رضا أولياء الأمور وتحليل نتائجها", desc: "أسئلة بمقياس خماسي، نسب الرضا لكل بند، رسم بياني وتوصيات للتحسين",
    pages: [{ kind: "a4", title: "استبانة رضا أولياء الأمور", variant: "survey" }, { kind: "a4", title: "تحليل نتائج الاستبانة", variant: "surveybar" }, { kind: "a4", title: "الشواهد والتوقيع", variant: "sign" }] },
  { id: "newsletter", tab: "نشرة تربوية", title: "النشرة التربوية الأسبوعية", desc: "أخبار المدرسة، نصائح تربوية، تكريم المتميزين ومواعيد الأسبوع بتنسيق جذاب",
    pages: [{ kind: "a4", title: "النشرة التربوية — العدد 12", variant: "newsletter" }] },
  { id: "certificate", tab: "شهادة شكر وتكريم", title: "شهادات الشكر والتكريم", desc: "شهادات فاخرة بإطار ذهبي باسم الطالب أو المعلم، جاهزة للطباعة والتسليم",
    pages: [{ kind: "a4", title: "شهادة شكر وتقدير", variant: "certificate" }] },
];

function Rows({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  return <table className="w-full border-collapse text-center"><thead><tr className="bg-primary text-primary-foreground">{head.map((h) => <th key={h} className="border border-border p-[0.8cqw]">{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i} className="odd:bg-muted">{r.map((c, j) => <td key={j} className="border border-border p-[0.8cqw]">{c}</td>)}</tr>)}</tbody></table>;
}

// Real scannable QR: scanning a sample's barcode opens this page's samples, so visitors can test it themselves.
function QR({ seed = 1 }: { seed?: number }) {
  return <RealQR value={`${STUDIO_URL}/?qr=${seed}#samples`} className="text-navy-deep" label="باركود تجريبي يفتح نماذج نيفاي" />;
}

export function A4({ page, school = "اسم مدرستك" }: { page: Extract<Page, { kind: "a4" }>; school?: string }) {
  return (
    <div className="aspect-[1/1.414] w-full overflow-hidden rounded-sm bg-card text-[clamp(6px,1.6cqw,11px)] text-foreground shadow-elegant ring-1 ring-border [container-type:inline-size]">
      <div className="flex items-center justify-between bg-royal px-[4%] py-[3%] text-primary-foreground">
        <div className="leading-tight"><b>المملكة العربية السعودية</b><div className="opacity-80">الإدارة العامة للتعليم</div><div className="opacity-80">المدرسة: {school}</div><div className="opacity-70">العام الدراسي 1447هـ / 1448هـ</div></div>
        <div className="grid size-[11cqw] place-items-center rounded-full border border-gold text-center font-display text-[0.75em] leading-tight text-gold">نيفاي<br />NIVAY</div>
      </div>
      <div className="h-[0.6cqw] bg-gold-grad" />
      <div className="relative space-y-[3cqw] p-[5%]">
        <div aria-hidden className="absolute left-[5%] top-[3cqw] grid size-[13cqw] -rotate-12 place-items-center rounded-full border-2 border-double border-secondary text-center text-[0.8em] leading-tight text-secondary opacity-80">نموذج نيفاي<br />تدقيق وضمان<br />الجودة</div>
        <h4 className="text-center font-display text-[1.6em] text-primary">{page.title}</h4>
        {page.variant !== "certificate" && <div className="grid grid-cols-3 gap-[1.5cqw] text-center">{[["المعلم/ة","أ. اسمك"],["المادة","لغتي"],["الفصل","الرابع/ أ"]].map(([t,v]) => <div key={t} className="rounded bg-muted p-[1cqw]">{t}: <b>{v}</b></div>)}</div>}
        {page.variant === "chart" && <>
          <div className="grid grid-cols-3 gap-[1.5cqw] text-center">{[["متوسط القبلي","54.5"],["متوسط البعدي","82.8"],["الكسب المعدّل (هيك)","0.62"]].map(([a,b]) => <div key={a} className="rounded border border-gold/60 p-[1cqw]"><div className="opacity-70">{a}</div><b className="text-[1.4em] text-secondary">{b}</b></div>)}</div>
          <div className="flex h-[32cqw] items-end justify-around rounded bg-muted p-[2cqw] pb-0">{[[52,81,"الفهم"],[47,78,"المسائل"],[58,84,"الناقد"],[61,88,"التواصل"]].map(([a,b,l]) => <div key={l as string} className="flex h-full w-[18%] flex-col justify-end"><div className="flex h-full items-end gap-[3%]"><div style={{ height: `${a}%` }} className="flex-1 rounded-t bg-muted-foreground/40" /><div style={{ height: `${b}%` }} className="flex-1 rounded-t bg-secondary" /></div><div className="text-center">{l}</div></div>)}</div>
          <div className="flex justify-center gap-[3cqw]"><span>▮ <span className="text-muted-foreground">قبلي</span></span><span className="text-secondary">▮ بعدي</span><span className="opacity-70">الكسب = (البعدي − القبلي) ÷ (100 − القبلي)</span><span>مستوى الأثر: <b className="text-secondary">مرتفع</b></span></div></>}
        {(page.variant === "table" || page.variant === "chart") && <table className="w-full border-collapse text-center">
          <thead><tr className="bg-primary text-primary-foreground">{["المهارة","قبلي","بعدي","التحسن"].map((h) => <th key={h} className="border border-border p-[0.8cqw]">{h}</th>)}</tr></thead>
          <tbody>{[["الفهم القرائي",52,81],["حل المسائل",47,78],["التفكير الناقد",58,84],["التواصل",61,88]].map(([s,a,b]) => <tr key={s as string} className="odd:bg-muted"><td className="border border-border p-[0.8cqw]">{s}</td><td className="border border-border">{a}</td><td className="border border-border">{b}</td><td className="border border-border font-bold text-secondary">+{(b as number)-(a as number)}</td></tr>)}</tbody></table>}
        {page.variant === "goals" && <ul className="space-y-[1.5cqw]">{["الهدف: أن يحدد الطالب الفكرة الرئيسة للنص بدقة 90٪","الهدف: أن يوظف المفردات الجديدة في جمل من إنشائه","الاستراتيجية: التعلم التعاوني (مجموعات رباعية)","الاستراتيجية: فكّر – زاوج – شارك","الوسائل: سبورة تفاعلية، بطاقات مفردات، ورقة عمل","التقويم: بطاقة الخروج — 24 من 28 طالبًا أتقنوا الهدف"].map((g) => <li key={g} className="flex gap-[1.5cqw] rounded border-r-4 border-secondary bg-muted p-[1.5cqw]">✓ {g}</li>)}</ul>}
        {page.variant === "qr" && <div className="grid grid-cols-3 gap-[3cqw]">{[1,2,3,4,5,6].map((i) => <div key={i} className="text-center"><QR seed={i} /><div className="mt-[1cqw]">{["التخطيط","التنفيذ","التقويم","الأنشطة","التواصل","التطوير"][i-1]}</div></div>)}</div>}
        {page.variant === "track" && <table className="w-full border-collapse text-center"><thead><tr className="bg-primary text-primary-foreground">{["الطالب","المستوى","المؤشر","الإجراء"].map((h) => <th key={h} className="border border-border p-[0.8cqw]">{h}</th>)}</tr></thead><tbody>{[["طالب 1",40,"علاج"],["طالب 2",65,"دعم"],["طالب 3",85,"إثراء"],["طالب 4",55,"دعم"],["طالب 5",30,"علاج"],["طالب 6",92,"إثراء"],["طالب 7",72,"دعم"]].map(([n,v,a]) => <tr key={n as string} className="odd:bg-muted"><td className="border border-border p-[0.8cqw]">{n}</td><td className="border border-border">{v}٪</td><td className="border border-border p-[0.8cqw]"><div className="h-[1.2cqw] rounded bg-muted"><div className="h-full rounded bg-secondary" style={{ width: `${v}%` }} /></div></td><td className="border border-border">{a}</td></tr>)}</tbody></table>}
        {page.variant === "event" && <div className="grid grid-cols-2 gap-[2cqw]">{["الافتتاح","الفقرات","مشاركة الطلاب","الختام"].map((x, i) => <div key={x} className="relative aspect-video overflow-hidden rounded bg-royal"><div className="absolute inset-0 paper opacity-30" /><div className="absolute bottom-[8%] left-[10%] size-[5cqw] rounded-full bg-gold/70" style={{ left: `${15 + i * 15}%` }} /><div className="absolute bottom-0 right-[20%] h-[45%] w-[30%] rounded-t-full bg-secondary/70" /><span className="absolute right-[4%] top-[4%] rounded bg-card/90 px-[1cqw] text-foreground">📷 {x}</span></div>)}<p className="col-span-2 rounded bg-muted p-[2cqw]">الهدف: تعزيز الانتماء والهوية الوطنية · الفئة المستهدفة: جميع الطلاب</p></div>}
        {page.variant === "kwl" && <><table className="w-full border-collapse text-center"><thead><tr className="bg-primary text-primary-foreground">{["K ماذا أعرف؟","W ماذا أريد أن أعرف؟","L ماذا تعلمت؟"].map((h) => <th key={h} className="border border-border p-[0.8cqw]">{h}</th>)}</tr></thead><tbody>{[["الجملة الاسمية","ما أركانها؟","المبتدأ والخبر"],["علامات الرفع","متى نستخدم الواو؟","رفع جمع المذكر"],["أمثلة من القرآن","كيف أعرب الخبر؟","إعراب الخبر المفرد"]].map((r, i) => <tr key={i} className="odd:bg-muted">{r.map((c) => <td key={c} className="border border-border p-[0.8cqw]">{c}</td>)}</tr>)}</tbody></table>
          <div className="grid grid-cols-2 gap-[1.5cqw]">{[["التعلم النشط","مشاركة 92٪"],["الرؤوس المرقمة","8 مجموعات"],["الكرسي الساخن","12 طالبًا"],["التعليم المتمايز","3 مستويات"]].map(([a,b]) => <div key={a} className="flex justify-between rounded border-r-4 border-gold bg-muted p-[1.2cqw]"><b>{a}</b><span className="text-secondary">{b}</span></div>)}</div></>}
        {page.variant === "remedial" && <table className="w-full border-collapse text-center"><thead><tr className="bg-primary text-primary-foreground">{["المهارة المفقودة","عدد الطلاب","الإجراء العلاجي","المدة","النتيجة"].map((h) => <th key={h} className="border border-border p-[0.8cqw]">{h}</th>)}</tr></thead><tbody>{[["القراءة الجهرية",6,"قراءة موجّهة يومية","3 أسابيع","تحسّن 5"],["الإملاء (التاء)",8,"بطاقات وألعاب تعليمية","أسبوعان","تحسّن 7"],["الفهم القرائي",5,"أسئلة متدرجة","4 أسابيع","تحسّن 4"],["الكتابة",7,"نماذج محاكاة","3 أسابيع","تحسّن 6"]].map((r) => <tr key={r[0] as string} className="odd:bg-muted">{r.map((c, j) => <td key={j} className={`border border-border p-[0.8cqw] ${j === 4 ? "font-bold text-secondary" : ""}`}>{c}</td>)}</tr>)}</tbody></table>}
        {page.variant === "index7" && <ol className="space-y-[1.2cqw]">{["أداء الواجبات الوظيفية","التفاعل مع المجتمع المهني","التفاعل مع أولياء الأمور","التنويع في استراتيجيات التدريس","تحسين نتائج المتعلمين","إعداد وتنفيذ خطة التعلم","توظيف التقنيات والوسائل"].map((x, i) => <li key={x} className="flex items-center justify-between rounded border-r-4 border-secondary bg-muted p-[1.3cqw]"><span><b className="text-secondary">{i + 1}.</b> {x}</span><span className="opacity-60">ص {3 + i * 4}</span></li>)}</ol>}
        {page.variant === "matrix" && <table className="w-full border-collapse text-center"><thead><tr className="bg-primary text-primary-foreground">{["المعيار","الشاهد","المصدر","الباركود"].map((h) => <th key={h} className="border border-border p-[0.8cqw]">{h}</th>)}</tr></thead><tbody>{[["أداء الواجبات","سجل الدوام والمناوبة","Drive","✓ QR"],["المجتمع المهني","حضور مجتمع التعلم","Drive","✓ QR"],["أولياء الأمور","رسائل التواصل","صور","✓ QR"],["الاستراتيجيات","تحضير الدروس","PDF","✓ QR"],["نتائج المتعلمين","تحليل النتائج","Drive","✓ QR"],["التقنيات","منصة مدرستي","صور","✓ QR"]].map((r, i) => <tr key={i} className="odd:bg-muted">{r.map((c, j) => <td key={j} className="border border-border p-[0.8cqw]">{c}</td>)}</tr>)}</tbody></table>}
        {page.variant === "observe" && <table className="w-full border-collapse text-center"><thead><tr className="bg-primary text-primary-foreground">{["عنصر الملاحظة","التقدير","ملاحظة"].map((h) => <th key={h} className="border border-border p-[0.8cqw]">{h}</th>)}</tr></thead><tbody>{[["التهيئة وإثارة الدافعية","ممتاز","قصة قصيرة"],["وضوح الأهداف","ممتاز","معروضة"],["التعلم النشط","متقدم","مجموعات"],["إدارة الصف","ممتاز","هادئة"],["التقويم المستمر","متقدم","بطاقة خروج"]].map((r, i) => <tr key={i} className="odd:bg-muted">{r.map((c, j) => <td key={j} className="border border-border p-[0.8cqw]">{c}</td>)}</tr>)}</tbody></table>}
        {page.variant === "levels" && <><div className="flex h-[6cqw] overflow-hidden rounded">{[["متقدم",22,"bg-secondary"],["متمكن",38,"bg-primary"],["منتظم",25,"bg-gold"],["يحتاج دعم",15,"bg-destructive/70"]].map(([l,w,c]) => <div key={l as string} style={{ width: `${w}%` }} className={`${c} grid place-items-center text-primary-foreground`}>{w}٪</div>)}</div><table className="w-full border-collapse text-center"><thead><tr className="bg-primary text-primary-foreground">{["المستوى","عدد الطلاب","الإجراء"].map((h) => <th key={h} className="border border-border p-[0.8cqw]">{h}</th>)}</tr></thead><tbody>{[["متقدم","6","إثراء"],["متمكن","11","تعزيز"],["منتظم","7","دعم"],["يحتاج دعم","4","علاج مكثف"]].map((r, i) => <tr key={i} className="odd:bg-muted">{r.map((c, j) => <td key={j} className="border border-border p-[0.8cqw]">{c}</td>)}</tr>)}</tbody></table></>}
        {page.variant === "timeline" && <div className="space-y-[1.5cqw]">{[["الأسبوع 1","التشخيص والاختبار القبلي",100],["الأسبوع 2–3","تنفيذ الإجراءات والأنشطة",75],["الأسبوع 4","المتابعة والتغذية الراجعة",50],["الأسبوع 5","الاختبار البعدي وقياس الأثر",25]].map(([w,t,v]) => <div key={w as string} className="rounded bg-muted p-[1.3cqw]"><div className="flex justify-between"><b className="text-primary">{w}</b><span>{t}</span></div><div className="mt-[0.8cqw] h-[1.2cqw] rounded bg-card"><div className="h-full rounded bg-secondary" style={{ width: `${v}%` }} /></div></div>)}</div>}
        {page.variant === "rationale" && <div className="space-y-[1.5cqw]">{[["المبررات","ضعف القراءة لدى 31٪ من طلاب الصفوف الأولية"],["الهدف","رفع مستوى القراءة الجهرية بنسبة 40٪ خلال فصل"],["الشريك المجتمعي","مكتبة الحي وجمعية أولياء الأمور"],["المستفيدون","120 طالبًا و45 ولي أمر"],["مؤشر الأثر","تحسن 38٪ في اختبار الطلاقة القرائية"]].map(([a,b]) => <div key={a} className="rounded border-r-4 border-gold bg-muted p-[1.3cqw]"><b className="text-primary">{a}: </b>{b}</div>)}</div>}
        {page.variant === "radio" && <><Rows head={["الفقرة","المقدِّم","المدة"]} rows={[["القرآن الكريم","طالب الصف الخامس","3 د"],["الحديث الشريف","طالب الصف الرابع","2 د"],["كلمة يوم التأسيس","طالب الصف السادس","3 د"],["هل تعلم؟","طالب الصف الرابع","2 د"],["قصيدة وطنية","طالب الصف السادس","3 د"]]} /><div className="grid grid-cols-3 gap-[1.5cqw] text-center">{[["المشاركون","15 طالبًا"],["الحضور","320"],["رضا الطلاب","94٪"]].map(([a,b]) => <div key={a} className="rounded border border-gold/60 p-[1cqw]"><div className="opacity-70">{a}</div><b className="text-secondary">{b}</b></div>)}</div></>}
        {page.variant === "parents" && <Rows head={["التاريخ","ولي الأمر","الوسيلة","الموضوع","النتيجة"]} rows={[["3/2","طالب 1","اتصال","تأخر الواجبات","تحسّن"],["7/2","طالب 2","رسالة","تفوق دراسي","شكر"],["12/2","طالب 3","لقاء","ضعف القراءة","خطة دعم"],["18/2","طالب 4","مدرستي","الغياب","انتظام"],["25/2","طالب 5","رسالة","سلوك إيجابي","تعزيز"]]} />}
        {page.variant === "pd" && <><Rows head={["الدورة / البرنامج","الجهة","الساعات","الأثر"]} rows={[["استراتيجيات التعلم النشط","منصة تدريبية","12","تنويع التدريس"],["التقويم البنائي","مركز التدريب","8","بطاقات خروج"],["التقنية في التعليم","منصة رقمية","10","دروس تفاعلية"],["الفروق الفردية","مجتمع التعلم","6","تعليم متمايز"]]} /><div className="rounded bg-muted p-[1.5cqw] text-center">إجمالي الساعات: <b className="text-secondary">36 ساعة</b> · الاحتياج القادم: التعلم القائم على المشاريع</div></>}
        {page.variant === "plc" && <div className="space-y-[1.5cqw]">{[["موضوع اللقاء","رفع مستوى الفهم القرائي"],["الحضور","8 معلمين/معلمات"],["الممارسة المتبادلة","استراتيجية الرؤوس المرقمة"],["التوصيات","تعميم بطاقات الخروج على جميع الفصول"],["الأثر","تحسن 18٪ في نتائج الفهم القرائي"]].map(([a,b]) => <div key={a} className="rounded border-r-4 border-secondary bg-muted p-[1.3cqw]"><b className="text-primary">{a}: </b>{b}</div>)}</div>}
        {page.variant === "admin" && <div className="space-y-[1.3cqw]">{[["الهدف 1","تنظيم السجلات والملفات الإدارية",30],["الهدف 2","متابعة الحضور والغياب يوميًا",25],["الهدف 3","التواصل مع أولياء الأمور",20],["الهدف 4","دعم الأنشطة والبرامج المدرسية",15],["الهدف 5","التطوير المهني الذاتي",10]].map(([a,b,w]) => <div key={a as string} className="flex items-center justify-between rounded border-r-4 border-secondary bg-muted p-[1.3cqw]"><span><b className="text-primary">{a}: </b>{b} <span className="opacity-60">(الوزن {w}٪)</span></span><span className="rounded bg-primary px-[1.2cqw] py-[0.4cqw] text-primary-foreground">📁 الشواهد</span></div>)}</div>}
        {page.variant === "survey" && <div className="space-y-[1.5cqw]">
          <p className="rounded bg-muted p-[1.5cqw]">الفئة المستهدفة: أولياء أمور الطلاب · عدد المشاركين: <b className="text-secondary">186</b> · الوسيلة: رابط إلكتروني بباركود</p>
          {["رضاك عن مستوى التحصيل الدراسي لابنك","وضوح التواصل بين المدرسة والأسرة","اهتمام المعلمين بالفروق الفردية","الأنشطة والبرامج المقدمة للطلاب","تعامل الإدارة مع الملاحظات والمقترحات"].map((q, i) => <div key={q} className="rounded border-r-4 border-secondary bg-muted p-[1.3cqw]"><div className="flex justify-between"><b>س{i + 1}. {q}</b></div><div className="mt-[1cqw] flex justify-between text-center">{["غير راضٍ","قليلاً","محايد","راضٍ","راضٍ جدًا"].map((o, j) => <span key={o} className={`rounded border px-[1cqw] py-[0.4cqw] ${j >= 3 ? "border-gold bg-gold/10" : ""}`}>{o}</span>)}</div></div>)}
        </div>}
        {page.variant === "surveybar" && <div className="space-y-[2cqw]">
          {[["مستوى التحصيل الدراسي",88],["التواصل مع الأسرة",92],["الفروق الفردية",81],["الأنشطة والبرامج",76],["التعامل مع الملاحظات",90]].map(([l,v]) => <div key={l as string}><div className="flex justify-between"><span>{l}</span><b className="text-secondary">{v}٪</b></div><div className="mt-[0.6cqw] h-[2cqw] rounded bg-muted"><div className="h-full rounded bg-secondary" style={{ width: `${v}%` }} /></div></div>)}
          <div className="grid grid-cols-2 gap-[1.5cqw] text-center">{[["متوسط الرضا العام","85.4٪"],["أعلى بند","التواصل 92٪"],["أدنى بند","الأنشطة 76٪"],["التوصية","تعزيز الأنشطة"]].map(([a,b]) => <div key={a} className="rounded border border-gold/60 p-[1cqw]"><div className="opacity-70">{a}</div><b className="text-secondary">{b}</b></div>)}</div>
        </div>}
        {page.variant === "newsletter" && <div className="space-y-[2cqw]">
          <div className="rounded-lg bg-royal p-[2cqw] text-center text-primary-foreground"><b className="font-display text-[1.3em] text-gold">نشرة مدرستنا الأسبوعية</b><div className="opacity-80">العدد 12 · الأسبوع الثالث من الفصل الثاني</div></div>
          <div className="grid grid-cols-2 gap-[1.5cqw]">
            <div className="rounded border-r-4 border-secondary bg-muted p-[1.3cqw]"><b className="text-primary">📰 أخبار المدرسة</b><p>انطلاق مسابقة القراءة المدرسية بمشاركة 140 طالبًا، وتفعيل حصص النشاط يوم الأربعاء.</p></div>
            <div className="rounded border-r-4 border-gold bg-muted p-[1.3cqw]"><b className="text-primary">💡 نصيحة تربوية</b><p>عشر دقائق من القراءة اليومية مع ابنك ترفع تحصيله القرائي بشكل ملموس.</p></div>
            <div className="rounded border-r-4 border-gold bg-muted p-[1.3cqw]"><b className="text-primary">🏆 تكريم المتميزين</b><p>تكريم 12 طالبًا متفوقًا و3 فصول مثالية في الانضباط لهذا الأسبوع.</p></div>
            <div className="rounded border-r-4 border-secondary bg-muted p-[1.3cqw]"><b className="text-primary">📅 مواعيد الأسبوع</b><p>الاختبارات القصيرة تبدأ الأحد، ولقاء أولياء الأمور يوم الثلاثاء.</p></div>
          </div>
          <p className="rounded bg-muted p-[1.5cqw] text-center">إعداد: النشاط الطلابي · تصميم وإخراج: <b className="text-secondary">نيفاي NIVAY</b></p>
        </div>}
        {page.variant === "certificate" && <div className="flex h-full flex-col items-center justify-center rounded-lg border-4 border-double border-gold p-[4cqw] text-center">
          <div className="font-display text-[1.5em] text-primary">شهادة شكر وتقدير</div>
          <div className="my-[2cqw] h-[0.5cqw] w-1/2 bg-gold-grad" />
          <p className="leading-relaxed">تتقدم إدارة المدرسة بخالص الشكر والتقدير إلى</p>
          <div className="my-[2cqw] font-display text-[1.8em] text-secondary">الطالب / ........................</div>
          <p className="leading-relaxed">وذلك لتميزه الدراسي وانضباطه السلوكي خلال الفصل الدراسي الثاني، متمنين له دوام التوفيق والنجاح.</p>
          <div className="mt-[3cqw] grid w-full grid-cols-2 gap-[4cqw]">{["وكيل الشؤون التعليمية","قائد المدرسة"].map((t) => <div key={t}><div>{t}</div><div className="mx-auto mt-[2.5cqw] w-3/4 border-t border-dashed border-muted-foreground pt-[0.8cqw] font-display text-secondary">التوقيع</div></div>)}</div>
        </div>}
        {page.variant === "sign" && <div className="space-y-[3cqw]"><p className="rounded bg-muted p-[2cqw] leading-relaxed">نشهد بأن ما ورد في هذا التقرير يعكس الأداء الفعلي وفق الشواهد المرفقة، ويُرفق ضمن ملف الأداء الوظيفي.</p><div className="mx-auto w-[25%]"><QR seed={9} /></div></div>}
        {page.variant !== "certificate" && <div className="grid grid-cols-2 gap-[4cqw] pt-[2cqw] text-center">{["المعلم/ة","قائد/ة المدرسة"].map((t) => <div key={t}><div>{t}</div><div className="mx-auto mt-[3cqw] w-3/4 border-t border-dashed border-muted-foreground pt-[1cqw] font-display text-secondary">التوقيع</div></div>)}</div>}
      </div>
    </div>
  );
}

function orderMsg(s: Sample, offer: boolean) { return `السلام عليكم نيفاي 🌿\nأبغى نفس نموذج «${s.title}» باسم مدرستي${s.id === "impact" ? ` بـ ${offer ? discounted(IMPACT_REPORT_PRICE) : IMPACT_REPORT_PRICE} ر.س` : ""}${codeLine(offer)}`; }

function Lightbox({ s, start, onClose }: { s: Sample; start: number; onClose: () => void }) {
  const offer = useOffer();
  const pages: Page[] = s.photo ? [...s.pages, { kind: "photo", src: s.photo }] : s.pages;
  const [i, setI] = useState(start);
  const [z, setZ] = useState(1);
  useEffect(() => { ttqTrack("ViewContent", { content_id: s.id, content_name: s.title, sample_name: s.title, content_type: "product", value: IMPACT_REPORT_PRICE }); }, [s.id, s.title]);
  const go = (d: number) => { setZ(1); setI((p) => (p + d + pages.length) % pages.length); };
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowLeft") go(1); if (e.key === "ArrowRight") go(-1); };
    document.body.style.overflow = "hidden"; window.addEventListener("keydown", k);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", k); };
  });
  const p = pages[i]!;
  const p2 = (j: number) => (pages[j]!.kind === "photo" ? "صورة المنتج" : `صفحة ${j + 1}`);
  return (
    <div role="dialog" aria-modal aria-label={s.title} className="fixed inset-0 z-[60] flex flex-col bg-navy-deep/95 text-primary-foreground backdrop-blur">
      <div className="flex items-center justify-between p-3">
        <button aria-label="إغلاق" onClick={onClose} className="rounded-full bg-primary-foreground/10 p-2"><X /></button>
        <b className="truncate px-2 font-display">{s.title} — صفحة {i + 1}/{pages.length}</b>
        <div className="flex gap-1"><button aria-label="تكبير" onClick={() => setZ((v) => Math.min(v + 0.5, 3))} className="rounded-full bg-primary-foreground/10 p-2"><ZoomIn /></button><button aria-label="تصغير" onClick={() => setZ((v) => Math.max(v - 0.5, 1))} className="rounded-full bg-primary-foreground/10 p-2"><ZoomOut /></button></div>
      </div>
      <div className="relative flex-1 overflow-auto">
        <div className="mx-auto w-full max-w-2xl px-3 py-2 transition-transform duration-300" style={{ transform: `scale(${z})`, transformOrigin: "top center" }}>
          {p.kind === "photo" ? <img src={p.src} alt={s.title} className="w-full rounded-lg shadow-elegant" /> : <A4 page={p} />}
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-2 px-3 pt-2">{pages.map((_, j) => <button key={j} onClick={() => { setZ(1); setI(j); }} className={`rounded-full px-3 py-1 text-xs ${j === i ? "bg-gold-grad text-accent-foreground" : "bg-primary-foreground/10"}`}>{p2(j)}</button>)}</div>
      <div className="flex items-center justify-between gap-2 p-3">
        <button aria-label="السابقة" onClick={() => go(-1)} className="rounded-full bg-primary-foreground/10 p-3"><ChevronRight /></button>
        <a onClick={() => ttqTrack("Contact", { content_id: s.id, content_name: s.title, sample_name: s.title, value: IMPACT_REPORT_PRICE })} href={waLink(orderMsg(s, offer))} target="_blank" rel="noreferrer" className="flex-1 rounded-2xl bg-gold-grad py-3 text-center text-sm font-bold text-accent-foreground">اطلب هذا النموذج باسم مدرستك{s.id === "impact" ? ` بـ ${offer ? discounted(IMPACT_REPORT_PRICE) : IMPACT_REPORT_PRICE} ر.س` : ""}</a>
        <button aria-label="التالية" onClick={() => go(1)} className="rounded-full bg-primary-foreground/10 p-3"><ChevronLeft /></button>
      </div>
    </div>
  );
}

export function Samples() {
  const offer = useOffer();
  const [tab, setTab] = useState(SAMPLES[0]!.id);
  const [open, setOpen] = useState<{ s: Sample; i: number } | null>(null);
  const s = SAMPLES.find((x) => x.id === tab)!;
  return (
    <div>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2">
        {SAMPLES.map((x) => <button key={x.id} onClick={() => setTab(x.id)} className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${tab === x.id ? "border-primary bg-primary text-primary-foreground" : "bg-card"}`}>{x.tab}</button>)}
      </div>
      <div className="mt-4 grid gap-6 rounded-3xl border bg-card p-5 shadow-elegant sm:p-8 md:grid-cols-2">
        <button data-snd="open" onClick={() => setOpen({ s, i: 0 })} className="group relative mx-auto w-full max-w-xs" aria-label="معاينة الصفحة">
          <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-sm bg-muted ring-1 ring-border" />
          <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 rotate-1 rounded-sm bg-card ring-1 ring-border" />
          <div className="relative transition group-hover:-translate-y-1"><A4 page={s.pages[0] as Extract<Page, { kind: "a4" }>} /></div>
        </button>
        <div className="flex flex-col">
          <h3 className="font-display text-2xl text-primary">{s.title}</h3>
          <div className="mt-2 flex flex-wrap gap-2 text-xs">{["تنسيق 1447هـ / 1448هـ","مصمم وفق معايير الأداء الوظيفي ومتطلبات الإشراف المدرسي","باركود شواهد"].map((b) => <span key={b} className="rounded-full border border-gold bg-gold/10 px-2 py-0.5">✓ {b}</span>)}</div>
          <p className="mt-1 text-muted-foreground">{s.desc}</p>
          <p className="mt-2 rounded-xl bg-lilac px-3 py-2 text-sm text-primary">📱 الباركودات في النماذج حقيقية، كبّر النموذج وامسحها بكاميرا جوال ثاني وجرّبها بنفسك. في ملفك تفتح مجلد شواهدك أنت.</p>
          {s.photo && <button onClick={() => setOpen({ s, i: s.pages.length })} className="mt-4 overflow-hidden rounded-2xl ring-1 ring-border" aria-label="تكبير صورة المنتج"><img src={s.photo} alt={s.title} loading="lazy" className="aspect-square w-full object-cover transition hover:scale-105" /></button>}
          <div className="mt-4 grid grid-cols-3 gap-2">{s.pages.map((pg, j) => <button key={j} onClick={() => setOpen({ s, i: j })} className="group text-center text-xs"><div className="pointer-events-none"><A4 page={pg as Extract<Page, { kind: "a4" }>} /></div><span className="mt-1 inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-primary-foreground"><ZoomIn className="size-3" /> معاينة {j + 1}</span></button>)}</div>
          <div className="mt-auto space-y-2 pt-4">
            <button data-snd="open" onClick={() => setOpen({ s, i: 0 })} className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-primary py-3 font-bold text-primary"><Maximize2 className="size-4" /> تكبير ومعاينة النموذج بالكامل</button>
            <a onClick={() => ttqTrack("Contact", { content_id: s.id, content_name: s.title, sample_name: s.title, value: IMPACT_REPORT_PRICE })} href={waLink(orderMsg(s, offer))} target="_blank" rel="noreferrer" className="block rounded-2xl bg-gold-grad py-3 text-center font-bold text-accent-foreground shadow-elegant">اطلب نفس هذا النموذج باسم مدرستك{s.id === "impact" ? ` بـ ${offer ? discounted(IMPACT_REPORT_PRICE) : IMPACT_REPORT_PRICE} ر.س` : ""}</a>
          </div>
        </div>
      </div>
      {open && <Lightbox key={open.s.id} s={open.s} start={open.i} onClose={() => setOpen(null)} />}
    </div>
  );
}

/** Hero visual: three real sample pages fanned out (rendered live, no stock images). */
export function HeroShowcase() {
  const pick = (id: string, i: number) => SAMPLES.find((x) => x.id === id)!.pages[i] as Extract<Page, { kind: "a4" }>;
  return (
    <a href="#samples" aria-label="شاهد النماذج" className="relative mx-auto block h-[23rem] w-full max-w-[19rem] sm:h-[26rem] sm:max-w-[21rem]">
      <div className="nv-float absolute right-0 top-6 w-[62%] [--r:8deg]" style={{ animationDelay: "-2s" }}><A4 page={pick("portfolio", 2)} school="مدرستك" /></div>
      <div className="nv-float absolute left-0 top-10 w-[62%] [--r:-8deg]" style={{ animationDelay: "-4s" }}><A4 page={pick("lesson", 0)} school="مدرستك" /></div>
      <div className="absolute left-1/2 top-0 w-[70%] -translate-x-1/2"><div className="nv-float [--r:0deg]"><A4 page={pick("impact", 0)} school="مدرستك" /></div></div>
      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-card px-4 py-1.5 text-sm font-bold text-primary shadow-elegant ring-1 ring-border">✨ من نماذج تصاميمنا، اضغط وشوفها</span>
    </a>
  );
}
