/**
 * Checks the pure attribution and short-link redirect helpers.
 * Run: bun scripts/check-attribution.ts
 */
import { buildArticleRedirect } from "../supabase/functions/go/target.ts";
import {
  automationReason,
  firstTouchAttribution,
  parseAttribution,
  userAgentForView,
  type AttributionStorage,
} from "../src/lib/pageViewAttribution.ts";

let failed = 0;
const check = (name: string, ok: boolean, detail?: string) => {
  if (ok) {
    console.log(`ok  ${name}`);
    return;
  }
  failed += 1;
  console.error(`FAIL ${name}${detail ? ` — ${detail}` : ""}`);
};

const paramsOf = (url: string) => new URL(url).searchParams;

// --- redirect: hand-built utm_source is kept, medium and short_id are added ---
{
  const target = buildArticleRedirect({
    siteUrl: "https://agendax.co.il",
    slugOrId: encodeURIComponent("כותרת"),
    code: "abc12345",
    searchParams: new URLSearchParams("code=abc12345&utm_source=test"),
  });
  const params = paramsOf(target);
  check("utm_source=test is preserved", params.get("utm_source") === "test", target);
  check("utm_medium defaults to social", params.get("utm_medium") === "social", target);
  check("short_id is the code", params.get("short_id") === "abc12345", target);
  check("code query is not copied onto the article", params.get("code") == null, target);
  check("path is the encoded article", target.startsWith("https://agendax.co.il/article/"), target);
}

// --- existing DM link: ?s=fb, no utm ---
{
  const target = buildArticleRedirect({
    siteUrl: "https://agendax.co.il",
    slugOrId: "slug",
    code: "deadbeef",
    searchParams: new URLSearchParams("s=fb"),
  });
  const params = paramsOf(target);
  check("s=fb becomes utm_source", params.get("utm_source") === "fb", target);
  check("s=fb still gets utm_medium=social", params.get("utm_medium") === "social", target);
  check("s=fb gets short_id", params.get("short_id") === "deadbeef", target);
  check("s itself is not forwarded", params.get("s") == null, target);
}

// --- a full hand-built UTM is not replaced, including medium and content ---
{
  const target = buildArticleRedirect({
    siteUrl: "https://agendax.co.il",
    slugOrId: "slug",
    code: "abc12345",
    searchParams: new URLSearchParams(
      "utm_source=newsletter&utm_medium=email&utm_campaign=spring&utm_content=post-9&short_id=custom",
    ),
  });
  const params = paramsOf(target);
  check("utm_source not replaced", params.get("utm_source") === "newsletter", target);
  check("utm_medium not replaced", params.get("utm_medium") === "email", target);
  check("utm_campaign forwarded", params.get("utm_campaign") === "spring", target);
  check("utm_content forwarded", params.get("utm_content") === "post-9", target);
  check("caller short_id wins over the code", params.get("short_id") === "custom", target);
}

// --- nothing supplied: dm + social + the code ---
{
  const target = buildArticleRedirect({
    siteUrl: "https://agendax.co.il",
    slugOrId: "slug",
    code: "abc12345",
    searchParams: new URLSearchParams("code=abc12345"),
  });
  const params = paramsOf(target);
  check("default source is dm", params.get("utm_source") === "dm", target);
  check("default medium is social", params.get("utm_medium") === "social", target);
  check("default short_id is the code", params.get("short_id") === "abc12345", target);
  check("utm_content is not invented", params.get("utm_content") == null, target);
}

// --- first touch ---
{
  const mem = (): AttributionStorage & { raw: string | null } => {
    const box = { raw: null as string | null };
    return {
      get raw() {
        return box.raw;
      },
      getItem: () => box.raw,
      setItem: (_key, value) => {
        box.raw = value;
      },
    };
  };

  const empty = mem();
  const first = firstTouchAttribution("?utm_source=fb&utm_medium=social&short_id=abc", empty);
  check("landing utm is captured", first.utm_source === "fb" && first.short_id === "abc");
  const second = firstTouchAttribution("?utm_source=ig&short_id=other", empty);
  check("second landing keeps the first touch", second.utm_source === "fb" && second.short_id === "abc");

  const later = mem();
  const blank = firstTouchAttribution("", later);
  check("empty landing stores nothing", blank.utm_source == null && later.raw == null);
  const after = firstTouchAttribution("?utm_source=google&utm_medium=organic", later);
  check("a later URL can still be the first touch", after.utm_source === "google" && after.utm_medium === "organic");

  const parsed = parseAttribution("?UTM_SOURCE=Test&utm_content=post%201");
  check("utm keys are case-insensitive", parsed.utm_source === "Test" && parsed.utm_content === "post 1");
}

// --- automation classification ---
{
  const desktop = {
    webdriver: false,
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
    brands: ["Google Chrome", "Chromium"],
    phantom: false,
    selenium: false,
    nightmare: false,
  };
  check("a normal desktop UA is not flagged", automationReason(desktop) == null);
  check(
    "webdriver is flagged even with a normal UA",
    automationReason({ ...desktop, webdriver: true }) === "webdriver",
  );
  check(
    "headless brand is flagged when the UA string looks normal",
    automationReason({ ...desktop, brands: ["HeadlessChrome", "Chromium"] }) === "headless",
  );
  const stamped = userAgentForView(desktop.userAgent, "webdriver");
  check("stamped UA starts with bot;", stamped.startsWith("bot;webdriver "), stamped);
  check("stamping is idempotent", userAgentForView(stamped, "webdriver") === stamped);
}

if (failed > 0) {
  console.error(`${failed} check(s) failed`);
  process.exit(1);
}
console.log("all attribution checks passed");
