import { createFileRoute, redirect } from "@tanstack/react-router";
import { SAMPLES_SITE } from "@/config/offers";

// Old sample pages (_old/routes/samples.$id.tsx) moved to the samples site; shared links still work.
export const Route = createFileRoute("/samples/$id")({
  beforeLoad: () => {
    throw redirect({ href: `${SAMPLES_SITE}/?utm_source=studio&utm_medium=web`, statusCode: 302 });
  },
});
