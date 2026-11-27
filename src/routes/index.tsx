import { PRODUCTS, storeLink } from "@/lib/products";
import { createFileRoute } from "@tanstack/react-router";
import { Star, Gift, MessageCircle, ShieldCheck, Clock, Users } from "lucide-react";
import { ImpactSimulator } from "@/components/nivay/ImpactSimulator";
import { Checklist } from "@/components/nivay/Checklist";
import { BeforeAfter } from "@/components/nivay/BeforeAfter";
import { Samples, HeroShowcase } from "@/components/nivay/Samples";
import { CopyCode, ShareWithColleague } from "@/components/nivay/Marketing";
import { Countdown, TimeSaver, Guarantees, StickyBar } from "@/components/nivay/Boosters";
import { GenderProvider, GenderToggle, useGender, t } from "@/components/nivay/Gender";
import { SmartBuilder } from "@/components/nivay/SmartBuilder";
import { Testimonials } from "@/components/nivay/Testimonials";
import { OfferProvider, useOffer } from "@/components/nivay/Offer";
import { waLink, discounted, TIKTOK_CODE, ttqTrack, isOfferActive, codeLine, SALLA_RATING, SALLA_RATINGS_COUNT, CUSTOMERS_THIS_YEAR, UPLOAD_URL, STUDIO_URL } from "@/lib/nivay";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "نيفاي NIVAY | قياس أثر وملف إنجاز وشواهد بباركود للمعلمين" },
      { name: "description", content: "احسب أثرك مجانًا، افحص اكتمال ملف إنجازك، واطلب تقريرك الاحترافي بهوية مدرستك، ونبدأ فور الدفع." },
      { property: "og:title", content: "نيفاي — شواهدك وملفك وأثرك.. بضغطة زر" },
      { property: "og:description", content: "تقارير قياس أثر وملفات إنجاز وشواهد بباركود، بهوية مدرستك، ونبدأ العمل فور الدفع." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: `${STUDIO_URL}/og.png?v=2` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:url", content: STUDIO_URL },
      { property: "og:locale", content: "ar_SA" },
      { name: "twitter:image", content: `${STUDIO_URL}/og.png?v=2` },
    ],
    links: [{ rel: "canonical", href: STUDIO_URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "Organization", name: "نيفاي NIVAY", url: STUDIO_URL, sameAs: ["https://nivay.store"] },
        { "@type": "FAQPage", mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
      ],
    }) }],
  }),
  loader: () => ({ offerActive: isOfferActive() }),
  component: Page,
});

const FAQS: [string, string][] = [["كم مدة التسليم؟","نتفق معك على المتطلبات أولًا، ثم نرسل لك رابط الدفع، وبعد الدفع نبدأ العمل على ملفك مباشرة. وقت التنفيذ يختلف بحسب حجم الطلب."],["هل يكون الملف باسم مدرستي؟","نعم، نضع اسمك واسم مدرستك ومادتك وفصلك وبياناتك كاملة."],["بأي صيغة يوصلني؟","بالصيغة اللي تناسبك: PDF جاهز للطباعة والرفع، أو Word أو PowerPoint أو Excel قابلة للتعديل، أو صور، أو رابط إلكتروني. قل لنا وش تحتاج ونجهزه لك."],["هل يمكن التعديل بعد الاستلام؟","نعم، نعدّل على طلبك حتى يطابق ما اتفقنا عليه. وأي إضافة خارج الطلب الأصلي تُعامل كخدمة مستقلة."],["كيف أدفع؟","عبر متجر نيفاي في سلة أو بالتنسيق على واتساب، ولا تدفع إلا بعد تأكيد التفاصيل."],["هل النماذج مطابقة لما يطلبه المشرف؟","نرتّب شواهدك وتقاريرك على عناصر الأداء الوظيفي بالشكل الذي يُطلب عادةً في المدارس. نيفاي جهة خاصة، وملفاتنا ليست صادرة عن وزارة التعليم."],["كيف أرسل صوري وملفاتي؟","من صفحة رفع الملفات: ترفع كل شيء مرة وحدة، ونستلمه مرتبًا مع طلبك."]];

function Page() {
  const { offerActive } = Route.useLoaderData();
  return <OfferProvider initial={offerActive}><Index /></OfferProvider>;
}


function Section({ id, kicker, title, sub, children }: { id: string; kicker: string; title: string; sub: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-4 py-14">
      <div className="mb-7 text-center">
        <span className="text-sm font-bold text-secondary">{kicker}</span>
        <h2 className="mt-1 font-display text-3xl text-primary sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-2 max-w-xl text-muted-foreground">{sub}</p>
      </div>
      {children}
    </section>
  );
}

