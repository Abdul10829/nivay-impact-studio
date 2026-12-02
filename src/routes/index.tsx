import { PRODUCTS, storeLink } from "@/lib/products";
import { createFileRoute } from "@tanstack/react-router";
import { Star, Gift, MessageCircle, ShieldCheck, Clock, Users, ExternalLink } from "lucide-react";
import { ImpactSimulator } from "@/components/nivay/ImpactSimulator";
import { Checklist } from "@/components/nivay/Checklist";
import { BeforeAfter } from "@/components/nivay/BeforeAfter";
import { Samples, HeroShowcase } from "@/components/nivay/Samples";
import { CopyCode } from "@/components/nivay/Marketing";
import { TrustFooter } from "@/components/nivay/TrustFooter";
import { Countdown, TimeSaver, Guarantees, StickyBar, FloatingWhatsApp } from "@/components/nivay/Boosters";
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

const FAQS: [string, string][] = [["كيف أطلب؟", "اختر الخدمة وراسلنا على واتساب، ونرسل لك قائمة باللي يحتاجه ملفك. وإذا اكتملت بياناتك نرسل لك رابط الدفع."], ["كيف أدفع؟", "برابط دفع آمن من متجرنا في سلة، نرسله لك بعد ما نتفق على متطلباتك. يعني ما تدفع إلا وأنت متأكد من كل التفاصيل."], ["كم مدة التسليم؟", "نبدأ على ملفك فور الدفع ونسلّمك أول ما يجهز. المدة تختلف حسب حجم الطلب، ونتفق عليها معك عند تأكيد الطلب."], ["بأي صيغة يوصلني الملف؟", "بالصيغة اللي تناسبك: PDF جاهز للطباعة والرفع، أو Word أو PowerPoint أو Excel قابلة للتعديل، أو صور، أو رابط إلكتروني."], ["هل يكون الملف باسمي واسم مدرستي؟", "إيه، نكتب اسمك واسم مدرستك ومادتك وفصلك مثل ما تبيها بالضبط."], ["كيف أرسل صوري وملفاتي؟", "على واتساب، أو من صفحة رفع الملفات، أو برابط مجلد Drive. وإذا كانت ملخبطة أرسلها مثل ما هي ونرتبها لك."], ["أقدر أعدّل بعد ما أستلم؟", "إيه، نعدّل لين يطابق الملف اللي اتفقنا عليه. وأي إضافة جديدة خارج الطلب نسعّرها لك كخدمة منفصلة."], ["هل الملف يطابق اللي يطلبه المشرف؟", "نرتّب شواهدك وتقاريرك على عناصر الأداء الوظيفي بالشكل المعتاد في المدارس، وإذا عندك نموذج من مدرستك نمشي عليه."]];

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

