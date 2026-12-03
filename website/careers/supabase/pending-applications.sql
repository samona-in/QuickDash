-- ============================================================================
-- SAMONA Careers — pending applications (pending-before-payment flow)
-- ============================================================================
-- Run this in the Supabase SQL Editor for the careers project. It is
-- idempotent and safe to re-run.
--
-- Why: previously the application row was only created after Razorpay
-- verification. If that insert failed, a captured payment had no matching
-- application and the applicant's details were lost (they only lived in the
-- browser). Now the row is created as `payment_status = 'pending'` together
-- with the uploaded resume BEFORE checkout, and `verify-payment` flips it to
-- `paid`. A captured payment can therefore always be reconciled.
--
-- Security: anon still cannot read or write application rows. The
-- `careers_create_application`, `careers_pending_application` and
-- `careers_complete_payment` functions are SECURITY DEFINER and granted to
-- `service_role` only; they are called by the Edge Functions.
-- ============================================================================

-- ── Columns used by the pending flow ───────────────────────────────────────
alter table public.career_applications
  add column if not exists checkout_token      text,
  add column if not exists payment_verified_at timestamptz;

-- One row per Razorpay payment, so a retried request cannot duplicate.
create unique index if not exists career_applications_payment_unique
  on public.career_applications (razorpay_payment_id)
  where razorpay_payment_id is not null;

-- At most one unfinished application per email + role; retries reuse it.
create unique index if not exists career_applications_pending_unique
  on public.career_applications (lower(email), position_slug)
  where payment_status = 'pending';

-- ── Duplicate check now only counts completed applications ─────────────────
-- A pending row (abandoned checkout, failed verification) must not block the
-- applicant from trying again.
create or replace function public.careers_application_exists(
  p_email text,
  p_slug text
)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.career_applications
    where lower(email) = lower(trim(p_email))
      and position_slug = p_slug
      and payment_status = 'paid'
  );
$$;

revoke all on function public.careers_application_exists(text, text) from public;
grant execute on function public.careers_application_exists(text, text)
  to anon, authenticated, service_role;

-- ── Create (or refresh) a pending application ──────────────────────────────
-- Returns the row id, the checkout token the client must present to
-- create-order and verify-payment, and the human-readable reference.
-- Regenerates the token on every call so an old browser tab cannot reuse it.
create or replace function public.careers_create_application(
  p_checkout_token text,
  p_full_name text,
  p_email text,
  p_phone text,
  p_position_slug text,
  p_position_title text,
  p_college text,
  p_current_year text,
  p_skills text,
  p_linkedin text,
  p_portfolio text,
  p_cover_letter text,
  p_resume_path text,
  p_resume_filename text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_id      uuid;
  v_ref     text;
  v_email   text := lower(trim(p_email));
begin
  if exists (
    select 1
    from public.career_applications
    where lower(email) = v_email
      and position_slug = p_position_slug
      and payment_status = 'paid'
  ) then
    return jsonb_build_object('error', 'duplicate');
  end if;

  select id, reference
    into v_id, v_ref
    from public.career_applications
   where lower(email) = v_email
     and position_slug = p_position_slug
     and payment_status = 'pending'
   order by created_at desc
   limit 1
   for update;

  if v_id is null then
    v_ref := 'SAM-' || to_char(now(), 'YYYY') || '-' ||
      upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10));

    insert into public.career_applications (
      reference, full_name, email, phone, position_slug, position_title,
      college, current_year, skills, linkedin_url, portfolio_url, cover_letter,
      resume_path, resume_filename, status, payment_status, checkout_token
    ) values (
      v_ref, p_full_name, v_email, p_phone, p_position_slug, p_position_title,
      p_college, p_current_year, p_skills, nullif(p_linkedin, ''),
      nullif(p_portfolio, ''), nullif(p_cover_letter, ''),
      p_resume_path, p_resume_filename, 'new', 'pending', p_checkout_token
    )
    returning id into v_id;
  else
    update public.career_applications
       set full_name       = p_full_name,
           email           = v_email,
           phone           = p_phone,
           position_title  = p_position_title,
           college         = p_college,
           current_year    = p_current_year,
           skills          = p_skills,
           linkedin_url    = nullif(p_linkedin, ''),
           portfolio_url   = nullif(p_portfolio, ''),
           cover_letter    = nullif(p_cover_letter, ''),
           resume_path     = p_resume_path,
           resume_filename = p_resume_filename,
           checkout_token  = p_checkout_token
     where id = v_id;
  end if;

  return jsonb_build_object(
    'application_id', v_id,
    'checkout_token', p_checkout_token,
    'reference', v_ref
  );
end;
$$;

revoke all on function public.careers_create_application(
  text, text, text, text, text, text, text, text, text, text, text, text, text, text
) from public;
grant execute on function public.careers_create_application(
  text, text, text, text, text, text, text, text, text, text, text, text, text, text
) to service_role;

-- ── Look up a pending application by id + token ────────────────────────────
create or replace function public.careers_pending_application(
  p_id uuid,
  p_token text
)
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select jsonb_build_object(
    'application_id', id,
    'reference', reference,
    'position_slug', position_slug,
    'payment_status', payment_status
  )
  from public.career_applications
  where id = p_id
    and checkout_token = p_token
    and payment_status = 'pending';
$$;

revoke all on function public.careers_pending_application(uuid, text) from public;
grant execute on function public.careers_pending_application(uuid, text)
  to service_role;

-- ── Finalise a verified payment ────────────────────────────────────────────
-- Idempotent: a retried verify-payment for the same payment id returns `ok`
-- with the existing reference. `result` is one of:
--   ok | duplicate | not_found | already_paid | payment_reused
create or replace function public.careers_complete_payment(
  p_id uuid,
  p_token text,
  p_payment_id text,
  p_order_id text,
  p_amount integer,
  p_currency text
)
returns table (result text, reference text)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_row public.career_applications%rowtype;
begin
  select *
    into v_row
    from public.career_applications
   where id = p_id
     and checkout_token = p_token
   for update;

  if not found then
    return query select 'not_found'::text, null::text;
    return;
  end if;

  if v_row.payment_status = 'paid' then
    if v_row.razorpay_payment_id = p_payment_id then
      return query select 'ok'::text, v_row.reference;
    else
      return query select 'already_paid'::text, v_row.reference;
    end if;
    return;
  end if;

  if exists (
    select 1 from public.career_applications
    where razorpay_payment_id = p_payment_id and id <> p_id
  ) then
    return query select 'payment_reused'::text, null::text;
    return;
  end if;

  if exists (
    select 1 from public.career_applications
    where lower(email) = lower(v_row.email)
      and position_slug = v_row.position_slug
      and payment_status = 'paid'
      and id <> p_id
  ) then
    return query select 'duplicate'::text, null::text;
    return;
  end if;

  update public.career_applications
     set payment_status      = 'paid',
         payment_amount      = p_amount,
         payment_currency    = p_currency,
         razorpay_order_id   = p_order_id,
         razorpay_payment_id = p_payment_id,
         paid_at             = now(),
         payment_verified_at = now()
   where id = p_id;

  return query select 'ok'::text, v_row.reference;
end;
$$;

revoke all on function public.careers_complete_payment(
  uuid, text, text, text, integer, text
) from public;
grant execute on function public.careers_complete_payment(
  uuid, text, text, text, integer, text
) to service_role;
