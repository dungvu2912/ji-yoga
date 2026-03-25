```markdown
# Epic 4 – Scheduling & Booking
> Platform: My Trầm Yoga | Phase: 1–2
> Last updated: 2026-03-25

---

## Mục tiêu Epic

Xây dựng hệ thống lịch học và đặt chỗ online cho cô My Trầm – giúp học viên trong nước lẫn quốc tế (Singapore, Mỹ) tự đặt lớp mà không cần nhắn tin thủ công. Hệ thống xử lý: lớp nhóm định kỳ, lớp 1-1, waitlist, huỷ/đổi lịch, tự động tạo link Zoom, và hiển thị đúng múi giờ cho từng học viên.

---

## Định nghĩa chung

- **Class types**: `group` (nhóm cố định) | `private_1on1` (1-1) | `workshop` (buổi đặc biệt) | `ytt_session` (buổi live của chương trình 200h)
- **Delivery**: `online` (Zoom/Meet) | `offline` (studio) | `hybrid`
- **Timezone**: Lưu theo UTC, hiển thị theo timezone của học viên (detect tự động hoặc chọn trong profile)
- **Recurring**: Lớp nhóm có thể recurring (weekly/biweekly), sinh session tự động
- **Capacity**: Mỗi lớp có `max_capacity`; khi đủ → tự động mở waitlist
- **Buffer time**: Giữa 2 buổi liên tiếp cô có thể đặt buffer 15–30 phút

---

## F4.1 – Quản lý lớp học (Teacher)

### User Stories

**US-4.1.1** – Tạo lớp học mới
> *Là cô My Trầm, tôi muốn tạo một lớp học với đầy đủ thông tin để học viên tìm và đặt chỗ.*

**Acceptance Criteria:**
- [ ] Form tạo lớp: tên (VI + EN), mô tả (VI + EN), loại lớp, hình thức (online/offline/hybrid), địa điểm (nếu offline), sức chứa tối đa, giá, ảnh cover
- [ ] Chọn màu hiển thị trên calendar (để phân biệt các lớp khác nhau)
- [ ] Toggle "Hiện trên trang public" (có thể tạo lớp nháp chưa public)
- [ ] Lưu → lớp xuất hiện ngay trong Teacher Dashboard

**US-4.1.2** – Tạo lịch cho lớp (Session scheduling)
> *Tôi muốn tạo lịch các buổi học: lớp định kỳ hàng tuần hoặc buổi đơn lẻ.*

**Acceptance Criteria:**
- [ ] Tạo buổi đơn lẻ: chọn ngày, giờ bắt đầu, thời lượng
- [ ] Tạo recurring: chọn ngày trong tuần (ví dụ: Thứ 3 & 5), giờ, bắt đầu từ ngày, kết thúc ngày (hoặc số buổi)
- [ ] Preview danh sách buổi sẽ được tạo trước khi confirm
- [ ] Hỗ trợ skip ngày lễ: chọn ngày ngoại lệ không tạo buổi
- [ ] Mỗi buổi được tạo là một `session` riêng trong DB

**US-4.1.3** – Chỉnh sửa và huỷ buổi học
> *Tôi muốn chỉnh sửa hoặc huỷ một buổi học cụ thể (ví dụ: đổi giờ hoặc nghỉ 1 buổi).*

**Acceptance Criteria:**
- [ ] Chỉnh sửa buổi đơn lẻ: đổi giờ, địa điểm, link Zoom
- [ ] Khi sửa buổi có học viên đã booking → tự động gửi email thông báo thay đổi
- [ ] Huỷ buổi: chọn "Chỉ buổi này" hoặc "Tất cả buổi từ ngày này trở đi"
- [ ] Khi huỷ → gửi email thông báo tới tất cả học viên đã book buổi đó
- [ ] Học viên bị huỷ được hoàn credit hoặc hoàn tiền tự động (tích hợp Epic 5)

**US-4.1.4** – Xem tổng quan lịch dạy của cô
> *Tôi muốn xem toàn bộ lịch dạy của mình theo tuần/tháng.*

**Acceptance Criteria:**
- [ ] Calendar view: tuần và tháng, toggle qua lại
- [ ] Mỗi session hiện: tên lớp (màu), giờ, số học viên đã book / capacity
- [ ] Click session → popup chi tiết: danh sách học viên, link Zoom, ghi chú
- [ ] Highlight hôm nay, sessions sắp diễn ra trong 24h
- [ ] Export lịch ra file .ics (Google Calendar / Apple Calendar)

**US-4.1.5** – Tạo và quản lý lớp 1-1 (Private session)
> *Tôi muốn học viên đặt buổi 1-1 với tôi, tôi xác nhận và hệ thống tự tạo link Zoom.*

**Acceptance Criteria:**
- [ ] Cô thiết lập "Khung giờ có thể đặt 1-1": ngày trong tuần, giờ từ – đến, duration mỗi buổi (60 hoặc 90 phút)
- [ ] Học viên chọn slot từ danh sách giờ trống → gửi request
- [ ] Cô nhận notification → xác nhận hoặc từ chối (kèm lý do)
- [ ] Khi xác nhận → hệ thống tạo Zoom meeting link tự động (Zoom API) → gửi email cả 2
- [ ] Slot đã book → ẩn khỏi danh sách giờ trống

---

## F4.2 – Trang lịch học công khai (Public Schedule)

### User Stories

**US-4.2.1** – Xem lịch học tuần/tháng
> *Là visitor hoặc học viên, tôi muốn xem lịch lớp sắp tới của cô My Trầm.*

**Acceptance Criteria:**
- [ ] Trang `/schedule` public (không cần login để xem)
- [ ] Toggle: List view (danh sách theo ngày) và Calendar view (lưới tháng)
- [ ] Mỗi session hiện: tên lớp, ngày giờ (theo timezone học viên), hình thức (online/offline), chỗ còn, nút "Đặt chỗ"
- [ ] Nếu hết chỗ → hiện "Hết chỗ – Vào waitlist"
- [ ] Filter theo: loại lớp, hình thức (online/offline)
- [ ] Timezone auto-detect từ browser, có dropdown để đổi thủ công

**US-4.2.2** – Xem lịch theo múi giờ học viên quốc tế
> *Là học viên ở Singapore hoặc Mỹ, tôi muốn thấy giờ học đã được chuyển đổi sang múi giờ của tôi.*

**Acceptance Criteria:**
- [ ] Hệ thống detect timezone từ browser (Intl.DateTimeFormat)
- [ ] Hiện "Hiển thị theo múi giờ: Asia/Singapore" với dropdown đổi
- [ ] Tất cả giờ trên lịch hiện theo timezone đã chọn
- [ ] Lưu timezone preference vào profile nếu đã login

**US-4.2.3** – Xem chi tiết buổi học trước khi đặt
> *Tôi muốn xem đủ thông tin một buổi trước khi quyết định đặt chỗ.*

**Acceptance Criteria:**
- [ ] Click session → modal hoặc trang chi tiết
- [ ] Hiển thị: tên lớp, mô tả, giờ (timezone học viên), hình thức, địa điểm/platform, giảng viên (cô My Trầm), số chỗ còn, giá, chính sách huỷ
- [ ] Nút "Đặt chỗ" / "Book Now" dẫn vào flow booking

---

## F4.3 – Flow Booking (Đặt chỗ)

### User Stories

**US-4.3.1** – Đặt chỗ lớp nhóm (đã login)
> *Là học viên đã đăng nhập, tôi muốn đặt chỗ một buổi học chỉ trong vài bước.*

**Acceptance Criteria:**
- [ ] Bước 1: Xem chi tiết buổi học, nhấn "Đặt chỗ"
- [ ] Bước 2: Xác nhận thông tin (tên, buổi học, giá) – không cần điền lại nếu đã có profile
- [ ] Bước 3: Chọn phương thức thanh toán (Epic 5) hoặc dùng credit/gói đã mua
- [ ] Bước 4: Confirmation page + email xác nhận booking
- [ ] Tổng thời gian flow ≤ 3 bước, ≤ 2 phút

**US-4.3.2** – Đặt chỗ khi chưa đăng nhập
> *Là visitor chưa có tài khoản, tôi vẫn muốn đặt chỗ được.*

**Acceptance Criteria:**
- [ ] Nhấn "Đặt chỗ" → redirect về `/login?redirect=/booking/[session-id]`
- [ ] Sau login/đăng ký → tự redirect về trang booking đã chọn (không mất session)
- [ ] Không mất thông tin session đã chọn trong flow

**US-4.3.3** – Confirmation email sau booking
> *Tôi muốn nhận email xác nhận booking với đầy đủ thông tin buổi học.*

**Acceptance Criteria:**
- [ ] Email gửi ngay sau booking thành công (< 1 phút)
- [ ] Nội dung: tên lớp, ngày giờ (đúng timezone học viên), hình thức, link Zoom (nếu online), chính sách huỷ
- [ ] Nút "Thêm vào Google Calendar" (.ics attachment)
- [ ] Email branded My Trầm Yoga (VI hoặc EN theo language pref)
- [ ] Nút "Huỷ booking" trong email (dẫn về trang huỷ)

**US-4.3.4** – Học viên xem danh sách booking của mình
> *Tôi muốn xem tất cả các lớp tôi đã đặt.*

**Acceptance Criteria:**
- [ ] Trang `/student/bookings`
- [ ] Tab: Sắp tới | Đã qua | Đã huỷ
- [ ] Mỗi booking: tên lớp, ngày giờ, trạng thái, link Zoom (nếu online), nút "Huỷ" (nếu còn trong thời hạn)
- [ ] Sắp tới: highlight buổi trong 24h tới

---

## F4.4 – Waitlist

### User Stories

**US-4.4.1** – Vào waitlist khi hết chỗ
> *Khi buổi học đã đủ chỗ, tôi muốn vào danh sách chờ để được ưu tiên nếu có người huỷ.*

**Acceptance Criteria:**
- [ ] Nút "Hết chỗ – Vào waitlist" thay cho "Đặt chỗ" khi capacity đầy
- [ ] Click → login nếu chưa có tài khoản → xác nhận vào waitlist (miễn phí, không charge)
- [ ] Email xác nhận đã vào waitlist + vị trí trong hàng (ví dụ: "Bạn đang ở vị trí thứ 2")

**US-4.4.2** – Tự động notify khi có chỗ trống
> *Tôi muốn nhận thông báo ngay khi có học viên khác huỷ và tôi được lên chỗ.*

**Acceptance Criteria:**
- [ ] Khi học viên huỷ → hệ thống tự động email người đầu waitlist
- [ ] Email: "Có chỗ trống! Xác nhận trong 2 tiếng để giữ chỗ"
- [ ] Link xác nhận trong email → tự động book và charge (nếu cần)
- [ ] Nếu không xác nhận trong 2 tiếng → chuyển cho người tiếp theo trong waitlist
- [ ] Cô My Trầm thấy được waitlist trong dashboard

**US-4.4.3** – Rời waitlist
> *Tôi không còn muốn chờ nữa, muốn rời khỏi waitlist.*

**Acceptance Criteria:**
- [ ] Nút "Rời waitlist" trong trang `/student/bookings` tab Waitlist
- [ ] Confirm dialog, xác nhận → xoá khỏi waitlist
- [ ] Người tiếp theo trong hàng tự động lên vị trí 1

---

## F4.5 – Huỷ và đổi lịch (Học viên)

### User Stories

**US-4.5.1** – Học viên tự huỷ booking
> *Tôi có việc đột xuất, muốn huỷ buổi học đã đặt.*

**Acceptance Criteria:**
- [ ] Nút "Huỷ" trong `/student/bookings` (chỉ hiện nếu còn trong thời hạn huỷ)
- [ ] Chính sách huỷ do cô thiết lập (ví dụ: huỷ trước 24h được hoàn credit, sau 24h mất)
- [ ] Hiện rõ deadline huỷ và chính sách trước khi confirm
- [ ] Confirm → huỷ thành công, gửi email xác nhận, hoàn credit (nếu eligible)
- [ ] Chỗ trống → tự động trigger notify người đầu waitlist

**US-4.5.2** – Đổi sang buổi khác
> *Tôi muốn đổi buổi đã đặt sang một buổi khác của cùng lớp.*

**Acceptance Criteria:**
- [ ] Nút "Đổi buổi" trong danh sách booking
- [ ] Hiện danh sách buổi khác còn chỗ của cùng lớp
- [ ] Chọn buổi mới → confirm → huỷ buổi cũ + book buổi mới trong 1 transaction
- [ ] Email xác nhận đổi buổi thành công (huỷ buổi A, đã book buổi B)

---

## F4.6 – Attendance & Điểm danh

### User Stories

**US-4.6.1** – Teacher xem danh sách học viên mỗi buổi
> *Trước và sau buổi học, tôi muốn biết ai đã đặt chỗ và ai thực sự tham gia.*

**Acceptance Criteria:**
- [ ] Trong Teacher Dashboard > Calendar > click session → tab "Học viên"
- [ ] Danh sách: ảnh, tên, email, trạng thái (booked / attended / absent / cancelled)
- [ ] Nút điểm danh: tick "Có mặt" cho từng người (hoặc "Điểm danh tất cả")
- [ ] Có thể điểm danh trước, trong và sau buổi học

**US-4.6.2** – Ghi chú sau buổi dạy
> *Sau mỗi buổi, tôi muốn ghi nhanh nhận xét về lớp hôm nay.*

**Acceptance Criteria:**
- [ ] Text area "Ghi chú buổi học" trong popup session (sau giờ kết thúc)
- [ ] Auto-save, timestamp
- [ ] Cô xem lại được trong lịch sử buổi học

**US-4.6.3** – Báo cáo tham dự cơ bản
> *Tôi muốn xem tổng hợp: học viên nào tham dự đều, học viên nào hay vắng.*

**Acceptance Criteria:**
- [ ] Trong Student Manager > chi tiết học viên: bảng lịch sử buổi + trạng thái attend/absent
- [ ] Tỉ lệ tham dự % trong 30 ngày gần nhất
- [ ] Highlight học viên tham dự < 50% trong 30 ngày (flag để cô chú ý)

---

## F4.7 – Zoom Integration

### User Stories

**US-4.7.1** – Tự động tạo Zoom link khi tạo session online
> *Tôi không muốn phải tạo Zoom link thủ công rồi copy paste cho từng buổi.*

**Acceptance Criteria:**
- [ ] Khi tạo session loại `online` → hệ thống tự tạo Zoom meeting qua Zoom API
- [ ] Link Zoom lưu vào session record
- [ ] Cô thấy link trong dashboard, học viên thấy link trong email confirm và student portal
- [ ] Zoom meeting có: tên lớp + ngày làm tiêu đề, password tự động, waiting room bật

**US-4.7.2** – Link Zoom xuất hiện đúng lúc
> *Học viên chỉ thấy link Zoom khi gần đến giờ học, không phải từ lúc đặt chỗ.*

**Acceptance Criteria:**
- [ ] Link Zoom trong student portal: ẩn → hiện 30 phút trước giờ học
- [ ] Email reminder (gửi 1h trước) có đính kèm link Zoom
- [ ] Nếu cô cập nhật link Zoom → tự động gửi email update cho học viên đã book

**US-4.7.3** – Fallback khi Zoom API lỗi
> *Nếu hệ thống không tạo được Zoom link tự động, tôi muốn tự nhập link thủ công.*

**Acceptance Criteria:**
- [ ] Nếu Zoom API fail → hiện cảnh báo trong dashboard và cho cô nhập link thủ công
- [ ] Field "Link online session" trong form tạo/sửa session (text input)
- [ ] Hỗ trợ Zoom và Google Meet URL

---

## F4.8 – Thiết lập chính sách lớp học (Teacher Settings)

### User Stories

**US-4.8.1** – Thiết lập chính sách huỷ
> *Tôi muốn tự đặt chính sách huỷ lớp: huỷ trước bao lâu được hoàn tiền.*

**Acceptance Criteria:**
- [ ] Settings > Booking Policy:
  - Số giờ trước buổi học được phép huỷ tự do (ví dụ: 24h)
  - Huỷ sau deadline: mất tiền / hoàn 50% / hoàn credit (cô chọn)
  - Late cancel có tính vào credit gói không
- [ ] Policy hiện rõ trên trang booking flow và email confirm

**US-4.8.2** – Thiết lập giờ làm việc và buffer
> *Tôi muốn hệ thống chỉ cho phép đặt 1-1 trong khung giờ tôi cho phép và có giờ nghỉ giữa các buổi.*

**Acceptance Criteria:**
- [ ] Settings > Availability:
  - Ngày làm việc (checkboxes: T2–CN)
  - Giờ làm việc từ – đến cho từng ngày
  - Buffer time giữa 2 buổi liên tiếp (15 / 30 / 45 phút)
  - Ngày nghỉ / block date (không nhận booking ngày đó)

**US-4.8.3** – Thiết lập thời hạn đặt trước
> *Tôi muốn học viên phải đặt trước ít nhất X tiếng và không quá Y ngày.*

**Acceptance Criteria:**
- [ ] Settings: "Đặt trước tối thiểu" (ví dụ: 2 tiếng trước buổi)
- [ ] "Đặt trước tối đa" (ví dụ: không đặt trước quá 60 ngày)
- [ ] Slot không trong khung cho phép sẽ disable trên calendar booking

---

## Definition of Done – Epic 4

- [ ] Tạo lớp nhóm recurring, tạo session đơn lẻ hoạt động
- [ ] Trang lịch public hiển thị đúng timezone học viên
- [ ] Flow booking end-to-end: chọn buổi → confirm → email ✓
- [ ] Waitlist: vào waitlist → có người huỷ → notify → auto-book ✓
- [ ] Huỷ booking trong hạn → hoàn credit ✓
- [ ] Zoom link tự động tạo khi session online ✓
- [ ] Điểm danh hoạt động trong Teacher Dashboard ✓
- [ ] Chính sách huỷ, availability, buffer time thiết lập được ✓
- [ ] Tất cả email: VI hoặc EN theo language pref học viên ✓
- [ ] Timezone test: học viên Singapore và Mỹ thấy đúng giờ ✓

---
*Epic tiếp theo: Epic 5 – Payment & Membership*
```

***

**Epic 4 xong!** Gồm **8 Feature, 26 User Stories**:

| Feature | # US |
|---------|------|
| F4.1 Quản lý lớp học & session (Teacher) | 5 |
| F4.2 Trang lịch công khai + timezone quốc tế | 3 |
| F4.3 Flow booking (login/guest, email confirm) | 4 |
| F4.4 Waitlist (vào, notify, rời) | 3 |
| F4.5 Huỷ & đổi lịch (học viên) | 2 |
| F4.6 Attendance & điểm danh | 3 |
| F4.7 Zoom integration (auto-create, timing, fallback) | 3 |
| F4.8 Chính sách: huỷ, availability, buffer | 3 |