function ProductCard({ product, index, offer }: { product: (typeof PRODUCTS)[number]; index: number; offer: boolean }) {
  const price = offer ? discounted(product.price) : product.price;
  return (
    <div className="relative flex flex-col rounded-3xl border bg-card p-5 shadow-elegant">
      {index === 1 && <span className="absolute left-4 top-4 rounded-full bg-gold-grad px-3 py-0.5 text-xs text-accent-foreground">الأكثر طلبًا</span>}
      <h3 className="font-display text-lg text-primary">{product.name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{product.desc}</p>
      <div className="mt-3 flex flex-wrap items-baseline gap-2"><b className="text-3xl text-secondary">{price}</b><span className="text-sm">ر.س</span>{offer && <><s className="text-sm text-muted-foreground">{product.price}</s><span className="rounded-full bg-gold/25 px-2 py-0.5 text-xs font-bold text-accent-foreground">بكود {TIKTOK_CODE}</span></>}</div>
      <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
        <a onClick={() => ttqTrack("InitiateCheckout", { content_name: product.name, sample_name: product.name, value: product.price })} href={storeLink(product.url, product.name)} target="_blank" rel="noreferrer" className="rounded-xl bg-primary py-3 text-center text-sm font-bold text-primary-foreground">اطلبها من المتجر</a>
        <a onClick={() => ttqTrack("Contact", { content_name: product.name, sample_name: product.name, value: product.price })} href={waLink(`السلام عليكم نيفاي 🌿\nأبغى: ${product.name} (${price} ر.س)${codeLine(offer)}`)} target="_blank" rel="noreferrer" className="rounded-xl border-2 border-primary py-3 text-center text-sm font-bold text-primary">اسأل على واتساب</a>
      </div>
    </div>
  );
}

function TikTokPromo() {
  const offer = useOffer();
  return (
    <div className="mt-4 flex flex-col items-center justify-between gap-3 rounded-2xl border border-gold/50 bg-card/85 p-3 text-center shadow-sm backdrop-blur sm:flex-row sm:text-right">
      <div><b className="block text-primary">{offer ? "لزوّار تيك توك: خصم 20٪ + هدية مجانية للمعلمين" : "هدية مجانية لزوار تيك توك"}</b><span className="text-xs text-muted-foreground">حاسبة نسب الأثر وقوالب تحليل النتائج والخطة العلاجية مجانًا</span></div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {offer && <CopyCode className="bg-card" />}
        <a href="#free-gifts" className="rounded-full bg-gold-grad px-4 py-2 text-sm font-bold text-accent-foreground">استلم الهدية المجانية</a>
      </div>
    </div>
  );
}

function FeaturedServices() {
  const offer = useOffer();
  const services = [
    {
      title: "ملف الإنجاز الإلكتروني المتكامل",
      description: "ملف إلكتروني منظم باسمك، بفهرس واضح وشواهد مرتبطة بمعايير الأداء الوظيفي.",
      message: `السلام عليكم نيفاي 🌿\nأرغب بطلب ملف الإنجاز الإلكتروني المتكامل باسمي واسم مدرستي${codeLine(offer)}`,
      product: PRODUCTS[0]!,
    },
    {
      title: "الخطة العلاجية وتحليل نواتج التعلم",
      description: "تحليل النتائج وتحديد جوانب التحسين، مع خطة علاجية قابلة للمتابعة.",
      message: `السلام عليكم نيفاي 🌿\nأرغب بطلب الخطة العلاجية وتحليل نواتج التعلم، وأود معرفة البيانات المطلوبة${codeLine(offer)}`,
    },
    {
      title: "قياس الأثر التعليمي وتوثيق المبادرات",
      description: "تقرير أثر مدعوم بالنتائج والشواهد لتوثيق مبادرتك التعليمية.",
      message: `السلام عليكم نيفاي 🌿\nأرغب بطلب قياس الأثر التعليمي وتوثيق مبادرتي بالشواهد${codeLine(offer)}`,
      product: PRODUCTS[7]!,
    },
  ];
  return (
    <Section id="services" kicker="خدمات مصممة للمعلمين" title="كل ما تحتاجه لملفك وأثر طلابك" sub="اختر خدمتك وابدأ بطلب واضح ومباشر عبر المتجر أو واتساب.">
      <div className="grid gap-4 md:grid-cols-3">
        {services.map(({ title, description, message, product }, index) => (
          <article key={title} className="flex flex-col rounded-3xl border bg-card p-5 shadow-elegant">
            <span className="mb-3 grid size-10 place-items-center rounded-xl bg-gold/20 font-display text-lg text-primary">{index + 1}</span>
            <h3 className="font-display text-xl text-primary">{title}</h3>
            <p className="mt-2 flex-1 text-sm text-muted-foreground">{description}</p>
            <div className={`mt-5 grid gap-2 ${product ? "sm:grid-cols-2" : ""}`}>
              <a onClick={() => ttqTrack("Contact", { content_name: title, value: product?.price ?? 0 })} href={waLink(message)} target="_blank" rel="noreferrer" className="rounded-xl bg-secondary px-3 py-3 text-center text-sm font-bold text-secondary-foreground">اطلب عبر واتساب</a>
              {product && <a onClick={() => ttqTrack("InitiateCheckout", { content_name: title, value: product.price })} href={storeLink(product.url, title)} target="_blank" rel="noreferrer" className="rounded-xl border-2 border-primary px-3 py-3 text-center text-sm font-bold text-primary">شراء فوري من المتجر</a>}
            </div>
          </article>
        ))}
      </div>
      <div id="free-gifts" className="mt-5 flex scroll-mt-6 flex-col items-center gap-3 rounded-3xl bg-royal p-5 text-center text-primary-foreground sm:flex-row sm:text-right">
        <Gift className="size-10 shrink-0 text-gold" />
        <div className="flex-1"><b className="font-display text-xl">هدية مجانية لزوار تيك توك 🎁</b><p className="text-sm opacity-85">حاسبة نسب الأثر، قالب تحليل النتائج، وقالب الخطة العلاجية — مجانًا.</p></div>
        <a onClick={() => ttqTrack("Contact", { content_name: "هدايا مجانية" })} href={waLink(`السلام عليكم نيفاي، أبغى الهدية المجانية للمعلمين: حاسبة نسب الأثر وقوالب تحليل النتائج والخطة العلاجية 🎁${codeLine(offer)}`)} target="_blank" rel="noreferrer" className="rounded-xl bg-gold-grad px-5 py-3 font-bold text-accent-foreground">احصل عليها مجانًا</a>
      </div>
    </Section>
  );
}

function NivayOneCard() {
  return (
    <section className="mx-auto max-w-5xl px-4 pt-10">
      <div className="relative overflow-hidden rounded-3xl bg-royal p-6 text-primary-foreground shadow-elegant sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
        <div className="absolute -left-10 -top-10 size-40 rounded-full border border-gold/30" aria-hidden="true" />
        <div className="relative">
          <span className="inline-flex rounded-full border border-gold/50 bg-gold/10 px-3 py-1 text-xs font-bold text-gold">جديد من نيفاي</span>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl">نيفاي ون <span dir="ltr">(Nivay One)</span></h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 opacity-85">أول منصة تفاعلية للمعلمين تجمع أدوات وتجارب تعليمية في مكان واحد — اكتشفها وابدأ تجربتك.</p>
        </div>
        <a onClick={() => ttqTrack("ClickButton", { content_name: "زيارة نيفاي ون" })} href="https://nivay.one" target="_blank" rel="noreferrer" className="relative mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-grad px-5 py-3 font-bold text-accent-foreground sm:mt-0 sm:w-auto sm:shrink-0">
          اكتشف نيفاي ون <ExternalLink className="size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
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
          <TikTokPromo />
          <div className="mt-8 grid items-center gap-10 md:grid-cols-[1.15fr_.85fr]">
            <div className="nv-in text-center md:text-right">
              <div className="mb-4"><GenderToggle /></div>
              <h1 className="mt-5 font-display text-[2.15rem] leading-tight text-navy-deep min-[400px]:text-[2.4rem] sm:text-6xl">شواهدك وملفك وأثرك..<br /><span className="bg-gradient-to-l from-secondary to-primary bg-clip-text text-transparent">بضغطة زر</span></h1>
              <HeroSub />
              <div className="mt-7 flex flex-col gap-3 sm:flex-row md:justify-start">
                <a href="#services" className="rounded-2xl bg-gold-grad px-6 py-4 text-center font-bold text-accent-foreground shadow-elegant transition active:scale-[.98]">تصفّح الخدمات واطلب الآن</a>
                <a href="#impact" className="rounded-2xl border-2 border-primary/30 bg-card/70 px-6 py-4 text-center font-bold text-primary backdrop-blur">جرّب أداة قياس الأثر المجانية ↓</a>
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

      <NivayOneCard />
      <FeaturedServices />
      <section className="mx-auto max-w-5xl px-4 pt-4"><Guarantees /></section>
      <Section id="samples" kicker="نماذج أعمالنا" title="تصفّح نماذج أعمالنا قبل أن تدفع ريالاً واحداً" sub="هكذا سيبدو تقريرك وملفك أمام المشرف/المشرفة. الأسماء والأرقام في النماذج توضيحية، وتقريرك يُبنى من بياناتك أنت.">
        <Samples />
      </Section>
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
      <Section id="more-products" kicker="خيارات إضافية" title="خدمات أخرى من متجر نيفاي" sub="تصفّح باقي الخدمات، والأسعار والدفع الآمن عبر متجرنا في سلة.">
        <div className="grid gap-4 sm:grid-cols-2">
          {PRODUCTS.map((product, index) => index === 0 || index === 7 ? null : <ProductCard key={product.name} product={product} index={index} offer={offer} />)}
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
      <Section id="faq" kicker="أسئلة شائعة" title="قبل ما تطلب.. هذي أجوبة أسئلتك" sub="كل اللي يدور في بالك، بإجابة قصيرة وواضحة.">
        <div className="space-y-2">
          {FAQS.map(([q,a]) => (
            <details key={q} className="rounded-2xl border bg-card p-4 shadow-elegant"><summary className="cursor-pointer font-bold text-primary">{q}</summary><p className="mt-2 text-sm text-muted-foreground">{a}</p></details>
          ))}
        </div>
      </Section>

      <TrustFooter />

      <StickyBar />
      <FloatingWhatsApp />
    </main>
    </GenderProvider>
  );
}
