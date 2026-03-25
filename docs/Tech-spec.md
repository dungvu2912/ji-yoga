```markdown
# Tech Spec – My Trầm Yoga Platform
> Version: 1.0 | Phase: Foundation
> Last updated: 2026-03-25
> Author: Platform Architecture Document

---

## 1. Overview

My Trầm Yoga là một full-stack SaaS platform cho giáo viên yoga cá nhân, gồm:
- Public website + blog (content marketing)
- Booking & scheduling system
- Payment & membership management
- Student learning portal + curriculum builder
- YTT 200h Teacher Training program
- AI assistant (content, curriculum, insights)
- Analytics & reporting
- Mobile PWA + React Native (Phase B)
- Notification & email system

**Target users**: 1 teacher (admin), ~500 students (mixed VN/international), ~30 YTT students/cohort

---

## 2. Tech Stack

### 2.1 Frontend

| Layer | Technology | Lý do chọn |
|-------|-----------|-----------|
| Framework | **Next.js 15** (App Router) | SSR/SSG cho SEO, file-based routing, server actions |
| Language | **TypeScript 5** | Type safety, shared types với backend |
| Styling | **Tailwind CSS v4** | Utility-first, consistent design tokens |
| UI Components | **shadcn/ui** (Radix UI) | Accessible, headless, customizable |
| State | **Zustand** | Lightweight, simple, no boilerplate |
| Server state | **TanStack Query v5** | Caching, background sync, optimistic updates |
| Forms | **React Hook Form + Zod** | Performance, schema validation |
| Rich text editor | **Tiptap** | Extensible, ProseMirror-based |
| Charts | **Recharts** | React-native charting, lightweight |
| Drag & drop | **@dnd-kit/core** | Accessible, modern (cho Curriculum Builder) |
| Date/time | **date-fns + dayjs** | Lightweight, timezone support |
| Animation | **Framer Motion** | Smooth transitions, gesture support |
| i18n | **next-intl** | App Router compatible, VI + EN |
| Email templates | **React Email + Resend** | Component-based email, type-safe |

### 2.2 Backend

| Layer | Technology | Lý do chọn |
|-------|-----------|-----------|
| Runtime | **Node.js 22** via Next.js API Routes + Server Actions | Collocated với frontend |
| Database | **PostgreSQL 16** via Supabase | Managed, RLS, Realtime, Auth built-in |
| ORM | **Drizzle ORM** | Type-safe, lightweight, migrations đơn giản |
| Auth | **Supabase Auth** | Email/password, OAuth, session management, RLS |
| File storage | **Cloudflare R2** (primary) + Supabase Storage (avatars) | R2: zero egress fee, S3-compatible |
| Video hosting | **Cloudflare Stream** (private YTT videos) + YouTube (public) | Stream: secure HLS, signed URLs |
| Email | **Resend** | Developer-friendly, React Email, great deliverability |
| Search | **Supabase Full-text Search** (Phase 1) → **Algolia** (Phase 3+) | Start simple, upgrade when needed |
| Queue/Jobs | **Inngest** | Event-driven, scheduled jobs, retry logic |
| Cache | **Upstash Redis** | Serverless Redis, rate limiting, session cache |
| Vector DB | **Supabase pgvector** | AI embeddings cho RAG (Epic 9), same DB |

### 2.3 Third-party Services

| Service | Provider | Use case |
|---------|---------|---------|
| Payment (VN) | **PayOS** | QR code, bank transfer VN |
| Payment (International) | **Stripe** | Card, Apple Pay, Google Pay |
| Video conferencing | **Zoom SDK + REST API** | Live class, YTT sessions |
| AI / LLM | **OpenAI GPT-4o** + **Anthropic Claude 3.5** | Content writing, curriculum AI |
| Push notifications | **Firebase Cloud Messaging (FCM)** | PWA + Android push |
| iOS push | **Apple Push Notification Service (APNs)** via Expo | Native iOS |
| SMS | **Twilio** (international) + **ESMS** (Vietnam) | Nhắc lịch học |
| Analytics | **Plausible Analytics** (privacy-first) + **Google Analytics 4** | Web traffic |
| SEO | **Google Search Console API** | Keyword tracking |
| Error monitoring | **Sentry** | Frontend + backend errors |
| Uptime | **Better Uptime** hoặc **UptimeRobot** | Availability monitoring |
| Calendar | **Google Calendar API** | Sync lịch học ra Google Calendar |

### 2.4 Infrastructure

| Layer | Provider | Config |
|-------|---------|-------|
| Hosting | **Vercel** | Auto-scaling, Edge Network, CI/CD từ GitHub |
| Database | **Supabase** (managed PostgreSQL) | Pro plan, daily backups, PITR |
| CDN / Edge | **Cloudflare** | DNS, DDoS, R2 CDN, Workers (nếu cần) |
| Monorepo | **Turborepo** | Shared packages: types, utils, API client |
| CI/CD | **GitHub Actions** + Vercel Deploy | Auto test + deploy on push |
| Secrets | **Vercel Environment Variables** + **Doppler** | Secret management |

### 2.5 Mobile

| Layer | Technology |
|-------|-----------|
| PWA (Phase A) | Next.js PWA (next-pwa) + Web App Manifest + Service Worker |
| Native (Phase B) | **Expo SDK 52** + **React Native** |
| Navigation (Native) | **Expo Router** (file-based) |
| Styling (Native) | **NativeWind** (Tailwind for RN) |
| Local DB (Native) | **Expo SQLite** + sync layer |
| Build (Native) | **EAS Build** + **EAS Submit** |

---

## 3. Repository Structure

```
mytram-yoga/                    ← Turborepo monorepo
├── apps/
│   ├── web/                    ← Next.js 15 (main platform)
│   │   ├── app/
│   │   │   ├── (public)/       ← Public routes (no auth)
│   │   │   │   ├── page.tsx    ← Homepage
│   │   │   │   ├── classes/    ← Public class schedule
│   │   │   │   ├── blog/       ← Blog + articles
│   │   │   │   ├── ytt/        ← YTT landing page
│   │   │   │   └── verify/[id] ← Certificate verification
│   │   │   ├── (auth)/         ← Auth routes
│   │   │   │   ├── login/
│   │   │   │   ├── register/
│   │   │   │   └── forgot-password/
│   │   │   ├── student/        ← Student portal (protected)
│   │   │   │   ├── dashboard/
│   │   │   │   ├── classes/
│   │   │   │   ├── curriculum/
│   │   │   │   ├── ytt/
│   │   │   │   └── profile/
│   │   │   ├── dashboard/      ← Teacher dashboard (protected)
│   │   │   │   ├── page.tsx    ← Overview
│   │   │   │   ├── content/    ← Content Manager (Epic 3)
│   │   │   │   ├── schedule/   ← Schedule Manager (Epic 4)
│   │   │   │   ├── students/   ← Student management (Epic 2)
│   │   │   │   ├── curriculum/ ← Curriculum Builder (Epic 7)
│   │   │   │   ├── ytt/        ← YTT management (Epic 8)
│   │   │   │   ├── ai/         ← AI Assistant (Epic 9)
│   │   │   │   ├── analytics/  ← Analytics (Epic 10)
│   │   │   │   └── settings/   ← Platform settings
│   │   │   └── api/            ← API routes
│   │   │       ├── webhooks/   ← Stripe, PayOS, Zoom webhooks
│   │   │       ├── ai/         ← AI endpoints (streaming)
│   │   │       └── cron/       ← Scheduled jobs via Vercel cron
│   │   ├── components/
│   │   │   ├── ui/             ← shadcn/ui base components
│   │   │   ├── teacher/        ← Teacher-specific components
│   │   │   ├── student/        ← Student-specific components
│   │   │   └── shared/         ← Shared components
│   │   ├── lib/
│   │   │   ├── supabase/       ← Supabase client (server + client)
│   │   │   ├── drizzle/        ← DB schema + queries
│   │   │   └── inngest/        ← Job definitions
│   │   └── messages/           ← i18n (vi.json, en.json)
│   └── mobile/                 ← Expo React Native (Phase B)
│       ├── app/                ← Expo Router pages
│       ├── components/
│       └── lib/
└── packages/
    ├── types/                  ← Shared TypeScript types
    ├── utils/                  ← Shared utility functions
    ├── api-client/             ← Type-safe API client (fetch wrapper)
    ├── validators/             ← Shared Zod schemas
    └── email/                  ← React Email templates
