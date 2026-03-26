create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  role text not null default 'student' check (role in ('teacher', 'student')),
  full_name text not null,
  avatar_url text,
  phone text,
  language text not null default 'vi',
  timezone text not null default 'Asia/Ho_Chi_Minh',
  onboarding_complete boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text not null check (type in ('group', '1on1', 'ytt')),
  format text not null check (format in ('online', 'offline')),
  level text,
  duration_min integer not null,
  max_slots integer not null,
  zoom_link text,
  location text,
  description text,
  cover_url text,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.sessions (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes(id) on delete cascade,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null default 'scheduled' check (status in ('scheduled', 'cancelled', 'completed')),
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.users(id) on delete cascade,
  session_id uuid not null references public.sessions(id) on delete cascade,
  status text not null default 'confirmed' check (status in ('confirmed', 'cancelled', 'waitlist')),
  payment_method text not null check (payment_method in ('credit', 'direct')),
  credit_used integer not null default 0,
  amount_paid integer not null default 0,
  waitlist_position integer,
  cancellation_reason text,
  created_at timestamptz not null default now()
);

create table if not exists public.credits (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.users(id) on delete cascade,
  amount integer not null,
  source text not null check (source in ('purchase', 'refund', 'manual', 'bonus')),
  reference_id uuid,
  note text,
  created_at timestamptz not null default now()
);

create table if not exists public.curricula (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text not null check (type in ('group', '1on1', 'ytt')),
  cover_url text,
  description text,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.curriculum_assignments (
  id uuid primary key default gen_random_uuid(),
  curriculum_id uuid not null references public.curricula(id) on delete cascade,
  student_id uuid not null references public.users(id) on delete cascade,
  assigned_by uuid not null references public.users(id) on delete cascade,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.modules (
  id uuid primary key default gen_random_uuid(),
  curriculum_id uuid not null references public.curricula(id) on delete cascade,
  title text not null,
  description text,
  order_index integer not null,
  is_published boolean not null default true,
  unlock_after_module_id uuid references public.modules(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.modules(id) on delete cascade,
  title text not null,
  type text not null check (type in ('video', 'article', 'quiz', 'assignment', 'reflection')),
  duration_min integer,
  content jsonb,
  video_id text,
  order_index integer not null,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  status text not null default 'not_started' check (status in ('not_started', 'in_progress', 'completed')),
  score numeric(4,2),
  notes text,
  time_spent_min integer,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique(student_id, lesson_id)
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  slug text not null unique,
  content jsonb,
  excerpt text,
  cover_url text,
  status text not null default 'draft' check (status in ('draft', 'scheduled', 'published')),
  category text,
  tags text[],
  source_url text,
  source_type text not null default 'original' check (source_type in ('original', 'youtube', 'facebook', 'instagram')),
  scheduled_at timestamptz,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.ytt_cohorts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  starts_at date not null,
  ends_at date not null,
  max_students integer not null default 12,
  format text not null,
  status text not null default 'upcoming' check (status in ('upcoming', 'active', 'completed')),
  required_hours jsonb not null,
  passing_score numeric(3,1) not null default 7.0,
  deposit_amount integer,
  installment_plan jsonb,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.ytt_enrollments (
  id uuid primary key default gen_random_uuid(),
  cohort_id uuid not null references public.ytt_cohorts(id) on delete cascade,
  student_id uuid not null references public.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'active', 'graduated', 'withdrawn')),
  payment_status text not null default 'pending' check (payment_status in ('pending', 'partial', 'complete')),
  installment_paid integer not null default 0,
  notes text,
  created_at timestamptz not null default now(),
  unique(cohort_id, student_id)
);

create table if not exists public.ytt_hours_log (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid not null references public.ytt_enrollments(id) on delete cascade,
  student_id uuid not null references public.users(id) on delete cascade,
  category text not null check (
    category in (
      'techniques',
      'methodology',
      'anatomy',
      'philosophy',
      'ethics',
      'practicum_teaching',
      'practicum_self'
    )
  ),
  hours numeric(4,1) not null,
  session_id uuid references public.sessions(id) on delete set null,
  description text,
  source text not null default 'manual' check (source in ('auto', 'manual', 'teacher_override')),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  approved_by uuid references public.users(id) on delete set null,
  approved_at timestamptz,
  teacher_note text,
  logged_at timestamptz not null default now()
);

create table if not exists public.ytt_assignments (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  enrollment_id uuid not null references public.ytt_enrollments(id) on delete cascade,
  student_id uuid not null references public.users(id) on delete cascade,
  submission_type text not null check (submission_type in ('text', 'file', 'url')),
  submission_content text,
  submitted_at timestamptz,
  score numeric(4,2),
  max_score numeric(4,2) not null default 10,
  graded_by uuid references public.users(id) on delete set null,
  graded_at timestamptz,
  feedback text,
  rubric jsonb,
  status text not null default 'not_submitted' check (status in ('not_submitted', 'submitted', 'graded', 'resubmit')),
  created_at timestamptz not null default now(),
  unique(lesson_id, enrollment_id, student_id)
);

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid not null references public.ytt_enrollments(id) on delete cascade,
  student_id uuid not null references public.users(id) on delete cascade,
  cert_number text not null unique,
  template text not null default 'elegant' check (template in ('elegant', 'minimal', 'bold')),
  issued_at timestamptz,
  issued_by uuid references public.users(id) on delete set null,
  pdf_url text,
  verify_uuid uuid not null unique default gen_random_uuid(),
  revoked_at timestamptz,
  revoke_reason text,
  created_at timestamptz not null default now()
);

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  type text not null check (type in ('credit_purchase', 'ytt_deposit', 'ytt_installment', 'direct_booking', 'refund')),
  amount integer not null,
  currency text not null default 'VND',
  payment_method text not null check (payment_method in ('stripe', 'payos', 'bank_transfer', 'manual')),
  stripe_payment_intent_id text,
  payos_order_id text,
  status text not null default 'pending' check (status in ('pending', 'completed', 'failed', 'refunded')),
  metadata jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  type text not null,
  title text not null,
  body text not null,
  data jsonb,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.users(id) on delete cascade,
  type text not null check (
    type in (
      'streak_3',
      'streak_7',
      'streak_14',
      'streak_30',
      'lessons_10',
      'lessons_25',
      'lessons_50',
      'classes_5',
      'classes_10',
      'classes_25',
      'perfect_quiz',
      'ytt_halfway',
      'ytt_complete'
    )
  ),
  earned_at timestamptz not null default now(),
  unique(student_id, type)
);

