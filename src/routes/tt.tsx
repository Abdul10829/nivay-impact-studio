import { createFileRoute, redirect } from "@tanstack/react-router";
import { seasonAt, today } from "@/lib/season";

// Short bio link: studio.nivay.store/tt opens the home page tagged as a TikTok bio visit,
// so the link in the TikTok profile stays short and the tags (with the season) are added here.
export const Route = createFileRoute("/tt")({
  beforeLoad: () => {
    throw redirect({
      to: "/",
      search: {
        utm_source: "tiktok",
        utm_medium: "bio",
        utm_campaign: seasonAt(today()).id,
      } as never,
      statusCode: 302,
    });
  },
});
