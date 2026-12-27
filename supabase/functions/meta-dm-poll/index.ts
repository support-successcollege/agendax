// deno-lint-ignore-file no-explicit-any
// Polling twin of meta-webhook, for rules whose post Meta will not tell us
// about. A collab published from another account's app never reaches our
// webhook — verified live 2026-12-27: a test comment on the yz.news collab
// (AgendaX coauthor) produced no event and no error in the panel. So for
// manual rules (poll_comments) pg_cron calls this every few minutes and we
// read the post's comments ourselves, then run the exact same match, ledger
// and button message the webhook runs. The ledger's unique comment_id is
// what keeps poll + webhook from ever messaging one comment twice.
//
// Only comments written after the rule was created are answered: a manual
// rule is usually armed on a post that already has comments, and those
// readers were either served another way or not promised anything by us.
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { adminClient, authorize, corsHeaders, json } from "../_shared/ingest.ts";
import {
  type AutomationRow,
  buildMessage,
  loadAutomationSettings,
  matchesKeywords,
  profileUrl,
  sendPrivateReply,
  sendPublicReply,
} from "../_shared/dmAutomation.ts";
import { fbPageToken } from "../_shared/social.ts";

type Network = "instagram" | "facebook";
type PolledComment = { id: string; text: string; senderId: string; createdAt: string };

const MAX_RULES = 20;
const MAX_SENDS = 20;

async function graphComments(
  network: Network,
  postId: string,
  token: string,
): Promise<PolledComment[]> {
  const fields = network === "instagram"
    ? "id,text,username,timestamp,from{id,username}"
    : "id,message,from{id,name},created_time";
  const url = `https://graph.facebook.com/v21.0/${postId}/comments` +
    `?fields=${encodeURIComponent(fields)}&limit=50&access_token=${encodeURIComponent(token)}`;
  const resp = await fetch(url);
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    throw new Error(`${resp.status} ${data?.error?.message ?? JSON.stringify(data).slice(0, 200)}`);
  }
  return ((data?.data ?? []) as any[]).map((c) => ({
    id: String(c.id ?? ""),
    text: String(c.text ?? c.message ?? ""),
    senderId: String(c.from?.id ?? c.username ?? ""),
    createdAt: String(c.timestamp ?? c.created_time ?? ""),
  })).filter((c) => c.id && c.text);
}

/**
 * Reading a post's comments: Instagram is tried with the account token the
 * public reply already uses, then with the page token — which node Meta
 * allows depends on how the app's Instagram product was set up, and only an
 * attempt tells. Facebook post ids are stored with or without the page
 * prefix, so both spellings are tried.
 */
