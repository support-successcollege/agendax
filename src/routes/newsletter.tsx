import { createFileRoute } from "@tanstack/react-router";
import NewsletterPage from "@/pages/Newsletter";
import { joinPreviewQueryOptions } from "@/lib/articleQueries";

const SITE_URL = "https://agendax.co.il";
const TITLE = "הניוזלטר של Agendax | טכנולוגיה, AI ושוק ההון";
const DESCRIPTION =
  "סיכום שבועי של חדשות הטכנולוגיה, הבינה המלאכותית ושוק ההון מ-Agendax, ישירות למייל. הרשמה חינם, יציאה בלחיצה אחת.";

export const Route = createFileRoute("/newsletter")({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(joinPreviewQueryOptions());
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/newsletter` },
      { property: "og:image", content: `${SITE_URL}/og-image.png` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/newsletter` }],
  }),
  component: NewsletterPage,
});
