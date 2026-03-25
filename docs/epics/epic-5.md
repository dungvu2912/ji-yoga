```markdown
# Epic 5 – Payment & Membership
> Platform: My Trầm Yoga | Phase: 2
> Last updated: 2026-03-25

---

## Mục tiêu Epic

Xây dựng hệ thống thanh toán linh hoạt cho học viên trong nước (VNĐ) và quốc tế (USD/SGD) – bao gồm thanh toán buổi lẻ, gói buổi, membership hàng tháng, và thanh toán chương trình YTT 200h (toàn phần + trả góp). Hệ thống tự động cấp quyền truy cập sau thanh toán, quản lý hoàn tiền, và cung cấp lịch sử giao dịch minh bạch.

---

## Định nghĩa chung

- **Payment providers**:
  - Quốc tế: **Stripe** (thẻ Visa/Mastercard, Apple Pay, Google Pay)
  - Việt Nam: **PayOS** hoặc **VNPay** (chuyển khoản ngân hàng, ví MoMo, ZaloPay)
- **Currencies**: VNĐ (mặc định cho học viên VN) | USD (học viên quốc tế) | SGD (học viên Singapore)
- **Product types**:
  - `single_session` – buổi lẻ
  - `session_pack` – gói buổi (5 / 10 / 20 buổi)
  - `membership` – truy cập không giới hạn theo tháng/năm
  - `ytt_program` – chương trình 200h (full hoặc trả góp)
  - `workshop` – workshop đặc biệt
- **Credit system**: Gói buổi được quy đổi thành credit, trừ dần khi book
- **Auto-provisioning**: Sau thanh toán thành công → tự động cấp quyền truy cập

---

## F5.1 – Thanh toán buổi lẻ

### User Stories

**US-5.1.1** – Thanh toán buổi lẻ (học viên trong nước)
> *Là học viên VN, sau khi chọn buổi học tôi muốn thanh toán nhanh qua chuyển khoản ngân hàng hoặc ví điện tử.*

**Acceptance Criteria:**
- [ ] Checkout page: tóm tắt buổi học (tên, ngày giờ, giá VNĐ)
- [ ] Phương thức: PayOS (QR code ngân hàng, MoMo, ZaloPay)
- [ ] QR code hiện ngay, hết hạn sau 15 phút
- [ ] Sau thanh toán thành công (webhook confirm) → booking xác nhận, email gửi ngay
- [ ] Nếu QR hết hạn → refresh và tạo QR mới

**US-5.1.2** – Thanh toán buổi lẻ (học viên quốc tế)
> *Là học viên ở Singapore hoặc Mỹ, tôi muốn thanh toán bằng thẻ quốc tế.*

**Acceptance Criteria:**
- [ ] Checkout dùng Stripe Payment Element (thẻ Visa/Mastercard, Apple Pay, Google Pay)
- [ ] Giá hiện theo USD hoặc SGD dựa vào timezone/location của học viên
- [ ] 3D Secure tự động khi ngân hàng yêu cầu
- [ ] Stripe xử lý lưu thẻ cho lần sau (opt-in: "Lưu thẻ để thanh toán nhanh hơn")
- [ ] Receipt email từ Stripe + email booking từ platform

**US-5.1.3** – Xử lý thanh toán thất bại
> *Thanh toán của tôi bị lỗi, tôi muốn biết lý do và thử lại dễ dàng.*

**Acceptance Criteria:**
- [ ] Hiện lỗi rõ ràng: "Thẻ bị từ chối", "Số dư không đủ", "Hết hạn QR"
- [ ] Nút "Thử lại" không mất thông tin booking đã chọn
- [ ] Booking slot được giữ trong 15 phút khi đang checkout (soft hold)
- [ ] Sau 15 phút không thanh toán → slot tự động release

---

## F5.2 – Gói buổi (Session Pack)

### User Stories

**US-5.2.1** – Mua gói buổi
> *Tôi muốn mua gói 10 buổi để được giá ưu đãi và dùng dần.*

**Acceptance Criteria:**
- [ ] Trang `/pricing` hoặc trong checkout: hiển thị các gói (5 buổi, 10 buổi, 20 buổi)
- [ ] So sánh giá: giá lẻ vs giá gói, % tiết kiệm
- [ ] Thanh toán 1 lần (Stripe hoặc PayOS)
- [ ] Sau thanh toán → credit được cộng vào tài khoản ngay (ví dụ: +10 credits)
- [ ] Email xác nhận: "Bạn đã mua gói 10 buổi. Số dư hiện tại: 10 credits"

**US-5.2.2** – Dùng credit khi book buổi
> *Khi đặt buổi học, tôi muốn dùng credit từ gói đã mua thay vì thanh toán lại.*

**Acceptance Criteria:**
- [ ] Trong checkout: nếu có credit → tự động áp dụng, hiện "Dùng 1 credit (còn lại: 9)"
- [ ] Học viên có thể chọn thanh toán tiền thay vì dùng credit
- [ ] Credit bị trừ chỉ khi booking confirmed (không phải khi hold)
- [ ] Nếu huỷ booking trong hạn → credit hoàn lại ngay

**US-5.2.3** – Xem số dư credit
> *Tôi muốn biết mình còn bao nhiêu credit trong gói.*

**Acceptance Criteria:**
- [ ] Hiện credit balance ở Student Dashboard (prominent, dễ thấy)
- [ ] Trang `/student/credits`: lịch sử cộng/trừ credit, ngày hết hạn (nếu có)
- [ ] Cảnh báo khi còn ≤ 2 credits: "Bạn còn 2 buổi, mua thêm gói?"

**US-5.2.4** – Gói buổi có thời hạn sử dụng
> *Cô My Trầm muốn gói buổi có ngày hết hạn để học viên không mua rồi để quá lâu.*

**Acceptance Criteria:**
- [ ] Cô thiết lập validity period cho từng gói (ví dụ: gói 10 buổi dùng trong 3 tháng)
- [ ] Ngày hết hạn hiện rõ khi mua và trong credit dashboard
- [ ] Email nhắc 7 ngày và 1 ngày trước khi gói hết hạn
- [ ] Credit hết hạn không tự động charge, chỉ expire

---

## F5.3 – Membership (Truy cập không giới hạn)

### User Stories

**US-5.3.1** – Đăng ký membership hàng tháng
> *Tôi tập thường xuyên, muốn đăng ký membership tháng để tham gia không giới hạn lớp nhóm.*

**Acceptance Criteria:**
- [ ] Trang pricing: gói Monthly Membership với giá tháng và giá năm (năm rẻ hơn ~15–20%)
- [ ] Thanh toán định kỳ: Stripe Subscription (thẻ) hoặc PayOS (nhắc gia hạn thủ công)
- [ ] Sau thanh toán → role `member` được gán, unlock tất cả lớp nhóm trong tháng
- [ ] Cô My Trầm thiết lập: lớp nào thuộc membership, lớp nào không (ví dụ: workshop đặc biệt tính riêng)

**US-5.3.2** – Gia hạn membership tự động
> *Tôi muốn membership tự gia hạn hàng tháng, không cần nhớ thanh toán lại.*

**Acceptance Criteria:**
- [ ] Stripe Subscription tự charge đầu mỗi tháng
- [ ] Email thông báo trước 3 ngày: "Membership của bạn sẽ gia hạn vào [ngày] với giá [X]"
- [ ] Nếu charge thất bại → email thông báo, grace period 3 ngày để cập nhật thẻ
- [ ] Sau grace period không thanh toán → suspend membership, email hướng dẫn gia hạn

**US-5.3.3** – Huỷ membership
> *Tôi muốn huỷ membership, không bị charge tháng tiếp theo.*

**Acceptance Criteria:**
- [ ] Nút "Huỷ membership" trong `/student/billing`
- [ ] Confirm dialog: "Membership sẽ kết thúc vào [ngày hết chu kỳ hiện tại]. Bạn vẫn dùng được đến ngày đó."
- [ ] Không hoàn tiền chu kỳ hiện tại (hoặc cô cấu hình policy riêng)
- [ ] Sau ngày hết → role `member` revoke tự động
- [ ] Email xác nhận đã huỷ, kèm ngày hết hạn

**US-5.3.4** – Membership pause (tạm dừng)
> *Tôi đi du lịch 1 tháng, muốn tạm dừng membership thay vì huỷ.*

**Acceptance Criteria:**
- [ ] Nút "Tạm dừng" trong billing settings
- [ ] Chọn số tháng pause (1–3 tháng)
- [ ] Trong thời gian pause: không charge, không có quyền member
- [ ] Tự động reactivate sau thời gian pause, email nhắc trước 3 ngày

---

## F5.4 – Thanh toán YTT 200h

### User Stories

**US-5.4.1** – Thanh toán toàn phần YTT 200h
> *Tôi muốn đăng ký và thanh toán toàn bộ học phí chương trình 200h một lần.*

**Acceptance Criteria:**
- [ ] Checkout page YTT: tóm tắt chương trình, tổng học phí (VNĐ và USD)
- [ ] Thanh toán qua Stripe (quốc tế) hoặc PayOS (VN)
- [ ] Sau thanh toán → role tự động nâng lên `ytt_student`
- [ ] Email xác nhận: tóm tắt chương trình, ngày bắt đầu cohort, link truy cập portal YTT
- [ ] Cô My Trầm nhận notification khi có học viên đăng ký mới

**US-5.4.2** – Thanh toán trả góp YTT 200h
> *Học phí 200h khá cao, tôi muốn chia làm 2–3 đợt thanh toán.*

**Acceptance Criteria:**
- [ ] Cô My Trầm thiết lập các gói trả góp: ví dụ "2 đợt" (50% khi đăng ký, 50% sau 30 ngày), "3 đợt" (40% + 30% + 30%)
- [ ] Học viên chọn gói trả góp ưa thích trong checkout
- [ ] Đợt 1 thanh toán ngay → access được mở
- [ ] Stripe tự charge đợt 2, 3 theo lịch (subscription với fixed charge dates)
- [ ] Email nhắc trước mỗi đợt charge 3 ngày
- [ ] Nếu đợt 2/3 thất bại → email thông báo, suspend access sau 7 ngày nếu không thanh toán

**US-5.4.3** – Mã giảm giá (Coupon / Promo code)
> *Cô My Trầm muốn tạo mã giảm giá cho học viên cũ hoặc chương trình ưu đãi.*

**Acceptance Criteria:**
- [ ] Teacher Dashboard > Coupons: tạo mã (code, loại giảm: % hoặc số tiền cố định, áp dụng cho sản phẩm nào, số lần dùng tối đa, ngày hết hạn)
- [ ] Học viên nhập mã trong checkout → hiện giá sau giảm
- [ ] Validate: mã có hợp lệ không, còn lượt dùng không, chưa hết hạn không
- [ ] Tracking: bao nhiêu lượt đã dùng mã, tổng giảm giá

---

## F5.5 – Lịch sử giao dịch & Hoá đơn

### User Stories

**US-5.5.1** – Học viên xem lịch sử thanh toán
> *Tôi muốn xem tất cả giao dịch của mình: đã trả bao nhiêu, cho lớp nào, ngày nào.*

**Acceptance Criteria:**
- [ ] Trang `/student/billing`
- [ ] Bảng giao dịch: ngày, mô tả (tên sản phẩm), số tiền, currency, trạng thái (success/failed/refunded)
- [ ] Filter theo tháng/năm
- [ ] Download hoá đơn PDF cho từng giao dịch

**US-5.5.2** – Tải hoá đơn PDF
> *Tôi cần hoá đơn để làm thủ tục công ty hoặc lưu trữ cá nhân.*

**Acceptance Criteria:**
- [ ] Mỗi giao dịch có nút "Tải hoá đơn PDF"
- [ ] PDF gồm: logo My Trầm Yoga, ngày, mô tả dịch vụ, số tiền, currency, mã giao dịch
- [ ] Tên và địa chỉ học viên (lấy từ profile, cho phép chỉnh trước khi export)

**US-5.5.3** – Teacher xem tổng quan doanh thu
> *Là cô My Trầm, tôi muốn biết tháng này thu được bao nhiêu từ các nguồn.*

**Acceptance Criteria:**
- [ ] Teacher Dashboard > Revenue:
  - Tổng doanh thu tháng hiện tại (VNĐ + USD quy đổi)
  - Breakdown theo loại: single session, gói buổi, membership, YTT 200h
  - Biểu đồ doanh thu 6 tháng gần nhất
- [ ] Danh sách giao dịch gần nhất (tên học viên, sản phẩm, số tiền, ngày)
- [ ] Export CSV báo cáo doanh thu theo tháng

**US-5.5.4** – Teacher xử lý hoàn tiền thủ công
> *Tôi muốn hoàn tiền cho một học viên trong trường hợp đặc biệt.*

**Acceptance Criteria:**
- [ ] Trong chi tiết giao dịch: nút "Hoàn tiền" (chỉ teacher thấy)
- [ ] Chọn: hoàn toàn phần hoặc nhập số tiền hoàn một phần
- [ ] Nhập lý do hoàn tiền (để lưu record)
- [ ] Confirm → Stripe/PayOS xử lý hoàn tiền → email thông báo tới học viên
- [ ] Thời gian hoàn: 5–10 ngày làm việc (Stripe), hiện rõ trong email

---

## F5.6 – Pricing Management (Teacher)

### User Stories

**US-5.6.1** – Cô My Trầm thiết lập bảng giá
> *Tôi muốn tự quản lý giá các gói dịch vụ mà không cần developer.*

**Acceptance Criteria:**
- [ ] Teacher Dashboard > Pricing:
  - Giá buổi lẻ cho từng loại lớp
  - Các gói session pack: tên, số buổi, giá VNĐ, giá USD, validity, mô tả
  - Membership: giá tháng, giá năm, danh sách lớp được access
  - YTT 200h: học phí, các gói trả góp
- [ ] Thay đổi giá không ảnh hưởng giao dịch cũ
- [ ] Toggle "Hiện trên trang pricing" cho từng gói

**US-5.6.2** – Hiển thị bảng giá công khai
> *Học viên muốn xem rõ ràng các gói dịch vụ và giá.*

**Acceptance Criteria:**
- [ ] Trang `/pricing` public: bảng so sánh các gói (lẻ / gói buổi / membership)
- [ ] Hiện giá theo currency phù hợp (VNĐ mặc định, USD/SGD nếu detect IP nước ngoài)
- [ ] CTA mỗi gói dẫn vào checkout
- [ ] Badge "Phổ biến nhất" cho gói cô muốn highlight

---

## F5.7 – Tích hợp & Webhooks

### User Stories

**US-5.7.1** – Webhook thanh toán thành công
> *Hệ thống phải tự động xử lý sau khi cổng thanh toán confirm giao dịch thành công.*

**Acceptance Criteria:**
- [ ] Stripe webhook: `payment_intent.succeeded` → booking confirm + gửi email + cấp quyền
- [ ] PayOS webhook: tương tự
- [ ] Idempotency: xử lý webhook trùng không tạo booking kép
- [ ] Webhook failure: retry 3 lần với exponential backoff, alert cô nếu vẫn fail

**US-5.7.2** – Xử lý thanh toán không đồng bộ (async)
> *Chuyển khoản ngân hàng có thể mất vài phút xác nhận, học viên không nên bị timeout.*

**Acceptance Criteria:**
- [ ] Sau khi submit PayOS QR: hiện trang "Đang chờ xác nhận thanh toán..." với spinner
- [ ] Polling hoặc WebSocket: cập nhật status real-time khi webhook arrive
- [ ] Timeout sau 15 phút → hiện "Chưa nhận được thanh toán. Bạn có thể thử lại hoặc liên hệ cô."
- [ ] Booking vẫn được giữ nếu chuyển khoản đến muộn (trong 30 phút) và tự confirm

---

## Definition of Done – Epic 5

- [ ] Thanh toán buổi lẻ qua Stripe (USD) và PayOS (VNĐ) end-to-end ✓
- [ ] Mua gói buổi → credit cộng đúng → dùng credit khi book ✓
- [ ] Membership: đăng ký, gia hạn tự động, huỷ, pause ✓
- [ ] YTT 200h: thanh toán full và trả góp → role tự cấp ✓
- [ ] Mã giảm giá tạo được và áp dụng đúng ✓
- [ ] Hoàn tiền thủ công qua dashboard ✓
- [ ] Lịch sử giao dịch + PDF hoá đơn ✓
- [ ] Báo cáo doanh thu teacher với biểu đồ ✓
- [ ] Webhook idempotent, không tạo booking kép ✓
- [ ] Test đa tiền tệ: VNĐ, USD, SGD ✓
- [ ] Tất cả email thanh toán: VI hoặc EN theo preference ✓

---
*Epic tiếp theo: Epic 6 – Student Portal*
```

***

**Epic 5 xong!** Gồm **7 Feature, 27 User Stories**:

| Feature | # US |
|---------|------|
| F5.1 Thanh toán buổi lẻ (VN + quốc tế, xử lý lỗi) | 3 |
| F5.2 Gói buổi (mua, dùng credit, hết hạn) | 4 |
| F5.3 Membership (đăng ký, auto-renew, huỷ, pause) | 4 |
| F5.4 YTT 200h (full + trả góp + mã giảm giá) | 3 |
| F5.5 Lịch sử giao dịch, hoá đơn PDF, doanh thu teacher | 4 |
| F5.6 Pricing Management + trang giá công khai | 2 |
| F5.7 Webhooks & async payment (PayOS QR) | 2 |

Nhấn **"tiếp tục Epic 6"** để mình viết **Student Portal** (dashboard học viên, lịch sử buổi, tài liệu, tracking tiến độ)! 🧘