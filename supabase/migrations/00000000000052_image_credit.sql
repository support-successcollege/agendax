-- Image credit: every lead image we did not make ourselves names where it
-- came from, and the article page shows that under the photo.
--
-- The pipeline prefers the source's own photo (mirrored into our bucket under
-- ingest/src-*) and only then generates one. Until now nothing recorded whose
-- photo it was, and nothing was shown to the reader.
--
--   null   → the image is ours (generated or designed in-house): no credit line.
--   'x.com' → shown as "מקור התמונה: x.com".
--
-- The pipeline fills it with the site the photo was taken from; an editor can
-- overwrite it with a photographer or an agency in the article form.

alter table public.articles
  add column if not exists image_credit text;

comment on column public.articles.image_credit is
  'Who the lead image belongs to when it is not ours (site, photographer or agency). Null = our own image. Shown under the photo on the article page.';

-- Backfill: every mirrored image gets the site it was taken from. The path
-- prefix is the only reliable marker of a mirrored image, and source_url is
-- set on all of them.
update public.articles
   set image_credit = regexp_replace(
         lower(substring(source_url from '^https?://([^/:?#]+)')),
         '^www\.', '')
 where image_credit is null
   and image_url like '%/ingest/src-%'
   and source_url ~ '^https?://[^/:?#]+';
