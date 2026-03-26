-- Epic 2 hardening: roles compatibility, login lockout, and soft-delete support

alter table if exists public.profiles
  add column if not exists deleted_at timestamptz,
  add column if not exists failed_login_attempts integer not null default 0,
  add column if not exists login_locked_until timestamptz,
  add column if not exists language text default 'vi',
  add column if not exists timezone text default 'Asia/Ho_Chi_Minh',
  add column if not exists health_notes text,
  add column if not exists goals text[],
  add column if not exists experience_level text;

create table if not exists public.login_attempts (
  email text primary key,
  failed_attempts integer not null default 0,
  locked_until timestamptz,
  last_attempt_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.touch_login_attempts_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_login_attempts_updated_at on public.login_attempts;
create trigger trg_login_attempts_updated_at
before update on public.login_attempts
for each row execute function public.touch_login_attempts_updated_at();
