import { useState } from "react";
import { waLink, TIKTOK_CODE, ttqTrack, codeLine, UPLOAD_URL } from "@/lib/nivay";
import { useGender, t } from "./Gender";
import { useOffer } from "./Offer";

const TYPES = ["تقرير درس تطبيقي", "قياس أثر", "ملف إنجاز", "شواهد بباركود", "تحليل نافس", "متابعة الفاقد التعليمي", "مبادرة نوعية", "توثيق إذاعة/مناسبة", "استبانة"];

export function SmartBuilder({ initial }: { initial?: string }) {
  const offer = useOffer();
  const { g } = useGender();
  const [type, setType] = useState(initial ?? TYPES[0]!);
  const [f, setF] = useState({ name: "", school: "", subject: "", stage: "", notes: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const ok = f.name.trim().length >= 2 && f.school.trim().length >= 2;
  const msg = `طلب جديد من نيفاي ✨\n\n📄 نوع الملف: ${type}\n👤 ${t(g, "المعلم", "المعلمة")}: ${f.name}\n🏫 المدرسة: ${f.school}\n📚 المادة: ${f.subject || "-"}\n🎓 المرحلة: ${f.stage || "-"}\n📝 ملاحظات: ${f.notes || "-"}\n${codeLine(offer, "🎁 كود خصم تيك توك")}`;
  const input = "w-full rounded-xl border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring";
  return (
    <div className="rounded-3xl border bg-card p-5 shadow-elegant sm:p-8">
      <div className="flex flex-wrap gap-2">
        {TYPES.map((t) => <button type="button" key={t} aria-pressed={type === t} onClick={() => setType(t)} className={`rounded-full border px-4 py-2 text-sm transition ${type === t ? "border-primary bg-primary text-primary-foreground" : "bg-background"}`}>{t}</button>)}
      </div>
      <p className="mt-5 text-sm text-muted-foreground">الحقول المعلّمة بـ * مطلوبة، والباقي اختياري.</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <input className={input} name="name" autoComplete="name" required aria-label={t(g, "اسم المعلم", "اسم المعلمة")} placeholder={t(g, "اسم المعلم *", "اسم المعلمة *")} value={f.name} onChange={set("name")} />
        <input className={input} name="school" autoComplete="organization" required aria-label="اسم المدرسة" placeholder="اسم المدرسة *" value={f.school} onChange={set("school")} />
        <input className={input} name="subject" aria-label="المادة" placeholder="المادة" value={f.subject} onChange={set("subject")} />
        <input className={input} name="stage" aria-label="المرحلة أو الصف" placeholder="المرحلة / الصف" value={f.stage} onChange={set("stage")} />
        <textarea className={`${input} sm:col-span-2`} rows={3} name="notes" aria-label="ملاحظات" placeholder="ملاحظات أو تفاصيل إضافية" value={f.notes} onChange={set("notes")} />
      </div>
      {offer && <div className="mt-4 rounded-xl border border-dashed border-gold bg-gold/10 p-3 text-center text-sm">كود خصم جمهور تيك توك: <b className="font-display text-lg">{TIKTOK_CODE}</b>، ويُضاف تلقائيًا لرسالتك</div>}
      <a onClick={() => { if (ok) ttqTrack("InitiateCheckout", { content_name: "طلب مخصص" }); }} aria-disabled={!ok} role="button" href={ok ? waLink(msg) : undefined} target="_blank" rel="noreferrer" className={`mt-5 block rounded-2xl px-5 py-4 text-center font-bold transition active:scale-[.98] ${ok ? "bg-secondary text-secondary-foreground" : "pointer-events-none bg-muted text-muted-foreground"}`}>
        {ok ? "أرسل طلبي عبر واتساب ←" : t(g, "اكتب اسمك واسم مدرستك للمتابعة", "اكتبي اسمك واسم مدرستك للمتابعة")}
      </a>
      <a onClick={() => ttqTrack("Contact", { content_name: "رفع الملفات" })} href={UPLOAD_URL} target="_blank" rel="noreferrer" className="mt-3 block rounded-2xl border-2 border-primary px-5 py-3 text-center text-sm font-bold text-primary">📎 {t(g, "عندك صور وملفات كثيرة؟ ارفعها كلها مرة وحدة", "عندك صور وملفات كثيرة؟ ارفعيها كلها مرة وحدة")}</a>
    </div>
  );
}
