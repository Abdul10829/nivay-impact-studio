import re,pathlib
def sub(p,a,b,rx=False,n=1):
    f=pathlib.Path(p); t=f.read_text('utf-8')
    if rx: u,c=re.subn(a,lambda m:b,t,count=n,flags=re.S)
    else: c=t.count(a); u=t.replace(a,b) if n==0 else t.replace(a,b,n)
    assert c>=1,(p,a[:70]); f.write_text(u,'utf-8')
I='src/routes/index.tsx'
sub(I,r'<header className="bg-hero.*?</header>','''<header className="bg-[linear-gradient(to_left,#3a68a0,#2f7a4a)] px-4 pb-7 text-white lg:pb-12">
        <div className="mx-auto max-w-5xl">
          <nav aria-label="أقسام الصفحة" className="flex min-h-14 items-center gap-x-5 font-bold">
            <span className="me-auto text-2xl">نيفاي</span>
            <a href="#reviews" className="inline-flex min-h-11 items-center">الآراء</a>
            <a href="#order" className="inline-flex min-h-11 items-center">واتساب</a>
            <StoreHome className="inline-flex min-h-11 items-center">المتجر</StoreHome>
          </nav>
          <h1 className="mt-1 text-[2.05rem] leading-[1.3] lg:text-6xl">وش طلبوا منك هالأسبوع؟</h1>
          <p className="mt-1 text-lg leading-8">
            اختر الطلب، وشوف نموذجه، ونجهّزه لك باسمك.
          </p>
          <p className="mt-1 text-lg font-bold leading-8 text-[#d9f2e2]">{seasonLine(now)}</p>
          <Needs />
        </div>
      </header>''',True)
sub(I,r'<main>.*?</main>','''<main>
        {s ? <Reel start={s} /> : null}
        <Wall />
        <Steps />
        <Reviews />
        <Evidence />
        <Also />
        <Faq />
        <p className="px-4 pb-8 text-center">
          <a
            href="/tools"
            className="inline-flex min-h-12 items-center text-lg font-bold text-secondary underline decoration-2 underline-offset-8"
          >
            أدوات مجانية
          </a>
        </p>
        <div id="order">
          <OrderBanner />
        </div>
      </main>''',True)
sub(I,'function Page() {','''/** One line under the title that follows the school calendar. */
function seasonLine(now: number) {
  if (now < Date.parse(PERIODS.f2)) return "نهاية الفصل: أرسل درجاتك والباقي علينا.";
  if (now < Date.parse("2027-01-17T00:00:00+03:00"))
    return "المراجعة النصفية تبدأ ٩ شعبان: جهّز ورقتك قبلها.";
  if (now < Date.parse("2027-02-12T00:00:00+03:00"))
    return "المراجعة النصفية الآن، من ٩ شعبان إلى ٤ رمضان.";
  return "أرسل اللي عندك، ونرتّبه لك.";
}

function Page() {''')
sub(I,'import { OrderBanner, Wall }','import { Needs, OrderBanner, Wall }')
sub(I,'import { Muraja, StickyBuy }','import { StickyBuy }')
for l in ('import { Calendar } from "@/components/home/Calendar";\n','import { TryIt } from "@/components/home/TryIt";\n'): sub(I,l,'')
T='src/routes/tools.tsx'
sub(T,'      </main>\n','''      </main>
      <Muraja />
      <TryIt />
      <Reel start="athar" />
      <Calendar />
''')
sub(T,'import { Footer } from "@/components/home/Footer";\n','''import { Footer } from "@/components/home/Footer";
import { Calendar } from "@/components/home/Calendar";
import { Muraja } from "@/components/home/Muraja";
import { Reel } from "@/components/home/Reel";
import { TryIt } from "@/components/home/TryIt";
''')
O='src/config/offers.ts'
sub(O,'"f2_1448"','"muraja1448"',n=0)
B='src/components/home/Below.tsx'
sub(B,'const ASK = [\n','''const ASK = [
  "توزيع منهج الفصل الثاني ١٤٤٨",
  "ورشة معلمات جاهزة",
  "استراتيجيات التعلم النشط",
''')
sub(B,'"مجتمع التعلم المهني"','"مجتمع تعلم مهني جاهز"')
S=pathlib.Path('src/styles.css'); t=S.read_text('utf-8')+'''
/* The sample a visitor asked for lights up when the page reaches it. */
.sample[data-hot],
.sample:target {
  outline: 4px solid #2f7a4a;
  outline-offset: 7px;
}
.sample[data-hot] button:focus-visible {
  outline: none;
}
@media (prefers-reduced-motion: no-preference) {
  .sample[data-hot] {
    animation: hot 1.1s ease-out 1;
  }
}
@keyframes hot {
  0% {
    outline-offset: 22px;
    outline-color: transparent;
  }
  60% {
    outline-offset: 4px;
  }
}
'''; S.write_text(t,'utf-8')
import subprocess
print(subprocess.run(r'''grep -rnE "#(muraja|try|calendar|reel)|f2_1448" src public/*.html | cut -c1-220''',shell=True,capture_output=True,text=True).stdout)
