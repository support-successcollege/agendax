-- Where a page view came from.
--
-- page_views stored the pathname only, so ?utm_* on a landing URL was thrown
-- away and 74% of human views in a recent fortnight had an empty referrer
-- ("direct"). Short links (/a/<code>, the `go` function) already append
-- utm_source / utm_medium, and now also short_id plus a forwarded utm_content
-- (the post id, when the publisher has one). The tracker writes those query
-- params here. Null on every row that predates this migration.
--
-- human_page_views is a view (`select *` is frozen at create time), so it is
-- replaced below to expose the new columns and to tighten the bot predicate.

alter table public.page_views
  add column if not exists utm_source text,
  add column if not exists utm_medium text,
  add column if not exists utm_campaign text,
  add column if not exists utm_content text,
  add column if not exists short_id text;

comment on column public.page_views.utm_source is
  'Landing utm_source, first touch of the browser tab. Null when the visit carried none.';
comment on column public.page_views.utm_medium is
  'Landing utm_medium, first touch of the browser tab.';
comment on column public.page_views.utm_campaign is
  'Landing utm_campaign, first touch of the browser tab.';
comment on column public.page_views.utm_content is
  'Landing utm_content. Publishers put the social post id here so a click can be tied to one post.';
comment on column public.page_views.short_id is
  'The /a/<code> short link that sent this visit, when the redirect appended short_id.';

-- Almost every historical row is null, and most direct visits stay null.
-- Partial indexes stay small and serve the channel / per-post questions.
create index if not exists idx_page_views_utm_source
  on public.page_views (utm_source, viewed_at desc)
  where utm_source is not null;

create index if not exists idx_page_views_utm_content
  on public.page_views (utm_content, viewed_at desc)
  where utm_content is not null;

create index if not exists idx_page_views_short_id
  on public.page_views (short_id, viewed_at desc)
  where short_id is not null;

