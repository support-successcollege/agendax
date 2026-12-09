-- סטוריז יצאו מבוטלים וה-prerender חרג מ-CPU.
--
-- refresh_social_queue_articles החליף כתבה ישנה בפוסט (kind = 'post') ברבע שעה
-- שלפני הסלוט, והשאיר את הסטורי (+5 דקות, אותו זוג) על הכתבה המקורית. השער
-- ב-social-publish ביטל את הסטורי ("ישנה מדי") בזמן שהפוסט יצא. הפונקציה הזו
-- חיה עד עכשיו רק בבסיס הנתונים; כאן היא גם מקור האמת, ומעדכנת את הסטורי הצמוד.
--
-- agendax-social-prerender ירה שתי קריאות social-image במקביל, כל חצי שעה, על
-- הכתבה הישנה ביותר שפורסמה ב-40 הדקות האחרונות. תמונת המקור היא PNG של כ-2MB,
-- הרינדור נכשל ב-546 ולא נשמר, והפעימה הבאה ניסתה שוב. עכשיו נרנדרת תמונה אחת
-- בכל פעימה, ורק לפריט בתור שאין לו עדיין קובץ.

create or replace function public.refresh_social_queue_articles(p_window_minutes integer default 15)
returns table(queue_id uuid, old_article uuid, new_article uuid, note text)
language plpgsql
security definer
set search_path to public
as $fn$
declare
  v_max_age      numeric;
  v_row          record;
  v_pick         record;
  v_held_at      timestamptz;
  v_held_article uuid;
  v_companion    uuid;
