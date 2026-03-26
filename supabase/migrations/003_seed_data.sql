-- Teacher account (ID matches Supabase Auth seeded user)
INSERT INTO public.users (id, email, role, full_name, onboarding_complete)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'mytram@mytramyoga.com',
  'teacher',
  'Cô My Trầm',
  true
) ON CONFLICT (id) DO NOTHING;

-- Sample classes
INSERT INTO public.classes (id, title, type, format, level, duration_min, max_slots, is_published, description) VALUES
  ('00000000-0000-0000-0000-000000000010', 'Yoga Phục Hồi Sáng', 'group', 'offline', 'beginner', 75, 8, true, 'Lớp yoga nhẹ nhàng buổi sáng, tập trung phục hồi cơ thể và tâm trí.'),
  ('00000000-0000-0000-0000-000000000011', 'Yoga Cân Bằng Tối', 'group', 'online', 'intermediate', 60, 10, true, 'Lớp yoga online buổi tối, giúp cân bằng năng lượng sau ngày dài.'),
  ('00000000-0000-0000-0000-000000000012', 'Học 1-1 Cá Nhân', '1on1', 'online', 'all', 60, 1, true, 'Buổi học cá nhân 1-1 với cô My Trầm, thiết kế riêng cho bạn.')
ON CONFLICT DO NOTHING;

-- Sessions for next 2 weeks
INSERT INTO public.sessions (id, class_id, starts_at, ends_at, status) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000010', now() + interval '1 day' + time '07:00', now() + interval '1 day' + time '08:15', 'scheduled'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000010', now() + interval '3 days' + time '07:00', now() + interval '3 days' + time '08:15', 'scheduled'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000010', now() + interval '5 days' + time '07:00', now() + interval '5 days' + time '08:15', 'scheduled'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000010', now() + interval '8 days' + time '07:00', now() + interval '8 days' + time '08:15', 'scheduled'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000010', now() + interval '10 days' + time '07:00', now() + interval '10 days' + time '08:15', 'scheduled'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000011', now() + interval '1 day' + time '19:00', now() + interval '1 day' + time '20:00', 'scheduled'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000011', now() + interval '4 days' + time '19:00', now() + interval '4 days' + time '20:00', 'scheduled'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000011', now() + interval '6 days' + time '19:00', now() + interval '6 days' + time '20:00', 'scheduled'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000011', now() + interval '8 days' + time '19:00', now() + interval '8 days' + time '20:00', 'scheduled'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000011', now() + interval '11 days' + time '19:00', now() + interval '11 days' + time '20:00', 'scheduled');

-- App versions
INSERT INTO public.app_versions (platform, version, min_required, changelog_vi, is_active) VALUES
  ('ios', '1.0.0', '1.0.0', '["Phiên bản đầu tiên"]'::jsonb, true),
  ('android', '1.0.0', '1.0.0', '["Phiên bản đầu tiên"]'::jsonb, true),
  ('web', '1.0.0', '1.0.0', '["Phiên bản đầu tiên"]'::jsonb, true);

-- YTT cohort (upcoming June 2026)
INSERT INTO public.ytt_cohorts (id, name, starts_at, ends_at, max_students, format, status, required_hours, passing_score, deposit_amount, description) VALUES
  ('00000000-0000-0000-0000-000000000020', 'YTT 200h - Khoá Hè 2026', '2026-06-01', '2026-09-30', 12, 'hybrid', 'upcoming',
   '{"techniques": 100, "methodology": 25, "anatomy": 20, "philosophy": 30, "ethics": 10, "practicum_teaching": 10, "practicum_self": 5}'::jsonb,
   7.0, 5000000, 'Khoá đào tạo giáo viên Yoga 200 giờ theo tiêu chuẩn Yoga Alliance, kết hợp online và offline.')
ON CONFLICT DO NOTHING;
