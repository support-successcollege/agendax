// deno-lint-ignore-file no-explicit-any
//
// Scores every article against the checklist, and repairs what fails.
//
//   { action: "scan", limit? }    score articles (no model, cheap)
//   { action: "fix", articleId }  repair one article, then re-score it
//   { action: "sweep", max? }     repair the worst few — what the cron calls
//   { action: "stats" }           the panel's summary line
//
// Two kinds of repair, deliberately separated. Most failures are structural —
// a missing internal link, the stock image, no slug, never reviewed — and those
// are fixed by code, exactly, every time. Only the four that are about the
// writing itself go to a model, and that call is told which ones failed and is
// forbidden to touch anything else.
//
// Nothing here invents facts. The rewrite gets the article and its source
// material and is told to work within them; an article whose body is short
// because the source was thin stays short rather than being padded.
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import {
  adminClient,
  authorize,
  callClaude,
  callModelWithFallback,
  corsHeaders,
  htmlToText,
  json,
  READ_ALSO_PREFIX,
  readAlsoHtml,
  relatedLiveArticles,
  toolArgs,
} from "../_shared/ingest.ts";
import {
  auditArticle,
  BODY_MIN_WORDS,
  EXCERPT_MAX,
  EXCERPT_MIN,
  failing,
  hasWhyItMatters,
  MIN_SUBHEADS,
  subheadCount,
  TITLE_MAX,
  TITLE_MIN,
  wordCount,
  type AuditableArticle,
  type Check,
} from "../_shared/quality.ts";

const COLS =
  "id, title, excerpt, content, slug, image_url, source_url, source_name, review_score, category, category_slug, is_draft, published_at";

type Article = AuditableArticle & {
  source_name: string | null;
  category: string | null;
  category_slug: string | null;
  is_draft: boolean;
  published_at: string | null;
};

const SWEEP_DEFAULT = 1;
/**
 * A repair measures 60-90 seconds — a rewrite, often a review, sometimes an
 * image — so two of them do not fit in one 150-second request. The guard is
 * the time left before starting ANOTHER article, not the total: at 55 seconds
 * a second repair can still finish, past that the sweep returns what it has and
 * the next run continues down the list. The caller loops instead of asking for
 * more per call.
 */
const SWEEP_BUDGET_MS = 55_000;

/** Stores an audit without tripping the trigger that clears it. */
async function storeAudit(supabase: any, id: string, score: number, checks: Check[]) {
  const { error } = await supabase
    .from("articles")
    .update({
      quality_score: score,
      quality_issues: checks,
      quality_checked_at: new Date().toISOString(),
    })
    .eq("id", id);
  if (error) throw new Error(`שמירת הציון נכשלה: ${error.message}`);
}

// ---------------------------------------------------------------- the writer
//
// The sweep used to flatten the article to text and rebuild it as Markdown.
// Lists and Tailwind classes did not survive that, and a failed "why it
// matters" check still replaced the title and the excerpt. The model now
// returns only the missing piece. The HTML that is already on the page stays.

const H2_OPEN =
  '<h2 class="text-2xl md:text-3xl font-bold text-foreground mt-8 mb-4 border-b-2 border-primary/20 pb-2">';
const P_OPEN = '<p class="text-foreground/90 leading-relaxed mb-4">';

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function asList(v: unknown): string[] {
  if (Array.isArray(v)) return v.map((item) => String(item ?? "")).filter((item) => item.trim());
  if (typeof v === "string" && v.trim()) {
    try {
      return asList(JSON.parse(v));
    } catch {
      return [v];
    }
  }
  return [];
}

/** New block goes before "why it matters" or "read also", so both stay last. */
function insertBeforeTail(html: string, block: string): string {
  const markers = [html.indexOf('<div class="why-it-matters">'), html.indexOf(READ_ALSO_PREFIX)].filter((i) => i >= 0);
  if (markers.length === 0) return html + block;
  const at = Math.min(...markers);
  return html.slice(0, at) + block + html.slice(at);
}

