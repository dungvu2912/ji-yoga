```markdown
# Epic 3 – Content Management
> Platform: My Trầm Yoga | Phase: 1 – MVP
> Last updated: 2026-03-25

---

## Mục tiêu Epic

Xây dựng hệ thống để cô My Trầm tự quản lý toàn bộ nội dung: viết và đăng bài blog, nhúng video từ YouTube/Facebook/IG, quản lý tags/categories, lên lịch đăng bài, chia sẻ link, chỉnh sửa và xoá. Đây là trái tim của "hub nội dung" – nơi cô thể hiện phong cách và kiến thức của mình.

---

## Định nghĩa chung

- **Rich text editor**: Tiptap hoặc BlockNote (headings, bold, italic, list, image, embed, quote)
- **Bilingual content**: Mỗi bài có `title_vi`, `title_en`, `body_vi`, `body_en` – cô có thể điền 1 hoặc cả 2
- **Content types**: `article` (bài viết chữ) | `video` (video nhúng) | `series` (nhóm bài)
- **Status**: `draft` | `scheduled` | `published` | `archived`
- **Slug**: tự động sinh từ title, có thể sửa tay
- **Media**: ảnh lưu Supabase Storage / Cloudflare R2, video dùng YouTube embed

---

## F3.1 – Quản lý bài viết (Blog/Article)

### User Stories

**US-3.1.1** – Tạo bài viết mới
> *Là cô My Trầm, tôi muốn viết bài blog mới với tiêu đề, nội dung phong phú, ảnh và video nhúng.*

**Acceptance Criteria:**
- [ ] Nút "Viết bài mới" trong Teacher Dashboard > Content
- [ ] Editor gồm: tiêu đề (VI + EN), nội dung rich text (VI + EN), ảnh thumbnail, tags, category, SEO meta (tự điền hoặc AI gợi ý)
- [ ] Toolbar editor: heading H2/H3, bold, italic, bullet list, numbered list, blockquote, link, ảnh inline, YouTube embed, divider
- [ ] Auto-save draft mỗi 30 giây (hiện "Đã lưu lúc HH:mm")
- [ ] Có thể lưu draft mà không cần điền đủ

**US-3.1.2** – Nhúng video YouTube vào bài viết
> *Khi viết bài, tôi muốn dán link YouTube để video hiện ngay trong bài.*

**Acceptance Criteria:**
- [ ] Trong editor: nút "Nhúng video" hoặc paste URL YouTube → auto-convert thành embed block
- [ ] Preview embed trong editor (không cần preview riêng)
- [ ] Hỗ trợ cả youtube.com và youtu.be
- [ ] Video responsive 16:9 khi publish

**US-3.1.3** – Upload ảnh vào bài viết
> *Tôi muốn chèn ảnh vào giữa bài viết.*

**Acceptance Criteria:**
- [ ] Kéo thả hoặc click upload ảnh trực tiếp trong editor
- [ ] Resize và căn chỉnh: trái / giữa / phải
- [ ] Auto-compress ảnh > 2MB trước khi upload
- [ ] Hỗ trợ: jpg, png, webp, gif
- [ ] Alt text field cho accessibility & SEO

**US-3.1.4** – Đặt ảnh thumbnail cho bài
> *Tôi muốn mỗi bài có ảnh đại diện đẹp khi hiện trên danh sách blog và khi share lên mạng xã hội.*

**Acceptance Criteria:**
- [ ] Upload thumbnail riêng (khác ảnh trong bài)
- [ ] Preview xem như thẻ blog sẽ trông ra sao
- [ ] Tự động dùng làm OG image khi share Facebook/Zalo

**US-3.1.5** – Publish bài viết
> *Tôi muốn đăng bài ngay hoặc lên lịch đăng vào thời điểm cụ thể.*

**Acceptance Criteria:**
- [ ] Nút "Đăng ngay" → status `published`, hiện ngay trên web
- [ ] Nút "Lên lịch" → chọn ngày giờ → status `scheduled`, tự publish đúng giờ
- [ ] Confirmation toast: "Bài đã được đăng lúc HH:mm DD/MM/YYYY"
- [ ] Bài published hiện trong danh sách blog theo thứ tự mới nhất

**US-3.1.6** – Chỉnh sửa bài đã đăng
> *Tôi muốn sửa nội dung bài viết đã publish (sửa lỗi, cập nhật thông tin).*

**Acceptance Criteria:**
- [ ] Nút "Chỉnh sửa" trên mỗi bài trong Content Manager
- [ ] Sửa xong → "Lưu thay đổi" → cập nhật ngay trên web
- [ ] Lưu lại `updated_at` timestamp
- [ ] Không tạo URL mới (giữ slug cũ để tránh mất SEO)

**US-3.1.7** – Xoá bài viết
> *Tôi muốn xoá bài viết không còn phù hợp.*

**Acceptance Criteria:**
- [ ] Nút "Xoá" trong Content Manager và trong editor
- [ ] Confirm dialog: "Bài này sẽ bị xoá vĩnh viễn. Tiếp tục?"
- [ ] Soft-delete: flag `deleted_at`, ẩn khỏi web ngay, giữ trong DB 30 ngày
- [ ] Có thể "Khôi phục" trong 30 ngày từ thùng rác

**US-3.1.8** – Lưu nháp (Draft)
> *Tôi muốn viết dở rồi để đó, lúc khác viết tiếp, chưa đăng lên.*

**Acceptance Criteria:**
- [ ] Status `draft` không hiện trên web public
- [ ] Danh sách draft riêng trong Content Manager
- [ ] Số lượng draft hiện ở badge

---

## F3.2 – Quản lý Video

### User Stories

**US-3.2.1** – Tạo bài video từ YouTube
> *Tôi có video đã đăng trên YouTube, muốn tạo một trang bài video trên website với mô tả chi tiết hơn.*

**Acceptance Criteria:**
- [ ] Form tạo bài video: dán link YouTube → auto-fetch title, thumbnail, duration
- [ ] Thêm mô tả riêng (VI + EN), tags, category
- [ ] Video page URL: `/blog/[slug]`
- [ ] Hiện trong danh sách blog với tab "Video"

**US-3.2.2** – Gắn link bài Facebook
> *Tôi muốn chia sẻ một bài post Facebook của mình lên website.*

**Acceptance Criteria:**
- [ ] Dán link Facebook post → embed hoặc hiện preview card (ảnh + text + link)
- [ ] Nếu Facebook không cho embed → hiện preview card đẹp với nút "Xem trên Facebook"
- [ ] Học viên click → mở Facebook post trong tab mới

**US-3.2.3** – Gắn link bài Instagram
> *Tôi muốn gắn link bài IG để học viên xem trực tiếp từ website.*

**Acceptance Criteria:**
- [ ] Dán link IG post → embed (dùng Instagram oEmbed API)
- [ ] Fallback nếu embed bị block: hiện card ảnh + caption + nút "Xem trên Instagram"
- [ ] Hiện trong danh sách blog tab "Video" hoặc tab riêng "Social"

**US-3.2.4** – Quản lý danh sách video
> *Tôi muốn xem và quản lý tất cả video đã đăng.*

**Acceptance Criteria:**
- [ ] Danh sách video: thumbnail, title, source (YouTube/FB/IG), ngày đăng, views, trạng thái
- [ ] Filter theo source và trạng thái
- [ ] Chỉnh sửa/xoá tương tự bài viết

---

## F3.3 – Tags, Categories & Series

### User Stories

**US-3.3.1** – Tạo và quản lý tags
> *Tôi muốn gắn tags cho bài viết để học viên tìm bài theo chủ đề dễ hơn.*

**Acceptance Criteria:**
- [ ] Tạo tag mới khi gõ vào ô tag trong editor (nếu chưa có → tự tạo)
- [ ] Danh sách tag trong Settings: tên, số bài dùng, sửa, xoá
- [ ] Xoá tag → hỏi "Gỡ khỏi tất cả bài đang dùng tag này?"
- [ ] Tag có slug (dùng cho URL filter)

**US-3.3.2** – Tạo và quản lý categories
> *Tôi muốn phân loại bài vào các nhóm lớn: Yoga Phục Hồi, Pranayama, Triết lý, YTT, Sức khoẻ.*

**Acceptance Criteria:**
- [ ] Cô tạo/sửa/xoá category từ Settings
- [ ] Mỗi bài thuộc 1 category (required khi publish)
- [ ] Category page: `/blog/category/[slug]` liệt kê tất cả bài

**US-3.3.3** – Tạo Series bài viết
> *Tôi muốn gom các bài liên quan thành một series (ví dụ: "30 ngày phục hồi cột sống").*

**Acceptance Criteria:**
- [ ] Tạo series: tên, mô tả, ảnh cover, thứ tự bài
- [ ] Gán bài vào series từ editor
- [ ] Trang series: `/blog/series/[slug]` hiện bài theo thứ tự
- [ ] Trong bài viết thuộc series: hiện nav "Bài trước / Bài tiếp theo"

---

## F3.4 – Chia sẻ & Phân phối nội dung

### User Stories

**US-3.4.1** – Copy link bài viết
> *Tôi muốn copy link bài viết để gửi cho học viên qua Zalo/WhatsApp.*

**Acceptance Criteria:**
- [ ] Nút "Copy link" trên trang bài viết (cả view public và editor)
- [ ] Click → copy vào clipboard, hiện tooltip "Đã copy!"
- [ ] Link đầy đủ với domain (không phải path)

**US-3.4.2** – Share nhanh lên Facebook
> *Tôi muốn share bài lên trang Facebook của mình chỉ 1 click.*

**Acceptance Criteria:**
- [ ] Nút "Share Facebook" trên trang bài (public và dashboard)
- [ ] Mở Facebook share dialog với URL bài + OG preview đúng
- [ ] OG image là thumbnail bài viết

**US-3.4.3** – Xem trước bài trước khi đăng (Preview)
> *Tôi muốn xem bài trông như thế nào trên web trước khi publish.*

**Acceptance Criteria:**
- [ ] Nút "Preview" trong editor → mở tab mới với URL dạng `/preview/[draft-id]`
- [ ] Preview chỉ cô thấy (có token bảo vệ)
- [ ] Hiện đúng layout VI hoặc EN tùy đang edit bản nào

**US-3.4.4** – Tạo link chia sẻ ngắn (Short link)
> *Tôi muốn có link ngắn gọn để gửi học viên hoặc đăng caption IG.*

**Acceptance Criteria:**
- [ ] Tự động tạo short slug khi publish (hoặc cô tự đặt)
- [ ] Ví dụ: `mytram.yoga/p/abc123`
- [ ] Redirect về URL đầy đủ

---

## F3.5 – Content Manager Dashboard (Tổng quan nội dung)

### User Stories

**US-3.5.1** – Bảng điều khiển nội dung
> *Tôi muốn có một chỗ xem tổng quan tất cả bài viết, video, draft, scheduled.*

**Acceptance Criteria:**
- [ ] Bảng danh sách: thumbnail, tiêu đề, loại (article/video), status, ngày đăng/lên lịch, lượt xem
- [ ] Tab filter: Tất cả | Draft | Đã đăng | Lên lịch | Lưu trữ
- [ ] Search theo tiêu đề
- [ ] Sort theo: ngày mới nhất, lượt xem, tên A-Z
- [ ] Bulk action: xoá nhiều bài, archive nhiều bài

**US-3.5.2** – Thống kê nhanh nội dung
> *Tôi muốn thấy ngay số liệu tổng quan: bao nhiêu bài đã đăng, draft, lượt xem tuần này.*

**Acceptance Criteria:**
- [ ] Cards thống kê đầu trang: Tổng bài đã đăng, Draft chưa xong, Bài lên lịch sắp tới, Tổng lượt xem tháng này
- [ ] Bài được xem nhiều nhất tuần (top 3)

**US-3.5.3** – Lịch nội dung (Content Calendar)
> *Tôi muốn xem lịch tháng để biết ngày nào có bài scheduled và lên kế hoạch đăng bài.*

**Acceptance Criteria:**
- [ ] Calendar view tháng: ngày có bài scheduled hiện dot màu
- [ ] Click vào ngày → xem bài scheduled ngày đó
- [ ] Kéo thả bài để đổi ngày scheduled (drag & drop)

---

## F3.6 – SEO & Metadata cho từng bài

### User Stories

**US-3.6.1** – Tuỳ chỉnh SEO meta cho bài viết
> *Tôi muốn đặt title SEO và mô tả riêng cho từng bài để tốt trên Google.*

**Acceptance Criteria:**
- [ ] Section "SEO" trong editor (collapsible):
  - Meta title VI và EN (max 60 ký tự, đếm ngược)
  - Meta description VI và EN (max 160 ký tự)
  - Slug (auto-gen từ title, cho phép sửa)
- [ ] Preview snippet Google trong editor (hiện title, URL, description)
- [ ] Cảnh báo nếu title hoặc description quá dài/ngắn

**US-3.6.2** – Open Graph cho share mạng xã hội
> *Khi ai đó share link bài lên Facebook/Zalo, tôi muốn ảnh và text preview đẹp.*

**Acceptance Criteria:**
- [ ] OG title = meta title hoặc post title
- [ ] OG description = meta description
- [ ] OG image = thumbnail bài (fallback về ảnh mặc định của website)
- [ ] Preview OG card trong editor (mini mockup)

---

## Definition of Done – Epic 3

- [ ] Tạo, sửa, xoá bài viết hoạt động end-to-end
- [ ] YouTube embed render đúng trên web public
- [ ] Facebook và IG link hiện preview card đúng
- [ ] Scheduled post tự publish đúng giờ
- [ ] Tags và categories hoạt động, filter trên trang blog đúng
- [ ] SEO meta và OG tags render đúng trên mỗi bài
- [ ] Auto-save draft không mất dữ liệu
- [ ] Bilingual: bài có cả VI lẫn EN toggle đúng theo ngôn ngữ web
- [ ] Content Manager load < 2 giây với 100+ bài
- [ ] Soft-delete + khôi phục hoạt động

---
*Epic tiếp theo: Epic 4 – Scheduling & Booking*
```

***

**Epic 3 xong!** Gồm **6 Feature, 24 User Stories**:

| Feature | # US |
|---------|------|
| F3.1 Bài viết (tạo, embed, ảnh, publish, sửa, xoá, draft) | 8 |
| F3.2 Video (YouTube, Facebook, IG, danh sách) | 4 |
| F3.3 Tags, Categories, Series | 3 |
| F3.4 Chia sẻ (copy link, Facebook share, preview, short link) | 4 |
| F3.5 Content Manager Dashboard + Content Calendar | 3 |
| F3.6 SEO meta + Open Graph từng bài | 2 |