-- Column order matches the view created in 046 (the table's columns then),
-- with the five new ones appended. CREATE OR REPLACE VIEW may only add
-- columns at the end.
create or replace view public.human_page_views
with (security_invoker = true) as
select
  id,
  article_id,
  viewed_at,
  user_agent,
  ip_hash,
  referrer,
  path,
  visitor_id,
  utm_source,
  utm_medium,
  utm_campaign,
  utm_content,
  short_id
from public.page_views
where user_agent is not null
  and btrim(user_agent) <> ''
  -- The original token list, plus crawlers whose UA does not contain
  -- bot/crawl/spider/preview. The client also prefixes `bot;` when
  -- navigator.webdriver or a headless brand is set, which the first
  -- alternative already rejects. A normal Chrome UA with webdriver left
  -- false is not filtered here: grouping one-hit direct visits would also
  -- drop real readers, who are most of this site's traffic.
  and user_agent !~* '(bot|crawl|spider|preview|facebookexternalhit|slurp|headless|lighthouse|python|curl|wget|httpclient|monitor|whatsapp/|meta-external|facebookcatalog|google-inspectiontool|googleother|google-read-aloud|google-safety|duplexweb-google|mediapartners-google|feedfetcher-google|apis-google|phantomjs|selenium|webdriver|slimerjs|scrapy|okhttp|libwww|java/|node-fetch|undici|axios/|postman|uptimerobot|pingdom|statuscake|site24x7|gtmetrix|ptst/|semrush|ahrefs|dataforseo|serpstat|sistrix|censys|shodan|netcraft|ia_archiver|chatgpt-user|claude-user|anthropic-ai|perplexity-user|qwantify|embedly|iframely|vkshare|trendiction|brandwatch|awario|comscore|proximic|grapeshot|turnitin|prerender|dataprovider|yeti/)'
;

comment on view public.human_page_views is
  $c$צפיות של בני אדם בלבד: page_views בלי בוטים, סורקים, תצוגות מקדימות, ודפדפנים שמזדהים כאוטומציה.$c$;

revoke all on public.human_page_views from anon, authenticated;

-- Channel line of the weekly report prefers the campaign we stored over the
-- referrer host, which in-app browsers usually omit. New key
-- attributed_posts_7d is the per-link / per-post counts. Existing keys are
-- unchanged.
create or replace function public.growth_weekly_report()
returns jsonb
language sql stable
set search_path = public, pg_temp
as $fn$
  with pv as (
    select p.*, lower(coalesce(substring(p.referrer from '^https?://([^/]+)'), '(ישיר)')) as host
    from public.human_page_views p
    where p.viewed_at > now() - interval '14 days'
  ),
  wk as (select * from pv where viewed_at > now() - interval '7 days'),
  prev as (select * from pv where viewed_at <= now() - interval '7 days'),
  pub as (
    select a.id, a.title, (h.article_id is not null) as is_hit,
           (select count(*) from wk where wk.article_id = a.id) as views
    from public.articles a
    left join public.hit_picks h on h.article_id = a.id
    where not a.is_draft and a.published_at > now() - interval '7 days'
  )
  select jsonb_build_object(
    'generated_at', now(),
    'views_7d', (select count(*) from wk),
    'readers_7d', (select count(distinct visitor_id) from wk),
    'views_prev_7d', (select count(*) from prev),
    'readers_prev_7d', (select count(distinct visitor_id) from prev),
    'sources_7d', (select coalesce(jsonb_agg(x), '[]') from (
        select case
                 when coalesce(btrim(utm_source), '') <> '' then
                   case
                     when lower(btrim(utm_source)) in ('fb', 'fb-story', 'facebook')
                       or lower(utm_source) like '%facebook%' then 'פייסבוק'
                     when lower(btrim(utm_source)) in ('ig', 'ig-story', 'instagram')
                       or lower(utm_source) like '%instagram%' then 'אינסטגרם'
                     when lower(btrim(utm_source)) in ('linkedin', 'lnkd.in')
                       or lower(utm_source) like '%linkedin%' then 'לינקדאין'
                     when lower(btrim(utm_source)) in ('x', 'twitter') then 'אקס'
                     when lower(btrim(utm_source)) = 'dm' then 'הודעות פרטיות'
                     when lower(utm_source) like '%google%' then 'גוגל'
                     else lower(btrim(utm_source))
                   end
                 when host like '%facebook%' then 'פייסבוק'
                 when host like '%instagram%' then 'אינסטגרם'
                 when host like '%linkedin%' or host = 'lnkd.in' then 'לינקדאין'
                 when host like '%google%' then 'גוגל'
                 when host like '%agendax%' then 'מתוך האתר'
                 when host = '(ישיר)' then 'ישיר'
                 else 'אחר'
               end as source,
               count(*) as views
        from wk group by 1 order by 2 desc) x),
    'attributed_posts_7d', (select coalesce(jsonb_agg(x), '[]') from (
        select short_id, utm_source, utm_medium, utm_campaign, utm_content, count(*) as views
        from wk
        where short_id is not null or coalesce(btrim(utm_source), '') <> ''
        group by 1, 2, 3, 4, 5
        order by views desc
        limit 20) x),
    'top_articles_7d', (select coalesce(jsonb_agg(x), '[]') from (
        select a.title, count(*) as views, (h.id is not null) as was_hit
        from wk join public.articles a on a.id = wk.article_id
        left join public.hit_picks h on h.article_id = a.id
        group by a.title, h.id order by views desc limit 10) x),
    'hits_7d', (select coalesce(jsonb_agg(x order by x.pick_date desc), '[]') from (
        select h.pick_date, a.title, h.score, h.status, h.scheduled_at, h.posted_at,
               (select count(*) from public.human_page_views p
                 where p.article_id = h.article_id and p.viewed_at >= coalesce(h.posted_at, h.created_at)) as views_since
        from public.hit_picks h join public.articles a on a.id = h.article_id
        where h.pick_date > current_date - 7) x),
    'avg_views_hit', (select round(avg(views), 1) from pub where is_hit),
    'avg_views_regular', (select round(avg(views), 1) from pub where not is_hit),
    'published_7d', (select count(*) from pub),
    'zero_view_articles_7d', (select count(*) from pub where views = 0),
    'newsletter_subscribers', (select count(*) from public.newsletter_subscribers),
    'social_posts_7d', (select coalesce(jsonb_object_agg(platform, n), '{}') from (
        select platform, count(*) as n from public.social_posts
        where status = 'posted' and created_at > now() - interval '7 days' group by 1) x),
    'social_failed_7d', (select count(*) from public.social_posts where status = 'failed' and created_at > now() - interval '7 days'),
    'dm_sent_7d', (select count(*) from public.social_automation_events where sent and created_at > now() - interval '7 days')
  );
$fn$;
