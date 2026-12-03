import { useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { captureCampaignParams } from "@/lib/nivay";

export const Route = createFileRoute("/tiktok")({
  component: TikTokRedirect,
});

function TikTokRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    captureCampaignParams({
      utm_source: "tiktok",
      utm_medium: "bio",
      utm_campaign: "studio_page",
      utm_content: "profile",
    });
    void navigate({ to: "/", replace: true });
  }, [navigate]);

  return (
    <main className="grid min-h-screen place-items-center bg-background px-6 text-center">
      <div>
        <p className="font-display text-2xl font-bold text-primary">نيفاي ستوديو</p>
        <p className="mt-2 text-sm text-muted-foreground">نجهّز لك الصفحة المناسبة…</p>
      </div>
    </main>
  );
}
