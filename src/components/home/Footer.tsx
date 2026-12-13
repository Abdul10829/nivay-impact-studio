import { FREELANCE_NO } from "@/config/offers";
import { whatsappShare } from "@/lib/links";
import { StoreHome, useSite, WhatsApp } from "./site";

const SOCIAL = [
  ["تيك توك", "https://www.tiktok.com/@nivaystore"],
  ["إنستقرام", "https://www.instagram.com/nivaystore5"],
  ["إكس", "https://x.com/Nivaystore"],
  ["تيليجرام", "https://t.me/nivay_teachers"],
] as const;

const item = "inline-flex min-h-11 items-center font-bold hover:text-primary";

export function Footer() {
  const { season } = useSite();
  return (
    <footer className="border-t bg-card px-4 pb-28 pt-8 sm:pb-10">
      <div className="mx-auto max-w-5xl">
        <nav aria-label="روابط نيفاي" className="flex flex-wrap gap-x-6">
          <StoreHome className={item}>متجر نيفاي في سلة</StoreHome>
          <WhatsApp
            place="footer"
            text="السلام عليكم، أتصفح صفحة نيفاي ستوديو وعندي استفسار"
            className={item}
          >
            واتساب
          </WhatsApp>
          {SOCIAL.map(([name, href]) => (
            <a key={name} href={href} target="_blank" rel="noreferrer" className={item}>
              {name}
            </a>
          ))}
          <a href={whatsappShare(season.id)} target="_blank" rel="noreferrer" className={item}>
            أرسل الصفحة لزميل أو زميلة
          </a>
        </nav>
        <p className="mt-4 text-muted-foreground">
          وثيقة العمل الحر <span dir="ltr">{FREELANCE_NO}</span>
        </p>
        <p className="text-muted-foreground">
          نيفاي خدمة تنظيمية مستقلة، وليست تابعة لوزارة التعليم.
        </p>
        <div className="flex flex-wrap gap-x-6 text-muted-foreground">
          <a href="https://nivay.one" className="inline-flex min-h-11 items-center underline">
            جرّب NIVAY ONE
          </a>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("nivay:privacy-settings"))}
            className="inline-flex min-h-11 items-center underline"
          >
            الخصوصية
          </button>
        </div>
      </div>
    </footer>
  );
}