function whyBlock(text: string): string {
  const parts = text.split(/\n+/).map((s) => s.trim()).filter(Boolean).slice(0, 4);
  if (parts.length === 0) return "";
  const paras = parts.map((part) => `${P_OPEN}${escapeHtml(part)}</p>`).join("");
  return `<div class="why-it-matters">${H2_OPEN}למה זה חשוב לך</h2>${paras}</div>`;
}

function paragraphBlock(texts: string[]): string {
  return texts
    .map((text) => text.trim())
    .filter(Boolean)
    .slice(0, 6)
    .map((text) => `${P_OPEN}${escapeHtml(text)}</p>`)
    .join("");
}

/** Puts an h2 in front of the paragraph that contains `before`. No match, no change. */
function insertSubheads(html: string, items: { heading?: string; before?: string }[]): string {
  let out = html;
  for (const item of items) {
    const heading = String(item?.heading ?? "").trim().slice(0, 120);
    const anchor = String(item?.before ?? "").trim().slice(0, 80);
    if (heading.length < 2 || anchor.length < 12) continue;
    if (out.includes(`>${escapeHtml(heading)}<`) || out.includes(`>${heading}<`)) continue;
    const idx = out.indexOf(anchor);
    if (idx < 0) continue;
    const regionStart = Math.max(0, idx - 800);
    const matches = [...out.slice(regionStart, idx).matchAll(/<(p|h2|h3|ul|ol|blockquote)\b/gi)];
    if (matches.length === 0) continue;
    const last = matches[matches.length - 1];
    const start = regionStart + (last.index ?? 0);
    out = out.slice(0, start) + `${H2_OPEN}${escapeHtml(heading)}</h2>` + out.slice(start);
  }
  return out;
}

type Repair = {
  title?: string;
  excerpt?: string;
  why_it_matters?: string;
  extra_paragraphs?: unknown;
  subheads?: { heading?: string; before?: string }[];
};

function repairTool(broken: Check[]) {
  const ids = new Set(broken.map((c) => c.id));
  const properties: Record<string, unknown> = {};
  const required: string[] = [];
  if (ids.has("title_length")) {
    properties.title = { type: "string", description: `Hebrew headline, ${TITLE_MIN}-${TITLE_MAX} characters, same meaning.` };
    required.push("title");
  }
  if (ids.has("excerpt_length")) {
    properties.excerpt = { type: "string", description: `Hebrew summary, ${EXCERPT_MIN}-${EXCERPT_MAX} characters.` };
    required.push("excerpt");
  }
  if (ids.has("why_it_matters")) {
    properties.why_it_matters = {
      type: "string",
      description: "2-4 Hebrew sentences. Plain text, no HTML, no markdown.",
    };
    required.push("why_it_matters");
  }
  if (ids.has("body_length")) {
    properties.extra_paragraphs = {
      type: "array",
      items: { type: "string" },
      description: "New paragraphs that expand what is already written. Plain text. Facts already in the article only.",
    };
    required.push("extra_paragraphs");
  }
  if (ids.has("subheads")) {
    properties.subheads = {
      type: "array",
      items: {
        type: "object",
        properties: {
          heading: { type: "string" },
          before: { type: "string", description: "20-60 characters copied exactly from the paragraph this heading should precede." },
        },
        required: ["heading", "before"],
      },
    };
    required.push("subheads");
  }
  return {
    type: "function",
    function: {
      name: "repair_article",
      description: "Only the missing pieces. Do not return the article body.",
      parameters: { type: "object", properties, required, additionalProperties: false },
    },
  };
}

/**
 * One model call for the writing checks that failed. It does not get to
 * return a new body: the caller inserts the pieces into the HTML that is
 * already stored.
 */
