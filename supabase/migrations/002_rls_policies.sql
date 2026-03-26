create or replace function public.is_teacher()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.users u
    where u.id = auth.uid()
      and u.role = 'teacher'
  );
$$;

alter table public.users enable row level security;
alter table public.sessions enable row level security;
alter table public.bookings enable row level security;
alter table public.credits enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.posts enable row level security;
alter table public.ytt_cohorts enable row level security;
alter table public.ytt_enrollments enable row level security;
alter table public.ytt_hours_log enable row level security;
alter table public.ytt_assignments enable row level security;
alter table public.certificates enable row level security;
alter table public.transactions enable row level security;
alter table public.notifications enable row level security;
alter table public.achievements enable row level security;

-- users: SELECT own row | teacher SELECT all
create policy users_select_own
  on public.users
  for select
  using (id = auth.uid());

create policy users_teacher_select_all
  on public.users
  for select
  using (public.is_teacher());

-- sessions: SELECT published | teacher ALL
create policy sessions_select_published
  on public.sessions
  for select
  using (
    exists (
      select 1
      from public.classes c
      where c.id = sessions.class_id
        and c.is_published = true
    )
    or public.is_teacher()
  );

create policy sessions_teacher_all
  on public.sessions
  for all
  using (public.is_teacher())
  with check (public.is_teacher());

-- bookings: SELECT/INSERT own | teacher ALL
create policy bookings_select_own
  on public.bookings
  for select
  using (student_id = auth.uid());

create policy bookings_insert_own
  on public.bookings
  for insert
  with check (student_id = auth.uid());

create policy bookings_teacher_all
  on public.bookings
  for all
  using (public.is_teacher())
  with check (public.is_teacher());

-- credits: SELECT own | teacher ALL
create policy credits_select_own
  on public.credits
  for select
  using (student_id = auth.uid());

create policy credits_teacher_all
  on public.credits
  for all
  using (public.is_teacher())
  with check (public.is_teacher());

-- lesson_progress: ALL own | teacher SELECT
create policy lesson_progress_all_own
  on public.lesson_progress
  for all
  using (student_id = auth.uid())
  with check (student_id = auth.uid());

create policy lesson_progress_teacher_select
  on public.lesson_progress
  for select
  using (public.is_teacher());

-- posts: SELECT published | teacher ALL
create policy posts_select_published
  on public.posts
  for select
  using (status = 'published' or public.is_teacher());

create policy posts_teacher_all
  on public.posts
  for all
  using (public.is_teacher())
  with check (public.is_teacher());

-- ytt_cohorts: SELECT all | teacher ALL
create policy ytt_cohorts_select_all
  on public.ytt_cohorts
  for select
  using (true);

create policy ytt_cohorts_teacher_all
  on public.ytt_cohorts
  for all
  using (public.is_teacher())
  with check (public.is_teacher());

-- ytt_enrollments: SELECT own | teacher ALL
create policy ytt_enrollments_select_own
  on public.ytt_enrollments
  for select
  using (student_id = auth.uid());

create policy ytt_enrollments_teacher_all
  on public.ytt_enrollments
  for all
  using (public.is_teacher())
  with check (public.is_teacher());

-- ytt_hours_log: ALL own | teacher ALL
create policy ytt_hours_log_all_own
  on public.ytt_hours_log
  for all
  using (student_id = auth.uid())
  with check (student_id = auth.uid());

create policy ytt_hours_log_teacher_all
  on public.ytt_hours_log
  for all
  using (public.is_teacher())
  with check (public.is_teacher());

-- ytt_assignments: ALL own | teacher ALL
create policy ytt_assignments_all_own
  on public.ytt_assignments
  for all
  using (student_id = auth.uid())
  with check (student_id = auth.uid());

create policy ytt_assignments_teacher_all
  on public.ytt_assignments
  for all
  using (public.is_teacher())
  with check (public.is_teacher());

-- certificates: SELECT own | teacher ALL
create policy certificates_select_own
  on public.certificates
  for select
  using (student_id = auth.uid());

create policy certificates_teacher_all
  on public.certificates
  for all
  using (public.is_teacher())
  with check (public.is_teacher());

-- transactions: SELECT own | teacher ALL
create policy transactions_select_own
  on public.transactions
  for select
  using (user_id = auth.uid());

create policy transactions_teacher_all
  on public.transactions
  for all
  using (public.is_teacher())
  with check (public.is_teacher());

-- notifications: ALL own | teacher INSERT
create policy notifications_all_own
  on public.notifications
  for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy notifications_teacher_insert
  on public.notifications
  for insert
  with check (public.is_teacher());

-- achievements: SELECT own | teacher ALL
create policy achievements_select_own
  on public.achievements
  for select
  using (student_id = auth.uid());

create policy achievements_teacher_all
  on public.achievements
  for all
  using (public.is_teacher())
  with check (public.is_teacher());

-- classes: SELECT published or teacher | teacher ALL mutations
alter table public.classes enable row level security;

create policy classes_select_published
  on public.classes
  for select
  using (is_published = true or public.is_teacher());

create policy classes_teacher_all
  on public.classes
  for all
  using (public.is_teacher())
  with check (public.is_teacher());

-- curricula: SELECT authenticated | teacher ALL mutations
alter table public.curricula enable row level security;

create policy curricula_select_authenticated
  on public.curricula
  for select
  using (auth.uid() is not null);

create policy curricula_teacher_all
  on public.curricula
  for all
  using (public.is_teacher())
  with check (public.is_teacher());

-- curriculum_assignments: SELECT own or teacher | teacher ALL mutations
alter table public.curriculum_assignments enable row level security;

create policy curriculum_assignments_select_own
  on public.curriculum_assignments
  for select
  using (student_id = auth.uid());

create policy curriculum_assignments_teacher_all
  on public.curriculum_assignments
  for all
  using (public.is_teacher())
  with check (public.is_teacher());

-- modules: SELECT authenticated | teacher ALL mutations
alter table public.modules enable row level security;

create policy modules_select_authenticated
  on public.modules
  for select
  using (auth.uid() is not null);

create policy modules_teacher_all
  on public.modules
  for all
  using (public.is_teacher())
  with check (public.is_teacher());

-- lessons: SELECT authenticated | teacher ALL mutations
alter table public.lessons enable row level security;

create policy lessons_select_authenticated
  on public.lessons
  for select
  using (auth.uid() is not null);

create policy lessons_teacher_all
  on public.lessons
  for all
  using (public.is_teacher())
  with check (public.is_teacher());

-- app_versions: SELECT all (public, no auth) | teacher ALL mutations
alter table public.app_versions enable row level security;

create policy app_versions_select_all
  on public.app_versions
  for select
  using (true);

create policy app_versions_teacher_all
  on public.app_versions
  for all
  using (public.is_teacher())
  with check (public.is_teacher());

-- certificates: public verify by UUID
create policy certificates_verify_public
  on public.certificates
  for select
  using (revoked_at is null);