begin
  select max_story_age_hours into v_max_age from ingest_config limit 1;
  if v_max_age is null or v_max_age <= 0 then
    v_max_age := 24;
  end if;

  for v_row in
    select q.id,
           q.article_id,
           q.scheduled_at,
           extract(epoch from (q.scheduled_at - coalesce(a.source_published_at, a.published_at))) / 3600 as age_at_slot
    from social_queue q
    left join articles a on a.id = q.article_id
    where q.status = 'queued'
      and q.kind = 'post'
      and q.scheduled_at <= now() + make_interval(mins => p_window_minutes)
      and q.scheduled_at >= now() - interval '30 minutes'
    order by q.scheduled_at
  loop
    -- A story still inside the window when its slot fires is left alone.
    if v_row.age_at_slot is not null and v_row.age_at_slot <= v_max_age then
      continue;
    end if;

    select a.id as article_id,
           (select q2.id
              from social_queue q2
             where q2.article_id = a.id
               and q2.status = 'queued'
               and q2.id <> v_row.id
             order by q2.scheduled_at
             limit 1) as held_by
      into v_pick
      from articles a
     where a.is_draft = false
       and a.published_at is not null
       and a.published_at <= now()
       and coalesce(a.category_slug, '') <> 'marketing'
       and coalesce(a.image_url, '') <> ''
       and a.image_url not like '%photo-1504711434969%'
       and coalesce(a.source_published_at, a.published_at) <= v_row.scheduled_at
       and extract(epoch from (v_row.scheduled_at - coalesce(a.source_published_at, a.published_at))) / 3600 <= v_max_age
       and not exists (
             select 1 from social_posts p
              where p.article_id = a.id
                and p.status = 'posted')
       and not exists (
             select 1 from social_queue q3
              where q3.article_id = a.id
                and q3.id <> v_row.id
                and (q3.status not in ('queued', 'cancelled')
                     or (q3.status = 'queued' and q3.scheduled_at <= v_row.scheduled_at)))
     order by a.is_breaking desc nulls last,
              coalesce(a.source_published_at, a.published_at) desc
     limit 1;

    if v_pick.article_id is null then
      queue_id := v_row.id;
      old_article := v_row.article_id;
      new_article := null;
      note := 'אין כתבה טרייה פנויה להחלפה';
      return next;
      continue;
    end if;

    -- Taking it from a later slot: that row is cancelled and its slot freed
    -- for the next auto sweep to refill. The story queued a few minutes after
    -- that row goes with it, or the same article is published twice.
    if v_pick.held_by is not null then
      select q.scheduled_at, q.article_id
        into v_held_at, v_held_article
      from social_queue q
      where q.id = v_pick.held_by;

      update social_queue
         set status = 'cancelled',
             error = 'הכתבה הועברה לסלוט מוקדם יותר כדי שתצא בעודה טרייה',
             updated_at = now()
       where status = 'queued'
         and (
           id = v_pick.held_by
           or (
             kind = 'story'
             and article_id = v_held_article
             and scheduled_at >= v_held_at
             and scheduled_at <= v_held_at + interval '10 minutes'
           )
         );
    end if;

    update social_queue
       set article_id = v_pick.article_id,
           updated_at = now()
     where id = v_row.id
        or (
          status = 'queued'
          and kind = 'story'
          and article_id = v_row.article_id
          and scheduled_at >= v_row.scheduled_at
          and scheduled_at <= v_row.scheduled_at + interval '10 minutes'
        );

    queue_id := v_row.id;
    old_article := v_row.article_id;
    new_article := v_pick.article_id;
    note := case when v_pick.held_by is not null
                 then 'נלקחה כתבה טרייה שהוזמנה לסלוט מאוחר יותר'
                 else 'הוחלפה כתבה ישנה בטרייה ביותר שטרם פורסמה' end;
    return next;
  end loop;

  -- A post already swapped by an older version of this function left its story
  -- behind. Once the story is inside the window, follow the post in front of it
  -- when that post's article is still fresh.
  for v_row in
    select q.id,
           q.article_id,
           q.scheduled_at,
           extract(epoch from (q.scheduled_at - coalesce(a.source_published_at, a.published_at))) / 3600 as age_at_slot
    from social_queue q
    left join articles a on a.id = q.article_id
    where q.status = 'queued'
      and q.kind = 'story'
      and q.scheduled_at <= now() + make_interval(mins => p_window_minutes)
      and q.scheduled_at >= now() - interval '30 minutes'
    order by q.scheduled_at
  loop
    if v_row.age_at_slot is not null and v_row.age_at_slot <= v_max_age then
      continue;
    end if;

    v_companion := null;
    select a.id
      into v_companion
    from social_queue q2
    join articles a on a.id = q2.article_id
    where q2.kind = 'post'
      and q2.status in ('queued', 'publishing', 'posted')
      and q2.scheduled_at <= v_row.scheduled_at
      and q2.scheduled_at >= v_row.scheduled_at - interval '10 minutes'
      and coalesce(a.source_published_at, a.published_at) <= v_row.scheduled_at
      and extract(epoch from (v_row.scheduled_at - coalesce(a.source_published_at, a.published_at))) / 3600 <= v_max_age
    order by q2.scheduled_at desc
    limit 1;

    if v_companion is null or v_companion = v_row.article_id then
      queue_id := v_row.id;
      old_article := v_row.article_id;
      new_article := null;
      note := 'אין פוסט טרי צמוד לסטורי';
      return next;
      continue;
    end if;

    update social_queue
       set article_id = v_companion,
           updated_at = now()
     where id = v_row.id;

    queue_id := v_row.id;
    old_article := v_row.article_id;
    new_article := v_companion;
    note := 'הסטורי עודכן לכתבה של הפוסט שלפניו';
    return next;
  end loop;
end;
$fn$;

revoke all on function public.refresh_social_queue_articles(integer) from public, anon, authenticated;
grant execute on function public.refresh_social_queue_articles(integer) to service_role;

do $$ begin perform cron.unschedule('agendax-social-prerender'); exception when others then null; end $$;
select cron.schedule(
  'agendax-social-prerender',
  '5,35 * * * *',
  $cron$
    select net.http_post(
      url := 'https://kjazrljlfreczicstymr.supabase.co/functions/v1/social-image',
      headers := jsonb_build_object(
        'Content-Type', 'application/json',
        'x-ingest-secret', (select decrypted_secret from vault.decrypted_secrets where name = 'ingest_cron_secret')
      ),
      body := jsonb_build_object('articleId', s.article_id, 'variant', s.variant),
      timeout_milliseconds := 90000
    )
    from (
      select q.article_id,
             case when q.kind = 'story' then 'story' else 'post' end as variant
      from public.social_queue q
      where q.status = 'queued'
        and q.kind in ('post', 'story')
        and q.scheduled_at between now() - interval '15 minutes' and now() + interval '3 hours'
        and not exists (
          select 1
          from storage.objects o
          where o.bucket_id = 'article-images'
            and o.name = 'social/' || q.article_id::text
              || case when q.kind = 'story' then '-story.png' else '.png' end
        )
      order by q.scheduled_at, q.kind
      limit 1
    ) s;
  $cron$
);
