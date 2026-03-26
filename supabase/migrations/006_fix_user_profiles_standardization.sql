-- Migration: Fix User/Profiles Standardization
-- This migration ensures that all foreign keys point to the 'profiles' table 
-- and that the auth sync trigger correctly populates the 'profiles' table.

-- 1. Fix 'posts' table relationship
ALTER TABLE "public"."posts" 
DROP CONSTRAINT IF EXISTS "posts_author_id_fkey",
DROP CONSTRAINT IF EXISTS "posts_author_id_users_id_fk",
DROP CONSTRAINT IF EXISTS "posts_author_id_profiles_id_fk";

ALTER TABLE "public"."posts"
ADD CONSTRAINT "posts_author_id_profiles_id_fk" 
FOREIGN KEY ("author_id") 
REFERENCES "public"."profiles"("id") 
ON DELETE CASCADE;

-- 2. Update the auth sync trigger function
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  -- Insert into profiles (the new standard)
  INSERT INTO public.profiles (id, email, full_name, avatar_url, role)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'full_name', new.email),
    new.raw_user_meta_data->>'avatar_url',
    COALESCE(new.raw_user_meta_data->>'role', 'student')
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    full_name = EXCLUDED.full_name,
    avatar_url = EXCLUDED.avatar_url;

  -- Insert into users (for backward compatibility)
  INSERT INTO public.users (id, email, full_name, avatar_url, role)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'full_name', new.email),
    new.raw_user_meta_data->>'avatar_url',
    COALESCE(new.raw_user_meta_data->>'role', 'student')
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    full_name = EXCLUDED.full_name,
    avatar_url = EXCLUDED.avatar_url;

  RETURN new;
END;
$$;

-- 3. Backfill profiles from users (if any are missing)
INSERT INTO public.profiles (id, email, full_name, avatar_url, role, created_at, updated_at)
SELECT id, email, full_name, avatar_url, role, created_at, NOW()
FROM public.users
ON CONFLICT (id) DO NOTHING;

-- 4. Fix other potential foreign keys (optional but recommended for full standardization)
-- Sessions/Teacher
ALTER TABLE "public"."class_sessions" 
DROP CONSTRAINT IF EXISTS "class_sessions_teacher_id_fkey",
DROP CONSTRAINT IF EXISTS "class_sessions_teacher_id_profiles_id_fk";

ALTER TABLE "public"."class_sessions"
ADD CONSTRAINT "class_sessions_teacher_id_profiles_id_fk" 
FOREIGN KEY ("teacher_id") 
REFERENCES "public"."profiles"("id") 
ON DELETE SET NULL;
