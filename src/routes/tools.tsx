import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/home/Footer";
import { SiteProvider } from "@/components/home/site";
import { Checklist, ImpactSimulator, Quiz, TimeSaver, ToolPanel } from "@/components/home/Tools";
import { STUDIO_URL } from "@/lib/nivay";
import { today } from "@/lib/season";

const TITLE = "أدوات مجانية للمعلم والمعلمة | نيفاي ستوديو";
const DESCRIPTION =
  "اعرف أي تقرير يناسبك، واحسب تحسّن طلابك، وافحص جاهزية ملف إنجازك. تعمل من الجوال بدون تسجيل.";

export const Route = createFileRoute("/tools")({
  loader: () => ({ now: today() }),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${STUDIO_URL}/tools` },
      { property: "og:image", content: `${STUDIO_URL}/og.png` },
    ],
    links: [{ rel: "canonical", href: `${STUDIO_URL}/tools` }],
  }),
  component: ToolsPage,
});

function ToolsPage() {
  const { now } = Route.useLoaderData();
  return (
    <SiteProvider initialNow={now}>
      <header className="bg-hero px-4 pb-8">
        <div className="mx-auto max-w-3xl">
          <a href="/" className="inline-flex min-h-12 items-center text-xl font-bold text-primary">
            نيفاي ستوديو
          </a>
          <h1 className="mt-4 text-3xl sm:text-4xl">أدوات مجانية، بدون تسجيل</h1>
          <p className="mt-2 text-muted-foreground">
            تشتغل داخل جوالك. النتائج تقديرية لمساعدتك على الاختيار.
          </p>
        </div>
      </header>
      <main className="mx-auto grid max-w-3xl gap-4 px-4 py-8">
        <ToolPanel title="أي تقرير يناسبك؟" open>
          <Quiz />
        </ToolPanel>
        <ToolPanel title="محاكي قياس الأثر">
          <ImpactSimulator />
        </ToolPanel>
        <ToolPanel title="فاحص جاهزية ملف الإنجاز">
          <Checklist />
        </ToolPanel>
        <ToolPanel title="حاسبة الوقت">
          <TimeSaver />
        </ToolPanel>
      </main>
      <Footer />
    </SiteProvider>
  );
}
