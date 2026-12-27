-- Polling for manual comment-to-DM rules.
--
-- The webhook only hears about posts our own accounts published. A collab
-- uploaded from another account's app (AgendaX as coauthor) sends us no
-- delivery at all — verified live 2026-12-27 on the yz.news collab: a test
-- keyword comment produced no event and no error. Manual rules therefore
-- carry poll_comments, and pg_cron asks the meta-dm-poll Edge Function to
-- read those posts' comments itself every 3 minutes. Panel-published rules
-- keep the instant webhook and are not polled, so Graph API volume stays at
-- a handful of manual posts, not every live rule.

alter table public.social_automations
  add column if not exists poll_comments boolean not null default false;

comment on column public.social_automations.poll_comments is
  'כלל ידני לפוסט חיצוני: התגובות נקראות ב-polling כי מטא לא שולחת webhook על פוסט של חשבון אחר';

-- The manual rule that already exists (the הייטק collab, armed by hand
-- before this column) starts polling as soon as this migration lands.
update public.social_automations
   set poll_comments = true
 where platform = 'instagram'
   and post_external_id = '17922060720509319';

do $$ begin perform cron.unschedule('agendax-dm-poll'); exception when others then null; end $$;
select cron.schedule(
  'agendax-dm-poll',
  '*/3 * * * *',
  $cron$
    select net.http_post(
      url := 'https://kjazrljlfreczicstymr.supabase.co/functions/v1/meta-dm-poll',
      headers := jsonb_build_object(
        'Content-Type', 'application/json',
        'x-ingest-secret', (select decrypted_secret from vault.decrypted_secrets where name = 'ingest_cron_secret')
      ),
      body := '{"auto": true}'::jsonb,
      timeout_milliseconds := 120000
    );
  $cron$
);
