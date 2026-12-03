-- ============================================================================
-- SAMONA Careers — Supabase setup
-- ============================================================================
-- Run this once in the Supabase SQL Editor for the project used by
-- careers.samona.in. It is idempotent: re-running it is safe, including on a
-- project that already has the original (pre-payment) schema.
--
-- Security model
--   The careers site is fully static and talks to Supabase from the applicant's
--   browser with the PUBLIC anon key. The anon role can:
--     • read the payment config (fee + public Razorpay key id)
--     • ask "has this email applied to this role?" (yes/no only)
--     • UPLOAD one PDF into the private `careers-resumes` bucket (never read)
--   It CANNOT insert, read, update or delete an application. Application rows
--   are written only by the Edge Functions with the service role:
--   `create-application` saves a `pending` row before checkout and
--   `verify-payment` marks it `paid` after the Razorpay signature is verified.
--
-- Run this file AND supabase/pending-applications.sql (the pending flow) when
-- setting up a fresh project.
--
-- After running this:
--   1. Copy the Project URL and the `anon` public key into the site's build
--      environment (see .env.example).
--   2. Deploy the Edge Functions in supabase/functions/ and set their secrets
--      (RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, APPLICATION_FEE_PAISE).
--   3. Keep the Razorpay secret and the `service_role` key out of this project
--      entirely — they live only in Supabase function secrets.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ── Applications table ─────────────────────────────────────────────────────
create table if not exists public.career_applications (
  id              uuid primary key default gen_random_uuid(),
  reference       text not null unique,
  full_name       text not null,
  email           text not null,
  phone           text not null,
  position_slug   text not null,
  position_title  text not null,
  college         text not null,
  current_year    text not null,
  skills          text not null,
  linkedin_url    text,
  portfolio_url   text,
  cover_letter    text,
  resume_path     text not null,
  resume_filename text not null,
  status          text not null default 'new'
                  check (status in ('new', 'reviewing', 'interview', 'offer', 'rejected', 'archived')),
  notes           text,
  payment_status     text not null default 'pending',
  payment_amount     integer,
  payment_currency   text not null default 'INR',
  razorpay_order_id  text,
  razorpay_payment_id text,
  paid_at            timestamptz,
  created_at      timestamptz not null default now(),

  constraint career_applications_email_len   check (char_length(email) <= 254),
  constraint career_applications_name_len    check (char_length(full_name) between 2 and 100),
  constraint career_applications_phone_len   check (char_length(phone) <= 32),
  constraint career_applications_skills_len  check (char_length(skills) <= 600),
  constraint career_applications_letter_len  check (cover_letter is null or char_length(cover_letter) <= 3000),
  constraint career_applications_resume_len  check (char_length(resume_path) <= 400),
  constraint career_applications_payment_status_check
    check (payment_status in ('pending', 'paid', 'failed'))
);

-- Upgrade path for projects created before payments were added.
alter table public.career_applications
  add column if not exists payment_status text not null default 'pending',
  add column if not exists payment_amount integer,
  add column if not exists payment_currency text not null default 'INR',
  add column if not exists razorpay_order_id text,
  add column if not exists razorpay_payment_id text,
  add column if not exists paid_at timestamptz;

do $$
begin
  alter table public.career_applications
    add constraint career_applications_payment_status_check
    check (payment_status in ('pending', 'paid', 'failed'));
exception
  when duplicate_object then null;
end $$;

comment on table public.career_applications is
  'Paid internship applications submitted from careers.samona.in. Rows are created by the verify-payment Edge Function; resume PDFs live in the private careers-resumes bucket.';

-- One application per person per role. The client and create-order check
-- first, but this index is the source of truth.
create unique index if not exists career_applications_email_position_key
  on public.career_applications (lower(email), position_slug);

-- One row per Razorpay payment, so a replayed verification cannot create a
-- second application.
create unique index if not exists career_applications_payment_id_key
  on public.career_applications (razorpay_payment_id)
  where razorpay_payment_id is not null;

create index if not exists career_applications_created_at_idx
  on public.career_applications (created_at desc);

create index if not exists career_applications_status_idx
  on public.career_applications (status);

-- ── Row Level Security ─────────────────────────────────────────────────────
alter table public.career_applications enable row level security;

-- No insert/select/update/delete policy for anon or authenticated. The public
-- key can neither add unpaid rows nor read anyone's application. The
-- verify-payment function writes with the service role (bypasses RLS).
drop policy if exists "careers: public can apply" on public.career_applications;

-- ── Duplicate check helper ─────────────────────────────────────────────────
-- Answers "has this email already applied to this role?" without exposing any
-- rows. SECURITY DEFINER is required because anon has no SELECT policy.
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
  );
$$;

revoke all on function public.careers_application_exists(text, text) from public;
grant execute on function public.careers_application_exists(text, text) to anon, authenticated, service_role;

-- ── Resume storage ─────────────────────────────────────────────────────────
-- Private bucket: applicants can upload, only the dashboard/service role can
-- download. PDF only, 5 MB, matching the form's client-side validation.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'careers-resumes',
  'careers-resumes',
  false,
  5242880,
  array['application/pdf']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "careers: public can upload resumes" on storage.objects;
create policy "careers: public can upload resumes"
  on storage.objects
  for insert
  to anon, authenticated
  with check (
    bucket_id = 'careers-resumes'
    and lower(storage.extension(name)) = 'pdf'
  );

-- No SELECT / UPDATE / DELETE policies for anon on this bucket: uploads are
-- write-only from the public site. Read resumes from the Supabase dashboard
-- or with the service role.
