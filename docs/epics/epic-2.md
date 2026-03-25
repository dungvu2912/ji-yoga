```markdown
# Epic 2 – Auth & User Management
> Platform: My Trầm Yoga | Phase: 1 – MVP
> Last updated: 2026-03-25

---

## Mục tiêu Epic

Xây dựng hệ thống xác thực và quản lý người dùng cho toàn bộ platform. Phân quyền rõ ràng giữa 4 role: Teacher (cô My Trầm), Regular Student, YTT Student, và Guest. Học viên quốc tế (Singapore, Mỹ) có thể đăng ký bằng Google/Facebook mà không cần tạo mật khẩu.

---

## Định nghĩa chung

- **Auth provider**: Supabase Auth hoặc Clerk (hỗ trợ email + OAuth)
- **Roles**: `teacher` | `regular_student` | `ytt_student` | `guest`
- **Language pref**: Lưu ngôn ngữ ưa thích (vi/en) vào user profile
- **Session**: JWT token, auto-refresh, persistent login
- **Security**: HTTPS only, rate limiting trên login endpoint, email verification bắt buộc

---

## F2.1 – Đăng ký tài khoản

### User Stories

**US-2.1.1** – Đăng ký bằng email
> *Là visitor muốn đặt lớp hoặc truy cập nội dung, tôi muốn tạo tài khoản bằng email và mật khẩu.*

**Acceptance Criteria:**
- [ ] Form: họ tên, email, mật khẩu (min 8 ký tự), xác nhận mật khẩu
- [ ] Validate real-time: email hợp lệ, password đủ mạnh, 2 trường password khớp
- [ ] Gửi email xác nhận sau khi submit
- [ ] Chưa xác nhận email → không login được, hiện banner nhắc
- [ ] Role mặc định khi đăng ký: `regular_student`
- [ ] Form có bản VI và EN

**US-2.1.2** – Đăng ký bằng Google
> *Là học viên quốc tế, tôi muốn đăng ký nhanh bằng tài khoản Google mà không cần tạo mật khẩu.*

**Acceptance Criteria:**
- [ ] Nút "Tiếp tục với Google" / "Continue with Google" trên trang đăng ký
- [ ] OAuth flow chuẩn Google, redirect về platform sau khi xác thực
- [ ] Tự động tạo profile từ thông tin Google (tên, ảnh)
- [ ] Nếu email đã tồn tại (đăng ký trước bằng email) → merge account, hiện thông báo

**US-2.1.3** – Đăng ký bằng Facebook
> *Tôi muốn đăng ký nhanh bằng Facebook.*

**Acceptance Criteria:**
- [ ] Nút "Tiếp tục với Facebook" / "Continue with Facebook"
- [ ] OAuth flow Facebook, lấy tên + ảnh + email
- [ ] Xử lý trường hợp Facebook không cung cấp email (yêu cầu nhập thủ công)

**US-2.1.4** – Email xác nhận tài khoản
> *Tôi muốn nhận email xác nhận để kích hoạt tài khoản.*

**Acceptance Criteria:**
- [ ] Email gửi trong vòng 1 phút sau đăng ký
- [ ] Email có branding My Trầm Yoga (logo, màu sắc)
- [ ] Link xác nhận hết hạn sau 24h
- [ ] Có nút "Gửi lại email xác nhận" nếu không nhận được
- [ ] Sau khi xác nhận → tự động login và redirect về dashboard học viên

---

## F2.2 – Đăng nhập

### User Stories

**US-2.2.1** – Đăng nhập bằng email/mật khẩu
> *Là học viên đã có tài khoản, tôi muốn đăng nhập bằng email và mật khẩu.*

**Acceptance Criteria:**
- [ ] Form: email + mật khẩu
- [ ] "Nhớ đăng nhập" checkbox (persistent session 30 ngày)
- [ ] Sai thông tin → hiện lỗi rõ ràng (không tiết lộ email có tồn tại không)
- [ ] Sau 5 lần sai → lock 15 phút, hiện thông báo
- [ ] Redirect sau login:
  - Teacher → `/dashboard`
  - Student → `/student/dashboard`
  - YTT Student → `/student/ytt`

**US-2.2.2** – Đăng nhập bằng Google / Facebook
> *Tôi muốn đăng nhập nhanh bằng social account.*

**Acceptance Criteria:**
- [ ] Nút Google và Facebook trên trang login
- [ ] Nếu email chưa tồn tại → tự động tạo tài khoản mới
- [ ] Nếu đã tồn tại → login bình thường

**US-2.2.3** – Quên mật khẩu
> *Tôi quên mật khẩu và muốn đặt lại.*

**Acceptance Criteria:**
- [ ] Link "Quên mật khẩu?" trên trang login
- [ ] Nhập email → gửi link reset (hết hạn sau 1h)
- [ ] Link mở trang đặt mật khẩu mới (confirm 2 lần)
- [ ] Sau khi đặt lại → tự động login

**US-2.2.4** – Đăng xuất
> *Tôi muốn đăng xuất an toàn khỏi tài khoản.*

**Acceptance Criteria:**
- [ ] Nút "Đăng xuất" / "Sign out" trong menu user
- [ ] Xoá session, redirect về trang chủ
- [ ] Trên mobile: đăng xuất từ hamburger menu

---

## F2.3 – Phân quyền (Role & Access Control)

### User Stories

**US-2.3.1** – Teacher có toàn quyền admin
> *Là cô My Trầm, tôi muốn truy cập toàn bộ dashboard quản lý mà học viên không thể vào.*

**Acceptance Criteria:**
- [ ] Route `/dashboard/*` chỉ cho role `teacher`
- [ ] Middleware kiểm tra role trước khi render
- [ ] Truy cập trái phép → redirect về trang chủ kèm thông báo
- [ ] Teacher có thể xem mọi thứ: học viên, lịch, nội dung, thanh toán

**US-2.3.2** – Regular Student chỉ xem được nội dung của mình
> *Là học viên thường, tôi chỉ muốn thấy lịch học, giáo án và tài liệu được giao cho mình.*

**Acceptance Criteria:**
- [ ] Route `/student/*` cho cả `regular_student` và `ytt_student`
- [ ] Học viên A không thể xem dữ liệu học viên B
- [ ] Không có quyền truy cập dashboard teacher

**US-2.3.3** – YTT Student có thêm quyền truy cập khu vực 200h
> *Là học viên YTT, tôi muốn vào được khu vực chương trình 200h.*

**Acceptance Criteria:**
- [ ] Role `ytt_student` mở thêm `/student/ytt/*`
- [ ] Regular student cố vào `/student/ytt` → hiện trang "Bạn chưa đăng ký chương trình YTT 200h"
- [ ] Cô My Trầm có thể nâng cấp role học viên từ `regular_student` → `ytt_student`

**US-2.3.4** – Cô My Trầm gán role cho học viên
> *Là teacher, khi học viên đã thanh toán YTT 200h, tôi muốn cấp quyền YTT cho họ.*

**Acceptance Criteria:**
- [ ] Trong Teacher Dashboard > Student Manager: có nút "Cấp quyền YTT" / "Revoke"
- [ ] Thay đổi role có hiệu lực ngay lập tức
- [ ] Hệ thống tự động cấp khi thanh toán thành công (Phase 2 tích hợp với Epic 5)

---

## F2.4 – Profile cá nhân (Học viên)

### User Stories

**US-2.4.1** – Xem và chỉnh sửa profile
> *Là học viên, tôi muốn cập nhật thông tin cá nhân của mình.*

**Acceptance Criteria:**
- [ ] Trang `/student/profile`
- [ ] Chỉnh sửa: tên, ảnh đại diện, số điện thoại, múi giờ, ngôn ngữ ưa thích (VI/EN)
- [ ] Upload ảnh đại diện (max 2MB, jpg/png/webp)
- [ ] Lưu thành công → hiện toast notification

**US-2.4.2** – Thông tin sức khoẻ & mục tiêu (dùng cho giáo án)
> *Tôi muốn chia sẻ mục tiêu tập luyện và tình trạng sức khoẻ cơ bản để cô My Trầm thiết kế giáo án phù hợp.*

**Acceptance Criteria:**
- [ ] Section "Thông tin cho cô giáo" trong profile
- [ ] Các trường: mục tiêu (multi-select: phục hồi / giảm stress / cân bằng / linh hoạt / khác), kinh nghiệm yoga (mới bắt đầu / 1-2 năm / 3+ năm), ghi chú sức khoẻ (text tự do, optional)
- [ ] Cô My Trầm đọc được thông tin này trong Student Manager
- [ ] Label rõ: đây là thông tin tham khảo, không phải hồ sơ y tế

**US-2.4.3** – Đổi mật khẩu
> *Tôi muốn đổi mật khẩu từ trang profile.*

**Acceptance Criteria:**
- [ ] Form: mật khẩu hiện tại, mật khẩu mới, xác nhận
- [ ] Validate đủ mạnh (min 8 ký tự, ít nhất 1 chữ số)
- [ ] Đổi thành công → gửi email thông báo "Mật khẩu đã được thay đổi"

**US-2.4.4** – Xem lịch sử đăng nhập
> *Tôi muốn biết tài khoản mình có đăng nhập từ thiết bị lạ không.*

**Acceptance Criteria:**
- [ ] Hiển thị 5 lần đăng nhập gần nhất: thời gian, thiết bị, địa điểm (IP-based, approximate)
- [ ] Nút "Đăng xuất tất cả thiết bị khác"

---

## F2.5 – Quản lý học viên (Teacher View)

### User Stories

**US-2.5.1** – Danh sách toàn bộ học viên
> *Là cô My Trầm, tôi muốn xem danh sách tất cả học viên đã đăng ký.*

**Acceptance Criteria:**
- [ ] Bảng: ảnh, tên, email, role, ngày đăng ký, trạng thái (active / inactive)
- [ ] Search theo tên hoặc email
- [ ] Filter theo role (regular / YTT) và trạng thái
- [ ] Export CSV danh sách học viên

**US-2.5.2** – Xem chi tiết học viên
> *Tôi muốn xem đầy đủ thông tin một học viên: profile, lịch sử booking, giáo án, tiến độ.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/students/[id]`
- [ ] Hiển thị: thông tin cá nhân, mục tiêu/sức khoẻ, lịch sử booking, giáo án đang giao, tiến độ YTT (nếu có)
- [ ] Nút: Gửi email, Giao giáo án, Đổi role

**US-2.5.3** – Ghi chú riêng về học viên (private notes)
> *Tôi muốn ghi chú về học viên (quan sát tư thế, tiến độ) mà chỉ mình tôi thấy.*

**Acceptance Criteria:**
- [ ] Text area "Ghi chú riêng của tôi" trong trang chi tiết học viên
- [ ] Auto-save khi ngừng gõ (debounce 2s)
- [ ] Học viên không thấy được ghi chú này
- [ ] Timestamp lần cập nhật cuối

---

## F2.6 – Bảo mật & Edge Cases

### User Stories

**US-2.6.1** – Bảo vệ route không cho guest
> *Các trang dashboard và student portal không cho phép truy cập khi chưa đăng nhập.*

**Acceptance Criteria:**
- [ ] Middleware Next.js kiểm tra session trước mọi route `/dashboard/*` và `/student/*`
- [ ] Chưa login → redirect về `/login?redirect=[url]`
- [ ] Sau khi login → tự redirect về URL ban đầu

**US-2.6.2** – Session hết hạn
> *Tôi muốn được thông báo khi phiên đăng nhập hết hạn thay vì bị lỗi đột ngột.*

**Acceptance Criteria:**
- [ ] Khi token hết hạn, hệ thống auto-refresh (silent refresh)
- [ ] Nếu refresh thất bại → hiện modal "Phiên đăng nhập đã hết, vui lòng đăng nhập lại" với nút Login
- [ ] Giữ lại URL hiện tại để redirect sau khi login

**US-2.6.3** – Xoá tài khoản
> *Học viên muốn xoá tài khoản của mình.*

**Acceptance Criteria:**
- [ ] Trong profile: "Xoá tài khoản" (ẩn, không nổi bật)
- [ ] Confirm dialog: "Toàn bộ dữ liệu sẽ bị xoá vĩnh viễn. Bạn chắc chắn?"
- [ ] Xoá soft-delete: flag `deleted_at`, giữ lại 30 ngày trước khi xoá cứng
- [ ] Gửi email xác nhận đã xoá tài khoản

---

## Definition of Done – Epic 2

- [ ] Đăng ký + xác nhận email hoạt động end-to-end
- [ ] Google OAuth và Facebook OAuth hoạt động
- [ ] 4 roles phân quyền đúng, không thể truy cập trái phép
- [ ] Quên mật khẩu / đặt lại hoạt động
- [ ] Profile học viên chỉnh sửa được
- [ ] Teacher xem được danh sách + chi tiết học viên
- [ ] Tất cả form có VI và EN
- [ ] Rate limiting trên login endpoint
- [ ] Email template branded My Trầm Yoga
- [ ] Test: đăng ký → xác nhận → login → đổi role → logout

---
*Epic tiếp theo: Epic 3 – Content Management*
```

***

**Epic 2 xong!** Gồm **6 Feature, 22 User Stories** bao phủ:

| Feature | # US |
|---------|------|
| F2.1 Đăng ký (email, Google, Facebook, xác nhận) | 4 |
| F2.2 Đăng nhập + quên mật khẩu + logout | 4 |
| F2.3 Phân quyền 4 roles | 4 |
| F2.4 Profile học viên (sức khoẻ, mục tiêu, đổi pass) | 4 |
| F2.5 Teacher quản lý học viên + private notes | 3 |
| F2.6 Bảo mật, session, xoá tài khoản | 3 |

Nhấn **"tiếp tục Epic 3"** để mình viết **Content Management** (quản lý bài viết, video YouTube/FB/IG, tags, đăng/sửa/xoá)! 🧘