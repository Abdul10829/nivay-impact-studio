import { useEffect, useState } from "react";
import { ArrowRight, Check, Copy, MessageCircle } from "lucide-react";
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

const CUSTOM_REQUEST = "خدمة أخرى";

type RequestFields = {
  name: string;
  phone: string;
  email: string;
  specialization: string;
  type: string;
  deadline: string;
  details: string;
  sample: string;
  consent: boolean;
};

function normalizePhone(value: string) {
  const westernDigits = value.replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
  return westernDigits.replace(/\D/g, "");
}

function isValidSaudiPhone(value: string) {
  return /^(05\d{8}|9665\d{8})$/.test(normalizePhone(value));
}

export function SmartBuilder({ preset }: { preset?: RequestPreset | undefined }) {
  const offer = useOffer();
  const [fromTikTok, setFromTikTok] = useState(false);
  const [step, setStep] = useState<"form" | "review">("form");
  const [status, setStatus] = useState("");
  const [preparing, setPreparing] = useState(false);
  const [fields, setFields] = useState<RequestFields>({
    name: "",
    phone: "",
    email: "",
    specialization: "",
    type: TYPES[0]!,
    deadline: "",
    details: "",
    sample: "",
    consent: false,
  });

  useEffect(() => setFromTikTok(isTikTokVisitor()), []);

  useEffect(() => {
    if (!preset) return;
    setFields((current) => ({
      ...current,
      type: preset.type,
      sample: preset.sample ?? "",
    }));
    setStep("form");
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

  const isValidEmail =
    !fields.email.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim());
  const valid =
    fields.name.trim().length >= 2 &&
    isValidSaudiPhone(fields.phone) &&
    fields.specialization.trim().length >= 2 &&
    isValidEmail &&
    fields.consent;
  const campaign = getCampaignParams();
  const summary = [
    "طلب جديد من نيفاي ستوديو",
    `الاسم: ${fields.name.trim()}`,
    `رقم التواصل: ${fields.phone.trim()}`,
    ...(fields.email.trim() ? [`البريد: ${fields.email.trim()}`] : []),
    `التخصص أو المادة: ${fields.specialization.trim()}`,
    `الخدمة: ${fields.type}`,
    ...(fields.deadline.trim() ? [`الموعد المطلوب: ${fields.deadline.trim()}`] : []),
    ...(fields.sample ? [`النموذج المطلوب: ${fields.sample}`] : []),
    `التفاصيل: ${fields.details.trim() || "لا توجد تفاصيل إضافية"}`,
    ...(offer ? [`كود الخصم: ${TIKTOK_CODE}`] : []),
    ...(Object.values(campaign).length
      ? [
          `مصدر الزيارة: ${Object.entries(campaign)
            .map(([key, value]) => `${key}=${value}`)
            .join(" | ")}`,
        ]
      : []),
  ].join("\n");
  const chatService = fields.type === CUSTOM_REQUEST ? "خدمة مخصصة" : fields.type;
  const chatMessage = fields.sample
    ? `السلام عليكم، أرغب في طلب تنفيذ عمل مشابه لنموذج: ${fields.sample}.\nأرجو تزويدي بالتفاصيل والمتطلبات والتكلفة.`
    : `السلام عليكم نيفاي، أرغب بالاستفسار عن ${chatService}. سأرسل تفاصيل الطلب بعد فتح المحادثة.`;
  const chatUrl = waLink(chatMessage);
  const inputClass =
    "min-h-12 w-full min-w-0 rounded-xl border bg-background px-4 py-3 text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";

  const review = () => {
    if (!valid) return;
    setStep("review");
    setStatus("");
    ttqTrack("ClickButton", { content_name: "مراجعة طلب خدمة" });
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setStatus("تم نسخ ملخص الطلب. الصقه بنفسك في محادثة واتساب.");
      ttqTrack("ClickButton", { content_name: "نسخ ملخص طلب الخدمة" });
    } catch {
      setStatus("تعذر النسخ تلقائيًا. حدّد الملخص وانسخه يدويًا قبل فتح واتساب.");
    }
  };

  return (
    <div className="rounded-3xl border bg-card p-5 shadow-elegant sm:p-8">
      {step === "form" ? (
        <>
          {fromTikTok && (
            <div className="mb-5 rounded-2xl border border-secondary/20 bg-secondary/5 p-4 text-sm leading-6 text-foreground">
              <p className="font-bold text-secondary">جئت من TikTok؟</p>
              <p className="mt-1 text-muted-foreground">
                اكتبي طلبك هنا، وسنراجع التفاصيل معك قبل الدفع. إذا كان طلبك من المنتجات المؤهلة،
                اذكري كود {TIKTOK_CODE} عند الشراء من المتجر.
              </p>
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block min-w-0">
              <span className="mb-1.5 block text-sm font-bold text-foreground">الاسم</span>
              <input
                className={inputClass}
                name="name"
                autoComplete="name"
                required
                aria-label="الاسم"
                value={fields.name}
                onChange={update("name")}
                placeholder="الاسم"
              />
            </label>
            <label className="block min-w-0">
              <span className="mb-1.5 block text-sm font-bold text-foreground">رقم الجوال</span>
              <input
                className={inputClass}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                dir="ltr"
                required
                aria-label="رقم الجوال"
                value={fields.phone}
                onChange={update("phone")}
                placeholder="05xxxxxxxx"
              />
              {fields.phone && !isValidSaudiPhone(fields.phone) && (
                <span className="mt-1 block text-xs text-destructive">
                  أدخل رقم جوال سعوديًا صحيحًا.
                </span>
              )}
            </label>
            <label className="block min-w-0">
              <span className="mb-1.5 block text-sm font-bold text-foreground">
                البريد الإلكتروني (اختياري)
              </span>
              <input
                className={inputClass}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={fields.email}
                onChange={update("email")}
                placeholder="name@example.com"
                aria-describedby={fields.email && !isValidEmail ? "email-error" : undefined}
              />
              {fields.email && !isValidEmail && (
                <span id="email-error" className="mt-1 block text-xs text-destructive">
                  أدخل بريدًا إلكترونيًا صحيحًا.
                </span>
              )}
            </label>
            <label className="block min-w-0">
              <span className="mb-1.5 block text-sm font-bold text-foreground">
                التخصص أو المادة
              </span>
              <input
                className={inputClass}
                name="specialization"
                required
                value={fields.specialization}
                onChange={update("specialization")}
                placeholder="مثال: رياضيات ثالث ابتدائي"
              />
            </label>
            <label className="block min-w-0 sm:col-span-2">
              <span className="mb-1.5 block text-sm font-bold text-foreground">
                الخدمة المطلوبة
              </span>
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
              <span className="mt-1 block text-xs text-muted-foreground">
                نؤكد السعر والموعد معك قبل بدء التنفيذ، والأسعار المنشورة تجدينها في متجر نيفاي.
              </span>
            </label>
            <label className="block min-w-0 sm:col-span-2">
              <span className="mb-1.5 block text-sm font-bold text-foreground">
                الموعد المطلوب (اختياري)
              </span>
              <input
                className={inputClass}
                name="deadline"
                type="date"
                value={fields.deadline}
                onChange={update("deadline")}
              />
              <span className="mt-1 block text-xs text-muted-foreground">
                سنتحقق من إمكانية التسليم قبل تأكيد الطلب والدفع.
              </span>
            </label>
            <label className="block min-w-0 sm:col-span-2">
              <span className="mb-1.5 block text-sm font-bold text-foreground">
                وصف مختصر للطلب
              </span>
              <textarea
                className={`${inputClass} resize-y`}
                name="details"
                rows={4}
                aria-label="وصف مختصر للطلب"
                value={fields.details}
                onChange={update("details")}
                placeholder="مثال: أحتاج تقرير قياس أثر لمادة الرياضيات للصف الثالث، مع توصيات مختصرة"
              />
            </label>
          </div>
          <p className="mt-4 rounded-xl bg-sky-blue/10 p-3 text-sm leading-6 text-muted-foreground">
            لا تكتب أسماء الطلاب أو درجاتهم أو أي معلومات حساسة هنا. لن تُرسل البيانات تلقائيًا؛
            ستراجعها وتنسخها بنفسك في الخطوة التالية.
          </p>
          <label className="mt-4 flex min-h-12 items-start gap-3 rounded-xl border p-3 text-sm leading-6">
            <input
              type="checkbox"
              checked={fields.consent}
              onChange={(event) =>
                setFields((current) => ({ ...current, consent: event.target.checked }))
              }
              className="mt-1 size-5 shrink-0 accent-[var(--emerald)]"
              required
            />
            <span>
              أوافق على مشاركة بيانات التواصل هذه مع نيفاي للرد على طلبي وعدم إدخال بيانات طلابية
              حساسة.
            </span>
          </label>
          <button
            type="button"
            disabled={!valid}
            onClick={review}
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            راجع تفاصيل الطلب <ArrowRight className="size-4" aria-hidden="true" />
          </button>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            لا تُرفع الملفات إلى الموقع. إذا احتجت إلى إرفاق ملف، أرسله يدويًا في محادثة واتساب بعد
            مراجعة الطلب.
          </p>
        </>
      ) : (
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-primary/10 text-primary">
              <Check className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-xl font-bold text-foreground">
                راجع طلبك قبل الإرسال
              </h3>
              <p className="text-sm text-muted-foreground">لن نفتح واتساب إلا عند ضغطك على الزر.</p>
            </div>
          </div>
          <label className="block">
            <span className="mb-2 block text-sm font-bold text-foreground">ملخص الطلب</span>
            <textarea
              aria-label="ملخص الطلب"
              readOnly
              rows={8}
              value={summary}
              className={`${inputClass} resize-y text-sm leading-7`}
            />
          </label>
          <p role="status" aria-live="polite" className="mt-3 min-h-6 text-sm text-primary">
            {status}
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            <button
              type="button"
              onClick={copySummary}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-primary px-4 py-3 font-bold text-primary hover:bg-primary/5"
            >
              <Copy className="size-4" aria-hidden="true" /> انسخ التفاصيل
            </button>
            <a
              href={chatUrl}
              target="_blank"
              rel="noreferrer"
              aria-disabled={preparing}
              onClick={() => {
                if (preparing) return;
                setPreparing(true);
                setStatus("تم تجهيز المحادثة؛ سيُفتح واتساب في علامة تبويب جديدة.");
                ttqTrack("Contact", { content_name: "بدء محادثة طلب" });
                window.setTimeout(() => setPreparing(false), 2000);
              }}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#006C35] px-4 py-3 text-center font-bold text-white hover:bg-[#00592c] aria-disabled:cursor-wait aria-disabled:opacity-70"
            >
              <MessageCircle className="size-4" aria-hidden="true" />{" "}
              {preparing ? "جارٍ فتح واتساب..." : "افتح واتساب"}
            </a>
            <button
              type="button"
              onClick={() => setStep("form")}
              className="min-h-12 rounded-xl border border-border px-4 py-3 font-bold text-foreground hover:border-primary"
            >
              تعديل الطلب
            </button>
          </div>
          <p className="mt-3 text-xs leading-6 text-muted-foreground">
            يفتح واتساب برسالة عامة فقط؛ لا نضع اسمك أو رقمك أو تفاصيلك داخل رابط المحادثة.
          </p>
        </div>
      )}
    </div>
  );
}
