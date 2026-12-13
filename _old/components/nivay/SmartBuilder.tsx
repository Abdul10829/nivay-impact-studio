import { useEffect, useState } from "react";
import { Check, Copy, MessageCircle, X } from "lucide-react";
import { getCampaignParams, isTikTokVisitor, waLink, TIKTOK_CODE, ttqTrack } from "@/lib/nivay";
import { useOffer } from "./Offer";

const TYPES = [
  "ملف إنجاز",
  "قياس أثر",
  "تقرير برنامج",
  "تحليل نتائج نافس",
  "خطة علاجية",
  "مبادرة تعليمية",
  "شواهد بباركود",
  "تصميم تعليمي",
  "خدمة أخرى",
];

type RequestPreset = {
  type: string;
  sample?: string;
};

type RequestFields = {
  specialization: string;
  type: string;
  deadline: string;
  details: string;
  sample: string;
};

const SOURCES: Record<string, string> = {
  tiktok: "تيك توك",
  snapchat: "سناب شات",
  snap: "سناب شات",
  instagram: "انستقرام",
  x: "إكس",
  twitter: "إكس",
  whatsapp: "واتساب",
  google: "قوقل",
};

function formatDate(value: string) {
  const [year, month, day] = value.split("-");
  return year && month && day ? `${day}/${month}/${year}` : value;
}

/**
 * The visitor's request, written as the WhatsApp message they send us.
 * The site keeps nothing: the text goes to WhatsApp only when they press the
 * button, and they see it there before sending. Their name and number reach
 * us with the chat itself, so the form does not ask for them.
 */
export function requestMessage(fields: RequestFields, offer: boolean, source?: string) {
  return [
    "السلام عليكم، أبغى أطلب خدمة من نيفاي",
    `الخدمة: ${fields.sample ? `${fields.type} (مثل نموذج: ${fields.sample})` : fields.type}`,
    `التخصص أو المادة: ${fields.specialization.trim()}`,
    ...(fields.deadline ? [`أحتاجه قبل: ${formatDate(fields.deadline)}`] : []),
    ...(fields.details.trim() ? [`التفاصيل: ${fields.details.trim()}`] : []),
    ...(offer ? [`كود الخصم: ${TIKTOK_CODE}`] : []),
    ...(source ? [`عرفتكم من: ${source}`] : []),
  ].join("\n");
}

