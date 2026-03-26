alter table if exists public.posts
  add column if not exists meta_title text,
  add column if not exists meta_description text,
  add column if not exists og_image_url text;