function HeroSub() {
  const { g } = useGender();
  return <p className="mx-auto mt-4 max-w-lg text-lg opacity-90">{t(g, "ندري إن وقتك ضيق والمطالب كثيرة. خلّ التوثيق علينا، وركّز أنت على طلابك.", "ندري إن وقتك ضيق والمطالب كثيرة. خلّي التوثيق علينا، وركّزي أنتِ على طالباتك.")}</p>;
}

function Index() {
  const offer = useOffer();
  return (
    <GenderProvider>
    <main className="min-h-screen pb-28">
      <header className="relative overflow-hidden bg-hero text-foreground">
        <div className="absolute inset-0 paper opacity-60" />
        <div className="relative mx-auto max-w-5xl px-4 pb-14 pt-5">
          <nav className="flex items-center justify-between">
            <span className="font-display text-2xl text-primary">نيفاي <small className="text-xs font-medium tracking-widest text-muted-foreground">NIVAY</small></span>
            <a onClick={() => ttqTrack("Contact", { content_name: "استفسار عام" })} href={waLink("السلام عليكم نيفاي، عندي استفسار")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-card/80 px-4 py-1.5 text-sm font-bold text-primary shadow-sm ring-1 ring-primary/15 backdrop-blur"><MessageCircle className="size-4" /> تواصل</a>
          </nav>
          <div className="mt-8 grid items-center gap-10 md:grid-cols-[1.15fr_.85fr]">
            <div className="nv-in text-center md:text-right">
              <div className="mb-4"><GenderToggle /></div>
              <CopyCode />
              <h1 className="mt-5 font-display text-[2.15rem] leading-tight text-navy-deep min-[400px]:text-[2.4rem] sm:text-6xl">شواهدك وملفك وأثرك..<br /><span className="bg-gradient-to-l from-secondary to-primary bg-clip-text text-transparent">بضغطة زر</span></h1>
              <HeroSub />
              <div className="mt-7 flex flex-col gap-3 sm:flex-row md:justify-start">
                <a href="#impact" className="rounded-2xl bg-gold-grad px-6 py-4 text-center font-bold text-accent-foreground shadow-elegant transition active:scale-[.98]">احسب أثرك مجانًا الآن</a>
                <a href="#samples" className="rounded-2xl border-2 border-primary/30 bg-card/70 px-6 py-4 text-center font-bold text-primary backdrop-blur">شاهد نماذج التقارير الجاهزة ↓</a>
              </div>
              <Countdown />
              <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground md:justify-start">
                <span className="flex items-center gap-1"><Star className="size-4 fill-current text-gold" /> <b className="text-foreground">{SALLA_RATING}</b> من 5 ({SALLA_RATINGS_COUNT} تقييمًا في سلة)</span>
                <span className="flex items-center gap-1"><Users className="size-4 text-secondary" /> <b className="text-foreground">+{CUSTOMERS_THIS_YEAR}</b> معلم ومعلمة طلبوا هذا العام</span>
                <span className="flex items-center gap-1"><Clock className="size-4 text-primary" /> نبدأ فور الدفع</span>
                <span className="flex items-center gap-1"><ShieldCheck className="size-4 text-primary" /> بهوية مدرستك</span>
              </div>
            </div>
            <HeroShowcase />
          </div>
        </div>
      </header>

      <Section id="samples" kicker="نماذج أعمالنا" title="تصفّح نماذج أعمالنا قبل أن تدفع ريالاً واحداً" sub="هكذا سيبدو تقريرك وملفك أمام المشرف/المشرفة. الأسماء والأرقام في النماذج توضيحية، وتقريرك يُبنى من بياناتك أنت.">
        <Samples />
      </Section>
      <section className="mx-auto max-w-5xl px-4 pt-4"><Guarantees /></section>
      <Section id="reviews" kicker="من رسائل عملائنا" title="وش قالوا بعد ما استلموا ملفاتهم" sub="كلامهم كما وصلنا، بدون أسماء.">
        <Testimonials />
      </Section>
      <Section id="impact" kicker="أداة مجانية" title="محاكي قياس الأثر الفوري" sub="ضع درجات طلابك وشاهد أثرك يتحول لأرقام ورسم بياني خلال ثوانٍ.">
        <ImpactSimulator />
      </Section>
      <Section id="time" kicker="راحة بالك" title="حاسبة توفير الوقت والجهد" sub="حرّك المؤشرات وشوف كم ساعة نرجّعها لك كل أسبوع.">
        <TimeSaver />
      </Section>
      <Section id="check" kicker="افحص نفسك" title="هل ملف إنجازك جاهز؟" sub="حدّد ما عندك، ونقولك وش ينقصك قبل ما يسألك أحد.">
        <Checklist />
      </Section>
      <Section id="proof" kicker="الفرق واضح" title="من فوضى الأوراق إلى تقرير يُفتخر به" sub="اسحب الشريط وشوف الفرق بنفسك.">
        <BeforeAfter />
      </Section>
      <Section id="products" kicker="من متجرنا في سلة" title="منتجات نيفاي" sub="الأسعار من متجرنا في سلة، والدفع آمن هناك.">
        <div className="grid gap-4 sm:grid-cols-2">
          {PRODUCTS.map((p, i) => (
            <div key={p.name} className="relative flex flex-col rounded-3xl border bg-card p-5 shadow-elegant">
              {i === 1 && <span className="absolute left-4 top-4 rounded-full bg-gold-grad px-3 py-0.5 text-xs text-accent-foreground">الأكثر طلبًا</span>}
              <h3 className="font-display text-lg text-primary">{p.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
              <div className="mt-3 flex flex-wrap items-baseline gap-2"><b className="text-3xl text-secondary">{offer ? discounted(p.price) : p.price}</b><span className="text-sm">ر.س</span>{offer && <><s className="text-sm text-muted-foreground">{p.price}</s><span className="rounded-full bg-gold/25 px-2 py-0.5 text-xs font-bold text-accent-foreground">بكود {TIKTOK_CODE}</span></>}</div>
              <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
                <a onClick={() => ttqTrack("InitiateCheckout", { content_name: p.name, sample_name: p.name, value: p.price })} href={storeLink(p.url, p.name)} target="_blank" rel="noreferrer" className="rounded-xl bg-primary py-3 text-center text-sm font-bold text-primary-foreground">اطلبها من المتجر</a>
                <a onClick={() => ttqTrack("Contact", { content_name: p.name, sample_name: p.name, value: p.price })} href={waLink(`السلام عليكم نيفاي 🌿\nأبغى: ${p.name} (${p.price} ر.س)${codeLine(offer)}`)} target="_blank" rel="noreferrer" className="rounded-xl border-2 border-primary py-3 text-center text-sm font-bold text-primary">اسأل على واتساب</a>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-col items-center gap-3 rounded-3xl bg-royal p-6 text-center text-primary-foreground sm:flex-row sm:text-right">
          <Gift className="size-10 shrink-0 text-gold" />
          <div className="flex-1"><b className="font-display text-xl">هدايا مجانية للمعلمين</b><p className="text-sm opacity-80">حاسبة نسب الأثر، قالب تحليل النتائج، وقالب الخطة العلاجية — مجانًا.</p></div>
          <a onClick={() => ttqTrack("Contact", { content_name: "هدايا مجانية" })} href={waLink("أبغى الهدايا المجانية للمعلمين من نيفاي 🎁")} target="_blank" rel="noreferrer" className="rounded-xl bg-gold-grad px-5 py-3 font-bold text-accent-foreground">احصل عليها</a>
        </div>
      </Section>
      <Section id="builder" kicker="طلب ذكي" title="جهّز طلبك في أقل من دقيقة" sub="اختر نوع الملف، عبّئ الأساسيات، ونستلم طلبك على واتساب مرتبًا.">
        <SmartBuilder />
      </Section>

      <Section id="requests" kicker="كل ما يطلبه المعلم والمعلمة" title="أي ملف يطلبه منك المشرف.. عندنا" sub={offer ? "اختر طلبك ويوصلنا على واتساب مباشرة مع كود الخصم." : "اختر طلبك ويوصلنا على واتساب مباشرة."}>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {["تقرير قياس أثر التعلم","ملف الإنجاز الشامل","شواهد الأداء الوظيفي الـ 11","تقرير درس تطبيقي","تحليل نتائج نافس","الخطة العلاجية والإثرائية","مبادرة نوعية","شراكة مجتمعية","توثيق الإذاعة المدرسية","يوم التأسيس واليوم الوطني","سجل تواصل أولياء الأمور","خطة النمو المهني","مجتمع التعلم المهني","تبادل الزيارات","سجل متابعة الطلاب","ملف الأداء للإداريات","تحليل الاختبارات","شهادات شكر وتكريم","سيرة ذاتية تربوية"].map((r) => (
            <a key={r} onClick={() => ttqTrack("Contact", { content_name: r, sample_name: r })} href={waLink(`السلام عليكم نيفاي 🌿\nأبغى: ${r} باسم مدرستي${codeLine(offer)}`)} target="_blank" rel="noreferrer" className="rounded-2xl border bg-card p-3 text-center text-sm font-bold text-primary shadow-elegant transition hover:border-gold">📄 {r}</a>
          ))}
        </div>
      </Section>
      <Section id="custom" kicker="بتصميمك الخاص" title="ما لقيت طلبك؟ نصمّمه لك من الصفر" sub="أي تقرير أو ملف أو شهادة.. بتصميمك وأفكارك، أو بنموذج مدرستك نفسه.">
        <div className="rounded-3xl border-2 border-gold/40 bg-card p-6 text-center shadow-elegant">
          <p className="text-sm text-muted-foreground">أرسل لنا فكرتك أو نموذجًا تحبه أو صورة من مدرستك، ونحوّله لملف A4 احترافي بنفس الشكل والألوان التي تريدها.</p>
          <a onClick={() => ttqTrack("Contact", { content_name: "تصميم خاص" })} href={waLink(`السلام عليكم نيفاي 🌿\nأبغى تقرير/ملف بتصميم خاص حسب طلبي\nالفكرة: ${codeLine(offer)}`)} target="_blank" rel="noreferrer" className="mt-4 inline-block rounded-xl bg-gold-grad px-6 py-3 font-bold text-accent-foreground">اطلب تصميمك الخاص على واتساب</a>
        </div>
      </Section>

      <Section id="quality" kicker="طريقة شغلنا" title="كيف نضمن لك ملفًا بلا أخطاء؟" sub="نظام إنتاج داخلي بمقاس A4، وفحص جودة إلزامي قبل أي تسليم.">
        <div className="grid gap-3 sm:grid-cols-2">
          {[["لا رقم مُختلق","كل رقم في ملفك من درجاتك أنت، أو محسوب بطريقة واضحة."],["بياناتك ناقصة؟ نسألك","لا نخمّن أي شيء، نتواصل معك قبل ما نكمل."],["فحص بصري لكل صفحة","نراجع كل صفحة قبل التسليم: الخط، الأرقام، الاتجاه."],["PDF وWord وExcel","استلم ملفك بالصيغة اللي تحتاجها، جاهز للطباعة والرفع."],["خصوصيتك محفوظة","ملفاتك لا تُشارك مع أحد، ولا تُستخدم في أي نموذج."],["ملفاتك الأصلية سليمة","نشتغل على نسخة، وأصل ملفك ما يتعدّل."]].map(([t,d], i) => (
            <div key={t} className="flex gap-3 rounded-2xl border bg-card p-4 shadow-elegant"><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-royal font-bold text-gold">{i + 1}</span><div><b className="text-primary">{t}</b><p className="text-sm text-muted-foreground">{d}</p></div></div>
          ))}
        </div>
      </Section>
      <Section id="faq" kicker="أسئلة شائعة" title="قبل ما تطلب.. هذي إجاباتك" sub="كل اللي يدور في بالك، باختصار.">
        <div className="space-y-2">
          {FAQS.map(([q,a]) => (
            <details key={q} className="rounded-2xl border bg-card p-4 shadow-elegant"><summary className="cursor-pointer font-bold text-primary">{q}</summary><p className="mt-2 text-sm text-muted-foreground">{a}</p></details>
          ))}
        </div>
      </Section>

      <footer className="mx-auto max-w-5xl px-4 py-10 text-center text-sm text-muted-foreground">
        <div className="mb-4 flex flex-wrap justify-center gap-3">
          <a href="https://nivay.store" target="_blank" rel="noreferrer" className="rounded-full border px-4 py-2 font-bold text-primary">متجر نيفاي في سلة</a>
          <a onClick={() => ttqTrack("Contact", { content_name: "واتساب الفوتر" })} href={waLink("السلام عليكم نيفاي، عندي استفسار")} target="_blank" rel="noreferrer" className="rounded-full border px-4 py-2 font-bold text-primary">تواصل على واتساب</a>
          <a href={UPLOAD_URL} target="_blank" rel="noreferrer" className="rounded-full border px-4 py-2 font-bold text-primary">رفع الملفات</a>
        </div>
        <ShareWithColleague className="mb-5" content="footer" text="شوفي هالصفحة 👇 تحسبين فيها أثرك مجانًا وتشوفين نماذج ملف الإنجاز والتقارير بالباركود" />
        <p>© نيفاي NIVAY — صُنع بحب للمعلم والمعلمة في السعودية</p>
        <p className="mt-1 text-xs">نيفاي جهة خاصة، وملفاتنا ليست صادرة عن وزارة التعليم.</p>
      </footer>

      <StickyBar />
    </main>
    </GenderProvider>
  );
}
