-- Optional cover letter migration (run on existing projects):
alter table public.career_applications alter column cover_letter drop not null;
alter table public.career_applications drop constraint if exists career_applications_letter_len;
alter table public.career_applications add constraint career_applications_letter_len check (cover_letter is null or char_length(cover_letter) <= 3000);
