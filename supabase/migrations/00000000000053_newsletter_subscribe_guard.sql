-- subscribe_newsletter is the public signup RPC the site already calls.
-- Two holes in the original function:
--   1. Any non-empty string was stored as an email. The form checks the
--      shape, but the RPC is anonymous, so a direct call skipped the check.
--   2. The email is unique. After unsubscribe (is_active = false) a reader
--      who signs up again hit that constraint and stayed inactive, even
--      though the unsubscribe page says they can rejoin.
--
-- Same signature, same return. An address that is already active still
-- raises 23505, which the form treats as "already on the list" and does
-- not notify again. An inactive row is turned back on and its id returned.
--
-- Apply this migration separately from the site deploy. Until it is applied
-- the form still works: new addresses insert, duplicates show the existing
-- "already registered" state, and email shape is checked in the browser.

create or replace function public.subscribe_newsletter(
  p_email text,
  p_full_name text,
  p_phone text,
  p_interest_category text
)
returns uuid
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  new_id uuid;
  existing_id uuid;
  existing_active boolean;
  clean_email text;
begin
  clean_email := lower(trim(coalesce(p_email, '')));
  if clean_email = ''
     or length(clean_email) > 255
     or clean_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then
    raise exception 'invalid email';
  end if;

  select id, is_active
    into existing_id, existing_active
  from public.newsletter_subscribers
  where email = clean_email;

  if existing_id is not null then
    if existing_active then
      raise exception 'duplicate email' using errcode = '23505';
    end if;

    update public.newsletter_subscribers
       set is_active = true,
           full_name = case
             when coalesce(trim(p_full_name), '') <> '' then left(trim(p_full_name), 200)
             else full_name
           end,
           phone = coalesce(nullif(left(coalesce(p_phone, ''), 50), ''), phone),
           interest_category = left(
             coalesce(nullif(trim(p_interest_category), ''), interest_category, 'כללי'),
             100
           )
     where id = existing_id;

    return existing_id;
  end if;

  insert into public.newsletter_subscribers(email, full_name, phone, interest_category)
  values (
    clean_email,
    left(coalesce(p_full_name, ''), 200),
    nullif(left(coalesce(p_phone, ''), 50), ''),
    left(coalesce(nullif(trim(p_interest_category), ''), 'כללי'), 100)
  )
  returning id into new_id;

  return new_id;
end;
$function$;
