Đây là toàn bộ nội dung `epic-1.md` — copy từ đây:

***

```markdown
# Epic 1 – Public Website & Branding (VI/EN)
> Platform: My Trầm Yoga | Phase: 1 – MVP
> Last updated: 2026-03-25

---

## Mục tiêu Epic

Xây dựng toàn bộ mặt tiền public của website – nơi khách truy cập lần đầu, học viên tìm hiểu và đăng ký, đối tác/học viên quốc tế tiếp cận cô My Trầm. Tất cả trang đều có **ngôn ngữ Tiếng Việt (mặc định) và Tiếng Anh**, chuyển đổi qua một nút toggle góc trên cùng.

---

## Định nghĩa chung

- **i18n**: Sử dụng `next-intl`. Mỗi trang có file dịch `vi.json` và `en.json`.
- **Language Toggle**: Button [VI | EN] sticky trên navbar, lưu preference vào `localStorage` và cookie.
- **CMS-friendly**: Nội dung trang cô My Trầm tự cập nhật được từ Teacher Dashboard.
- **SEO**: Mỗi trang có `<title>`, `<meta description>`, Open Graph (VI + EN), structured data JSON-LD.
- **Responsive**: Mobile-first, test trên 320px → 1440px+.
- **Performance**: Lighthouse score ≥ 90.

---

## F1.0 – Language Switcher (Global Component)

**US-1.0.1** – Toggle ngôn ngữ
> *Là visitor, tôi muốn nhấn nút [VI | EN] trên navbar để chuyển toàn bộ nội dung website sang ngôn ngữ tôi chọn, không cần reload trang.*

**Acceptance Criteria:**
- [ ] Navbar hiển thị nút toggle `VI | EN` ở góc phải trên
- [ ] Khi nhấn: toàn bộ text chuyển sang ngôn ngữ mới (không reload, dùng next-intl)
- [ ] Ngôn ngữ lưu vào `localStorage` + cookie `NEXT_LOCALE`
- [ ] Lần sau truy cập lại đúng ngôn ngữ đã chọn
- [ ] URL phản ánh locale: `/vi/...` hoặc `/en/...`
- [ ] Mặc định là `vi`

**US-1.0.2** – Giữ ngôn ngữ khi điều hướng
> *Là visitor đang xem tiếng Anh, khi click sang trang khác vẫn giữ tiếng Anh.*

**Acceptance Criteria:**
- [ ] Tất cả internal link giữ locale hiện tại
- [ ] Router middleware tự động redirect đúng locale

**Technical Notes:**
- `next-intl` middleware: `locales: ['vi', 'en']`, `defaultLocale: 'vi'`
- Mọi string hardcode → `messages/vi.json` và `messages/en.json`

---

## F1.1 – Trang Chủ (Home Page)

**US-1.1.1** – Hero Section
> *Là visitor mới, tôi muốn thấy ngay ảnh/video nền đẹp với tagline của cô My Trầm.*

**Acceptance Criteria:**
- [ ] Hero full-width: ảnh hoặc video loop
- [ ] Tagline VI/EN: "Cân bằng từ bên trong – Phục hồi từng hơi thở" / "Balance from Within – Restore with Every Breath"
- [ ] 2 CTA: "Xem lịch lớp" + "Tìm hiểu YTT 200h"
- [ ] Mobile optimized

**US-1.1.2** – Giới thiệu ngắn cô My Trầm
> *Tôi muốn thấy ảnh và đoạn giới thiệu ngắn về cô.*

**Acceptance Criteria:**
- [ ] Ảnh chân dung + text tối đa 3 câu
- [ ] Link "Xem thêm" → /about
- [ ] VI và EN

**US-1.1.3** – Danh sách lớp nổi bật
> *Tôi muốn thấy 3–4 lớp nổi bật để biết lớp có phù hợp không.*

**Acceptance Criteria:**
- [ ] 3–4 class cards: tên, ảnh/icon, mô tả 1 câu, giá, CTA
- [ ] Link "Xem tất cả lớp" → /classes
- [ ] Dữ liệu từ DB (không hardcode)

**US-1.1.4** – YTT 200h Banner
> *Tôi muốn thấy section giới thiệu chương trình đào tạo giáo viên.*

**Acceptance Criteria:**
- [ ] Banner: tiêu đề, 3–4 bullet nổi bật, CTA → /ytt-200h

**US-1.1.5** – Testimonials
> *Tôi muốn đọc cảm nhận học viên cũ để tin tưởng hơn.*

**Acceptance Criteria:**
- [ ] 3–5 cards: ảnh, tên, quốc gia/thành phố, quote
- [ ] Học viên quốc tế có thể quote tiếng Anh
- [ ] Cô tự thêm/sửa từ dashboard

**US-1.1.6** – Video nổi bật
> *Tôi muốn xem 1 video YouTube của cô ngay trên trang chủ.*

**Acceptance Criteria:**
- [ ] YouTube embed, không autoplay
- [ ] Cô chọn video này từ dashboard

**US-1.1.7** – Social & Newsletter CTA
> *Tôi muốn follow cô trên mạng xã hội và đăng ký nhận bài mới.*

**Acceptance Criteria:**
- [ ] Icon links: YouTube, Facebook, Instagram
- [ ] Form đăng ký email (tên + email) → welcome email

---

## F1.2 – Trang About

**US-1.2.1** – Câu chuyện cá nhân
> *Tôi muốn đọc hành trình yoga của cô My Trầm.*

**Acceptance Criteria:**
- [ ] Rich text + ảnh xen kẽ, ngôi thứ nhất
- [ ] Cô tự cập nhật (WYSIWYG editor), có VI và EN

**US-1.2.2** – Triết lý dạy học
> *Tôi muốn hiểu phương pháp dạy của cô.*

**Acceptance Criteria:**
- [ ] 3–5 bullets hoặc đoạn văn, ảnh minh hoạ, VI và EN

**US-1.2.3** – Credentials & Chứng chỉ
> *Tôi muốn biết cô có chứng chỉ gì.*

**Acceptance Criteria:**
- [ ] List: tên chứng chỉ, cơ quan cấp, năm; logo nếu có
- [ ] Cô tự cập nhật

**US-1.2.4** – Gallery ảnh
> *Tôi muốn xem ảnh lớp học của cô.*

**Acceptance Criteria:**
- [ ] Grid 6–12 ảnh, lazy load, lightbox khi click
- [ ] Cô upload/xoá từ dashboard

**US-1.2.5** – CTA cuối trang About
> *Sau khi đọc, tôi muốn biết bước tiếp theo.*

**Acceptance Criteria:**
- [ ] Block CTA: "Đăng ký lớp học" + "Tìm hiểu YTT 200h"

---

## F1.3 – Trang Classes

**US-1.3.1** – Danh sách lớp
> *Tôi muốn xem tất cả lớp đang mở.*

**Acceptance Criteria:**
- [ ] Class cards: tên, mô tả, loại, giá, lịch, CTA booking

**US-1.3.2** – Filter & Search
> *Tôi muốn lọc lớp theo loại.*

**Acceptance Criteria:**
- [ ] Filter pills: Tất cả | Phục hồi | Cân bằng | 1-1 | Online | Offline
- [ ] Client-side filter, không reload
- [ ] Search box theo tên lớp

**US-1.3.3** – Trang chi tiết lớp
> *Tôi muốn xem đầy đủ thông tin 1 lớp trước khi đặt chỗ.*

**Acceptance Criteria:**
- [ ] URL: `/classes/[slug]`
- [ ] Mô tả đầy đủ VI/EN, lợi ích, ai phù hợp, lịch tháng, giá
- [ ] CTA → Booking flow (Epic 4)
- [ ] Breadcrumb + SEO meta riêng

---

## F1.4 – Trang Blog & Video

**US-1.4.1** – Danh sách bài viết/video
> *Tôi muốn xem danh sách bài gần đây.*

**Acceptance Criteria:**
- [ ] Grid: thumbnail, tiêu đề, ngày, excerpt, tag
- [ ] Tab: Tất cả | Bài viết | Video | Series
- [ ] Pagination hoặc infinite scroll

**US-1.4.2** – Đọc bài viết chi tiết
> *Tôi muốn đọc bài đầy đủ với hình và video nhúng.*

**Acceptance Criteria:**
- [ ] URL: `/blog/[slug]`
- [ ] Rich text + YouTube embed
- [ ] Share: Facebook + copy link
- [ ] Bài viết liên quan ở cuối

**US-1.4.3** – Xem video nhúng
> *Tôi muốn xem video YouTube của cô ngay trên web.*

**Acceptance Criteria:**
- [ ] Embed 16:9, responsive, không autoplay
- [ ] Link "Xem trên YouTube" dự phòng

**US-1.4.4** – Filter theo tag
> *Tôi muốn lọc bài theo chủ đề.*

**Acceptance Criteria:**
- [ ] Tag pills, click → filter, URL shareable: `/blog?tag=phuc-hoi`

---

## F1.5 – Trang YTT 200h Landing

**US-1.5.1** – Hero YTT
> *Là người muốn trở thành giáo viên yoga, tôi muốn thấy chương trình ngay.*

**Acceptance Criteria:**
- [ ] Hero: tiêu đề lớn VI/EN, CTA "Đăng ký ngay" + "Tải brochure (PDF)"

**US-1.5.2** – Tổng quan chương trình
> *Tôi muốn biết 200h gồm gì, format và thời gian.*

**Acceptance Criteria:**
- [ ] Infographic/icon grid: số giờ, format, thời gian hoàn thành, các module chính

**US-1.5.3** – Curriculum Preview
> *Tôi muốn xem sơ qua nội dung học.*

**Acceptance Criteria:**
- [ ] Accordion list các module: tên, số giờ, 3–5 topics
- [ ] Cô tự cập nhật từ dashboard

**US-1.5.4** – Điều kiện & Lịch khai giảng
> *Tôi muốn biết điều kiện tham gia và lịch khai giảng.*

**Acceptance Criteria:**
- [ ] Requirements section
- [ ] Bảng cohort: ngày bắt đầu, kết thúc, số chỗ còn
- [ ] Badge: "Đang mở" / "Sắp mở" / "Hết chỗ"

**US-1.5.5** – Học phí & Thanh toán
> *Tôi muốn biết học phí và có thể trả góp không.*

**Acceptance Criteria:**
- [ ] Hiển thị giá VND và USD
- [ ] Tùy chọn: full payment hoặc trả góp 2–3 đợt
- [ ] Policy hoàn tiền

**US-1.5.6** – FAQ chương trình YTT
> *Tôi muốn tìm câu trả lời ngay mà không cần nhắn tin cô.*

**Acceptance Criteria:**
- [ ] Accordion ≥ 8 câu FAQ, VI và EN
- [ ] Cô thêm/sửa/xoá từ dashboard

---

## F1.6 – Trang Contact

**US-1.6.1** – Form liên hệ
> *Tôi muốn gửi câu hỏi mà không rời website.*

**Acceptance Criteria:**
- [ ] Form: tên, email, phone (optional), chủ đề, nội dung
- [ ] Gửi → email notification tới cô My Trầm
- [ ] Confirmation: "Cô sẽ phản hồi trong 24h"
- [ ] reCAPTCHA v3

**US-1.6.2** – Thông tin liên lạc
> *Tôi muốn thấy các kênh liên lạc của cô.*

**Acceptance Criteria:**
- [ ] Email, phone, Zalo/WhatsApp link
- [ ] Social links: YouTube, Facebook, Instagram
- [ ] Map/địa chỉ nếu có studio offline

---

## F1.7 – SEO & Structured Data

**US-1.7.1** – SEO metadata
> *Tôi muốn website dễ tìm trên Google cả VI lẫn EN.*

**Acceptance Criteria:**
- [ ] `<title>` và `<meta description>` riêng mỗi trang, theo locale
- [ ] Open Graph + Twitter Card
- [ ] Canonical URL, robots.txt, sitemap.xml tự động

**US-1.7.2** – JSON-LD Structured Data
> *Tôi muốn lớp học và bài viết có rich snippet trên Google.*

**Acceptance Criteria:**
- [ ] Trang chủ: `Organization`
- [ ] Classes: `Course` hoặc `Event`
- [ ] Blog: `Article`
- [ ] YTT 200h: `Course`

---

## F1.8 – Navigation & Footer

**US-1.8.1** – Navbar responsive
> *Tôi muốn điều hướng dễ dàng trên mọi thiết bị.*

**Acceptance Criteria:**
- [ ] Desktop: logo, links, VI/EN toggle, Login, Book Now
- [ ] Mobile: hamburger → full-screen overlay
- [ ] Sticky navbar, active state

**US-1.8.2** – Footer
> *Tôi muốn tìm thông tin cơ bản từ footer.*

**Acceptance Criteria:**
- [ ] Cột 1: Logo + social links
- [ ] Cột 2: Sitemap
- [ ] Cột 3: Contact info
- [ ] Cột 4: Newsletter mini form
- [ ] Bottom: © My Trầm Yoga | Privacy | Terms

---

## Thiết kế & UX Notes

| Element | Gợi ý |
|---------|-------|
| Primary color | Xanh sage / xanh lá nhạt |
| Accent | Vàng đất / terracotta nhẹ |
| Background | Trắng kem #FAF9F6 |
| Heading font | Cormorant Garamond hoặc Playfair Display |
| Body font | Inter hoặc DM Sans |
| Tone ảnh | Sáng, ấm, thiên nhiên, minimalist |

---

## Definition of Done – Epic 1

- [ ] Tất cả trang render đúng VI và EN khi toggle
- [ ] Lighthouse ≥ 90 (Performance, Accessibility, SEO) desktop & mobile
- [ ] Mọi nội dung text cô tự cập nhật từ dashboard
- [ ] Tất cả ảnh có alt text VI + EN
- [ ] Form liên hệ gửi được + email notification
- [ ] Sitemap.xml + robots.txt hoạt động
- [ ] OG preview đúng khi share lên Facebook/Zalo
- [ ] Cross-browser: Chrome, Safari, Firefox, Edge
- [ ] Responsive: 320px, 768px, 1024px, 1440px

---
*Epic tiếp theo: Epic 2 – Auth & User Management*
```

***

