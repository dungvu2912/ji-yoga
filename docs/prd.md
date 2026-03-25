File tồn tại trong sandbox nhưng link tải bị lỗi do giới hạn kỹ thuật của phiên này. Cách đơn giản nhất: **copy nội dung bên dưới rồi tự tạo file** trên máy bạn.

***

### 📄 `prd.md` — Copy nội dung này:

```markdown
# PRD – My Trầm Yoga Platform
> Yoga Balance & Restore | Đào tạo giáo viên 200h
> Version: 0.1 | Status: Draft | Last updated: 2026-03-25

---

## 1. Tổng quan sản phẩm

### 1.1 Mục tiêu
Xây dựng một platform web (mobile-responsive, sau đó có PWA/app) cho **cô My Trầm** – giáo viên yoga cân bằng & phục hồi – để:
- Quản lý và đăng nội dung (bài viết, video từ YouTube / Facebook / IG)
- Quản lý lịch dạy, booking, thanh toán
- Tổ chức giáo án riêng cho từng học viên và nhóm học viên
- Triển khai chương trình đào tạo giáo viên 200 giờ (YTT 200h)
- Dùng AI agent để hỗ trợ viết nội dung theo phong cách riêng của cô, quản lý lịch và đăng bài tự động

### 1.2 Người dùng

| Role | Mô tả |
|------|--------|
| **Teacher (Admin)** | Cô My Trầm – quản lý toàn bộ platform |
| **Regular Student** | Học viên lớp thường (phục hồi, cân bằng, nhóm, 1-1) – cả VN lẫn quốc tế |
| **YTT Student** | Học viên chương trình đào tạo giáo viên 200h |
| **Guest / Visitor** | Khách chưa đăng nhập – xem trang public, đăng ký |

### 1.3 Thị trường mục tiêu
- **Chính:** Học viên người Việt trong nước
- **Mở rộng:** Học viên người Việt và quốc tế tại Singapore, Mỹ và các nước khác
- **Ngôn ngữ:** Tiếng Việt (mặc định) + Tiếng Anh (toggle button VI/EN)

### 1.4 Nguyên tắc thiết kế
- **Web-first**, mobile-responsive; PWA sau; native app là roadmap dài hạn
- **Teacher-centric**: giảm tải vận hành tối đa cho cô My Trầm
- **AI-augmented**: AI là lớp hỗ trợ, không thay thế giọng văn/phong cách cô
- **Bilingual**: mọi trang public đều có bản VI và EN, chuyển đổi bằng 1 nút
- **Phase-by-phase**: MVP nhẹ, scale dần từng module

---

## 2. Kiến trúc hệ thống (High-Level)

### 2.1 Tech Stack gợi ý

| Layer | Lựa chọn |
|-------|-----------|
| Frontend | Next.js 15 (App Router) + TailwindCSS + shadcn/ui |
| i18n | next-intl (VI mặc định, EN toggle) |
| Backend / API | Next.js API Routes + tRPC hoặc Hono |
| Database | PostgreSQL (Supabase hoặc Neon) |
| Auth | Supabase Auth hoặc Clerk |
| File Storage | Supabase Storage hoặc Cloudflare R2 |
| Video (private) | Cloudflare Stream (YTT lessons) |
| Video (public) | YouTube embed |
| Payment | Stripe + PayOS / VNPay |
| Email | Resend + React Email |
| AI | OpenAI GPT-4o / Claude – qua Vercel AI SDK hoặc n8n |
| Automation | n8n (self-hosted) |
| Hosting | Vercel |
| Mobile future | PWA → React Native |

---

## 3. Data Model (High-Level Entities)

- User { id, name, email, avatar, role, language_pref, profile }
- Post { id, title_vi, title_en, body_vi, body_en, slug, status, tags }
- Video { id, title_vi, title_en, source, embed_url, thumbnail }
- Class { id, name_vi, name_en, type, schedule, price_config }
- Booking { id, student, class, session_date, status, payment }
- Curriculum { id, name, type, modules[], assigned_to }
- Module { id, title_vi, title_en, lessons[], order, unlock_condition }
- Lesson { id, type, content_vi, content_en, completions[] }
- Payment { id, user, amount, currency, type, status, provider }
- Notification { id, user, channel, content, sent_at }
- AIGeneratedContent { id, type, input, output, status, approved_by }

---

## 4. Phân chia Phase

| Phase | Epics | Mục tiêu |
|-------|-------|-----------|
| Phase 1 – MVP | Epic 1, 2, 3, 4 (basic) | Website live VI/EN, blog/video, lịch lớp |
| Phase 2 – Core Ops | Epic 4 (full), 5, 12 | Booking đầy đủ, thanh toán, nhắc lịch |
| Phase 3 – Student Portal | Epic 6, 7 | Login học viên, giáo án cá nhân |
| Phase 4 – YTT 200h | Epic 8, 9 | Chương trình 200h, quiz, certificate |
| Phase 5 – AI & Scale | Epic 10, 11, 13 | AI nội dung, analytics, PWA |

---

## 5. Epic Index

| # | Epic | Phase |
|---|------|-------|
| Epic 1 | Public Website & Branding (VI/EN) | 1 |
| Epic 2 | Auth & User Management | 1 |
| Epic 3 | Content Management | 1 |
| Epic 4 | Scheduling & Booking | 1–2 |
| Epic 5 | Payment & Membership | 2 |
| Epic 6 | Student Portal | 3 |
| Epic 7 | Curriculum Builder (Giáo án) | 3 |
| Epic 8 | YTT 200h Program | 4 |
| Epic 9 | Community & Interaction | 4 |
| Epic 10 | Analytics & Reporting | 5 |
| Epic 11 | AI Assistant | 5 |
| Epic 12 | Notifications & Automation | 2 |
| Epic 13 | Mobile / PWA | 5 |
```

***