async function repair(article: Article, broken: Check[]): Promise<Repair> {
  const asks = broken.map((c) => {
    switch (c.id) {
      case "title_length":
        return `- הכותרת: ${c.detail}. כתוב כותרת באורך ${TITLE_MIN}-${TITLE_MAX} תווים שאומרת את אותו הדבר.`;
      case "excerpt_length":
        return `- התקציר: ${c.detail}. כתוב תקציר באורך ${EXCERPT_MIN}-${EXCERPT_MAX} תווים.`;
      case "body_length":
        return `- הגוף: ${c.detail}. החזר פסקאות חדשות שמרחיבות את מה שכבר כתוב, בלי עובדה שאינה בכתבה.`;
      case "subheads":
        return `- חלוקה: ${c.detail}. החזר כותרות משנה, ולכל אחת ציטוט מדויק של 20-60 תווים מהפסקה שלפניה היא תבוא.`;
      case "why_it_matters":
        return `- הוסף 2-4 משפטים לסקשן "למה זה חשוב לך", על מה זה אומר לקורא, רק ממה שכבר כתוב.`;
      default:
        return "";
    }
  }).filter(Boolean);

  const sourceMaterial = htmlToText(article.content || "").slice(0, 9000);
  const request = {
    messages: [
      {
        role: "system",
        content: [
          "אתה עורך בכיר באתר חדשות טכנולוגיה ועסקים בעברית.",
          "קיבלת כתבה שכבר פורסמה ורשימה של ליקויים. החזר רק את החלקים שחסרים.",
          "אל תחזיר את גוף הכתבה. המערכת משאירה את ה-HTML הקיים ומוסיפה רק את מה שביקשת.",
          "",
          "כללי ברזל:",
          "- אל תמציא עובדות. כל מספר, שם, תאריך וסכום חייב להופיע כבר בכתבה.",
          "- אל תשנה את המשמעות, את הזווית ואת המסקנות.",
          "- אל תוסיף קישורים.",
          "- שדה שלא התבקש - אל תחזיר אותו.",
        ].join("\n"),
      },
      {
        role: "user",
        content:
          `כותרת נוכחית: ${article.title}\n` +
          `תקציר נוכחי: ${article.excerpt}\n` +
          `קטגוריה: ${article.category || ""}\n` +
          (article.source_name ? `מקור: ${article.source_name}\n` : "") +
          `\n=== מה צריך לתקן ===\n${asks.join("\n")}\n` +
          `\n=== הכתבה כפי שהיא ===\n${sourceMaterial}`,
      },
    ],
    tools: [repairTool(broken)],
    tool_choice: { type: "function", function: { name: "repair_article" } },
    max_tokens: 2500,
  };

  let args: any;
  try {
    args = toolArgs(await callClaude(request));
  } catch (e) {
    console.error("repair: Claude failed, falling back", (e as Error).message);
    args = toolArgs(await callModelWithFallback(request));
  }
  return args ?? {};
}

/**
 * The editor's ledger: one row per field, old_value is the before, and the
 * note carries the after the way a small edit is written (`-> "new"`).
 * There is no new_value column.
 */
async function logEdits(
  supabase: any,
  article: Article,
  patch: Record<string, unknown>,
  contentReasons: string[],
) {
  const runAt = new Date().toISOString();
  const arrow = (after: string, why: string) => `-> "${after.replace(/"/g, "'")}" (article-quality: ${why})`;
  const rows: { field: string; old_value: string; note: string }[] = [];
  if (typeof patch.title === "string" && patch.title !== (article.title || "")) {
    rows.push({ field: "title", old_value: article.title || "", note: arrow(patch.title, "title_length") });
  }
  if (typeof patch.excerpt === "string" && patch.excerpt !== (article.excerpt || "")) {
    rows.push({ field: "excerpt", old_value: article.excerpt || "", note: arrow(patch.excerpt, "excerpt_length") });
  }
  if (typeof patch.content === "string" && patch.content !== (article.content || "")) {
    const why = contentReasons.length ? contentReasons.join(", ") : "content";
    rows.push({
      field: "content",
      old_value: article.content || "",
      note: `article-quality (${why}): -> ${patch.content}`,
    });
  }
  if (typeof patch.slug === "string" && patch.slug !== (article.slug || "")) {
    rows.push({ field: "slug", old_value: article.slug || "", note: arrow(patch.slug, "slug") });
  }
  if (patch.review_score != null && patch.review_score !== article.review_score) {
    rows.push({
      field: "review_score",
      old_value: article.review_score == null ? "" : String(article.review_score),
      note: arrow(String(patch.review_score), "editor_review"),
    });
  }
  if (rows.length === 0) return;
  const { error } = await supabase.from("articles_edit_log").insert(
    rows.map((row) => ({ ...row, id: article.id, run_at: runAt })),
  );
  if (error) console.error("articles_edit_log insert failed", error.message);
}