async function fetchComments(
  network: Network,
  rule: AutomationRow,
  creds: Record<string, string>,
): Promise<PolledComment[]> {
  const postId = String(rule.post_external_id ?? "");
  const attempts: { id: string; token: string }[] = [];
  if (network === "instagram") {
    if (creds.access_token) attempts.push({ id: postId, token: creds.access_token });
    const pageToken = await fbPageToken(creds).catch(() => "");
    if (pageToken && pageToken !== creds.access_token) attempts.push({ id: postId, token: pageToken });
  } else {
    const pageToken = await fbPageToken(creds);
    attempts.push({ id: postId, token: pageToken });
    const tail = postId.split("_").pop() ?? postId;
    if (creds.page_id && !postId.includes("_")) {
      attempts.push({ id: `${creds.page_id}_${tail}`, token: pageToken });
    }
  }
  const failures: string[] = [];
  for (const attempt of attempts) {
    try {
      return await graphComments(network, attempt.id, attempt.token);
    } catch (e) {
      failures.push((e as Error).message);
    }
  }
  throw new Error(failures.join(" | ") || "no token");
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const auth = await authorize(req);
  if (auth instanceof Response) return auth;

  const supabase = adminClient();
  const summary = { rules: 0, comments: 0, matched: 0, sent: 0, duplicates: 0, errors: [] as string[] };

  const { data: ruleRows, error: ruleError } = await supabase
    .from("social_automations")
    .select("id, article_id, platform, post_external_id, keywords, message, public_reply, link_url, status, expires_at, created_at")
    .eq("status", "active")
    .eq("poll_comments", true)
    .gt("expires_at", new Date().toISOString())
    .order("created_at", { ascending: false })
    .limit(MAX_RULES);
  if (ruleError) {
    // Before migration 55 lands the column does not exist; say so plainly
    // instead of polling nothing and looking healthy.
    return json({ error: `rules: ${ruleError.message}` }, 500);
  }
  const rules = (ruleRows ?? []) as (AutomationRow & { created_at: string })[];
  summary.rules = rules.length;
  if (rules.length === 0) return json(summary);

  const { data: accountRows } = await supabase
    .from("social_accounts")
    .select("platform, credentials")
    .eq("enabled", true)
    .in("platform", ["instagram", "facebook"]);
  const accounts: Record<Network, Record<string, string> | undefined> = {
    instagram: undefined,
    facebook: undefined,
  };
  const ourIds = new Set<string>();
  for (const row of (accountRows ?? []) as any[]) {
    const creds = (row.credentials ?? {}) as Record<string, string>;
    accounts[row.platform as Network] = creds;
    for (const id of [creds.ig_user_id, creds.page_id]) if (id) ourIds.add(String(id));
  }
  if (accounts.instagram && accounts.facebook?.page_id && !accounts.instagram.page_id) {
    accounts.instagram = { ...accounts.instagram, page_id: accounts.facebook.page_id };
  }

  const titles = new Map<string, string>();
  const { data: articles } = await supabase
    .from("articles")
    .select("id, title")
    .in("id", [...new Set(rules.map((r) => r.article_id))]);
  for (const a of (articles ?? []) as any[]) titles.set(a.id, a.title);

  const settings = await loadAutomationSettings(supabase);
  const follows: Record<Network, string> = {
    instagram: await profileUrl(supabase, "instagram"),
    facebook: await profileUrl(supabase, "facebook"),
  };

  for (const rule of rules) {
    if (summary.sent >= MAX_SENDS) break;
    const network: Network = rule.platform.startsWith("facebook") ? "facebook" : "instagram";
    const creds = accounts[network];
    if (!creds || !rule.post_external_id) {
      summary.errors.push(`${rule.id}: account not connected`);
      continue;
    }

    let comments: PolledComment[];
    try {
      comments = await fetchComments(network, rule, creds);
    } catch (e) {
      // The known unknown: whether Meta lets our token read comments on a
      // media owned by another account (collab coauthor). The error lands
      // here, in the function log and the cron response, not silently.
      const message = `${network} ${rule.post_external_id}: ${(e as Error).message}`;
      console.error("meta-dm-poll read failed", message);
      summary.errors.push(message.slice(0, 300));
      continue;
    }
    summary.comments += comments.length;

    const armedAt = new Date(rule.created_at).getTime();
    for (const comment of comments) {
      if (summary.sent >= MAX_SENDS) break;
      if (ourIds.has(comment.senderId)) continue;
      const at = Date.parse(comment.createdAt);
      if (Number.isFinite(at) && at < armedAt) continue;
      if (!matchesKeywords(comment.text, rule.keywords)) continue;
      summary.matched++;

      // Same ledger claim as the webhook, before any send.
      const { error: claimError } = await supabase.from("social_automation_events").insert({
        comment_id: comment.id,
        platform: network,
        sender_id: comment.senderId,
        comment_text: comment.text.slice(0, 500),
      });
      if (claimError) {
        if (claimError.code === "23505") summary.duplicates++;
        else summary.errors.push(`ledger ${comment.id}: ${claimError.message}`);
        continue;
      }
      const finish = async (patch: Record<string, unknown>) =>
        await supabase.from("social_automation_events").update(patch).eq("comment_id", comment.id);

      const { primary, fallback } = buildMessage(
        { ...settings, dm_message_template: rule.message },
        { title: titles.get(rule.article_id) ?? "" },
        rule.link_url,
        follows[network],
      );
      try {
        try {
          await sendPrivateReply(network, creds, comment.id, primary);
        } catch (e) {
          if (!fallback) throw e;
          console.error("the button was refused, sending the text form:", (e as Error).message);
          await sendPrivateReply(network, creds, comment.id, fallback);
        }
        await finish({ matched: true, sent: true, automation_id: rule.id });
        await supabase.rpc("bump_automation", { p_id: rule.id, p_sent: true });
        summary.sent++;
        if (rule.public_reply) {
          try {
            await sendPublicReply(network, creds, comment.id, rule.public_reply);
          } catch (e) {
            console.error("public reply failed (DM is out):", (e as Error).message);
          }
        }
      } catch (e) {
        const message = (e as Error).message;
        console.error(`meta-dm-poll DM failed for ${comment.id}:`, message);
        await finish({ matched: true, sent: false, automation_id: rule.id, error: message.slice(0, 500) });
        await supabase.rpc("bump_automation", { p_id: rule.id, p_sent: false });
        summary.errors.push(`send ${comment.id}: ${message.slice(0, 200)}`);
      }
    }
  }

  console.log(`meta-dm-poll: ${JSON.stringify({ ...summary, errors: summary.errors.length })}`);
  return json(summary);
});