create table if not exists public.app_versions (
  id uuid primary key default gen_random_uuid(),
  platform text not null check (platform in ('ios', 'android', 'web')),
  version text not null,
  min_required text not null,
  changelog_vi jsonb not null default '{}'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create trigger trg_lesson_progress_updated_at
before update on public.lesson_progress
for each row
execute function public.set_updated_at();

create index if not exists idx_users_created_at on public.users (created_at);

create index if not exists idx_classes_created_at on public.classes (created_at);
create index if not exists idx_sessions_class_id on public.sessions (class_id);
create index if not exists idx_sessions_status on public.sessions (status);
create index if not exists idx_sessions_created_at on public.sessions (created_at);
create index if not exists idx_sessions_starts_at on public.sessions (starts_at);

create index if not exists idx_bookings_student_id on public.bookings (student_id);
create index if not exists idx_bookings_session_id on public.bookings (session_id);
create index if not exists idx_bookings_status on public.bookings (status);
create index if not exists idx_bookings_created_at on public.bookings (created_at);

create index if not exists idx_credits_student_id on public.credits (student_id);
create index if not exists idx_credits_created_at on public.credits (created_at);

create index if not exists idx_curricula_created_at on public.curricula (created_at);
create index if not exists idx_curriculum_assignments_curriculum_id on public.curriculum_assignments (curriculum_id);
create index if not exists idx_curriculum_assignments_student_id on public.curriculum_assignments (student_id);
create index if not exists idx_curriculum_assignments_created_at on public.curriculum_assignments (created_at);

create index if not exists idx_modules_curriculum_id on public.modules (curriculum_id);
create index if not exists idx_modules_created_at on public.modules (created_at);

create index if not exists idx_lessons_module_id on public.lessons (module_id);
create index if not exists idx_lessons_type on public.lessons (type);
create index if not exists idx_lessons_created_at on public.lessons (created_at);

create index if not exists idx_lesson_progress_student_id on public.lesson_progress (student_id);
create index if not exists idx_lesson_progress_lesson_id on public.lesson_progress (lesson_id);
create index if not exists idx_lesson_progress_status on public.lesson_progress (status);
create index if not exists idx_lesson_progress_updated_at on public.lesson_progress (updated_at);

create index if not exists idx_posts_author_id on public.posts (author_id);
create index if not exists idx_posts_status on public.posts (status);
create index if not exists idx_posts_created_at on public.posts (created_at);

create index if not exists idx_ytt_cohorts_status on public.ytt_cohorts (status);
create index if not exists idx_ytt_cohorts_created_at on public.ytt_cohorts (created_at);

create index if not exists idx_ytt_enrollments_cohort_id on public.ytt_enrollments (cohort_id);
create index if not exists idx_ytt_enrollments_student_id on public.ytt_enrollments (student_id);
create index if not exists idx_ytt_enrollments_status on public.ytt_enrollments (status);
create index if not exists idx_ytt_enrollments_created_at on public.ytt_enrollments (created_at);

create index if not exists idx_ytt_hours_log_enrollment_id on public.ytt_hours_log (enrollment_id);
create index if not exists idx_ytt_hours_log_student_id on public.ytt_hours_log (student_id);
create index if not exists idx_ytt_hours_log_session_id on public.ytt_hours_log (session_id);
create index if not exists idx_ytt_hours_log_status on public.ytt_hours_log (status);
create index if not exists idx_ytt_hours_log_logged_at on public.ytt_hours_log (logged_at);

create index if not exists idx_ytt_assignments_lesson_id on public.ytt_assignments (lesson_id);
create index if not exists idx_ytt_assignments_enrollment_id on public.ytt_assignments (enrollment_id);
create index if not exists idx_ytt_assignments_student_id on public.ytt_assignments (student_id);
create index if not exists idx_ytt_assignments_status on public.ytt_assignments (status);
create index if not exists idx_ytt_assignments_created_at on public.ytt_assignments (created_at);

create index if not exists idx_certificates_enrollment_id on public.certificates (enrollment_id);
create index if not exists idx_certificates_student_id on public.certificates (student_id);
create index if not exists idx_certificates_created_at on public.certificates (created_at);

create index if not exists idx_transactions_user_id on public.transactions (user_id);
create index if not exists idx_transactions_status on public.transactions (status);
create index if not exists idx_transactions_created_at on public.transactions (created_at);

create index if not exists idx_notifications_user_id on public.notifications (user_id);
create index if not exists idx_notifications_created_at on public.notifications (created_at);

create index if not exists idx_achievements_student_id on public.achievements (student_id);
create index if not exists idx_achievements_earned_at on public.achievements (earned_at);

create index if not exists idx_app_versions_platform on public.app_versions (platform);
create index if not exists idx_app_versions_created_at on public.app_versions (created_at);