/** The sub-editor score, for articles that never got one. */
async function review(article: Article, body: string): Promise<number | null> {
  try {
    const response = await callModelWithFallback({
      messages: [
        {
          role: "system",
          content:
            "אתה עורך משנה קפדן. בדוק את הכתבה: דיוק פנימי, כותרת שמשקפת את התוכן בלי הבטחת יתר, " +
            "עברית טבעית וללא שרידי תרגום, ומבנה ברור. החזר ציון 1-10 דרך הכלי בלבד.",
        },
        { role: "user", content: `כותרת: ${article.title}\n\n${htmlToText(body).slice(0, 9000)}` },
      ],
      tools: [
        {
          type: "function",
          function: {
            name: "review_article",
            description: "ציון עורך המשנה",
            parameters: {
              type: "object",
              properties: { score: { type: "integer", description: "1-10" } },
              required: ["score"],
            },
          },
        },
      ],
      tool_choice: { type: "function", function: { name: "review_article" } },
      max_tokens: 300,
    });
    const score = Number((toolArgs(response) as { score?: number }).score);
    return Number.isFinite(score) ? Math.min(Math.max(Math.round(score), 1), 10) : null;
  } catch (e) {
    console.error("review failed", (e as Error).message);
    return null;
  }
}

/** A readable Hebrew slug, as the pipeline builds them. */
const slugify = (title: string): string =>
  title
    .trim()
    .replace(/["'’”“]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

// ------------------------------------------------------------------ the fix

async function fixOne(supabase: any, article: Article): Promise<Record<string, unknown>> {
  const before = auditArticle(article);
  const broken = failing(before.checks);
  if (broken.length === 0) {
    await storeAudit(supabase, article.id, before.score, before.checks);
    return { id: article.id, title: article.title, before: before.score, after: before.score, fixed: [] };
  }

  const patch: Record<string, unknown> = {};
  const fixed: string[] = [];
  const skipped: string[] = [];
  const contentReasons: string[] = [];
  let content = article.content || "";
  let title = article.title || "";

  // ---- the writing, one piece at a time, into the HTML that is already there ----
  const rewritable = broken.filter((c) => c.needsRewrite);
  if (rewritable.length > 0) {
    try {
      const result = await repair(article, rewritable);
      const wanted = new Set(rewritable.map((c) => c.id));

      if (wanted.has("title_length")) {
        const next = String(result.title ?? "").trim();
        if (next.length >= TITLE_MIN && next.length <= TITLE_MAX && next !== title) {
          title = next;
          patch.title = next;
          fixed.push("title_length");
        } else skipped.push("title_length");
      }
      if (wanted.has("excerpt_length")) {
        const next = String(result.excerpt ?? "").trim();
        if (next.length >= EXCERPT_MIN && next.length <= EXCERPT_MAX && next !== (article.excerpt || "").trim()) {
          patch.excerpt = next;
          fixed.push("excerpt_length");
        } else skipped.push("excerpt_length");
      }
      if (wanted.has("subheads")) {
        const next = insertSubheads(content, Array.isArray(result.subheads) ? result.subheads : []);
        if (subheadCount(next) > subheadCount(content)) {
          content = next;
          patch.content = content;
          contentReasons.push("subheads");
          if (subheadCount(content) >= MIN_SUBHEADS) fixed.push("subheads");
          else skipped.push("subheads");
        } else skipped.push("subheads");
      }
      if (wanted.has("why_it_matters") && !hasWhyItMatters(content)) {
        const block = whyBlock(String(result.why_it_matters ?? ""));
        if (block) {
          content = insertBeforeTail(content, block);
          patch.content = content;
          contentReasons.push("why_it_matters");
          fixed.push("why_it_matters");
        } else skipped.push("why_it_matters");
      } else if (wanted.has("why_it_matters")) {
        fixed.push("why_it_matters");
      }
      if (wanted.has("body_length")) {
        const block = paragraphBlock(asList(result.extra_paragraphs));
        const next = block ? insertBeforeTail(content, block) : content;
        if (block && wordCount(next) > wordCount(content)) {
          content = next;
          patch.content = content;
          contentReasons.push("body_length");
          if (wordCount(content) >= BODY_MIN_WORDS) fixed.push("body_length");
          else skipped.push("body_length");
        } else skipped.push("body_length");
      }
    } catch (e) {
      console.error("repair failed", article.id, (e as Error).message);
      for (const c of rewritable) {
        if (!fixed.includes(c.id) && !skipped.includes(c.id)) skipped.push(c.id);
      }
    }
  }

  // ---- internal links: code, not a model ----
  if (broken.some((c) => c.id === "internal_links")) {
    const candidates = await relatedLiveArticles(supabase, {
      categorySlug: article.category_slug,
      excludeId: article.id,
    });
    const block = readAlsoHtml(candidates, content);
    if (block) {
      content = content + block;
      patch.content = content;
      contentReasons.push("internal_links");
      fixed.push("internal_links");
    } else {
      skipped.push("internal_links");
    }
  }

  // ---- a readable address ----
  if (broken.some((c) => c.id === "slug")) {
    const slug = slugify(String(patch.title ?? title));
    if (slug) {
      // A slug collision would 404 the older article's readers; keep it unique.
      const { data: taken } = await supabase.from("articles").select("id").eq("slug", slug).neq("id", article.id).maybeSingle();
      patch.slug = taken ? `${slug}-${article.id.slice(0, 6)}` : slug;
      fixed.push("slug");
    }
  }

  // ---- the image the article never got ----
  if (broken.some((c) => c.id === "own_image")) {
    const secret = Deno.env.get("INGEST_CRON_SECRET");
    if (secret) {
      try {
        const resp = await fetch(`${Deno.env.get("SUPABASE_URL")}/functions/v1/article-image`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-ingest-secret": secret },
          body: JSON.stringify({ articleId: article.id, force: true }),
        });
        const data = await resp.json().catch(() => ({}));
        if (resp.ok && data?.ok) fixed.push("own_image");
        else skipped.push("own_image");
      } catch {
        skipped.push("own_image");
      }
    } else {
      skipped.push("own_image");
    }
  }

  // ---- the sub-editor's opinion, on whatever the text is now ----
  if (broken.some((c) => c.id === "editor_review")) {
    const score = await review(article, String(patch.content ?? content));
    if (score != null) {
      patch.review_score = score;
      if (score >= 7) fixed.push("editor_review");
      else skipped.push("editor_review");
    } else {
      skipped.push("editor_review");
    }
  }

  if (broken.some((c) => c.id === "source_link")) skipped.push("source_link");

  if (Object.keys(patch).length > 0) {
    const { error } = await supabase.from("articles").update(patch).eq("id", article.id);
    if (error) throw new Error(`עדכון הכתבה נכשל: ${error.message}`);
    await logEdits(supabase, article, patch, contentReasons);
  }

  // Re-read: the image fixer wrote straight to the row, so the in-memory copy
  // is not what a reader now sees.
  const { data: fresh } = await supabase.from("articles").select(COLS).eq("id", article.id).maybeSingle();
  const after = auditArticle((fresh ?? { ...article, ...patch }) as Article);
  await storeAudit(supabase, article.id, after.score, after.checks);

  return {
    id: article.id,
    title: patch.title ?? article.title,
    before: before.score,
    after: after.score,
    fixed,
    skipped,
  };
}

// ---------------------------------------------------------------- endpoints

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  const auth = await authorize(req);
  if (auth instanceof Response) return auth;

  const supabase = adminClient();

  try {
    const body = await req.json().catch(() => ({}));

    // ---------- scan: score without touching anything ----------
    if (body?.action === "scan") {
      const limit = Math.min(Math.max(Number(body?.limit) || 200, 1), 500);
      const { data, error } = await supabase
        .from("articles")
        .select(COLS)
        .eq("is_draft", false)
        .is("quality_checked_at", null)
        .order("published_at", { ascending: false })
        .limit(limit);
      if (error) throw new Error(error.message);

      let scanned = 0;
      let perfect = 0;
      for (const article of (data ?? []) as Article[]) {
        const { score, checks } = auditArticle(article);
        await storeAudit(supabase, article.id, score, checks);
        scanned++;
        if (score === 100) perfect++;
      }
      return json({ ok: true, scanned, perfect });
    }

    // ---------- fix one ----------
    if (body?.action === "fix") {
      const { data: article } = await supabase.from("articles").select(COLS).eq("id", String(body?.articleId ?? "")).maybeSingle();
      if (!article) return json({ error: "הכתבה לא נמצאה" }, 404);
      return json({ ok: true, result: await fixOne(supabase, article as Article) });
    }

    // ---------- sweep: the worst first ----------
    if (body?.action === "sweep") {
      const max = Math.min(Math.max(Number(body?.max) || SWEEP_DEFAULT, 1), 5);
      const { data } = await supabase
        .from("articles")
        .select(COLS)
        .eq("is_draft", false)
        .lt("quality_score", 100)
        .not("quality_score", "is", null)
        .order("quality_score", { ascending: true })
        .order("published_at", { ascending: false })
        .limit(max);

      const deadline = Date.now() + SWEEP_BUDGET_MS;
      const results: Record<string, unknown>[] = [];
      let ranOutOfTime = 0;
      for (const article of (data ?? []) as Article[]) {
        if (Date.now() > deadline) {
          ranOutOfTime++;
          continue;
        }
        try {
          results.push(await fixOne(supabase, article as Article));
        } catch (e) {
          results.push({ id: article.id, title: article.title, error: (e as Error).message });
        }
      }
      const { count: remaining } = await supabase
        .from("articles")
        .select("id", { count: "exact", head: true })
        .eq("is_draft", false)
        .lt("quality_score", 100);
      return json({ ok: true, handled: results, deferred: ranOutOfTime, remaining: remaining ?? 0 });
    }

    // ---------- stats ----------
    const counts = async (filter: (q: any) => any) => {
      const q = supabase.from("articles").select("id", { count: "exact", head: true }).eq("is_draft", false);
      const { count } = await filter(q);
      return count ?? 0;
    };
    const total = await counts((q: any) => q);
    const unchecked = await counts((q: any) => q.is("quality_checked_at", null));
    const perfect = await counts((q: any) => q.eq("quality_score", 100));
    const { data: worst } = await supabase
      .from("articles")
      .select("id, title, quality_score, quality_issues, published_at")
      .eq("is_draft", false)
      .lt("quality_score", 100)
      .not("quality_score", "is", null)
      .order("quality_score", { ascending: true })
      .order("published_at", { ascending: false })
      .limit(50);

    return json({ ok: true, total, unchecked, perfect, worst: worst ?? [] });
  } catch (e: any) {
    console.error("article-quality error", e);
    return json({ error: e?.message || String(e) }, 500);
  }
});