export function SmartBuilder({ preset }: { preset?: RequestPreset | undefined }) {
  const offer = useOffer();
  const [fromTikTok, setFromTikTok] = useState(false);
  const [source, setSource] = useState<string>();
  const [status, setStatus] = useState("");
  const [fields, setFields] = useState<RequestFields>({
    specialization: "",
    type: TYPES[0]!,
    deadline: "",
    details: "",
    sample: "",
  });

  useEffect(() => {
    setFromTikTok(isTikTokVisitor());
    const raw = getCampaignParams().utm_source?.toLowerCase();
    if (raw) setSource(SOURCES[raw] ?? raw);
  }, []);

  useEffect(() => {
    if (!preset) return;
    setFields((current) => ({
      ...current,
      type: TYPES.includes(preset.type) ? preset.type : current.type,
      sample: preset.sample ?? "",
    }));
    setStatus("");
  }, [preset]);

  const update =
    (key: keyof RequestFields) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setFields((current) => ({
        ...current,
        [key]: event.target.value,
        ...(key === "type" ? { sample: "" } : {}),
      }));
      setStatus("");
    };

  const valid = fields.specialization.trim().length >= 2;
  const message = requestMessage(fields, offer, source);
  const today = new Date().toISOString().slice(0, 10);
  const inputClass =
    "min-h-12 w-full min-w-0 rounded-xl border bg-background px-4 py-3 text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("تم نسخ الرسالة.");
      ttqTrack("ClickButton", { content_name: "نسخ ملخص طلب الخدمة" });
    } catch {
      setStatus("تعذر النسخ تلقائيًا. حدّد الرسالة وانسخها يدويًا.");
    }
  };

  return (
    <div className="grid gap-5 rounded-3xl border bg-card p-5 shadow-elegant sm:p-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-8">
      <div>
        {fromTikTok && offer && (
          <div className="mb-5 rounded-2xl border border-secondary/20 bg-secondary/5 p-4 text-sm leading-6 text-foreground">
            <p className="font-bold text-secondary">زوار تيك توك</p>
            <p className="mt-1 text-muted-foreground">
              أُضيف كود {TIKTOK_CODE} إلى الرسالة، ويُطبَّق على المنتجات المؤهلة عند الدفع.
            </p>
          </div>
        )}
        {fields.sample && (
          <div className="mb-4 flex items-center justify-between gap-3 rounded-xl bg-sky-blue/10 px-4 py-3 text-sm">
            <span className="font-semibold text-foreground">
              النموذج المختار: <span className="text-primary">{fields.sample}</span>
            </span>
            <button
              type="button"
              onClick={() => setFields((current) => ({ ...current, sample: "" }))}
              aria-label="إلغاء اختيار النموذج"
              className="grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-background"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block min-w-0">
            <span className="mb-1.5 block text-sm font-bold text-foreground">الخدمة المطلوبة</span>
            <select
              className={inputClass}
              aria-label="الخدمة المطلوبة"
              value={fields.type}
              onChange={update("type")}
            >
              {TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>
          <label className="block min-w-0">
            <span className="mb-1.5 block text-sm font-bold text-foreground">التخصص أو المادة</span>
            <input
              className={inputClass}
              name="specialization"
              required
              aria-label="التخصص أو المادة"
              value={fields.specialization}
              onChange={update("specialization")}
              placeholder="مثال: رياضيات ثالث ابتدائي"
            />
          </label>
          <label className="block min-w-0 sm:col-span-2">
            <span className="mb-1.5 block text-sm font-bold text-foreground">
              موعد التسليم المطلوب (اختياري)
            </span>
            <input
              className={inputClass}
              name="deadline"
              type="date"
              min={today}
              aria-label="الموعد المطلوب"
              value={fields.deadline}
              onChange={update("deadline")}
            />
          </label>
          <label className="block min-w-0 sm:col-span-2">
            <span className="mb-1.5 block text-sm font-bold text-foreground">
              وصف مختصر (اختياري)
            </span>
            <textarea
              className={`${inputClass} resize-y`}
              name="details"
              rows={3}
              aria-label="وصف مختصر للطلب"
              value={fields.details}
              onChange={update("details")}
              placeholder="مثال: تقرير قياس أثر لمادة الرياضيات للصف الثالث، مع توصيات مختصرة"
            />
          </label>
        </div>
        <p className="mt-4 rounded-xl bg-sky-blue/10 p-3 text-sm leading-6 text-muted-foreground">
          يُرجى عدم كتابة أسماء الطلاب أو درجاتهم هنا. الملفات تُرسل في واتساب بعد الاتفاق على
          الطلب.
        </p>
      </div>

      <div className="flex flex-col rounded-2xl bg-mint-soft p-4 ring-1 ring-border sm:p-5">
        <p className="flex items-center gap-2 text-sm font-bold text-foreground">
          <Check className="size-4 text-primary" aria-hidden="true" /> الرسالة جاهزة
        </p>
        <p
          aria-label="نص الرسالة"
          className="mt-3 flex-1 whitespace-pre-line rounded-xl bg-card p-4 text-sm leading-7 text-foreground shadow-sm"
        >
          {message}
        </p>
        {!valid && (
          <p className="mt-3 text-sm font-semibold text-primary">
            يتفعّل الإرسال بعد كتابة التخصص أو المادة.
          </p>
        )}
        {valid ? (
          <a
            href={waLink(message)}
            target="_blank"
            rel="noreferrer"
            onClick={() => ttqTrack("Contact", { content_name: "بدء محادثة طلب" })}
            className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#006C35] px-4 py-3 text-center font-bold text-white hover:bg-[#00592c] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <MessageCircle className="size-5" aria-hidden="true" /> إرسال الطلب عبر واتساب
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#006C35] px-4 py-3 text-center font-bold text-white hover:bg-[#00592c] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <MessageCircle className="size-5" aria-hidden="true" /> إرسال الطلب عبر واتساب
          </button>
        )}
        <button
          type="button"
          onClick={copyMessage}
          disabled={!valid}
          className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-primary hover:bg-card disabled:opacity-50"
        >
          <Copy className="size-4" aria-hidden="true" /> نسخ الرسالة
        </button>
        <p role="status" aria-live="polite" className="min-h-5 text-center text-xs text-primary">
          {status}
        </p>
        <p className="mt-1 text-xs leading-6 text-muted-foreground">
          نؤكد السعر والموعد قبل الدفع، ونبدأ بعده مباشرة. الموقع لا يحفظ شيئًا مما يُكتب هنا.
        </p>
      </div>
    </div>
  );
}
