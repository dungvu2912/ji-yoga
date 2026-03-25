```markdown
# Epic 6 – Student Portal
> Platform: My Trầm Yoga | Phase: 3
> Last updated: 2026-03-25

---

## Mục tiêu Epic

Xây dựng không gian riêng cho học viên sau khi đăng nhập – nơi họ xem lịch học sắp tới, truy cập tài liệu được giao, theo dõi tiến độ, ghi chú cá nhân và tương tác với nội dung cô My Trầm giao. Trải nghiệm phải đơn giản, ấm áp, và khuyến khích học viên quay lại mỗi ngày.

---

## Định nghĩa chung

- **Entry point**: Sau khi login → redirect về `/student/dashboard`
- **Role access**: Cả `regular_student` và `ytt_student` đều dùng Student Portal; YTT student có thêm tab YTT riêng (Epic 8)
- **Bilingual**: Toàn bộ portal hiển thị VI hoặc EN theo language preference của học viên
- **Mobile-first**: Portal phải dùng tốt trên điện thoại (học viên thường check lịch trên mobile)
- **Timezone**: Mọi thời gian hiển thị theo timezone học viên (lưu trong profile)

---

## F6.1 – Dashboard tổng quan (Home)

### User Stories

**US-6.1.1** – Màn hình chào mừng cá nhân hoá
> *Khi vào portal, tôi muốn thấy lời chào cá nhân và tổng quan nhanh mọi thứ liên quan đến tôi.*

**Acceptance Criteria:**
- [ ] Header: "Chào buổi sáng, [Tên]! 🌿" (thay đổi theo giờ: sáng/chiều/tối)
- [ ] Avatar học viên + tên hiển thị góc trên phải
- [ ] Ngôn ngữ hiển thị theo preference (VI/EN)
- [ ] Layout responsive: mobile stack 1 cột, desktop 2–3 cột

**US-6.1.2** – Widget buổi học sắp tới
> *Tôi muốn thấy ngay buổi học gần nhất để không bị quên.*

**Acceptance Criteria:**
- [ ] Card "Buổi học tiếp theo" / "Next Class": tên lớp, ngày giờ (timezone học viên), hình thức
- [ ] Nếu online: nút "Vào Zoom" (hiện 30 phút trước giờ học, disable trước đó)
- [ ] Nếu offline: địa chỉ + nút "Xem bản đồ"
- [ ] Countdown timer khi còn < 24h: "Còn 2 tiếng 15 phút"
- [ ] Nếu không có buổi sắp tới: CTA "Đặt lớp mới" → /schedule

**US-6.1.3** – Widget tiến độ học tập
> *Tôi muốn thấy tóm tắt tiến độ: đã học bao nhiêu buổi, giáo án đang ở đâu.*

**Acceptance Criteria:**
- [ ] Số buổi đã tham dự tháng này
- [ ] Tiến độ giáo án hiện tại (progress bar %): "Tuần 3 / 8 – Đang học module Phục hồi lưng"
- [ ] Streak: "🔥 5 tuần liên tiếp tham gia lớp" (gamification nhẹ)
- [ ] Nếu chưa có giáo án: "Cô My Trầm chưa giao giáo án. Liên hệ để được tư vấn."

**US-6.1.4** – Widget thông báo & tin nhắn mới
> *Tôi muốn thấy ngay có thông báo gì mới: bài học mới được giao, nhắc lịch, phản hồi từ cô.*

**Acceptance Criteria:**
- [ ] List 3–5 notification gần nhất với icon phân loại (lịch, bài học, feedback, hệ thống)
- [ ] Notification chưa đọc hiện bold + dot màu
- [ ] Click → mark as read và navigate đến nội dung liên quan
- [ ] Link "Xem tất cả" → `/student/notifications`

**US-6.1.5** – Widget credit & membership status
> *Tôi muốn thấy ngay số buổi còn lại trong gói hoặc trạng thái membership.*

**Acceptance Criteria:**
- [ ] Nếu có session pack: "Còn **7** buổi trong gói | Hết hạn 15/06/2026"
- [ ] Nếu có membership: "Membership đang hoạt động ✓ | Gia hạn 01/05/2026"
- [ ] Nếu không có gói: "Bạn chưa có gói nào. Xem bảng giá →"
- [ ] Cảnh báo màu vàng khi ≤ 2 buổi còn lại hoặc membership còn < 7 ngày

---

## F6.2 – Lịch học cá nhân

### User Stories

**US-6.2.1** – Xem lịch học của mình
> *Tôi muốn xem tất cả các buổi tôi đã đặt theo dạng lịch.*

**Acceptance Criteria:**
- [ ] Trang `/student/schedule`
- [ ] Calendar view: tuần và tháng, toggle qua lại
- [ ] Chỉ hiện buổi học của học viên này (không phải toàn bộ lịch cô)
- [ ] Màu sắc phân biệt: sắp tới (xanh), đã qua (xám), đã huỷ (đỏ nhạt)
- [ ] Click session → popup: chi tiết buổi, link Zoom (nếu đến giờ), nút huỷ

**US-6.2.2** – List view buổi học theo ngày
> *Tôi thích xem danh sách hơn lịch calendar.*

**Acceptance Criteria:**
- [ ] Toggle "List / Calendar" trên trang schedule
- [ ] List: nhóm theo ngày, mỗi buổi hiện tên lớp, giờ, trạng thái, action
- [ ] Filter: Tất cả | Sắp tới | Đã qua | Đã huỷ
- [ ] Infinite scroll hoặc "Load thêm"

**US-6.2.3** – Thêm buổi học vào Google Calendar / Apple Calendar
> *Tôi muốn sync lịch học vào calendar điện thoại để không bị quên.*

**Acceptance Criteria:**
- [ ] Nút "Thêm vào Calendar" trên mỗi booking
- [ ] Tạo file .ics download (works cho Apple Calendar)
- [ ] Link "Add to Google Calendar" (Google Calendar URL scheme)
- [ ] .ics gồm: tên sự kiện, ngày giờ (đúng timezone), địa điểm/link Zoom, reminder 1h trước

**US-6.2.4** – Đặt lớp mới trực tiếp từ portal
> *Tôi muốn đặt thêm lớp mà không cần ra trang public.*

**Acceptance Criteria:**
- [ ] Nút "Đặt lớp mới" trong trang schedule
- [ ] Dẫn đến `/schedule` (public schedule) với context đã login → checkout nhanh hơn
- [ ] Checkout tự điền thông tin (không hỏi lại tên, email)

---

## F6.3 – Tài liệu & Nội dung được giao

### User Stories

**US-6.3.1** – Xem danh sách tài liệu được giao
> *Cô My Trầm đã giao cho tôi một số tài liệu, tôi muốn tìm và xem chúng dễ dàng.*

**Acceptance Criteria:**
- [ ] Trang `/student/resources`
- [ ] Danh sách: tên tài liệu, loại (PDF / Video / Bài đọc / Link), ngày giao, trạng thái (chưa xem / đã xem)
- [ ] Filter theo loại tài liệu và trạng thái
- [ ] Sắp xếp: mới giao nhất lên đầu

**US-6.3.2** – Xem/tải tài liệu
> *Tôi muốn đọc bài viết, xem video hoặc tải PDF được giao.*

**Acceptance Criteria:**
- [ ] PDF: mở trong PDF viewer ngay trên web (không cần tải về), có nút tải về
- [ ] Video: embed player (YouTube unlisted hoặc Cloudflare Stream) ngay trong portal
- [ ] Bài đọc (rich text): render đẹp với font dễ đọc
- [ ] Link ngoài: mở tab mới, hiện preview trước (title + mô tả)
- [ ] Sau khi xem: tự động mark "Đã xem", cập nhật tiến độ

**US-6.3.3** – Đánh dấu tài liệu yêu thích
> *Có những tài liệu tôi muốn quay lại nhiều lần, muốn bookmark.*

**Acceptance Criteria:**
- [ ] Nút bookmark (icon ♡ hoặc 🔖) trên mỗi tài liệu
- [ ] Tab "Đã lưu" trong trang resources
- [ ] Unbookmark bằng cách click lại

**US-6.3.4** – Tìm kiếm tài liệu
> *Tôi nhớ cô giao bài về "phục hồi vai" nhưng không nhớ tên chính xác.*

**Acceptance Criteria:**
- [ ] Search box trong trang resources
- [ ] Tìm theo tên tài liệu, tag, keyword trong mô tả
- [ ] Kết quả real-time (không cần nhấn Enter)

---

## F6.4 – Ghi chú cá nhân (Student Journal)

### User Stories

**US-6.4.1** – Viết ghi chú sau buổi học
> *Sau mỗi buổi, tôi muốn ghi lại cảm nhận, những gì học được hoặc cần luyện thêm.*

**Acceptance Criteria:**
- [ ] Trang `/student/journal`
- [ ] Tạo ghi chú mới: chọn buổi học liên quan (optional), tiêu đề, nội dung (rich text nhẹ: bold, italic, list)
- [ ] Auto-save khi gõ (debounce 2s)
- [ ] Mỗi ghi chú có timestamp tạo và cập nhật

**US-6.4.2** – Xem lại ghi chú cũ
> *Tôi muốn đọc lại những gì mình đã ghi để thấy sự tiến bộ.*

**Acceptance Criteria:**
- [ ] List ghi chú theo thứ tự mới nhất
- [ ] Filter theo tháng
- [ ] Search theo nội dung
- [ ] Click → xem full ghi chú, có nút sửa và xoá

**US-6.4.3** – Ghi nhanh câu hỏi cho cô
> *Trong lúc luyện tập, tôi nghĩ ra câu hỏi muốn hỏi cô buổi sau.*

**Acceptance Criteria:**
- [ ] Quick note button "Câu hỏi cho cô" (icon đặc biệt, màu khác)
- [ ] Ghi chú loại "Câu hỏi" có badge riêng trong list
- [ ] Cô My Trầm thấy danh sách "Câu hỏi từ học viên" trong Student Manager (theo từng học viên)
- [ ] Sau khi cô trả lời (trong buổi học hoặc qua note), học viên mark "Đã được trả lời"

---

## F6.5 – Tracking tiến độ

### User Stories

**US-6.5.1** – Xem tiến độ tổng thể
> *Tôi muốn thấy một cái nhìn tổng quan về hành trình yoga của mình trên platform.*

**Acceptance Criteria:**
- [ ] Trang `/student/progress`
- [ ] Thống kê: tổng số buổi đã tham dự, tổng giờ học, tháng đầu tiên bắt đầu
- [ ] Calendar heatmap: mỗi ô là 1 ngày, màu đậm = có học (giống GitHub contribution graph)
- [ ] Streak dài nhất và streak hiện tại

**US-6.5.2** – Tiến độ giáo án (Curriculum progress)
> *Tôi muốn xem mình đang ở đâu trong giáo án cô giao.*

**Acceptance Criteria:**
- [ ] Nếu có curriculum được giao: hiện progress bar tổng % hoàn thành
- [ ] List modules: tên, số bài, % hoàn thành, trạng thái (chưa bắt đầu / đang học / hoàn thành)
- [ ] Click module → xem danh sách bài học, đánh dấu từng bài hoàn thành
- [ ] Module locked: hiện icon khoá + điều kiện unlock

**US-6.5.3** – Milestone & thành tựu nhỏ
> *Tôi muốn được ghi nhận những cột mốc: buổi thứ 10, hoàn thành module đầu tiên...*

**Acceptance Criteria:**
- [ ] Milestone tự động: Buổi đầu tiên, 5 buổi, 10 buổi, 1 tháng liên tiếp, hoàn thành module
- [ ] Khi đạt milestone: animation nhỏ + toast "🎉 Bạn đã hoàn thành 10 buổi học!"
- [ ] Section "Thành tựu" trong trang progress: hiện các badge đã đạt
- [ ] Cô My Trầm có thể tạo milestone tuỳ chỉnh cho học viên

**US-6.5.4** – Lịch sử attendance
> *Tôi muốn xem lại tất cả buổi đã tham dự và vắng mặt.*

**Acceptance Criteria:**
- [ ] Table: ngày, tên lớp, trạng thái (có mặt / vắng / huỷ), ghi chú buổi học (nếu cô đã ghi)
- [ ] Filter theo tháng, loại lớp
- [ ] Tỉ lệ tham dự %: "Bạn đã tham dự 85% số buổi đã đặt trong 3 tháng qua"

---

## F6.6 – Thông báo (Notification Center)

### User Stories

**US-6.6.1** – Xem tất cả thông báo
> *Tôi muốn có một chỗ xem hết tất cả thông báo, không bỏ sót.*

**Acceptance Criteria:**
- [ ] Trang `/student/notifications`
- [ ] List: icon loại, nội dung, thời gian tương đối ("2 giờ trước"), trạng thái đọc/chưa
- [ ] Categories: Lịch học | Bài học | Thanh toán | Hệ thống
- [ ] Filter theo category
- [ ] "Đánh dấu tất cả là đã đọc" button

**US-6.6.2** – Thiết lập preferences thông báo
> *Tôi muốn chọn loại thông báo nào nhận qua email, loại nào chỉ cần in-app.*

**Acceptance Criteria:**
- [ ] Settings > Notifications:
  - Nhắc lịch học: email (24h trước / 1h trước) + in-app
  - Bài học mới được giao: email + in-app
  - Phản hồi từ cô: email + in-app
  - Nhắc gia hạn gói/membership: email + in-app
  - Thông báo hệ thống: in-app only
- [ ] Toggle ON/OFF cho từng loại và từng kênh

---

## F6.7 – Settings học viên

### User Stories

**US-6.7.1** – Chỉnh sửa thông tin cá nhân
> *Tôi muốn cập nhật tên, ảnh, múi giờ và ngôn ngữ ưa thích.*

**Acceptance Criteria:**
- [ ] Trang `/student/settings/profile`
- [ ] Editable: tên hiển thị, ảnh đại diện, số điện thoại, timezone, language (VI/EN)
- [ ] Thay đổi language → reload portal ngay sang ngôn ngữ mới
- [ ] Thay đổi timezone → tất cả giờ trong portal cập nhật ngay

**US-6.7.2** – Đổi mật khẩu
> *Tôi muốn đổi mật khẩu từ trong portal.*

**Acceptance Criteria:**
- [ ] Trang `/student/settings/security`
- [ ] Form: mật khẩu hiện tại, mới, confirm
- [ ] Email thông báo sau khi đổi thành công

**US-6.7.3** – Quản lý phương thức thanh toán đã lưu
> *Tôi muốn xem và xoá thẻ đã lưu trong hệ thống.*

**Acceptance Criteria:**
- [ ] Trang `/student/settings/billing`
- [ ] Danh sách thẻ đã lưu (Stripe): loại thẻ, 4 số cuối, ngày hết hạn
- [ ] Nút xoá thẻ
- [ ] Thêm thẻ mới (Stripe Payment Element)
- [ ] Đặt thẻ mặc định

---

## Definition of Done – Epic 6

- [ ] Dashboard load < 2 giây, hiện đúng thông tin học viên đang login
- [ ] Buổi học tiếp theo hiện đúng timezone học viên (test: VN, Singapore, Mỹ)
- [ ] Zoom link chỉ hiện 30 phút trước giờ học ✓
- [ ] Tài liệu được giao: xem PDF, video, rich text đều hoạt động ✓
- [ ] Ghi chú: tạo, sửa, xoá, auto-save ✓
- [ ] Progress tracking: tiến độ giáo án, attendance heatmap, milestone ✓
- [ ] Notification center: đọc, filter, preferences ✓
- [ ] Tất cả trang settings lưu được và có hiệu lực ngay ✓
- [ ] Mobile: toàn bộ portal dùng được trên màn hình 375px ✓
- [ ] Bilingual: VI/EN toggle đúng toàn bộ portal ✓

---
*Epic tiếp theo: Epic 7 – Curriculum Builder (Giáo án)*
```

***

**Epic 6 xong!** Gồm **7 Feature, 30 User Stories**:

| Feature | # US |
|---------|------|
| F6.1 Dashboard (chào mừng, buổi tới, tiến độ, credit) | 5 |
| F6.2 Lịch học cá nhân (calendar, list, sync, đặt mới) | 4 |
| F6.3 Tài liệu (xem, tải, bookmark, tìm kiếm) | 4 |
| F6.4 Ghi chú cá nhân + câu hỏi cho cô | 3 |
| F6.5 Tracking tiến độ (heatmap, curriculum, milestone, attendance) | 4 |
| F6.6 Notification center + preferences | 2 |
| F6.7 Settings (profile, password, billing) | 3 |
