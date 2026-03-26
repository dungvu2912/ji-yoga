create table if not exists public.login_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  email text,
  ip_address text,
  user_agent text,
  created_at timestamptz not null default now()
);

create index if not exists idx_login_events_user_id_created_at
  on public.login_events (user_id, created_at desc);

alter table public.login_events enable row level security;

drop policy if exists login_events_select_own on public.login_events;
create policy login_events_select_own
  on public.login_events
  for select
  to authenticated
  using (user_id = auth.uid());