```

---

## 4. Database Schema

### 4.1 Core Tables

```sql
-- =====================
-- USERS & AUTH
-- =====================

-- Managed by Supabase Auth (auth.users)
-- Extended profile:
CREATE TABLE profiles (
  id              UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name       TEXT NOT NULL,
  display_name    TEXT,
  avatar_url      TEXT,
  phone           TEXT,
  date_of_birth   DATE,
  gender          TEXT CHECK (gender IN ('male','female','other','prefer_not')),
  country         TEXT DEFAULT 'VN',          -- ISO 3166-1 alpha-2
  timezone        TEXT DEFAULT 'Asia/Ho_Chi_Minh',
  language        TEXT DEFAULT 'vi' CHECK (language IN ('vi','en')),
  role            TEXT NOT NULL DEFAULT 'student'
                  CHECK (role IN ('student','ytt_student','teacher','admin')),
  bio             TEXT,
  health_notes    TEXT,                        -- Private, only teacher sees
  goals           TEXT[],
  experience_level TEXT CHECK (experience_level IN ('beginner','intermediate','advanced')),
  instagram_url   TEXT,
  facebook_url    TEXT,
  is_active       BOOLEAN DEFAULT true,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- =====================
-- CONTENT
-- =====================

CREATE TABLE posts (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug            TEXT UNIQUE NOT NULL,
  type            TEXT NOT NULL CHECK (type IN ('article','video','audio','gallery')),
  status          TEXT NOT NULL DEFAULT 'draft'
                  CHECK (status IN ('draft','scheduled','published','archived')),
  visibility      TEXT NOT NULL DEFAULT 'public'
                  CHECK (visibility IN ('public','members_only','ytt_only')),

  -- Bilingual content
  title_vi        TEXT NOT NULL,
  title_en        TEXT,
  excerpt_vi      TEXT,
  excerpt_en      TEXT,
  body_vi         JSONB,                       -- Tiptap JSON
  body_en         JSONB,

  -- Media
  cover_image_url TEXT,
  video_url       TEXT,                        -- YouTube or Cloudflare Stream
  audio_url       TEXT,
  video_duration  INTEGER,                     -- seconds

  -- SEO
  meta_title_vi   TEXT,
  meta_title_en   TEXT,
  meta_desc_vi    TEXT,
  meta_desc_en    TEXT,
  og_image_url    TEXT,

  -- Metadata
  author_id       UUID REFERENCES profiles(id),
  read_time_min   INTEGER,
  view_count      INTEGER DEFAULT 0,
  published_at    TIMESTAMPTZ,
  scheduled_at    TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE categories (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug        TEXT UNIQUE NOT NULL,
  name_vi     TEXT NOT NULL,
  name_en     TEXT,
  description TEXT,
  color       TEXT,                            -- hex color
  sort_order  INTEGER DEFAULT 0
);

CREATE TABLE post_categories (
  post_id     UUID REFERENCES posts(id) ON DELETE CASCADE,
  category_id UUID REFERENCES categories(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, category_id)
);

CREATE TABLE tags (
  id      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug    TEXT UNIQUE NOT NULL,
  name_vi TEXT NOT NULL,
  name_en TEXT
);

CREATE TABLE post_tags (
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  tag_id  UUID REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);

CREATE TABLE social_posts (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id     UUID REFERENCES posts(id),       -- linked content (optional)
  platform    TEXT NOT NULL CHECK (platform IN ('facebook','instagram','youtube')),
  external_id TEXT,                            -- platform's post ID
  url         TEXT,
  caption     TEXT,
  thumbnail   TEXT,
  posted_at   TIMESTAMPTZ,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- =====================
-- CLASSES & SCHEDULING
-- =====================

CREATE TABLE class_types (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug            TEXT UNIQUE NOT NULL,
  name_vi         TEXT NOT NULL,
  name_en         TEXT,
  description_vi  TEXT,
  description_en  TEXT,
  level           TEXT CHECK (level IN ('all','beginner','intermediate','advanced')),
  duration_min    INTEGER NOT NULL,            -- minutes
  max_capacity    INTEGER NOT NULL DEFAULT 10,
  default_price   DECIMAL(12,0),              -- VNĐ
  default_price_usd DECIMAL(8,2),
  color           TEXT,                        -- calendar display color
  image_url       TEXT,
  is_active       BOOLEAN DEFAULT true,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE class_sessions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class_type_id   UUID REFERENCES class_types(id),
  title_override  TEXT,                        -- nếu tên khác default
  format          TEXT NOT NULL CHECK (format IN ('online','offline','hybrid')),
  status          TEXT NOT NULL DEFAULT 'scheduled'
                  CHECK (status IN ('scheduled','ongoing','completed','cancelled')),

  -- Schedule
  start_at        TIMESTAMPTZ NOT NULL,
  end_at          TIMESTAMPTZ NOT NULL,
  timezone        TEXT DEFAULT 'Asia/Ho_Chi_Minh',

  -- Location
  location_name   TEXT,
  location_address TEXT,
  zoom_meeting_id TEXT,
  zoom_join_url   TEXT,
  zoom_password   TEXT,
  zoom_host_url   TEXT,

  -- Capacity & pricing
  max_capacity    INTEGER NOT NULL,
  current_booking INTEGER DEFAULT 0,
  price           DECIMAL(12,0),
  price_usd       DECIMAL(8,2),

  -- Recurrence (for recurring classes)
  recurrence_rule TEXT,                        -- RRULE string
  recurrence_id   UUID,                        -- group recurring sessions

  -- Meta
  notes           TEXT,
  is_cancelled    BOOLEAN DEFAULT false,
  cancel_reason   TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE bookings (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id      UUID REFERENCES class_sessions(id),
  student_id      UUID REFERENCES profiles(id),
  status          TEXT NOT NULL DEFAULT 'confirmed'
                  CHECK (status IN ('pending','confirmed','cancelled','attended','no_show')),
  booking_source  TEXT DEFAULT 'platform'
                  CHECK (booking_source IN ('platform','teacher_manual','import')),
  notes           TEXT,
  cancel_reason   TEXT,
  cancelled_at    TIMESTAMPTZ,
  credit_refunded BOOLEAN DEFAULT false,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(session_id, student_id)
);

CREATE TABLE attendance (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id  UUID REFERENCES bookings(id) UNIQUE,
  session_id  UUID REFERENCES class_sessions(id),
  student_id  UUID REFERENCES profiles(id),
  status      TEXT NOT NULL CHECK (status IN ('present','late','absent_excused','absent')),
  late_minutes INTEGER DEFAULT 0,
  notes       TEXT,
  marked_at   TIMESTAMPTZ DEFAULT NOW(),
  marked_by   UUID REFERENCES profiles(id)   -- teacher who marked
);

CREATE TABLE waitlist (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id  UUID REFERENCES class_sessions(id),
  student_id  UUID REFERENCES profiles(id),
  position    INTEGER NOT NULL,
  notified    BOOLEAN DEFAULT false,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(session_id, student_id)
);

-- =====================
-- PAYMENTS
-- =====================

CREATE TABLE products (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type            TEXT NOT NULL CHECK (type IN ('single_session','session_pack','membership','ytt','workshop')),
  name_vi         TEXT NOT NULL,
  name_en         TEXT,
  description_vi  TEXT,
  description_en  TEXT,
  price_vnd       DECIMAL(12,0),
  price_usd       DECIMAL(8,2),
  price_sgd       DECIMAL(8,2),
  sessions_count  INTEGER,                     -- for session_pack
  validity_days   INTEGER,                     -- pack/membership validity
  billing_interval TEXT CHECK (billing_interval IN ('monthly','quarterly','yearly')),  -- membership
  stripe_price_id TEXT,
  is_active       BOOLEAN DEFAULT true,
  sort_order      INTEGER DEFAULT 0,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE orders (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number    TEXT UNIQUE NOT NULL,        -- MY-2026-001
  student_id      UUID REFERENCES profiles(id),
  product_id      UUID REFERENCES products(id),
  status          TEXT NOT NULL DEFAULT 'pending'
                  CHECK (status IN ('pending','paid','failed','refunded','cancelled')),
  currency        TEXT NOT NULL DEFAULT 'VND' CHECK (currency IN ('VND','USD','SGD')),
  amount          DECIMAL(12,2) NOT NULL,
  amount_vnd      DECIMAL(12,0),               -- always stored in VND for reporting
  payment_method  TEXT CHECK (payment_method IN ('stripe_card','stripe_applepay','stripe_googlepay','payos_qr','bank_transfer','manual')),
  stripe_payment_intent_id TEXT,
  payos_order_code TEXT,
  metadata        JSONB DEFAULT '{}',
  notes           TEXT,
  paid_at         TIMESTAMPTZ,
  refunded_at     TIMESTAMPTZ,
  refund_amount   DECIMAL(12,2),
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE memberships (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id      UUID REFERENCES profiles(id),
  product_id      UUID REFERENCES products(id),
  order_id        UUID REFERENCES orders(id),
  status          TEXT NOT NULL DEFAULT 'active'
                  CHECK (status IN ('active','paused','cancelled','expired')),
  started_at      TIMESTAMPTZ NOT NULL,
  expires_at      TIMESTAMPTZ,
  cancelled_at    TIMESTAMPTZ,
  stripe_subscription_id TEXT,
  auto_renew      BOOLEAN DEFAULT true,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE session_credits (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id      UUID REFERENCES profiles(id),
  order_id        UUID REFERENCES orders(id),
  product_id      UUID REFERENCES products(id),
  total_credits   INTEGER NOT NULL,
  used_credits    INTEGER DEFAULT 0,
  expires_at      TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE credit_transactions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  credit_id       UUID REFERENCES session_credits(id),
  student_id      UUID REFERENCES profiles(id),
  booking_id      UUID REFERENCES bookings(id),
  type            TEXT NOT NULL CHECK (type IN ('deduct','refund','adjustment')),
  amount          INTEGER NOT NULL,            -- positive=add, negative=deduct
  notes           TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- =====================
-- CURRICULUM
-- =====================

CREATE TABLE curriculums (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_vi        TEXT NOT NULL,
  title_en        TEXT,
  description_vi  TEXT,
  description_en  TEXT,
  type            TEXT NOT NULL CHECK (type IN ('personal_plan','group_plan','template','ytt')),
  status          TEXT NOT NULL DEFAULT 'draft'
                  CHECK (status IN ('draft','active','archived')),
  cover_image_url TEXT,
  language        TEXT DEFAULT 'vi' CHECK (language IN ('vi','en','both')),
  created_by      UUID REFERENCES profiles(id),
  is_template     BOOLEAN DEFAULT false,
  template_name   TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE curriculum_modules (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  curriculum_id   UUID REFERENCES curriculums(id) ON DELETE CASCADE,
  title_vi        TEXT NOT NULL,
  title_en        TEXT,
  description_vi  TEXT,
  description_en  TEXT,
  sort_order      INTEGER NOT NULL DEFAULT 0,
  module_type     TEXT DEFAULT 'standard'
                  CHECK (module_type IN ('standard','live_session_module','practice_teaching','self_practice_log','anatomy_study','philosophy_reading')),
  credit_hours    DECIMAL(4,1) DEFAULT 0,      -- YTT hours
  hour_category   TEXT CHECK (hour_category IN ('techniques','methodology','anatomy','philosophy','ethics','practicum')),
  unlock_condition TEXT DEFAULT 'immediate'
                  CHECK (unlock_condition IN ('immediate','after_date','after_previous','manual')),
  unlock_date     TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE lessons (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id       UUID REFERENCES curriculum_modules(id) ON DELETE CASCADE,
  title_vi        TEXT NOT NULL,
  title_en        TEXT,
  description_vi  TEXT,
  description_en  TEXT,
  sort_order      INTEGER NOT NULL DEFAULT 0,
  lesson_type     TEXT NOT NULL CHECK (lesson_type IN ('video','article','pdf','audio','external_link','assignment','quiz','reflection')),

  -- Content (type-specific, stored as JSONB for flexibility)
  content         JSONB DEFAULT '{}',
  -- video:   { url, platform, duration_sec, cloudflare_id }
  -- article: { body_vi (tiptap json), body_en }
  -- pdf:     { url, file_name, size_bytes }
  -- audio:   { url, duration_sec }
  -- link:    { url, og_title, og_image, og_description }
  -- quiz:    { questions: [{...}], pass_score, attempts_allowed, shuffle }
  -- assignment: { description_vi, description_en, submission_type, deadline_offset_days, max_score, rubric }
  -- reflection: { questions_vi: [], questions_en: [] }

  estimated_min   INTEGER,
  credit_hours    DECIMAL(4,1) DEFAULT 0,
  hour_category   TEXT,
  unlock_condition TEXT DEFAULT 'after_previous'
                  CHECK (unlock_condition IN ('immediate','after_date','after_previous_lesson','after_module','manual')),
  unlock_date     TIMESTAMPTZ,
  is_required     BOOLEAN DEFAULT true,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE curriculum_assignments (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  curriculum_id   UUID REFERENCES curriculums(id),
  student_id      UUID REFERENCES profiles(id),        -- null if group
  group_id        UUID,                                  -- ref student_groups (future)
  assigned_at     TIMESTAMPTZ DEFAULT NOW(),
  start_date      TIMESTAMPTZ DEFAULT NOW(),
  end_date        TIMESTAMPTZ,
  assigned_by     UUID REFERENCES profiles(id)
);

CREATE TABLE lesson_progress (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id       UUID REFERENCES lessons(id),
  student_id      UUID REFERENCES profiles(id),
  curriculum_assignment_id UUID REFERENCES curriculum_assignments(id),
  status          TEXT NOT NULL DEFAULT 'not_started'
                  CHECK (status IN ('not_started','in_progress','completed')),
  completion_pct  INTEGER DEFAULT 0,           -- 0-100
  watch_seconds   INTEGER DEFAULT 0,           -- for video
  completed_at    TIMESTAMPTZ,
  last_activity   TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(lesson_id, student_id)
);

-- =====================
-- YTT
-- =====================

CREATE TABLE ytt_cohorts (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            TEXT NOT NULL,
  curriculum_id   UUID REFERENCES curriculums(id),
  status          TEXT NOT NULL DEFAULT 'draft'
                  CHECK (status IN ('draft','open_enrollment','in_progress','completed')),
  max_students    INTEGER DEFAULT 20,
  start_date      DATE NOT NULL,
  end_date        DATE,
  timezone        TEXT DEFAULT 'Asia/Ho_Chi_Minh',
  description     TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE ytt_enrollments (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cohort_id       UUID REFERENCES ytt_cohorts(id),
  student_id      UUID REFERENCES profiles(id),
  order_id        UUID REFERENCES orders(id),
  status          TEXT NOT NULL DEFAULT 'active'
                  CHECK (status IN ('active','paused','dropped','graduated')),
  enrolled_at     TIMESTAMPTZ DEFAULT NOW(),
  graduated_at    TIMESTAMPTZ,
  UNIQUE(cohort_id, student_id)
);

CREATE TABLE ytt_live_sessions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cohort_id       UUID REFERENCES ytt_cohorts(id),
  title           TEXT NOT NULL,
  description     TEXT,
  start_at        TIMESTAMPTZ NOT NULL,
  duration_min    INTEGER NOT NULL,
  credit_hours    DECIMAL(4,1) NOT NULL,
  hour_category   TEXT NOT NULL,
  zoom_meeting_id TEXT,
  zoom_join_url   TEXT,
  zoom_host_url   TEXT,
  recording_url   TEXT,
  materials       JSONB DEFAULT '[]',          -- [{name, url, type}]
  notes           TEXT,
  is_mandatory    BOOLEAN DEFAULT true,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE ytt_attendance (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  live_session_id UUID REFERENCES ytt_live_sessions(id),
  student_id      UUID REFERENCES profiles(id),
  cohort_id       UUID REFERENCES ytt_cohorts(id),
  status          TEXT NOT NULL CHECK (status IN ('present_full','present_late','absent_excused','absent')),
  late_minutes    INTEGER DEFAULT 0,
  hours_credited  DECIMAL(4,1) DEFAULT 0,
  recording_watched BOOLEAN DEFAULT false,
  notes           TEXT,
  marked_by       UUID REFERENCES profiles(id),
  marked_at       TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(live_session_id, student_id)
);

CREATE TABLE ytt_self_practice_logs (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id      UUID REFERENCES profiles(id),
  cohort_id       UUID REFERENCES ytt_cohorts(id),
  practice_date   DATE NOT NULL,
  duration_min    INTEGER NOT NULL,
  practice_type   TEXT NOT NULL CHECK (practice_type IN ('asana','pranayama','meditation','teaching_practice','other')),
  notes           TEXT,
  status          TEXT DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  reviewed_by     UUID REFERENCES profiles(id),
  review_notes    TEXT,
  reviewed_at     TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE ytt_hour_totals (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id      UUID REFERENCES profiles(id),
  cohort_id       UUID REFERENCES ytt_cohorts(id),
  techniques_h    DECIMAL(5,1) DEFAULT 0,
  methodology_h   DECIMAL(5,1) DEFAULT 0,
  anatomy_h       DECIMAL(5,1) DEFAULT 0,
  philosophy_h    DECIMAL(5,1) DEFAULT 0,
  ethics_h        DECIMAL(5,1) DEFAULT 0,
  practicum_h     DECIMAL(5,1) DEFAULT 0,
  total_h         DECIMAL(5,1) GENERATED ALWAYS AS
                  (techniques_h + methodology_h + anatomy_h + philosophy_h + ethics_h + practicum_h) STORED,
  updated_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, cohort_id)
);

CREATE TABLE quiz_attempts (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id       UUID REFERENCES lessons(id),
  student_id      UUID REFERENCES profiles(id),
  answers         JSONB NOT NULL,              -- [{question_id, selected_option}]
  score           INTEGER NOT NULL,
  max_score       INTEGER NOT NULL,
  passed          BOOLEAN NOT NULL,
  time_taken_sec  INTEGER,
  attempt_number  INTEGER NOT NULL DEFAULT 1,
  completed_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE assignment_submissions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id       UUID REFERENCES lessons(id),
  student_id      UUID REFERENCES profiles(id),
  content         JSONB NOT NULL,              -- { type: 'text'|'file'|'url', data: ... }
  status          TEXT NOT NULL DEFAULT 'submitted'
                  CHECK (status IN ('draft','submitted','under_review','graded','resubmit')),
  score           DECIMAL(5,1),
  max_score       DECIMAL(5,1),
  feedback        JSONB,                       -- Tiptap JSON rich text
  graded_by       UUID REFERENCES profiles(id),
  graded_at       TIMESTAMPTZ,
  submitted_at    TIMESTAMPTZ DEFAULT NOW(),
  attempt_number  INTEGER DEFAULT 1,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE certificates (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  uuid            UUID UNIQUE DEFAULT gen_random_uuid(),  -- public verification UUID
  student_id      UUID REFERENCES profiles(id),
  cohort_id       UUID REFERENCES ytt_cohorts(id),
  certificate_number TEXT UNIQUE NOT NULL,     -- MYTRAM-2026-001
  issued_at       TIMESTAMPTZ DEFAULT NOW(),
  issued_by       UUID REFERENCES profiles(id),
  pdf_url         TEXT,
  total_hours     DECIMAL(5,1) NOT NULL,
  program_name    TEXT NOT NULL DEFAULT '200-Hour Yoga Teacher Training',
  is_valid        BOOLEAN DEFAULT true,
  revoked_at      TIMESTAMPTZ,
  revoke_reason   TEXT
);

-- =====================
-- AI
-- =====================

CREATE TABLE ai_style_samples (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id  UUID REFERENCES profiles(id),
  post_id     UUID REFERENCES posts(id),
  is_sample   BOOLEAN DEFAULT true,
  embedding   vector(1536),                    -- OpenAI text-embedding-3-small
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE ai_style_profile (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id      UUID UNIQUE REFERENCES profiles(id),
  style_summary   TEXT,                        -- AI-generated style description
  custom_instructions TEXT,                    -- teacher's manual instructions
  avg_paragraph_length INTEGER,
  tone_tags       TEXT[],                      -- ['warm','metaphorical','concise']
  signature_words TEXT[],                      -- ['hơi thở','an trú','chạm vào']
  structure_pattern TEXT,                      -- description of typical post structure
  last_trained_at TIMESTAMPTZ,
  sample_count    INTEGER DEFAULT 0,
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE ai_generation_log (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id  UUID REFERENCES profiles(id),
  feature     TEXT NOT NULL,                   -- 'content_write','curriculum_suggest','student_summary'...
  input_tokens INTEGER,
  output_tokens INTEGER,
  model       TEXT,
  latency_ms  INTEGER,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- =====================
-- NOTIFICATIONS
-- =====================

CREATE TABLE notifications (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID REFERENCES profiles(id),
  type        TEXT NOT NULL,                   -- 'booking_confirmed','assignment_due','milestone'...
  category    TEXT NOT NULL CHECK (category IN ('learning','schedule','payment','system','broadcast')),
  title       TEXT NOT NULL,
  body        TEXT,
  data        JSONB DEFAULT '{}',              -- deep link data
  is_read     BOOLEAN DEFAULT false,
  read_at     TIMESTAMPTZ,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE push_subscriptions (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID REFERENCES profiles(id),
  endpoint    TEXT NOT NULL,
  p256dh      TEXT,
  auth        TEXT,
  platform    TEXT CHECK (platform IN ('web','android','ios')),
  device_info JSONB,
  is_active   BOOLEAN DEFAULT true,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, endpoint)
);

CREATE TABLE notification_preferences (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID UNIQUE REFERENCES profiles(id),
  preferences JSONB NOT NULL DEFAULT '{
    "booking_confirmed":    {"in_app":true,"email":true,"push":true,"sms":false},
    "class_reminder_24h":   {"in_app":true,"email":true,"push":false,"sms":false},
    "class_reminder_1h":    {"in_app":true,"email":false,"push":true,"sms":false},
    "assignment_due":       {"in_app":true,"email":true,"push":true,"sms":false},
    "lesson_graded":        {"in_app":true,"email":true,"push":true,"sms":false},
    "membership_expiring":  {"in_app":true,"email":true,"push":false,"sms":false},
    "new_content":          {"in_app":true,"email":false,"push":true,"sms":false},
    "broadcast":            {"in_app":true,"email":true,"push":false,"sms":false},
    "milestone":            {"in_app":true,"email":false,"push":true,"sms":false}
  }',
  quiet_hours_start TIME DEFAULT '22:00',
  quiet_hours_end   TIME DEFAULT '07:00',
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- =====================
-- STUDENT JOURNAL & NOTES
-- =====================

CREATE TABLE student_notes (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id  UUID REFERENCES profiles(id),
  lesson_id   UUID REFERENCES lessons(id),
  content     TEXT NOT NULL,
  is_private  BOOLEAN DEFAULT true,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE student_questions (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id  UUID REFERENCES profiles(id),
  lesson_id   UUID REFERENCES lessons(id),
  question    TEXT NOT NULL,
  answer      TEXT,
  answered_by UUID REFERENCES profiles(id),
  answered_at TIMESTAMPTZ,
  is_public   BOOLEAN DEFAULT false,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);
```

### 4.2 Key Indexes

```sql
-- Performance indexes
CREATE INDEX idx_posts_status_published ON posts(status, published_at DESC) WHERE status = 'published';
CREATE INDEX idx_posts_slug ON posts(slug);
CREATE INDEX idx_class_sessions_start ON class_sessions(start_at) WHERE is_cancelled = false;
CREATE INDEX idx_bookings_student ON bookings(student_id, status);
CREATE INDEX idx_bookings_session ON bookings(session_id, status);
CREATE INDEX idx_lesson_progress_student ON lesson_progress(student_id);
CREATE INDEX idx_notifications_user_unread ON notifications(user_id, is_read, created_at DESC);
CREATE INDEX idx_ytt_attendance_student ON ytt_attendance(student_id, cohort_id);
CREATE INDEX idx_ai_style_samples_embedding ON ai_style_samples USING ivfflat (embedding vector_cosine_ops);
CREATE INDEX idx_orders_student ON orders(student_id, created_at DESC);
CREATE INDEX idx_session_credits_student ON session_credits(student_id) WHERE used_credits < total_credits;
```

### 4.3 Row Level Security (RLS)

```sql
-- Học viên chỉ xem được dữ liệu của mình
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "students_own_bookings" ON bookings
  USING (student_id = auth.uid() OR
         EXISTS(SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('teacher','admin')));

ALTER TABLE lesson_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "students_own_progress" ON lesson_progress
  USING (student_id = auth.uid() OR
         EXISTS(SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('teacher','admin')));

-- Public posts visible to all
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public_posts_visible" ON posts
  FOR SELECT USING (status = 'published' AND visibility = 'public');
CREATE POLICY "members_posts" ON posts
  FOR SELECT USING (status = 'published' AND visibility = 'members_only'
    AND auth.uid() IS NOT NULL);
CREATE POLICY "ytt_posts" ON posts
  FOR SELECT USING (status = 'published' AND visibility = 'ytt_only'
    AND EXISTS(SELECT 1 FROM ytt_enrollments WHERE student_id = auth.uid() AND status = 'active'));
-- Teacher can do anything
CREATE POLICY "teacher_all_posts" ON posts
  USING (EXISTS(SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('teacher','admin')));

-- Tương tự cho tất cả tables nhạy cảm...
```

---

## 5. API Design

### 5.1 API Architecture

```
Next.js App Router:
├── Server Actions       ← Form mutations (CRUD nhanh, no API roundtrip)
├── Route Handlers       ← /api/* (webhooks, AI streaming, file upload)
└── Server Components    ← Data fetching (no client fetch needed)

Pattern:
- READ:    Server Component → Drizzle query trực tiếp (fastest)
- MUTATE:  Server Action → Drizzle → revalidatePath
- WEBHOOK: /api/webhooks/* → verify signature → process
- AI:      /api/ai/* → streaming Response
- REALTIME: Supabase Realtime subscription (notifications)
```

### 5.2 Core API Routes

```
POST   /api/webhooks/stripe          ← Stripe payment events
POST   /api/webhooks/payos           ← PayOS payment events
POST   /api/webhooks/zoom            ← Zoom meeting events
POST   /api/webhooks/inngest         ← Inngest job delivery

POST   /api/ai/write                 ← AI content writing (streaming)
POST   /api/ai/translate             ← AI translation (streaming)
POST   /api/ai/suggest-curriculum    ← AI curriculum suggestions
POST   /api/ai/summarize-student     ← AI student summary
POST   /api/ai/chat                  ← AI chat (streaming)
POST   /api/ai/embeddings            ← Generate + store embeddings

POST   /api/upload/image             ← Presigned URL → R2
POST   /api/upload/pdf               ← Presigned URL → R2
POST   /api/upload/video             ← Cloudflare Stream upload URL

GET    /api/zoom/create-meeting      ← Create Zoom meeting
POST   /api/zoom/join                ← Get join URL for student

GET    /api/calendar/ics/[token]     ← iCal feed for student calendar
POST   /api/notifications/push       ← Send push via FCM

GET    /api/certificates/verify/[uuid] ← Public certificate verification
GET    /api/sitemap.xml              ← Dynamic sitemap
GET    /api/rss.xml                  ← RSS feed for blog
```

### 5.3 Server Actions Pattern

```typescript
// Example: Book a class session
// app/student/classes/actions.ts

'use server'

import { z } from 'zod'
import { db } from '@/lib/drizzle'
import { bookings, sessionCredits } from '@/lib/drizzle/schema'
import { revalidatePath } from 'next/cache'
import { inngest } from '@/lib/inngest'

const BookSessionSchema = z.object({
  sessionId: z.string().uuid(),
  creditId: z.string().uuid().optional(),
})

export async function bookSession(input: z.infer<typeof BookSessionSchema>) {
  const { userId } = await requireAuth()  // throws if not authenticated

  const parsed = BookSessionSchema.safeParse(input)
  if (!parsed.success) return { error: 'Invalid input' }

  // Check capacity, credit balance, no duplicate booking...
  // Create booking in transaction
  const booking = await db.transaction(async (tx) => {
    // ... transactional logic
  })

  // Trigger background jobs
  await inngest.send([
    { name: 'booking/confirmed', data: { bookingId: booking.id } },
    { name: 'notification/send', data: { type: 'booking_confirmed', userId, data: booking } },
  ])

  revalidatePath('/student/classes')
  revalidatePath('/dashboard/schedule')

  return { success: true, booking }
}
```

---

## 6. Authentication & Authorization

### 6.1 Auth Flow

```
Registration:
  1. User submits email + password
  2. Supabase Auth creates auth.users entry
  3. Trigger creates profiles row (default role: 'student')
  4. Send welcome email via Resend
  5. Redirect to onboarding

Login:
  1. Supabase Auth returns JWT (access token + refresh token)
  2. Stored in httpOnly cookie (SSR-safe)
  3. Middleware verifies JWT on every protected route

OAuth (Google):
  1. Supabase handles OAuth flow
  2. On first OAuth login: create profiles row
  3. Link existing account if email matches

Teacher account:
  - Created manually in Supabase dashboard
  - role = 'teacher', single account
```

### 6.2 Role-based Access

```typescript
// middleware.ts
export const roleGuards = {
  '/dashboard/*':   ['teacher', 'admin'],
  '/student/*':     ['student', 'ytt_student', 'teacher', 'admin'],
  '/student/ytt/*': ['ytt_student', 'teacher', 'admin'],
}

// Server component check
async function requireRole(role: string[]) {
  const user = await getUser()
  if (!user || !role.includes(user.profile.role)) {
    redirect('/login')
  }
  return user
}
```

---

## 7. Background Jobs (Inngest)

```typescript
// Scheduled jobs
inngest.createFunction(
  { id: 'daily-reminders', cron: '0 7 * * *' },        // Every day 7:00 AM ICT
  async () => { /* Send class reminders for tomorrow */ }
)

inngest.createFunction(
  { id: 'membership-expiry-check', cron: '0 9 * * *' }, // Daily 9:00 AM
  async () => { /* Check expiring memberships, send warnings */ }
)

inngest.createFunction(
  { id: 'ytt-hours-recalculate', cron: '0 2 * * *' },  // Nightly 2:00 AM
  async () => { /* Recalculate YTT hour totals for all active cohorts */ }
)

inngest.createFunction(
  { id: 'inactive-student-check', cron: '0 10 * * 1' }, // Monday 10:00 AM
  async () => { /* Find inactive students, trigger re-engagement */ }
)

inngest.createFunction(
  { id: 'sunday-practice-reminder', cron: '0 13 * * 0' }, // Sunday 8PM ICT
  async () => { /* Remind YTT students to log self-practice */ }
)

// Event-driven jobs
inngest.createFunction(
  { id: 'booking-confirmed' },
  { event: 'booking/confirmed' },
  async ({ event }) => {
    // 1. Send confirmation email
    // 2. Send confirmation push notification
    // 3. Add to Google Calendar (if connected)
    // 4. Schedule reminder jobs
  }
)

inngest.createFunction(
  { id: 'payment-succeeded' },
  { event: 'payment/succeeded' },
  async ({ event }) => {
    // 1. Create order record
    // 2. Grant credits or membership
    // 3. Grant YTT role if YTT purchase
    // 4. Send receipt email
    // 5. Trigger welcome sequence
  }
)

inngest.createFunction(
  { id: 'ytt-certificate-eligible' },
  { event: 'ytt/certificate-eligible' },
  async ({ event }) => {
    // 1. Notify teacher
    // 2. Auto-generate certificate PDF
    // 3. Wait for teacher approval
  }
)
```

---

## 8. AI Architecture

### 8.1 RAG Pipeline (Style Learning)

```
Teacher adds sample posts
        ↓
Generate embeddings (OpenAI text-embedding-3-small)
        ↓
Store in pgvector (ai_style_samples.embedding)
        ↓
On content generation request:
  1. Fetch top-K similar posts via cosine similarity
  2. Build prompt:
     SYSTEM: "You are a writing assistant for a yoga teacher.
              Style instructions: {style_profile.custom_instructions}
              Style summary: {style_profile.style_summary}"
     USER: "Here are {K} example posts by the teacher:
            [retrieved posts]
            
            Now write a new post about: {topic}
            Language: {vi/en}
            Length: {short/medium/long}"
  3. Stream response to client
  4. Log token usage
```

### 8.2 AI Cost Estimates

| Feature | Model | Avg tokens/call | Est. calls/month | Est. cost/month |
|---------|-------|----------------|------------------|-----------------|
| Content writing | GPT-4o | ~3000 | 50 | ~$9 |
| Translation VI↔EN | GPT-4o | ~2000 | 30 | ~$3.60 |
| Social caption | GPT-4o-mini | ~500 | 100 | ~$0.30 |
| Student summary | GPT-4o | ~2000 | 200 | ~$18 |
| AI Chat | GPT-4o-mini | ~1000 | 300 | ~$0.90 |
| Embeddings | text-embedding-3-small | ~500 | 200 | ~$0.02 |
| **Total estimate** | | | | **~$32/month** |

---

## 9. File Storage Strategy

```
Cloudflare R2 Buckets:
├── mytram-public/              ← Public: post images, thumbnails, audio
│   ├── posts/{postId}/
│   ├── profiles/{userId}/
│   └── courses/{curriculumId}/
├── mytram-private/             ← Private: YTT videos, PDF assignments
│   ├── ytt/{cohortId}/videos/
│   ├── assignments/{submissionId}/
│   └── certificates/{certId}/
└── mytram-ai/                  ← AI: style samples (internal)

Access patterns:
- Public bucket: CDN direct URL (cdn.mytram.yoga/...)
- Private bucket: Signed URL (expires 1h for video streaming)
- Cloudflare Stream: Signed tokens (secure HLS streaming)

Upload flow:
1. Client requests presigned POST URL from /api/upload/*
2. Server validates auth + file type + size limit
3. Returns presigned URL
4. Client uploads directly to R2 (not through server)
5. Client notifies server of successful upload
6. Server saves file URL to DB
```

---

## 10. Performance & Caching

### 10.1 Next.js Caching Strategy

```typescript
// Static pages (build time)
export const revalidate = false  // Homepage, about, YTT landing

// ISR (Incremental Static Regeneration)
export const revalidate = 3600  // Blog posts (1 hour)
export const revalidate = 300   // Public class schedule (5 minutes)

// Dynamic (always fresh)
export const dynamic = 'force-dynamic'  // Dashboard, student portal

// On-demand revalidation
revalidatePath('/blog/[slug]')           // When post is updated
revalidatePath('/classes')               // When session is created/cancelled
revalidateTag('ytt-cohorts')             // YTT-related pages
```

### 10.2 Redis Caching (Upstash)

```typescript
// Rate limiting: AI endpoints
const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(20, '1 h'),  // 20 AI calls/hour/user
})

// Cache: Expensive queries
await redis.set(`analytics:revenue:${teacherId}:${month}`, data, { ex: 300 }) // 5 min
await redis.set(`cohort:hours:${cohortId}`, hoursData, { ex: 3600 })           // 1 hour

// Session: Zoom meeting cache
await redis.set(`zoom:meeting:${sessionId}`, meetingData, { ex: 86400 })       // 24 hours
```

---

## 11. Environment Variables

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Database
DATABASE_URL=                        # Supabase direct connection (for Drizzle)
DATABASE_URL_POOLED=                 # Supabase pooler (for serverless)

# Payments
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
PAYOS_CLIENT_ID=
PAYOS_API_KEY=
PAYOS_CHECKSUM_KEY=

# Zoom
ZOOM_ACCOUNT_ID=
ZOOM_CLIENT_ID=
ZOOM_CLIENT_SECRET=
ZOOM_WEBHOOK_SECRET=

# Email
RESEND_API_KEY=
EMAIL_FROM=hello@mytram.yoga

# Storage
CLOUDFLARE_R2_ACCOUNT_ID=
CLOUDFLARE_R2_ACCESS_KEY=
CLOUDFLARE_R2_SECRET_KEY=
CLOUDFLARE_R2_BUCKET_PUBLIC=mytram-public
CLOUDFLARE_R2_BUCKET_PRIVATE=mytram-private
CLOUDFLARE_STREAM_TOKEN=

# AI
OPENAI_API_KEY=
ANTHROPIC_API_KEY=

# Push notifications
FIREBASE_PROJECT_ID=
FIREBASE_PRIVATE_KEY=
FIREBASE_CLIENT_EMAIL=
NEXT_PUBLIC_FIREBASE_VAPID_KEY=     # For Web Push

# Jobs
INNGEST_EVENT_KEY=
INNGEST_SIGNING_KEY=

# Cache
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# Analytics
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=mytram.yoga
NEXT_PUBLIC_GA_MEASUREMENT_ID=

# Monitoring
SENTRY_DSN=
SENTRY_AUTH_TOKEN=

# SMS (optional)
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=

# App
NEXT_PUBLIC_APP_URL=https://mytram.yoga
NEXTAUTH_SECRET=
CRON_SECRET=                         # Protect Vercel cron endpoints
```

---

## 12. Deployment & CI/CD

### 12.1 Environments

```
main branch     → Production (mytram.yoga)
staging branch  → Staging (staging.mytram.yoga)
feature/*       → Preview (pr-123.vercel.app)

Vercel projects:
├── mytram-web-prod     ← main branch auto-deploy
├── mytram-web-staging  ← staging branch
└── Preview deployments ← every PR
```

### 12.2 GitHub Actions

```yaml
# .github/workflows/ci.yml
name: CI
on: [push, pull_request]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
      - run: pnpm install --frozen-lockfile
      - run: pnpm typecheck          # tsc --noEmit
      - run: pnpm lint               # eslint
      - run: pnpm test               # vitest unit tests
      - run: pnpm db:check           # drizzle schema check

  e2e:
    runs-on: ubuntu-latest
    steps:
      - run: pnpm test:e2e           # Playwright (critical paths only)
```

### 12.3 Database Migrations

```bash
# Development
pnpm db:generate    # Generate migration from schema changes
pnpm db:migrate     # Apply migrations
pnpm db:studio      # Drizzle Studio GUI

# Production (via GitHub Actions on merge to main)
pnpm db:migrate     # Auto-run in deploy pipeline
```

---

## 13. Security Checklist

| Layer | Measure |
|-------|---------|
| Auth | Supabase Auth JWT, httpOnly cookies, CSRF protection via SameSite |
| API | All mutations require auth, rate limiting via Upstash |
| RLS | PostgreSQL Row Level Security on all user-data tables |
| Webhooks | Signature verification (Stripe, PayOS, Zoom, Inngest) |
| Uploads | File type validation, size limits, virus scan (Cloudflare) |
| AI | Prompt injection prevention, no PII in prompts |
| Secrets | Doppler for secret management, never in code |
| HTTPS | Enforced via Vercel + Cloudflare |
| Dependencies | Dependabot auto-PRs, weekly audit |
| GDPR | Consent logging, right to erasure, data export |
| Payments | PCI compliance via Stripe (no card data stored) |
| Video | Signed URLs for private YTT content (1h expiry) |

---

## 14. Monitoring & Observability

```
Application errors:   Sentry (frontend + backend + source maps)
Performance:          Vercel Analytics + Sentry Performance
Uptime:               Better Uptime (ping every 1 min)
Database:             Supabase Dashboard (query analytics, slow queries)
Background jobs:      Inngest Dashboard (success/failure rates)
Email:                Resend Dashboard (delivery, bounces)
Payments:             Stripe Dashboard + PayOS Dashboard
AI usage:             Custom table (ai_generation_log) + dashboard
Costs:                Monthly review: Vercel, Supabase, OpenAI, Stripe

Alerting:
- PagerDuty / Email khi: uptime < 99%, error rate > 1%, job failure
- Slack webhook: deployment success/failure
```

---

## 15. Phase Roadmap & Tech Complexity

| Phase | Duration | Focus | Tech complexity |
|-------|----------|-------|----------------|
| Phase 1 | 6–8 weeks | Public site, Auth, Content, Booking | ⭐⭐ |
| Phase 2 | 4–6 weeks | Payment (Stripe+PayOS), Membership, Credits | ⭐⭐⭐ |
| Phase 3 | 8–10 weeks | Student Portal, Curriculum Builder, YTT 200h | ⭐⭐⭐⭐ |
| Phase 4 | 6–8 weeks | AI Assistant, Analytics, Notifications full | ⭐⭐⭐⭐⭐ |
| Phase 5 | 8–12 weeks | React Native App, App Store submission | ⭐⭐⭐⭐ |

---

## 16. Package.json (Root)

```json
{
  "name": "mytram-yoga",
  "private": true,
  "scripts": {
    "dev": "turbo dev",
    "build": "turbo build",
    "typecheck": "turbo typecheck",
    "lint": "turbo lint",
    "test": "turbo test",
    "db:generate": "drizzle-kit generate",
    "db:migrate": "drizzle-kit migrate",
    "db:studio": "drizzle-kit studio"
  },
  "devDependencies": {
    "turbo": "^2.0.0",
    "typescript": "^5.4.0",
    "drizzle-kit": "^0.25.0"
  }
}
```

---
*Document version 1.0 – Cập nhật khi có thay đổi kiến trúc*
```

***

**Tech Spec hoàn chỉnh!** Đây là tài liệu kỹ thuật đầy đủ bao gồm:

| Section | Nội dung |
|---------|---------|
| §2 Tech Stack | 5 layers: Frontend, Backend, 3rd-party, Infra, Mobile |
| §3 Repo Structure | Turborepo monorepo, Next.js App Router folder layout |
| §4 Database Schema | 30+ tables với SQL đầy đủ: RLS, indexes, foreign keys |
| §5 API Design | Server Actions, Route Handlers, API patterns |
| §6 Auth & RBAC | Supabase Auth, JWT, 4 roles, middleware guards |
| §7 Background Jobs | 8 Inngest functions (scheduled + event-driven) |
| §8 AI Architecture | RAG pipeline, cost estimate ~$32/tháng |
| §9 File Storage | R2 buckets, Cloudflare Stream, signed URLs |
| §10 Performance | Next.js caching strategy, Redis patterns |
| §11 Env Variables | 35 environment variables đầy đủ |
| §12 CI/CD | GitHub Actions, 3 environments, DB migrations |
| §13 Security | 12-point checklist |
| §14 Monitoring | Sentry, Better Uptime, Inngest, alerting |
| §15 Phase Roadmap | 5 phases với timeline và complexity estimate |

