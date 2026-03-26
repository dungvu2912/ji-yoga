-- Allow public reading of published posts (already in 002 but making sure)
-- ALLOW anonymous and authenticated users to read profiles (users) that are authors of posts
-- For simplicity and Sprint 1, we allow public read of basic profile info (name, avatar, role)
create policy profiles_select_public
  on public.users
  for select
  using (true);

-- Allow public reading of categories
alter table public.categories enable row level security;
create policy categories_select_public
  on public.categories
  for select
  using (true);

-- Allow public reading of post_categories join table
alter table public.post_categories enable row level security;
create policy post_categories_select_public
  on public.post_categories
  for select
  using (true);
