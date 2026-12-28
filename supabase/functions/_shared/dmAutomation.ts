// deno-lint-ignore-file no-explicit-any
// Comment-to-DM on Meta: the post asks readers to comment one word, and
// whoever does gets the article's link in a private message.
//
// Meta has no API for the automation rules its own Instagram app offers, so
// the rule lives in our database (social_automations) and the sending is ours:
// meta-webhook receives the comment, matches it here, and replies privately.
//
// Two platform facts shape everything below:
//   * a private reply is allowed once per comment and only within 7 days of
//     it, addressed by the comment's id rather than by the person — so nobody
//     who did not comment can be messaged, by construction;
//   * the comment payload names the media it is on, so a rule is bound to one
//     published post. Two articles may therefore ask for the same word.
import { callModelWithFallback, toolArgs } from "./ingest.ts";
import { fbPageToken } from "./social.ts";

export type AutomationPlatform = "instagram" | "facebook" | "instagram_story" | "facebook_story";

export type AutomationRow = {
  id: string;
  article_id: string;
  platform: AutomationPlatform;
  post_external_id: string | null;
  keywords: string[];
  message: string;
  public_reply: string;
  link_url: string;
  status: string;
  expires_at: string;
};

export type AutomationSettings = {
  dm_automation: boolean;
  dm_public_reply: boolean;
  dm_window_days: number;
  dm_message_template: string;
  /** text = the link on the last line; button = a labelled control. */
  dm_message_format: "text" | "button";
  dm_button_label: string;
  /** The line inviting the reader to follow. Empty = no invitation. */
  dm_follow_invite: string;
  dm_follow_button_label: string;
  /**
   * Where the third button sends a reader who wants more than one article:
   * the newsletter / WhatsApp signup. Empty = no button. A DM reader already
   * raised a hand once; this is the cheapest moment to keep them.
   */
  dm_join_url: string;
  dm_join_button_label: string;
};

/** What Meta's send API accepts as a message: plain words, or a template. */
export type MessageBody = { text: string } | { attachment: Record<string, unknown> };

const DEFAULT_TEMPLATE =
  "היי! הנה הכתבה המלאה 📩\n\n{title}\n{link}";

