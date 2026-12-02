import {
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Store,
  Send,
  Cookie,
} from "lucide-react";
import { assistantLink, supportLink, ttqTrack, waLink, WHATSAPP_NUMBER } from "@/lib/nivay";
import { ShareWithColleague } from "./Marketing";

// Real store data (Salla store settings, 27 Nov 2026).
const FREELANCE_NO = "FL-715921113";
const PHONE = `+${WHATSAPP_NUMBER}`;
const EMAIL = "Nivaystore5@gmail.com";

const TikTok = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={p.className} aria-hidden>
    <path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9a7.4 7.4 0 0 0 4.3 1.4V7.3a4.3 4.3 0 0 1-3.2-1.5z" />
  </svg>
);
const XLogo = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={p.className} aria-hidden>
    <path d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.3l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.8 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z" />
  </svg>
);

const SOCIAL = [
  { name: "واتساب", href: waLink("السلام عليكم نيفاي، عندي استفسار"), Icon: MessageCircle },
  { name: "إنستغرام", href: "https://www.instagram.com/nivaystore5", Icon: Instagram },
  { name: "تيك توك", href: "https://www.tiktok.com/@nivaystore", Icon: TikTok },
  { name: "إكس", href: "https://x.com/Nivaystore", Icon: XLogo },
  { name: "تيليجرام", href: "https://t.me/nivay_teachers", Icon: Send },
];

export function TrustFooter() {
  return (
    <footer className="mt-6 border-t bg-card/60">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <ShareWithColleague
          className="mx-auto mb-8 flex w-full max-w-md"
          content="footer"
          text="شوفي هالصفحة 👇 تحسبين فيها أثرك مجانًا وتشوفين نماذج ملف الإنجاز والتقارير بالباركود"
        />

        <div className="mx-auto grid max-w-md gap-4">
          <div className="flex items-center gap-3 rounded-2xl border-2 border-primary/15 bg-card p-4 shadow-sm">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-blush text-secondary">
              <ShieldCheck className="size-7" />
            </span>
            <span className="text-right">
              <b className="block text-primary">وثيقة العمل الحر</b>
              <span className="text-sm text-muted-foreground">
                رقم الوثيقة{" "}
                <span dir="ltr" className="font-bold text-foreground">
                  {FREELANCE_NO}
                </span>
              </span>
            </span>
          </div>
        </div>

        <div className="mt-8 text-center">
          <h3 className="text-lg text-primary">تواصل معنا</h3>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {SOCIAL.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                title={name}
                onClick={() => ttqTrack("ClickButton", { content_name: `فوتر ${name}` })}
                className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-elegant transition hover:-translate-y-0.5"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
          <div className="mx-auto mt-5 grid max-w-md gap-2 text-right sm:grid-cols-2">
            <a
              href={assistantLink("السلام عليكم نيفاي")}
              target="_blank"
              rel="noreferrer"
              onClick={() => ttqTrack("Contact", { content_name: "المساعد الذكي" })}
              className="flex items-center gap-3 rounded-2xl border-2 border-primary/15 bg-card p-3 shadow-sm transition hover:border-gold"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                <MessageCircle className="size-5" />
              </span>
              <span>
                <b className="block text-sm text-primary">مساعد نيفاي · رد فوري</b>
                <span dir="ltr" className="text-sm font-bold text-foreground">
                  {PHONE.replace("+966", "0")}
                </span>
              </span>
            </a>
            <a
              href={supportLink("السلام عليكم نيفاي، عندي استفسار")}
              target="_blank"
              rel="noreferrer"
              onClick={() => ttqTrack("Contact", { content_name: "خدمة العملاء" })}
              className="flex items-center gap-3 rounded-2xl border-2 border-primary/15 bg-card p-3 shadow-sm transition hover:border-gold"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blush text-secondary">
                <MessageCircle className="size-5" />
              </span>
              <span>
                <b className="block text-sm text-primary">خدمة العملاء</b>
                <span dir="ltr" className="text-sm font-bold text-foreground">
                  {PHONE.replace("+966", "0")}
                </span>
              </span>
            </a>
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            <a
              href={`tel:${PHONE}`}
              className="flex items-center gap-1.5 font-bold text-foreground"
            >
              <Phone className="size-4 text-primary" />
              <span dir="ltr">{PHONE.replace("+966", "0")}</span>
            </a>
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-1.5 text-foreground">
              <Mail className="size-4 text-primary" />
              <span dir="ltr">{EMAIL}</span>
            </a>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a
              href="https://nivay.store"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-gold-grad px-5 py-2 font-bold text-accent-foreground"
            >
              <Store className="size-4" /> متجر نيفاي في سلة
            </a>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("nivay:privacy-settings"))}
              className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2 text-sm font-bold text-primary"
            >
              <Cookie className="size-4" aria-hidden="true" /> إعدادات التحليلات
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          © نيفاي NIVAY — صُنع بحب للمعلم والمعلمة في السعودية
        </p>
      </div>
    </footer>
  );
}
