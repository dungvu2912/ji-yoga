```markdown
# Sprint Plan – Phase 1
> My Trầm Yoga Platform | 8 Sprints × 1 tuần
> Duration: 8 weeks | Epics: 1, 2, 3, 4
> Last updated: 2026-03-25

---

## Phase 1 Scope

| Epic | Tên | Stories trong Phase 1 |
|------|-----|----------------------|
| Epic 1 | Public Website & Branding | 28 US |
| Epic 2 | Auth & User Management | 22 US |
| Epic 3 | Content Management | 24 US |
| Epic 4 | Scheduling & Booking | 26 US (basic) |
| **Total** | | **~100 US → 160 SP** |

**Phase 1 Definition of Done:**
- Cô My Trầm login → viết/đăng bài → tạo lịch lớp
- Học viên đăng ký → xem lịch → đặt chỗ (credit manual)
- Public website live tại mytram.yoga
- SEO-ready, bilingual VI/EN
- Mobile-responsive (PWA Phase A foundation)

---

## Story Point Scale

| Points | Complexity | Ví dụ |
|--------|-----------|-------|
| 1 | Trivial | Thêm 1 field vào form |
| 2 | Simple | CRUD đơn giản 1 bảng |
| 3 | Medium | Feature có UI + API + validation |
| 5 | Complex | Feature có nhiều states, integrations |
| 8 | Very complex | Feature có external API + edge cases |
| 13 | Epic-level | Cần break down thêm |

**Velocity target**: 20–25 SP/sprint (solo dev + vibe coding)

---

## Sprint 1 – Foundation & Infrastructure
> Week 1 | Focus: Setup toàn bộ nền tảng kỹ thuật
> **Target: 22 SP**

### Goals
- Repo, CI/CD, database, auth chạy được
- Homepage skeleton live trên Vercel
- Cô My Trầm login được vào dashboard

---

### Tasks

#### 🏗️ Infrastructure Setup

**TASK-001** · Khởi tạo Turborepo monorepo · **2 SP**
```
- pnpm workspace setup
- apps/web (Next.js 15) + packages/types, utils, validators
- .gitignore, .env.example, prettier, eslint config
- GitHub repo + branch protection (main, staging)
```

**TASK-002** · Supabase project + Database setup · **3 SP**
```
- Tạo Supabase project (Production + Staging)
- Drizzle ORM config: drizzle.config.ts
- Schema migration: profiles, posts, categories, tags (Phase 1 tables)
- RLS enable trên tất cả tables
- DATABASE_URL + SUPABASE keys vào Vercel env
```

**TASK-003** · Vercel deployment pipeline · **2 SP**
```
- Connect GitHub → Vercel
- 3 environments: production (main), staging, preview (PR)
- Domain config: mytram.yoga → production
- Environment variables setup trên Vercel dashboard
```

**TASK-004** · GitHub Actions CI · **1 SP**
```
- Workflow: typecheck + lint + test on every PR
- pnpm install --frozen-lockfile
- Fail PR nếu CI fail
```

**TASK-005** · Tailwind + shadcn/ui setup · **2 SP**
```
- Tailwind CSS v4 config
- Design tokens: màu brand (tones đất, xanh lá yoga), font (Inter + serif)
- shadcn/ui init: button, input, card, dialog, dropdown-menu, form
- Global CSS: typography, scrollbar, focus styles
```

**TASK-006** · next-intl i18n setup · **2 SP**
```
- next-intl config cho App Router
- messages/vi.json + messages/en.json (skeleton)
- Locale detection: vi (default), en
- Language switcher component
```

---

#### 🔐 Auth (Epic 2 – Part 1)

**TASK-007** · Supabase Auth integration · **3 SP**
```
- Supabase client: server (createServerClient) + browser (createBrowserClient)
- Middleware: verify session, redirect unauthenticated
- Auth helpers: getUser(), requireAuth(), requireRole()
- Cookie-based session (httpOnly, SameSite=Lax)
```

**TASK-008** · Login page · **2 SP**
```
Route: /login
- Form: email + password (React Hook Form + Zod)
- Supabase signInWithPassword
- Error handling: invalid credentials, email not confirmed
- Redirect after login: /student/dashboard hoặc /dashboard (teacher)
- Link → /register và /forgot-password
```

**TASK-009** · Teacher profile trigger · **1 SP**
```
- Supabase DB trigger: sau INSERT auth.users → INSERT profiles
- Default role: 'student'
- Teacher account: set role='teacher' thủ công trong Supabase dashboard
```

**TASK-010** · Middleware route protection · **2 SP**
```
- /dashboard/* → require role: teacher
- /student/* → require auth
- Unauthenticated → redirect /login với returnUrl
- Wrong role → redirect /unauthorized
```

---

#### 🌐 Public Website (Epic 1 – Part 1)

**TASK-011** · Layout & Navigation · **2 SP**
```
- RootLayout: font load, Toaster, Analytics
- PublicLayout: Header (logo, nav, language switch, CTA button) + Footer
- DashboardLayout: sidebar + top bar skeleton
- Mobile: hamburger menu, drawer
```

**TASK-012** · Homepage skeleton · **1 SP**
```
Route: / (public, SSG)
- Hero section: placeholder text + CTA
- "Lớp học nổi bật" placeholder section
- "Về cô My Trầm" section placeholder
- revalidate = 3600
```

**Sprint 1 Total: 23 SP** ✓

---

## Sprint 2 – Public Website & Blog
> Week 2 | Focus: Epic 1 hoàn chỉnh + Blog system
> **Target: 24 SP**

### Goals
- Public website đẹp, live, mobile-responsive
- Blog/bài viết có thể đọc được (không cần login)
- SEO metadata chuẩn

---

### Tasks

#### 🌐 Homepage hoàn chỉnh (US-1.1.x)

**TASK-013** · Hero Section · **3 SP**
```
- Video background hoặc ảnh full-width (Cloudflare R2)
- Headline bilingual: "Yoga cân bằng & phục hồi"
- CTA: "Xem lịch lớp học" + "Tìm hiểu YTT 200h"
- Scroll indicator animation (Framer Motion)
- Mobile: layout stack, ảnh tối giản
```

**TASK-014** · About section + Class types section · **3 SP**
```
- About: ảnh cô My Trầm, bio ngắn (VI + EN), credentials
- Class types: grid cards (Yoga Phục Hồi, Yoga Cân Bằng, 1-1, YTT)
  - Mỗi card: icon, tên, mô tả 2 câu, "Xem thêm" link
- Testimonials section: static (3 testimonials hardcode Phase 1)
- CTA section: "Đặt buổi học thử" button
```

**TASK-015** · Footer hoàn chỉnh · **1 SP**
```
- Logo, tagline
- Navigation links
- Social icons: Facebook, Instagram, YouTube
- Contact info
- Copyright + Privacy Policy link
- Newsletter subscribe form (UI only, hook up Phase 3)
```

**TASK-016** · About page · **2 SP**
```
Route: /about
- Full bio cô My Trầm (VI + EN)
- Credentials, certifications, experience
- Gallery section (ảnh)
- "Triết lý dạy yoga" section
- SSG, revalidate = false
```

---

#### 📝 Blog System (Epic 3 – Part 1)

**TASK-017** · Posts schema + Drizzle queries · **2 SP**
```
- posts, categories, tags, post_categories, post_tags tables
- Drizzle queries: getPublishedPosts(), getPostBySlug(), getCategories()
- Seed data: 2-3 sample posts cho test
```

**TASK-018** · Blog listing page · **3 SP**
```
Route: /blog (SSG + ISR revalidate=3600)
- Grid layout: featured post (large) + post cards
- Pagination (cursor-based, 9 posts/page)
- Filter by category (pill tabs)
- Search bar (client-side filter Phase 1, full-text Phase 3)
- Post card: thumbnail, title, excerpt, date, read time, category badge
```

**TASK-019** · Blog post detail page · **3 SP**
```
Route: /blog/[slug] (ISR revalidate=3600)
- Hero image full-width
- Title, author, date, read time, categories
- Rich text body (render Tiptap JSON → HTML)
- Bilingual toggle (nếu có EN version)
- Share buttons: Facebook, copy link
- Related posts section (same category, 3 posts)
- SEO: JSON-LD Article schema, OpenGraph tags
- View count increment (fire-and-forget Server Action)
```

**TASK-020** · Dynamic sitemap + RSS · **2 SP**
```
Route: /api/sitemap.xml
- Static pages: home, about, classes, ytt, blog
- Dynamic: all published posts (slug + updatedAt)
- Route: /api/rss.xml: RSS 2.0 feed
- robots.txt
```

**TASK-021** · SEO metadata setup · **2 SP**
```
- generateMetadata() cho tất cả public pages
- Default OG image (fallback khi không có cover)
- Twitter Card meta
- Canonical URLs
- Hreflang tags (vi, en)
- Google Search Console verification
```

**TASK-022** · Class types public page · **3 SP**
```
Route: /classes (SSG)
- Hero
- Cards cho từng loại lớp: Phục hồi, Cân bằng, 1-1, Online
- Mỗi card: mô tả, duration, level, giá (từ), CTA
- FAQ section (static)
- Link sang /schedule để đặt lớp
```

**Sprint 2 Total: 24 SP** ✓

---

## Sprint 3 – Auth Full + Student Registration
> Week 3 | Focus: Epic 2 hoàn chỉnh
> **Target: 22 SP**

### Goals
- Học viên đăng ký được tài khoản đầy đủ
- Profile management
- Teacher dashboard layout

---

### Tasks

#### 🔐 Auth Hoàn chỉnh (Epic 2)

**TASK-023** · Register page · **3 SP**
```
Route: /register
- Form: full_name, email, password, confirm_password
- Zod validation + React Hook Form
- Supabase signUp → send confirmation email
- "Check email" page sau register
- Terms of Service checkbox (required)
- Google OAuth button (Supabase OAuth)
```

**TASK-024** · Email confirmation flow · **2 SP**
```
- Supabase email template customization (simple)
- /auth/callback route: xử lý email confirm redirect
- Post-confirm: redirect → onboarding
- Resend confirmation email link
```

**TASK-025** · Forgot password + Reset password · **2 SP**
```
Route: /forgot-password
- Form: email input → Supabase resetPasswordForEmail
- "Check email" confirmation
Route: /reset-password
- Form: new password + confirm (Supabase updateUser)
- Password strength indicator
- Redirect to login sau reset
```

**TASK-026** · Student onboarding wizard · **5 SP**
```
Route: /onboarding (chỉ hiện lần đầu)
Step 1: Display name, avatar upload (Supabase Storage)
Step 2: Country, timezone, language preference
Step 3: Experience level, goals (multi-select checkboxes)
Step 4: Health notes (optional, private)
Step 5: "Hoàn thành → Xem lịch lớp"
- Progress stepper UI
- Skip option
- Lưu từng bước (auto-save)
```

**TASK-027** · Student profile page · **3 SP**
```
Route: /student/profile
- Edit: tên, ảnh, bio, country, timezone, language
- Edit: goals, experience level
- Edit: health notes (private, chỉ cô xem)
- Edit: social links
- Change password section
- Avatar upload: crop → upload R2
```

**TASK-028** · Student dashboard layout · **2 SP**
```
Route: /student/dashboard
- Layout: sidebar (desktop) + bottom nav (mobile)
- Sidebar: Dashboard, Lịch học, Tài liệu, Hồ sơ
- Greeting card: "Chào [Tên]!"
- Placeholder cards: "Buổi học tiếp theo", "Giáo án của bạn", "Gói buổi"
- Mobile bottom nav: 5 tabs (Sprint 1 foundation)
```

**TASK-029** · Teacher dashboard layout hoàn chỉnh · **2 SP**
```
Route: /dashboard
- Sidebar: Tổng quan, Học viên, Nội dung, Lịch học, Cài đặt
- Top bar: thông báo bell, avatar dropdown, logout
- Overview cards: skeleton (fill content later)
- Mobile: hamburger → drawer
```

**TASK-030** · Student list (Teacher) · **3 SP**
```
Route: /dashboard/students
- Bảng: ảnh, tên, email, role, ngày gia nhập, trạng thái
- Search by name/email
- Filter by role, status
- Click row → student detail (Sprint 5)
- Pagination (25/page)
```

**Sprint 3 Total: 22 SP** ✓

---

## Sprint 4 – Content Manager (Teacher)
> Week 4 | Focus: Epic 3 – Teacher CMS
> **Target: 25 SP**

### Goals
- Cô My Trầm tạo/đăng bài viết được hoàn chỉnh
- Quản lý categories/tags
- Upload ảnh, embed video

---

### Tasks

#### 📝 Content Manager (Epic 3)

**TASK-031** · Post list page (Teacher) · **2 SP**
```
Route: /dashboard/content
- Bảng: thumbnail, tiêu đề, type, status badge, ngày, lượt xem
- Filter: status (all/draft/published/scheduled), type, category
- Sort: ngày tạo, ngày đăng, lượt xem
- Bulk actions: delete (confirm), change status
- "Tạo bài mới" button → /dashboard/content/new
```

**TASK-032** · Tiptap editor setup · **5 SP**
```
Cài đặt Tiptap với extensions:
- StarterKit (headings, para, bold, italic, lists, blockquote, code)
- Image (upload via R2 presigned URL)
- YouTube embed (paste link → auto embed)
- Link (với open in new tab option)
- Table (basic)
- CharacterCount
- Placeholder
- Toolbar component: tất cả actions có button với tooltip
- Keyboard shortcuts: Ctrl+B, Ctrl+I, etc.
```

**TASK-033** · Post editor – Basic · **5 SP**
```
Route: /dashboard/content/new và /dashboard/content/[id]/edit
- Tab: Tiếng Việt | English (toggle)
- Trường: title (plain text), excerpt (150 ký tự), body (Tiptap)
- Cover image: upload drag-drop (R2 presigned) + preview
- Right sidebar: status select, publish date, visibility
- Auto-save: debounce 3s → Server Action updatePost
- Save indicator: "Đang lưu..." | "Đã lưu lúc 14:32" | "Lỗi lưu"
- "Xem trước" button → open /blog/[slug]?preview=true in new tab
```

**TASK-034** · Post editor – Media & Meta · **3 SP**
```
Extension của TASK-033:
- Video tab: paste YouTube URL → fetch OG, preview embed
- Audio upload: drag-drop mp3, player preview
- SEO tab: meta title (VI+EN), meta description (VI+EN), OG image
- Character counter cho meta description (160 chars)
- SEO preview: how it looks on Google (rendered preview)
```

**TASK-035** · Post editor – Categories & Tags · **2 SP**
```
- Category selector: radio (1 category), searchable dropdown
- Tag input: type → suggest từ existing → Enter to add, create new
- Tag display: chips với xoá button
```

**TASK-036** · Image upload to R2 · **3 SP**
```
/api/upload/image endpoint:
- Verify auth
- Validate: image only (jpg/png/webp), max 5MB
- Generate presigned POST URL (R2)
- Return { url, presignedData }
Client:
- Upload directly to R2 với presigned POST
- On success: POST /api/upload/confirm → save to DB
- Image optimization: auto-generate WebP via Cloudflare Image Resize
```

**TASK-037** · Categories & Tags management · **2 SP**
```
Route: /dashboard/content/categories
- CRUD categories: name VI+EN, slug, color, sort_order
- CRUD tags: name VI+EN, slug
- Drag to reorder categories
- Merge tags (select 2 tags → merge into 1)
```

**TASK-038** · Scheduled publishing (cronjob) · **3 SP**
```
- Post với status='scheduled' và scheduled_at set
- Vercel Cron: /api/cron/publish-scheduled (every 5 minutes)
- CRON_SECRET verify
- Query posts WHERE status='scheduled' AND scheduled_at <= NOW()
- Update status → 'published', set published_at
- Trigger revalidatePath for blog pages
```

**Sprint 4 Total: 25 SP** ✓

---

## Sprint 5 – Class Types & Schedule (Teacher)
> Week 5 | Focus: Epic 4 Part 1 – Teacher scheduling
> **Target: 23 SP**

### Goals
- Cô My Trầm tạo loại lớp, tạo lịch học (đơn + lặp)
- Lịch công khai hiển thị đúng
- Zoom integration cơ bản

---

### Tasks

#### 📅 Class Types & Sessions (Epic 4)

**TASK-039** · Class types CRUD · **3 SP**
```
Route: /dashboard/schedule/class-types
- List: grid cards, drag reorder
- Create/Edit modal: name VI+EN, description, duration, capacity, price VNĐ+USD, color, level, image upload
- Toggle active/inactive
- Delete (confirm, warn nếu có sessions upcoming)
```

**TASK-040** · Calendar view (Teacher) · **5 SP**
```
Route: /dashboard/schedule
- Week view default (react-big-calendar hoặc custom)
- Month view toggle
- Tạo session: click slot → quick-create modal
  - Chọn class type (auto-fill defaults)
  - Date, time, duration, format (online/offline), capacity, price override
- Session card: màu theo class type, title, time, booking count / capacity
- Session click → detail drawer (right side)
- Today highlight, navigation (prev/next week/month)
```

**TASK-041** · Create single session · **3 SP**
```
Full form: /dashboard/schedule/sessions/new
- Class type (dropdown)
- Date + time picker (timezone-aware)
- Duration (auto từ class type, overridable)
- Format: Online → Zoom fields | Offline → location fields
- Capacity, price (override hoặc dùng class type default)
- Internal notes
- → save → redirect to calendar
```

**TASK-042** · Recurring sessions · **5 SP**
```
Extension của TASK-041:
- Toggle "Lặp lại"
- RRULE builder: weekly (chọn ngày), bi-weekly
- End condition: after N occurrences hoặc end date
- Preview: "Sẽ tạo 12 buổi học (thứ 3 và thứ 5 hàng tuần)"
- Confirm → bulk create sessions (cùng recurrence_id)
- Edit 1 session vs "Edit all" vs "Edit this and following"
```

**TASK-043** · Zoom meeting auto-create · **3 SP**
```
Zoom Server-to-Server OAuth setup:
- /lib/zoom/client.ts: getAccessToken() (cache 1h Redis)
- createMeeting(session): POST /users/me/meetings
  - topic, start_time, duration, timezone, password
- Lưu zoom_meeting_id, zoom_join_url, zoom_host_url, zoom_password vào sessions
- Chỉ tạo Zoom nếu format = 'online'
```

**TASK-044** · Cancel session · **2 SP**
```
Teacher hành động:
- Cancel 1 session: confirm dialog, nhập cancel_reason
- Cancel all recurring: confirm + warn học viên
- Set is_cancelled=true, cancel_reason
- Trigger: inngest event 'session/cancelled'
  → Phase 2: notify học viên đã book
  → Phase 1: log event (không notify chưa có email)
```

**TASK-045** · Edit + Delete session · **2 SP**
```
- Edit: all fields except nếu đã có bookings → warn
- Edit Zoom: nếu thay đổi time → update Zoom meeting API
- Delete: chỉ cho phép nếu chưa có bookings hoặc confirm override
```

**Sprint 5 Total: 23 SP** ✓

---

## Sprint 6 – Public Schedule & Student Booking
> Week 6 | Focus: Epic 4 Part 2 – Student-facing booking
> **Target: 24 SP**

### Goals
- Học viên xem lịch lớp công khai
- Học viên đặt chỗ (credit thủ công Phase 1)
- Waitlist
- Student lịch học cá nhân

---

### Tasks

#### 📅 Student Booking (Epic 4)

**TASK-046** · Public schedule page · **3 SP**
```
Route: /schedule (SSG + revalidate=300)
- List view default (mobile-first)
- Filter pills: loại lớp, format (online/offline), level
- Upcoming sessions cards:
  - Ngày, giờ, tên lớp, duration, format badge
  - Available slots: "4/8 chỗ"
  - Giá: X.XXX.XXX đ / $X
  - CTA: "Đặt chỗ" → /schedule/[sessionId]
- Calendar mini-view toggle (desktop)
- "Đăng nhập để đặt chỗ" nếu chưa auth
```

**TASK-047** · Session detail page · **3 SP**
```
Route: /schedule/[sessionId]
- Full info: tên lớp, cô giáo, ngày giờ, duration, level, format
- Location (offline) hoặc "Zoom – link gửi sau khi đặt chỗ"
- Giá và slots còn lại
- "What to bring" / "Chuẩn bị gì" section
- Book button → auth check → booking flow
- Nếu full: waitlist CTA
```

**TASK-048** · Booking flow (Phase 1 – manual credit) · **5 SP**
```
Route: /schedule/[sessionId]/book
Phase 1: chưa có payment, dùng credit được cô gán thủ công

Step 1: Confirm thông tin buổi học
  - Summary card: class, date, time, price
  - Student thông tin ngắn
  - Credit balance hiển thị

Step 2: Chọn thanh toán Phase 1:
  - Nếu có credit: "Dùng 1 credit" → confirm
  - Nếu không có: "Liên hệ cô để mua gói" (placeholder)
  - Free class (cô set price=0): "Đặt chỗ miễn phí"

Step 3: Confirm → Server Action bookSession()
  - Kiểm tra capacity, no duplicate, credit balance
  - INSERT bookings
  - Decrement credit
  - Redirect → /student/classes + success toast
```

**TASK-049** · Teacher: grant credits manually · **2 SP**
```
Route: /dashboard/students/[id]
- Section "Tín chỉ buổi học"
- Form: số buổi, ghi chú (ví dụ "Mua gói 10 buổi - TT thủ công")
- INSERT session_credits record
- Lịch sử credit transactions
Phase 1: cô ghi nhận thủ công → Phase 2 replace bằng payment flow
```

**TASK-050** · Student: My Classes page · **3 SP**
```
Route: /student/classes
- Tabs: Sắp tới | Đã qua | Đã huỷ
- Session cards: tên lớp, ngày giờ, format, trạng thái
- Nút "Vào Zoom" (hiện 30 phút trước, format=online)
- Nút "Huỷ chỗ" (với confirm + policy)
- Credit balance widget ở top
```

**TASK-051** · Cancel booking (Student) · **2 SP**
```
- Cancel button trong /student/classes
- Confirm dialog: "Huỷ buổi [X]? Credit sẽ được hoàn lại."
- Phase 1: hoàn credit tự động (no cancellation policy yet)
- UPDATE bookings SET status='cancelled', cancelled_at=NOW()
- INSERT credit_transactions (refund +1)
- Toast: "Đã huỷ. Credit đã được hoàn vào tài khoản."
```

**TASK-052** · Waitlist · **3 SP**
```
- Khi session full: CTA "Vào danh sách chờ"
- INSERT waitlist với position (auto-increment per session)
- Student thấy position của mình: "Bạn đang ở vị trí #2 trong danh sách chờ"
- Khi có người huỷ:
  - Auto-notify waitlist #1 (console.log Phase 1, email Phase 2)
  - 24h để confirm, sau đó qua #2
```

**TASK-053** · Session detail: Bookings list (Teacher) · **3 SP**
```
Route: /dashboard/schedule/sessions/[id]
- Info: session details, Zoom join/host link
- Bookings list: ảnh, tên, trạng thái, thời gian book
- Mark attendance: checkbox từng học viên (sau buổi)
- Add note per session
- Cancel session button
```

**Sprint 6 Total: 24 SP** ✓

---

## Sprint 7 – Polish, Bilingual, SEO & Mobile
> Week 7 | Focus: Quality, i18n hoàn chỉnh, PWA
> **Target: 22 SP**

### Goals
- Platform bilingual VI/EN hoàn chỉnh
- Mobile experience tốt
- PWA installable
- Performance Lighthouse > 90

---

### Tasks

#### 🌍 i18n Hoàn chỉnh

**TASK-054** · Translation keys – public pages · **3 SP**
```
vi.json + en.json cho:
- Navigation, footer, common UI (buttons, labels, errors)
- Homepage sections
- About page
- Classes page
- Blog listing + post
- Schedule page
- Auth pages (login, register, forgot-password)
- Error pages (404, 500, unauthorized)
Tổng: ~200-300 keys
```

**TASK-055** · Translation keys – Student portal · **2 SP**
```
- Student dashboard
- Student profile
- My classes page
- Booking flow
- Waitlist
~100 keys
```

**TASK-056** · Language switcher + persistence · **2 SP**
```
- Language toggle trong header (public) và settings (authenticated)
- Lưu vào: cookie (public), profiles.language (authenticated)
- URL locale prefix: /vi/* và /en/* hoặc cookie-based (no URL change)
- Chọn cookie-based để không break links
```

---

#### 📱 Mobile & PWA

**TASK-057** · PWA manifest + Service Worker · **3 SP**
```
next-pwa config:
- manifest.json: name, short_name, icons (generate từ logo), display:standalone, theme_color
- Service Worker: cache-first cho app shell
- Stale-while-revalidate cho API responses
- Offline fallback page: /offline.html
- iOS: apple-touch-icon, apple-mobile-web-app-capable meta
```

**TASK-058** · Mobile layout audit & fixes · **3 SP**
```
Test trên: iPhone SE (375px), iPhone 14 (390px), Samsung A54 (412px)
Fix:
- Bottom padding cho fixed bottom nav
- Safe area insets (iPhone notch, home indicator)
- Touch target minimum 44px audit
- Form input font-size 16px (prevent iOS zoom)
- Table horizontal scroll
- Image responsive
- Modal full-screen trên mobile
```

**TASK-059** · Student bottom tab navigation (Mobile) · **2 SP**
```
Component: BottomTabBar (chỉ render trên mobile: < lg breakpoint)
Tabs: Home | Lịch học | Học tập | Thông báo | Tôi
- Active state: icon + label highlight màu primary
- Badge số cho Thông báo
- Safe area bottom padding
- Không render trong Teacher dashboard
```

---

#### ⚡ Performance

**TASK-060** · Image optimization · **2 SP**
```
- next/image cho tất cả ảnh (auto WebP, lazy load)
- Cloudflare R2 + Image Resizing cho ảnh user upload
- Blur placeholder (blurhash) cho images
- OG images: tự generate với next/og (satori)
- Priority load cho above-fold images
```

**TASK-061** · Core Web Vitals audit · **2 SP**
```
Run Lighthouse CI trên:
- Homepage
- Blog listing
- Blog post
- Public schedule
Target: Performance >90, SEO=100, Accessibility >90, Best Practices=100
Fix: font loading, layout shift, LCP image priority, JS bundle size
```

**TASK-062** · Error pages · **1 SP**
```
- /not-found.tsx: 404 với navigation về home
- /error.tsx: 500 với retry button
- loading.tsx: skeleton screens cho tất cả routes
- Suspense boundaries đúng chỗ
```

**TASK-063** · Sentry setup · **2 SP**
```
- @sentry/nextjs: capture frontend + server errors
- Source maps upload (CI/CD)
- User context trong errors (userId, role)
- Test: throw error → verify Sentry receives
- Alert: email khi new issue
```

**Sprint 7 Total: 22 SP** ✓

---

## Sprint 8 – YTT Landing Page, Content Polish & Phase 1 UAT
> Week 8 | Focus: YTT page, final polish, User Acceptance Testing
> **Target: 20 SP**

### Goals
- YTT 200h landing page chuyên nghiệp
- Teacher content flow tested end-to-end
- Student booking flow tested end-to-end
- Phase 1 launch-ready ✅

---

### Tasks

#### 🧘 YTT Landing Page (Epic 1 – Epic 8 teaser)

**TASK-064** · YTT 200h Landing Page · **5 SP**
```
Route: /ytt (SSG)
- Hero: "Trở thành Giáo Viên Yoga" + stunning photo
- "Chương trình là gì": 200h breakdown overview
- Curriculum preview: 4-5 module names (teaser)
- Who is this for: bullet points
- Instructor section: cô My Trầm credentials, photos
- Schedule: cohort dates, format (online/offline/hybrid)
- Investment: giá VNĐ + USD, payment plan options
- FAQ accordion: 6-8 câu hỏi thường gặp
- CTA sticky: "Đăng ký tư vấn" → /contact hoặc tally form
- Testimonials: 2-3 từ học viên cũ (if available)
- SEO: keywords "yoga teacher training Vietnam", "YTT 200h online"
```

**TASK-065** · Contact / Tư vấn form · **2 SP**
```
Route: /contact
- Form: tên, email, điện thoại, quan tâm đến (lớp thường/YTT/1-1), tin nhắn
- Submit → Resend email tới cô My Trầm
- Phase 1: email notification only (không lưu DB)
- Thank you page
- Google reCAPTCHA (optional, add nếu spam)
```

---

#### 🔧 Bug Fixes & Polish

**TASK-066** · Teacher: full content workflow test · **2 SP**
```
Test end-to-end:
1. Tạo bài mới → đặt ảnh → viết content → schedule publish
2. Verify bài hiện trên /blog đúng giờ
3. Edit bài đã đăng → verify cache invalidation
4. Delete bài → verify removed từ listing
5. Fix tất cả bugs phát hiện
```

**TASK-067** · Student: full booking workflow test · **2 SP**
```
Test end-to-end:
1. Register → onboarding → browse schedule
2. Cô grant credit → student book class
3. Student cancel → credit refund
4. Session full → join waitlist → view position
5. Teacher mark attendance
6. Fix bugs
```

**TASK-068** · Notification bell (In-app skeleton) · **3 SP**
```
Basic notification system (Phase 1 subset):
- notifications table đã có từ schema
- Bell icon với unread count
- Insert notification khi: booking confirmed, booking cancelled
- Mark as read khi click
- Real-time: Supabase Realtime subscription cho notifications table
(Full notification system Phase 3 Epic 12)
```

**TASK-069** · Teacher: Student detail page · **2 SP**
```
Route: /dashboard/students/[id]
- Profile summary: ảnh, tên, email, role, country, join date
- Booking history (last 10): class, date, attendance status
- Credit balance + transactions
- Health notes (private)
- Manual grant/deduct credit form
- "Giao giáo án" button (placeholder, Epic 7)
```

**TASK-070** · Analytics: Basic page views · **1 SP**
```
- Plausible Analytics script trong layout
- GA4 script (gtag)
- Google Search Console: submit sitemap
- Verify tracking working
```

**TASK-071** · Phase 1 checklist & deploy · **3 SP**
```
Pre-launch checklist:
□ All pages load <3s (Vercel Edge)
□ Lighthouse scores >90 on all public pages
□ Mobile tested: iOS Safari, Android Chrome
□ Forms all working (contact, booking, auth)
□ Emails sending (Resend): registration confirm, welcome
□ Zoom integration tested: create meeting, get join URL
□ Error pages look good
□ sitemap.xml và robots.txt correct
□ Analytics firing
□ Sentry receiving events
□ SSL cert valid (Cloudflare)
□ Custom domain mytram.yoga pointing correctly

Deploy:
- Merge staging → main
- Run DB migrations production
- Smoke test production
- 🚀 Launch
```

**Sprint 8 Total: 20 SP** ✓

---

## Sprint Summary

| Sprint | Focus | Stories | SP | Cumulative |
|--------|-------|---------|-----|-----------|
| Sprint 1 | Foundation & Infrastructure | ~10 tasks | 23 | 23 |
| Sprint 2 | Public Website & Blog | ~10 tasks | 24 | 47 |
| Sprint 3 | Auth Full + Student Reg | ~8 tasks | 22 | 69 |
| Sprint 4 | Content Manager (Teacher) | ~8 tasks | 25 | 94 |
| Sprint 5 | Class Types & Schedule | ~7 tasks | 23 | 117 |
| Sprint 6 | Public Schedule & Booking | ~8 tasks | 24 | 141 |
| Sprint 7 | Polish, i18n, PWA, Perf | ~10 tasks | 22 | 163 |
| Sprint 8 | YTT Landing + UAT + Launch | ~8 tasks | 20 | 183 |
| **Total** | | **71 tasks** | **183 SP** | |

---

## Dependency Map

```
Sprint 1 (Infra)
    ↓
Sprint 2 (Public Web)          Sprint 3 (Auth)
    ↓                               ↓
Sprint 4 (Content Manager) ←── requires Auth (S3)
    ↓
Sprint 5 (Teacher Schedule) ←── requires Content (S4), Auth (S3)
    ↓
Sprint 6 (Student Booking) ←── requires Schedule (S5), Auth (S3)
    ↓
Sprint 7 (Polish & PWA) ←── requires everything above
    ↓
Sprint 8 (UAT & Launch)
```

---

## Phase 1 Tech Debt Log
> Items deliberately deferred to Phase 2+

| Item | Deferred to | Reason |
|------|-------------|--------|
| Payment integration (Stripe + PayOS) | Phase 2 | Phase 1 dùng manual credit |
| Email notifications (full Epic 12) | Phase 2 | Chỉ cơ bản trong S8 |
| Video analytics (watch time tracking) | Phase 3 | Cần player custom |
| Full-text search | Phase 3 | Supabase FTS Phase 1, Algolia Phase 3 |
| Cancellation policy enforcement | Phase 2 | Sau khi có payment |
| Social post management (Epic 3 F3.5) | Phase 3 | Not critical for launch |
| Zoom attendance auto-sync | Phase 3 | Webhook phức tạp |
| Student notes (Epic 6) | Phase 3 | Needs full student portal |
| Mobile PWA push notification | Phase 4 | Needs notification system |
| Teacher analytics dashboard | Phase 4 | Needs data history |

---

## Definition of Done – Phase 1

### Must Have (P0 – Launch blockers)
- [ ] mytram.yoga live, SSL valid, fast (<3s)
- [ ] Cô đăng nhập → viết bài → publish → hiện trên /blog
- [ ] Cô tạo lịch lớp → hiện trên /schedule
- [ ] Học viên đăng ký → onboarding hoàn chỉnh
- [ ] Học viên đặt lớp (credit thủ công) → nhận confirmation
- [ ] Mobile responsive (iOS + Android)
- [ ] Bilingual VI + EN toggle
- [ ] SEO meta tags đầy đủ

### Should Have (P1 – Launch trong 2 tuần sau)
- [ ] YTT landing page
- [ ] Recurring sessions
- [ ] Waitlist
- [ ] Cancel booking + credit refund
- [ ] PWA installable
- [ ] Contact form

### Nice to Have (P2 – Phase 2)
- [ ] Zoom auto-create
- [ ] Google Calendar sync
- [ ] Real-time booking count update
- [ ] Teacher attendance marking

---

## Vibe Coding Guidelines cho Phase 1

> Áp dụng cho workflow Rocket.new / Cursor / Codex

```
Prompt structure cho mỗi task:

"Tôi đang build [feature name] cho app My Trầm Yoga.
Stack: Next.js 15 App Router, TypeScript, Tailwind, shadcn/ui,
Supabase (Drizzle ORM), Zustand, TanStack Query.

Context files cần attach:
- /lib/drizzle/schema.ts (relevant tables)
- /lib/supabase/server.ts
- /types/index.ts
- Component cần build kế thừa từ: [parent component nếu có]

Task: [mô tả TASK-XXX]

Acceptance Criteria:
[paste từ sprint plan]

Constraints:
- Dùng Server Actions cho mutations
- Dùng Server Components cho data fetching
- Bilingual: tất cả text dùng useTranslations() từ next-intl
- Error handling: toast notifications (sonner)
- Loading states: skeleton components
- Mobile-first Tailwind classes
```

**Task order recommendation để minimize context switching:**
1. TASK-001 → TASK-005 (Infra trong 1 session)
2. TASK-006 → TASK-010 (Auth + i18n trong 1 session)
3. TASK-017 → TASK-020 (Blog CRUD trong 1 session)
4. TASK-031 → TASK-036 (Editor trong 2 sessions)
5. TASK-039 → TASK-045 (Schedule teacher trong 2 sessions)
6. TASK-046 → TASK-053 (Booking trong 2 sessions)
```

***