export async function loadAutomationSettings(supabase: any): Promise<AutomationSettings> {
  // "*" rather than a column list: a column this code knows about but the
  // database does not yet must not turn the whole automation off.
  const { data } = await supabase
    .from("social_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();
  return {
    dm_automation: data?.dm_automation ?? false,
    dm_public_reply: data?.dm_public_reply ?? true,
    dm_window_days: Number(data?.dm_window_days) || 7,
    dm_message_template: String(data?.dm_message_template || "").trim() || DEFAULT_TEMPLATE,
    dm_message_format: data?.dm_message_format === "button" ? "button" : "text",
    dm_button_label: String(data?.dm_button_label || "").trim() || "לכתבה המלאה",
    // No fallback text here: blank is a choice, not a missing value.
    dm_follow_invite: String(data?.dm_follow_invite ?? "").trim(),
    dm_follow_button_label: String(data?.dm_follow_button_label || "").trim() || "עקבו אחרינו",
    dm_join_url: String(data?.dm_join_url ?? "").trim(),
    dm_join_button_label: String(data?.dm_join_button_label || "").trim() || "לניוזלטר היומי",
  };
}

// ---------------------------------------------------------------- matching

/**
 * The comparable form of a word: no niqqud, no punctuation, no emoji, one
 * space between words, lower case. A reader types "גוגל!!" or "Google?" or
 * " גוגל " and all three must hit the same rule.
 */
export function normalizeWord(text: string): string {
  return text
    .normalize("NFKC")
    .replace(/[֑-ׇ]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/**
 * Whether a comment asks for the article. A single token has to match exactly
 * — otherwise "אין לי גוגל פליי" would trigger on a rule for "גוגל" — and a
 * longer keyword is also accepted inside a sentence, because people write
 * "רוצה את הכתבה על גוגל".
 */
export function matchesKeywords(comment: string, keywords: string[]): string | null {
  const text = normalizeWord(comment);
  if (!text) return null;
  const tokens = text.split(" ");
  for (const raw of keywords) {
    const key = normalizeWord(raw);
    if (!key) continue;
    if (tokens.includes(key)) return raw;
    if (key.length >= 4 && text.includes(key)) return raw;
  }
  return null;
}

/** The line the post itself carries. Appended in code so it is always exact. */
export const ctaLine = (keyword: string) =>
  `💬 רוצים את הכתבה המלאה? הגיבו "${keyword}" ואשלח לכם אותה בפרטי.`;

/**
 * Puts the "comment X" line into a post. Above the hashtag line when there is
 * one, because a call to action under the hashtags is read by nobody.
 */
export function withCtaLine(text: string, cta: string): string {
  const lines = text.split("\n");
  while (lines.length && lines[lines.length - 1].trim() === "") lines.pop();
  const last = lines[lines.length - 1]?.trim() ?? "";
  if (last.startsWith("#")) lines.splice(lines.length - 1, 0, "", cta, "");
  else lines.push("", cta);
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

/**
 * The private reply: the words, then the link on the last line.
 *
 * One message, because Meta allows exactly one per comment and nothing more:
 * a reply addressed to the comment is permitted under standard access, while a
 * message addressed to the person needs advanced access unless that person has
 * a role in the app — which no reader does. So everything the reader gets has
 * to fit here.
 *
 * The link is the short ASCII one for a reason. Messenger and Instagram stop
 * detecting an address at the first non-Latin character, and every article is
 * published at its Hebrew headline; /a/<code> survives that, inside a message
 * as well as alone.
 */
/**
 * Where the site says its own Instagram and Facebook accounts are, which is
 * also what the footer and the floating rail point at — one place to change.
 */
export async function profileUrl(supabase: any, network: "instagram" | "facebook"): Promise<string> {
  const { data } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", "social_links")
    .maybeSingle();
  const entry = (data?.value as Record<string, { url?: string }> | null)?.[network];
  const url = String(entry?.url ?? "").trim();
  return /^https?:\/\//i.test(url) ? url : "";
}

/**
 * The reply as Meta's API wants it, in whichever of the two forms is chosen,
 * plus the text form to fall back on.
 *
 * A button is the better read — the article sits behind a labelled control and
 * nothing depends on Meta recognising a link — but it is the less-travelled
 * path on Instagram, so a refusal must not cost the reader their answer.
 */
export function buildMessage(
  settings: AutomationSettings,
  article: { title: string },
  link: string,
  follow = "",
): { primary: MessageBody; fallback: MessageBody | null } {
  // The invitation to follow goes above the address, never below it: the link
  // has to be the last line for Messenger and Instagram to take all of it.
  const invite = settings.dm_follow_invite;
  const withInvite = (words: string) => (invite ? `${words}\n\n${invite}` : words);

  const text = renderMessage(withInvite(renderMessage(settings.dm_message_template, article, "")), article, link);
  if (settings.dm_message_format !== "button") return { primary: { text }, fallback: null };

  // The words without the address: the buttons carry it. Instagram caps the
  // template's text at 640 characters, and Meta allows three buttons.
  const words = withInvite(renderMessage(settings.dm_message_template, article, "")).trim().slice(0, 640);
  const buttons: Record<string, string>[] = [
    { type: "web_url", url: link, title: settings.dm_button_label.slice(0, 20) },
  ];
  if (follow) {
    buttons.push({ type: "web_url", url: follow, title: settings.dm_follow_button_label.slice(0, 20) });
  }
  if (settings.dm_join_url && buttons.length < 3) {
    buttons.push({ type: "web_url", url: settings.dm_join_url, title: settings.dm_join_button_label.slice(0, 20) });
  }
  return {
    primary: {
      attachment: {
        type: "template",
        payload: { template_type: "button", text: words || article.title, buttons },
      },
    },
    fallback: { text },
  };
}

export function renderMessage(template: string, article: { title: string }, link: string): string {
  const body = template
    .replaceAll("{title}", article.title)
    .replaceAll("{link}", "")
    // The placeholder usually sits on its own line; taking it out must not
    // leave a hole in the middle of the message.
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  const words = body || article.title;
  return link ? `${words}\n\n${link}` : words;
}

// ---------------------------------------------------------------- keywords

const GENERIC = new Set([
  "כתבה",
  "חדשות",
  "מידע",
  "לינק",
  "קישור",
  "עוד",
  "כן",
  "מעניין",
  "ai",
  "טכנולוגיה",
]);

/**
 * The word the post will ask for: the article's subject, as a reader would
 * shout it — one word, no spaces, recognisable at a glance in a feed.
 *
 * Reused across platforms for the same article, so the Instagram post and the
 * Facebook post ask for the same thing.
 */
export async function deriveKeyword(article: { title: string; excerpt: string; category: string }): Promise<{
  keyword: string;
  aliases: string[];
}> {
  const prompt = `בחר מילת קוד אחת שקוראים יגיבו בה כדי לקבל את הכתבה בפרטי.

כללים:
- מילה אחת בלבד, בלי רווחים, 2-12 תווים.
- הנושא המזוהה ביותר בכתבה: שם חברה, מוצר, אדם או מניה (גוגל, אנבידיה, אפל, ביטקוין, טסלה).
- בעברית, כפי שישראלי היה מקליד אותה.
- לא מילה כללית כמו "כתבה", "חדשות", "מידע", "לינק", "AI".
- aliases: איך עוד אותה מילה נכתבת — אנגלית, כתיב חלופי, בלי רווח. 1-4 פריטים.

כותרת: ${article.title}
תקציר: ${article.excerpt}
קטגוריה: ${article.category}`;

  const data = await callModelWithFallback({
    messages: [{ role: "user", content: prompt }],
    tools: [
      {
        type: "function",
        function: {
          name: "pick_keyword",
          description: "מחזיר את מילת הקוד לתגובה",
          parameters: {
            type: "object",
            properties: {
              keyword: { type: "string", description: "מילה אחת בעברית, בלי רווחים" },
              aliases: { type: "array", items: { type: "string" }, description: "כתיבים חלופיים" },
            },
            required: ["keyword", "aliases"],
            additionalProperties: false,
          },
        },
      },
    ],
    tool_choice: { type: "function", function: { name: "pick_keyword" } },
  });

  const args = toolArgs(data as any) as { keyword?: string; aliases?: unknown };
  // A keyword with a space in it cannot be "comment this word", and a generic
  // one would collide with every other post's rule in the reader's head.
  const keyword = String(args.keyword ?? "").trim().split(/\s+/)[0].replace(/[^\p{L}\p{N}]/gu, "");
  if (!keyword || keyword.length < 2 || keyword.length > 14 || GENERIC.has(normalizeWord(keyword))) {
    throw new Error(`המודל לא החזיר מילת קוד שימושית (${keyword || "ריק"})`);
  }
  const aliases = Array.isArray(args.aliases)
    ? args.aliases
      .map((a) => String(a).trim().replace(/[^\p{L}\p{N}]/gu, ""))
      .filter((a) => a.length >= 2 && a.length <= 20 && normalizeWord(a) !== normalizeWord(keyword))
      .slice(0, 4)
    : [];
  return { keyword, aliases };
}

// ------------------------------------------------------------------ arming

/**
 * Records the rule for a post that is now live. Upsert on (platform,
 * post_external_id): re-publishing the same article to the same network
 * replaces its rule instead of leaving two that answer the same comments.
 */
export async function armAutomation(
  supabase: any,
  rule: {
    articleId: string;
    platform: AutomationPlatform;
    postExternalId: string;
    keywords: string[];
    link: string;
    settings: AutomationSettings;
  },
): Promise<void> {
  const expires = new Date(Date.now() + rule.settings.dm_window_days * 86_400_000).toISOString();
  const { error } = await supabase.from("social_automations").upsert(
    {
      article_id: rule.articleId,
      platform: rule.platform,
      post_external_id: rule.postExternalId,
      keywords: rule.keywords,
      message: rule.settings.dm_message_template,
      public_reply: rule.settings.dm_public_reply ? "שלחתי לך את הכתבה בפרטי 📩" : "",
      link_url: rule.link,
      status: "active",
      expires_at: expires,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "platform,post_external_id" },
  );
  if (error) throw new Error(`שמירת האוטומציה נכשלה: ${error.message}`);
}

/**
 * The keyword to use for an article, and the line to add to the post — or null
 * when the feature is off or the model could not produce a usable word (in
 * which case the post goes out as it always did, without a promise we cannot
 * keep).
 */
export async function planAutomation(
  supabase: any,
  article: { id: string; title: string; excerpt: string; category: string },
  settings: AutomationSettings,
  opts: { reuseOnly?: boolean } = {},
): Promise<{ keywords: string[]; cta: string } | null> {
  if (!settings.dm_automation) return null;

  // An earlier platform already chose a word for this article: both posts ask
  // for the same one.
  const { data: existing } = await supabase
    .from("social_automations")
    .select("keywords")
    .eq("article_id", article.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  const reused: string[] = Array.isArray(existing?.keywords) ? existing.keywords : [];
  if (reused.length > 0) return { keywords: reused, cta: ctaLine(reused[0]) };
  // A story carries a rendered image, so it cannot ask for a word of its own:
  // it only listens for the word its article's post already asked for.
  if (opts.reuseOnly) return null;

  try {
    const { keyword, aliases } = await deriveKeyword(article);
    return { keywords: [keyword, ...aliases], cta: ctaLine(keyword) };
  } catch (e) {
    console.error("DM automation: no keyword, posting without the CTA:", (e as Error).message);
    return null;
  }
}

// ------------------------------------------------------------------ replies

/**
 * The private reply. Addressed to the comment, which is how Meta scopes it:
 * only the person who wrote that comment can receive it, once, inside the
 * seven-day window.
 */
export async function sendPrivateReply(
  platform: "instagram" | "facebook",
  creds: Record<string, string>,
  commentId: string,
  message: MessageBody,
): Promise<{ messageId: string; recipientId: string }> {
  return await send(platform, creds, { comment_id: commentId }, message, "private reply");
}

/**
 * Instagram messaging is documented on two different nodes — the Instagram
 * account and the page it is connected to — and which one an app may use
 * depends on how its Instagram product was set up. The page is tried first
 * because that is the one this app is entitled to; the other follows, because
 * the refusal is the same opaque "(#3) does not have the capability" either
 * way and only an attempt tells them apart.
 */
async function send(
  platform: "instagram" | "facebook",
  creds: Record<string, string>,
  recipient: Record<string, string>,
  message: MessageBody,
  what: string,
): Promise<{ messageId: string; recipientId: string }> {
  const token = await fbPageToken(creds);
  const nodes = (platform === "instagram" ? [creds.page_id, creds.ig_user_id] : [creds.page_id])
    .filter(Boolean);
  if (nodes.length === 0) throw new Error(`חסר מזהה חשבון ל${platform}`);

  const failures: string[] = [];
  for (const id of nodes) {
    const resp = await fetch(`https://graph.facebook.com/v21.0/${id}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        recipient,
        message,
        ...(platform === "facebook" ? { messaging_type: "RESPONSE" } : {}),
        access_token: token,
      }),
    });
    const data = await resp.json().catch(() => ({}));
    if (resp.ok) {
      return {
        messageId: String(data?.message_id ?? data?.id ?? ""),
        // Only the send's own answer carries the person's id in the form the
        // messaging API accepts; the id on the comment is a different scope.
        recipientId: String(data?.recipient_id ?? ""),
      };
    }
    failures.push(`${id}: ${resp.status} ${data?.error?.message ?? JSON.stringify(data).slice(0, 150)}`);
  }
  throw new Error(`${what} — ${failures.join(" | ")}`);
}

/**
 * A DM to someone who messaged us (an Instagram story reply arrives as a
 * message, not as a comment, so it is answered on the open conversation).
 */
export async function sendDirectMessage(
  platform: "instagram" | "facebook",
  creds: Record<string, string>,
  recipientId: string,
  message: MessageBody,
): Promise<string> {
  const { messageId } = await send(platform, creds, { id: recipientId }, message, "direct message");
  return messageId;
}

/**
 * The public answer under the comment. Not essential to the reader who gets
 * the DM — it is for the next reader, who sees that commenting works. A
 * failure here never fails the private reply.
 */
export async function sendPublicReply(
  platform: "instagram" | "facebook",
  creds: Record<string, string>,
  commentId: string,
  text: string,
): Promise<void> {
  const token = platform === "facebook" ? await fbPageToken(creds) : creds.access_token;
  const edge = platform === "instagram" ? "replies" : "comments";
  const resp = await fetch(`https://graph.facebook.com/v21.0/${commentId}/${edge}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: text, access_token: token }),
  });
  if (!resp.ok) {
    const data = await resp.json().catch(() => ({}));
    throw new Error(`public reply ${resp.status}: ${data?.error?.message ?? JSON.stringify(data).slice(0, 150)}`);
  }
}

/**
 * Handle one Instagram comment found by polling (meta-dm-poll), mirroring the
 * meta-webhook comment path: match the rule bound to the post, claim the
 * comment in the events ledger (dedup), send the private reply, log it, and
 * optionally post the public reply. Returns "sent" | "already" | "no_rule"
 * | "disabled" | "own" | "failed".
 */
export async function handleCommentAutomation(
  supabase: any,
  input: {
    platform: string;
    commentId: string;
    text: string;
    senderId: string;
    senderUsername: string | null;
    mediaId: string;
    isOwn: boolean;
  },
): Promise<string> {
  if (input.isOwn) return "own";
  const settings = await loadAutomationSettings(supabase);
  if (!settings.dm_automation) return "disabled";
  const { data: rules } = await supabase
    .from("social_automations")
    .select("*")
    .eq("platform", "instagram")
    .eq("status", "active")
    .eq("post_external_id", input.mediaId);
  const rule = (rules ?? []).find((r: AutomationRow) => matchesKeywords(input.text, r.keywords));
  if (!rule) return "no_rule";
  const { error: claimError } = await supabase.from("social_automation_events").insert({
    event_id: input.commentId,
    platform: "instagram",
    automation_id: rule.id,
    sender_id: input.senderId || null,
    sender_username: input.senderUsername,
    comment_text: input.text,
    status: "processing",
  });
  if (claimError) return "already";
  const { data: accountRows } = await supabase
    .from("social_accounts")
    .select("platform, external_id, credentials");
  const accounts: Record<string, { external_id: string; credentials: any }> = {};
  for (const a of accountRows ?? []) accounts[a.platform] = a;
  const titles: Record<string, string> = {};
  if (rule.article_id) {
    const { data: article } = await supabase
      .from("articles")
      .select("id, title")
      .eq("id", rule.article_id)
      .maybeSingle();
    if (article) titles[article.id] = article.title;
  }
  const message = buildMessage(rule, settings, input.senderUsername, titles);
  const button = rule.link_url
    ? { label: "לכתבה המלאה", url: rule.link_url }
    : rule.article_id
    ? { label: "לכתבה המלאה", url: articleLink(rule.article_id) }
    : undefined;
  const res = await sendPrivateReply({
    network: "instagram",
    commentId: input.commentId,
    recipientId: input.senderId,
    message,
    button,
    accounts,
  });
  await supabase
    .from("social_automation_events")
    .update({ status: res.ok ? "sent" : "failed", error: res.error ?? null })
    .eq("event_id", input.commentId);
  await logAutomation(supabase, {
    automation_id: rule.id,
    platform: "instagram",
    sender_id: input.senderId || null,
    sender_username: input.senderUsername,
    comment_id: input.commentId,
    comment_text: input.text,
    status: res.ok ? "sent" : "failed",
    error: res.error ?? null,
  });
  if (res.ok && settings.dm_public_reply && rule.public_reply) {
    await sendPublicReply({
      network: "instagram",
      commentId: input.commentId,
      message: renderMessage(rule.public_reply, input.senderUsername, titles[rule.article_id] ?? ""),
      accounts,
    });
  }
  const followup = (rule as any).followup_message as string | undefined;
  if (res.ok && followup && input.senderId) {
    await sendDirectMessage({
      network: "instagram",
      recipientId: input.senderId,
      message: renderMessage(followup, input.senderUsername, titles[rule.article_id] ?? "") +
        `\n${profileUrl("instagram", accounts)}`,
      accounts,
    });
  }
  return res.ok ? "sent" : "failed";
}
