```markdown
# Epic 12 – Notifications & Email System
> Platform: My Trầm Yoga | Phase: 2–3 (cross-cutting)
> Last updated: 2026-03-25

---

## Mục tiêu Epic

Xây dựng hệ thống thông báo và email toàn diện – đảm bảo đúng người nhận đúng thông tin vào đúng thời điểm, qua đúng kênh (email, in-app, push notification, SMS). Đây là "hệ thần kinh" của platform: kết nối mọi Epic lại với nhau. Một thông báo sai timing hoặc sai nội dung sẽ gây khó chịu và mất tin tưởng. Một thông báo đúng lúc có thể tăng retention và engagement đáng kể.

---

## Định nghĩa chung

- **Notification channels**:
  - `in_app` – Bell icon trong platform (real-time via WebSocket/SSE)
  - `email` – Transactional email (Resend) + Marketing email (tích hợp Loops hoặc Resend Broadcast)
  - `push` – Browser push (PWA) + Native push (React Native, Phase B)
  - `sms` – Twilio (optional, chỉ cho nhắc lịch quan trọng)
- **Notification types**:
  - `transactional` – Tự động theo action (đặt lớp, thanh toán, bài mới...)
  - `scheduled` – Nhắc lịch, deadline, gia hạn
  - `broadcast` – Cô gửi thủ công tới nhóm học viên
  - `digest` – Tóm tắt tuần / tháng
- **Preferences**: Mỗi học viên tự chọn channel nào bật/tắt cho từng loại thông báo
- **Unsubscribe**: 1-click unsubscribe trong mọi email marketing (CAN-SPAM + GDPR)
- **Email rendering**: Responsive HTML email, kiểm tra Litmus / Email on Acid cho top clients
- **Rate limiting**: Không gửi quá 3 thông báo push/ngày trừ transactional quan trọng

---

## F12.1 – Notification Infrastructure

### User Stories

**US-12.1.1** – Notification Center (In-app)
> *Tôi muốn thấy tất cả thông báo trong một nơi, không bỏ sót cái nào.*

**Acceptance Criteria:**
- [ ] Bell icon trong header (web + mobile): badge số thông báo chưa đọc
- [ ] Click → dropdown panel (web) hoặc full screen (mobile)
- [ ] Mỗi notification item: icon loại, tiêu đề, mô tả ngắn, timestamp relative ("5 phút trước"), avatar (nếu từ người cụ thể), trạng thái đọc/chưa đọc
- [ ] Click notification → navigate đến đúng trang liên quan (deep link)
- [ ] Mark as read: click vào notification → tự mark read; nút "Đánh dấu tất cả đã đọc"
- [ ] Phân tab: Tất cả | Học tập | Lịch học | Thanh toán | Hệ thống
- [ ] Infinite scroll hoặc "Load thêm" (không phân trang cứng)
- [ ] Empty state: "Bạn đã đọc hết thông báo 🎉"

**US-12.1.2** – Real-time notification delivery
> *Khi có thông báo mới, tôi muốn thấy ngay mà không cần refresh trang.*

**Acceptance Criteria:**
- [ ] WebSocket hoặc Supabase Realtime: push notification xuống client ngay khi tạo
- [ ] Bell icon badge tự tăng số mà không reload trang
- [ ] Toast notification nhỏ xuất hiện ở góc màn hình (3 giây) cho thông báo mới
- [ ] Toast không block thao tác của người dùng
- [ ] Toast có nút "Xem" → navigate; nút "✕" → dismiss

**US-12.1.3** – Notification Preferences (User settings)
> *Tôi muốn tự quyết định nhận thông báo gì, qua kênh nào.*

**Acceptance Criteria:**
- [ ] Trang `/settings/notifications`
- [ ] Ma trận preferences: hàng = loại thông báo; cột = kênh (In-app | Email | Push | SMS)
- [ ] Toggle từng ô (loại × kênh)
- [ ] Một số loại không thể tắt email (transactional quan trọng: xác nhận booking, receipt)
- [ ] "Tắt tất cả marketing email" – 1 nút tắt nhanh
- [ ] Quiet hours: "Không gửi push từ 22:00 – 7:00" (theo timezone học viên)
- [ ] Lưu ngay, có toast xác nhận

**US-12.1.4** – Notification log (Admin/Teacher)
> *Cô My Trầm muốn xem lịch sử thông báo đã gửi: ai nhận, ai đọc.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/notifications/log`
- [ ] Bảng: thời gian, loại, recipient (học viên / cohort / all), channel, trạng thái (sent / delivered / opened / failed)
- [ ] Filter: theo loại, theo channel, theo ngày, theo recipient
- [ ] Click row → xem nội dung notification đầy đủ
- [ ] Resend nếu failed (transactional only)

---

## F12.2 – Transactional Emails

### User Stories

**US-12.2.1** – Booking confirmation email
> *Sau khi đặt lớp thành công, tôi muốn nhận email xác nhận đầy đủ thông tin.*

**Acceptance Criteria:**
- [ ] Trigger: ngay sau khi booking được tạo thành công
- [ ] Nội dung email:
  - Subject: "✅ Đặt lớp thành công – [Tên lớp] | [Ngày giờ]"
  - Tên học viên, tên lớp, ngày giờ, địa điểm/Zoom link, tên cô giáo
  - ICS calendar attachment (thêm vào Google Calendar / Apple Calendar 1 click)
  - Chính sách huỷ (huỷ trước bao lâu)
  - Nút "Xem chi tiết booking" → link vào Student Portal
- [ ] Bilingual: VI cho học viên VN, EN cho học viên quốc tế (theo language preference)
- [ ] Sent within 30 giây sau booking

**US-12.2.2** – Booking cancellation email
> *Khi huỷ lớp, tôi muốn nhận xác nhận và biết credit có được hoàn không.*

**Acceptance Criteria:**
- [ ] Trigger: khi học viên hoặc cô huỷ booking
- [ ] Subject: "❌ Xác nhận huỷ lớp – [Tên lớp] | [Ngày giờ]"
- [ ] Nội dung: tên lớp, lý do huỷ (nếu cô huỷ), trạng thái hoàn credit (hoàn / không hoàn + lý do)
- [ ] Nếu cô huỷ: "Xin lỗi vì sự bất tiện. Credit của bạn đã được hoàn lại." + link đặt lớp khác
- [ ] Nút "Đặt lớp khác" → link đến lịch lớp

**US-12.2.3** – Payment receipt email
> *Sau mỗi giao dịch, tôi muốn nhận email hoá đơn để lưu.*

**Acceptance Criteria:**
- [ ] Trigger: payment webhook confirmed (Stripe / PayOS)
- [ ] Subject: "🧾 Hoá đơn #[ID] – [Tên sản phẩm]"
- [ ] Nội dung: tên học viên, ngày thanh toán, sản phẩm mua, số tiền, currency, phương thức thanh toán (ẩn số thẻ trừ 4 số cuối), số hoá đơn
- [ ] PDF invoice đính kèm (nếu học viên cần cho kế toán)
- [ ] Link "Xem lịch sử thanh toán"
- [ ] Tiền tệ đúng: VNĐ cho học viên VN, USD/SGD cho quốc tế

**US-12.2.4** – Welcome email (New user)
> *Sau khi đăng ký, tôi muốn nhận email chào mừng hướng dẫn bước tiếp theo.*

**Acceptance Criteria:**
- [ ] Trigger: sau khi user xác minh email và hoàn thành profile bước 1
- [ ] Subject: "🌿 Chào mừng đến với My Trầm Yoga, [Tên]!"
- [ ] Nội dung:
  - Lời chào cá nhân từ cô My Trầm
  - 3 bước tiếp theo: 1) Xem lịch lớp 2) Đặt buổi thử 3) Khám phá bài viết
  - Link đến từng bước
  - Ảnh đẹp của cô + studio
- [ ] Bilingual

**US-12.2.5** – Password reset email
> *Khi quên mật khẩu, tôi cần email reset nhanh và bảo mật.*

**Acceptance Criteria:**
- [ ] Trigger: click "Quên mật khẩu"
- [ ] Link reset hết hạn sau 1 giờ
- [ ] Subject: "🔐 Đặt lại mật khẩu My Trầm Yoga"
- [ ] Nếu không phải tôi yêu cầu: "Bỏ qua email này nếu bạn không yêu cầu đặt lại mật khẩu"
- [ ] Sent within 10 giây

**US-12.2.6** – YTT enrollment confirmation email
> *Sau khi đăng ký và thanh toán YTT 200h, tôi muốn nhận email xác nhận đầy đủ.*

**Acceptance Criteria:**
- [ ] Trigger: YTT payment confirmed
- [ ] Subject: "🎉 Chào mừng bạn vào khoá YTT 200h – [Tên cohort]!"
- [ ] Nội dung:
  - Thông tin cohort: ngày bắt đầu, schedule tổng quan, timezone
  - Hướng dẫn truy cập YTT Portal
  - Tài liệu cần chuẩn bị trước ngày khai giảng
  - Thông tin liên lạc của cô My Trầm
  - Link vào cộng đồng cohort (nếu có)
- [ ] PDF "Welcome Pack YTT" đính kèm (cô upload sẵn)

**US-12.2.7** – Certificate email
> *Khi được cấp chứng chỉ YTT, tôi muốn nhận email đặc biệt kèm file PDF.*

**Acceptance Criteria:**
- [ ] Trigger: cô approve certificate (Epic 8)
- [ ] Subject: "🏆 Chúc mừng! Bạn đã hoàn thành YTT 200h – My Trầm Yoga"
- [ ] Email thật đặc biệt: thiết kế đẹp, lời chúc mừng từ cô, tóm tắt hành trình học (X ngày, Y giờ, Z assignments)
- [ ] Đính kèm: file PDF certificate
- [ ] Nút "Chia sẻ lên LinkedIn"
- [ ] Link "Xác minh chứng chỉ": `mytram.yoga/verify/[uuid]`

---

## F12.3 – Scheduled Reminder Notifications

### User Stories

**US-12.3.1** – Nhắc lịch học trước buổi học
> *Tôi hay quên lịch học, muốn được nhắc trước để chuẩn bị kịp.*

**Acceptance Criteria:**
- [ ] 2 lần nhắc per session:
  - 24h trước: Email + In-app notification
  - 1h trước: Push notification + In-app
  - 10 phút trước: Push notification với nút "Vào Zoom" (nếu online)
- [ ] Nội dung nhắc: tên lớp, giờ, địa điểm / Zoom link
- [ ] Học viên tự cấu hình thời gian nhắc (24h / 2h / 30 phút / 10 phút)
- [ ] Không nhắc nếu học viên đã huỷ booking

**US-12.3.2** – Nhắc assignment deadline
> *Tôi muốn được nhắc khi bài tập sắp đến hạn để không bị muộn.*

**Acceptance Criteria:**
- [ ] Nhắc khi còn 72h và 24h trước deadline assignment
- [ ] Channel: Email (72h) + In-app + Push (24h)
- [ ] Nội dung: tên assignment, deadline cụ thể, link vào bài
- [ ] Không nhắc nếu đã nộp
- [ ] Emergency push khi còn 1h: chỉ gửi nếu học viên chưa nộp VÀ đã bật push

**US-12.3.3** – Nhắc gia hạn Membership / gói buổi
> *Gói của tôi sắp hết, muốn được nhắc để không gián đoạn việc học.*

**Acceptance Criteria:**
- [ ] Membership auto-renewal:
  - 7 ngày trước: Email "Gói của bạn sẽ tự gia hạn vào [ngày]. Số tiền: [X]."
  - 1 ngày trước: Email + In-app reminder
- [ ] Session pack sắp hết buổi:
  - Còn 2 buổi: In-app notification
  - Còn 1 buổi: Email + In-app "Mua thêm để tiếp tục học"
- [ ] Gói đã hết (không auto-renew): "Gói của bạn đã hết hạn. Gia hạn ngay →"
- [ ] Link nhanh đến trang pricing / mua lại

**US-12.3.4** – Nhắc học viên không hoạt động (Re-engagement)
> *Học viên lâu không vào platform, muốn có cơ chế tự động nhắc nhở.*

**Acceptance Criteria:**
- [ ] Trigger: học viên không login > 14 ngày (regular) hoặc > 7 ngày (YTT active)
- [ ] Email sequence:
  - Day 14: "Chúng tôi nhớ bạn, [Tên] 🌿" – nhắc nhẹ, link bài viết mới
  - Day 21: "Bạn đang bỏ lỡ..." – show bài học tiếp theo trong giáo án, 1-click quay lại
  - Day 30: "Bài học của bạn đang chờ" – cô My Trầm viết thư tay (template cá nhân hoá)
- [ ] Dừng sequence khi học viên login lại
- [ ] Không gửi nếu học viên đã unsubscribe marketing
- [ ] YTT student riêng: sequence riêng với tone khẩn cấp hơn (ảnh hưởng đến giờ tín chỉ)

**US-12.3.5** – Nhắc tự tập (Self-practice log)
> *YTT student cần tập đủ giờ, muốn được nhắc ghi nhật ký tự tập.*

**Acceptance Criteria:**
- [ ] Mỗi chủ nhật 20:00: In-app + push "Tuần này bạn đã ghi [X] giờ tự tập. Còn thiếu [Y] giờ để đạt mục tiêu tuần."
- [ ] Nút "Ghi nhật ký ngay" → deep link vào practice log form
- [ ] Không gửi nếu học viên đã đủ mục tiêu tuần
- [ ] Tính mục tiêu tuần tự động: (tổng giờ cần – giờ còn lại) / số tuần còn lại

---

## F12.4 – Broadcast Notifications (Teacher → Students)

### User Stories

**US-12.4.1** – Gửi thông báo tới nhóm học viên
> *Tôi muốn gửi thông báo tới một nhóm học viên cụ thể: cả cohort YTT, học viên lớp X, hoặc tất cả.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/notifications/broadcast`
- [ ] Chọn recipients:
  - Tất cả học viên
  - Theo cohort YTT (chọn cohort cụ thể)
  - Theo lớp học (học viên đã book lớp X)
  - Theo tag / nhóm (cô tự tạo nhóm)
  - Chọn thủ công (search và tick)
- [ ] Soạn thông báo: tiêu đề, nội dung (rich text), attach link/URL
- [ ] Chọn channels: In-app ✓ | Email ✓ | Push (optional)
- [ ] Preview email trước khi gửi
- [ ] Lên lịch gửi (schedule): gửi ngay hoặc chọn ngày giờ
- [ ] Xem số lượng ước tính: "Sẽ gửi đến 47 học viên"
- [ ] Confirm → send

**US-12.4.2** – Email announcement thiết kế đẹp
> *Thông báo quan trọng (khai giảng YTT, workshop mới) cần email thiết kế đẹp hơn plain text.*

**Acceptance Criteria:**
- [ ] Broadcast composer có 2 mode: Simple (plain rich text) và Designed (block builder)
- [ ] Designed mode: drag-and-drop blocks: Hero image | Text block | Button | Divider | Image + text
- [ ] Template library: "Thông báo lớp học", "Mời tham gia workshop", "Chúc mừng"
- [ ] Brand colors và font tự động áp dụng từ brand settings
- [ ] Preview: desktop và mobile view
- [ ] Test send: gửi thử đến email của cô trước

**US-12.4.3** – In-app announcement banner
> *Tôi muốn đặt một banner thông báo nổi bật trên dashboard học viên trong thời gian ngắn.*

**Acceptance Criteria:**
- [ ] Trong Broadcast: option "Hiện banner in-app"
- [ ] Banner config: message ngắn (< 120 ký tự), màu (info / success / warning), link CTA (optional), ngày hiện – ngày ẩn
- [ ] Banner xuất hiện ở đầu Student Dashboard, có nút "✕" để dismiss
- [ ] Dismiss per-user: một học viên dismiss thì chỉ học viên đó không thấy nữa
- [ ] Teacher xem trước banner trông như thế nào

**US-12.4.4** – Broadcast analytics
> *Sau khi gửi, tôi muốn biết bao nhiêu người đã đọc thông báo.*

**Acceptance Criteria:**
- [ ] Sau khi gửi: stats card trong broadcast history
  - Email: delivered rate, open rate, click rate, unsubscribe
  - Push: delivered, opened
  - In-app: seen (notification panel opened)
- [ ] List học viên chưa đọc (để follow up nếu cần)
- [ ] Compare với broadcast trước

---

## F12.5 – Email Template System

### User Stories

**US-12.5.1** – Global email template (Brand consistency)
> *Tất cả email gửi đi phải có header/footer thống nhất với thương hiệu My Trầm Yoga.*

**Acceptance Criteria:**
- [ ] Master email layout: header (logo + brand color), content area, footer
- [ ] Footer bắt buộc: địa chỉ cô My Trầm, unsubscribe link, social icons (Facebook, Instagram, YouTube)
- [ ] Responsive HTML: test trên Gmail, Outlook, Apple Mail, mobile Gmail app
- [ ] Dark mode email support (prefers-color-scheme)
- [ ] Font: system stack (không dùng Google Fonts trong email vì Outlook không support)

**US-12.5.2** – Cô My Trầm chỉnh sửa email templates
> *Tôi muốn tự chỉnh sửa nội dung các email tự động mà không cần dev.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/settings/email-templates`
- [ ] Danh sách tất cả transactional templates: booking confirmation, welcome, receipt, reminder, etc.
- [ ] Click template → editor:
  - Edit subject line
  - Edit body content (rich text, giữ variables như `{{student_name}}`, `{{class_name}}`)
  - Preview với dữ liệu thật (chọn 1 học viên làm preview data)
  - Send test email
- [ ] Reset to default nếu muốn
- [ ] Bilingual: edit bản VI và EN cho mỗi template

**US-12.5.3** – Variable / Merge tags trong email
> *Email gửi đi cần cá nhân hoá: tên học viên, tên lớp, thông tin cụ thể.*

**Acceptance Criteria:**
- [ ] Variable list trong template editor (sidebar): click để chèn
- [ ] Common variables: `{{student_name}}`, `{{class_name}}`, `{{class_date}}`, `{{zoom_link}}`, `{{teacher_name}}`, `{{amount}}`, `{{currency}}`, `{{cohort_name}}`, `{{certificate_url}}`
- [ ] Preview replace variables với giá trị thật
- [ ] If variable không có giá trị: fallback (ví dụ: `{{student_name | "bạn"}}`)
- [ ] Validation: cảnh báo nếu template có variable không tồn tại

---

## F12.6 – Email Newsletter System

### User Stories

**US-12.6.1** – Quản lý danh sách subscriber
> *Tôi muốn quản lý danh sách email subscriber: học viên, visitor đăng ký newsletter, học viên cũ.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/email/subscribers`
- [ ] Danh sách tất cả subscriber: tên, email, nguồn (registered / newsletter form / YTT), ngày subscribe, trạng thái (active / unsubscribed / bounced)
- [ ] Filter và search
- [ ] Segments tự động:
  - All active students
  - YTT students (current + alumni)
  - Newsletter-only (chưa mua gói)
  - VIP (top LTV)
- [ ] Export CSV
- [ ] Manual add / remove subscriber
- [ ] Import CSV (upload danh sách từ nguồn ngoài)

**US-12.6.2** – Tạo và gửi email newsletter
> *Tôi muốn gửi newsletter hàng tuần hoặc hàng tháng tới subscriber.*

**Acceptance Criteria:**
- [ ] Campaign builder: tên campaign (internal), subject, preheader text
- [ ] Chọn segment nhận
- [ ] Email builder (drag-and-drop) hoặc paste HTML
- [ ] AI assist: "✨ AI viết nháp newsletter" → từ Epic 9
- [ ] Preview desktop + mobile
- [ ] Test send → gửi thật → schedule
- [ ] UTM params tự động thêm vào links (tracking)

**US-12.6.3** – Tự động hoá email marketing (Sequences)
> *Tôi muốn có luồng email tự động theo hành trình học viên.*

**Acceptance Criteria:**
- [ ] Email sequence builder: flow diagram đơn giản
  - Trigger: sự kiện (user registered, first booking, bought YTT...)
  - Wait: sau X ngày/giờ
  - Send email: chọn template
  - Condition: if opened / if not opened → nhánh khác
- [ ] Sequences mặc định:
  - **Welcome sequence** (3 emails / 7 ngày): Welcome → Giới thiệu lớp học → Social proof/testimonials
  - **YTT nurture** (5 emails / 14 ngày): Cho visitor chưa mua YTT
  - **Post-class follow up** (1 email / 2h sau): "Bạn học thế nào? Để lại cảm nhận →"
  - **Win-back** (3 emails / 30 ngày): Cho học viên không hoạt động
- [ ] Pause / resume sequence per user
- [ ] Analytics per sequence: open rate, click rate, conversion rate

**US-12.6.4** – Opt-in form nhúng vào website
> *Tôi muốn có form đăng ký newsletter nhúng vào trang blog và landing page YTT.*

**Acceptance Criteria:**
- [ ] Tạo opt-in form trong `/dashboard/email/forms`
- [ ] Fields tuỳ chọn: email (bắt buộc), tên (optional), interest (optional)
- [ ] Lead magnet option: "Đăng ký nhận free PDF [Tên tài liệu]"
- [ ] Double opt-in email: xác nhận email trước khi add vào list
- [ ] Embed code: `<script>` nhúng hoặc iframe
- [ ] Redirect sau submit: trang thank you hoặc URL tuỳ chọn
- [ ] GDPR consent checkbox (bắt buộc cho học viên EU)

---

## F12.7 – SMS Notifications (Optional)

### User Stories

**US-12.7.1** – SMS nhắc lịch học (Optional feature)
> *Học viên không hay check email, muốn nhắc qua SMS cho các buổi quan trọng.*

**Acceptance Criteria:**
- [ ] Provider: Twilio (VN: ESMS / SpeedSMS hoặc Twilio với số VN)
- [ ] Chỉ gửi SMS khi: học viên bật SMS trong preferences + cung cấp số điện thoại
- [ ] Giới hạn SMS: chỉ nhắc lịch học (không gửi marketing)
- [ ] Template ngắn (< 160 ký tự): "Nhắc: Lớp Yoga Phục Hồi 7:00 sáng mai. Link Zoom: [short URL]. My Trầm Yoga"
- [ ] Opt-out: reply "STOP" → tự unsubscribe SMS
- [ ] Cost tracking: số SMS gửi / tháng (cô quyết định có bật không)

---

## F12.8 – Notification Automation Rules

### User Stories

**US-12.8.1** – Visual automation builder (Teacher)
> *Tôi muốn tự tạo quy tắc thông báo tự động mà không cần dev mỗi khi có nhu cầu mới.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/notifications/automations`
- [ ] Rule builder: IF [trigger] AND [condition] THEN [action] AFTER [delay]
- [ ] **Triggers**:
  - Học viên hoàn thành bài học
  - Học viên đặt lớp
  - Học viên chưa login X ngày
  - Assignment sắp đến deadline
  - Giờ tích luỹ đạt mốc (50h, 100h, 150h, 200h)
  - Học viên vào waitlist
- [ ] **Conditions**: học viên là YTT / regular, giờ trong ngày, quốc gia
- [ ] **Actions**:
  - Gửi email (chọn template)
  - Gửi in-app notification (soạn nội dung)
  - Gửi push notification
  - Gán tag cho học viên
  - Thêm vào email sequence
- [ ] **Delay**: ngay lập tức / sau X phút / sau X giờ / sau X ngày / vào ngày giờ cụ thể
- [ ] Enable / disable từng rule
- [ ] Test rule với dữ liệu học viên giả

**US-12.8.2** – Milestone notifications
> *Khi học viên đạt mốc quan trọng, tôi muốn hệ thống tự chúc mừng.*

**Acceptance Criteria:**
- [ ] Milestones tự động:
  - Hoàn thành buổi học đầu tiên: "🌟 Chào mừng buổi học đầu tiên!"
  - Hoàn thành 10 buổi học: "🎯 10 buổi học – bạn thật kiên trì!"
  - Hoàn thành module đầu trong giáo án
  - Đạt 50h, 100h, 150h trong YTT
  - Nộp assignment đầu tiên
- [ ] Notification type: in-app + optional email (cô config)
- [ ] Animation / confetti khi mốc đạt được (in-app)
- [ ] Cô có thể tắt/bật từng milestone và tuỳ chỉnh message

---

## F12.9 – Deliverability & Compliance

### User Stories

**US-12.9.1** – Email deliverability setup
> *Email gửi đi không bị vào spam, đến hộp thư đúng.*

**Acceptance Criteria:**
- [ ] Domain: `@mytram.yoga` custom sender domain
- [ ] DNS records: SPF, DKIM, DMARC setup (Resend hướng dẫn)
- [ ] Warm-up sending domain: bắt đầu ít, tăng dần (tránh spam flag)
- [ ] Bounce handling tự động: hard bounce → mark email invalid, unsubscribe
- [ ] Spam complaint handling: email nhận complaint → unsubscribe tự động
- [ ] Monitor deliverability score (Resend dashboard)

**US-12.9.2** – Unsubscribe & GDPR compliance
> *Tôi cần đảm bảo tuân thủ quy định về email marketing.*

**Acceptance Criteria:**
- [ ] 1-click unsubscribe link trong mọi marketing email (List-Unsubscribe header)
- [ ] Unsubscribe confirmation page: đẹp, không hỏi lý do quá nhiều
- [ ] Option: "Unsubscribe tất cả" hoặc "Chỉ unsubscribe loại này" (preference center)
- [ ] Suppression list: email đã unsubscribe không bao giờ nhận marketing lại
- [ ] GDPR: consent được ghi lại (timestamp, IP, form source) cho học viên EU
- [ ] Right to be forgotten: xoá email khỏi mọi danh sách khi học viên yêu cầu

---

## Definition of Done – Epic 12

- [ ] In-app Notification Center: real-time, read/unread, deep link ✓
- [ ] Toàn bộ transactional emails: booking, payment, welcome, YTT, certificate ✓
- [ ] Email templates: cô tự edit được không cần dev ✓
- [ ] Reminders: lịch học, assignment deadline, membership expiry ✓
- [ ] Re-engagement automation: 3-email sequence cho inactive ✓
- [ ] Broadcast: gửi đến nhóm, schedule, analytics ✓
- [ ] Newsletter system: segments, campaigns, sequences ✓
- [ ] Automation builder: IF/THEN/AFTER rules ✓
- [ ] Milestone notifications với confetti in-app ✓
- [ ] Unsubscribe 1-click, GDPR compliance ✓
- [ ] SPF/DKIM/DMARC setup, custom domain ✓
- [ ] Push notifications (PWA) hoạt động Chrome Android ✓
- [ ] Notification preferences: học viên tự quản lý ✓
- [ ] Bilingual: VI + EN cho tất cả templates ✓
- [ ] Quiet hours respected ✓

---

## Phụ lục – Notification Matrix

| Sự kiện | In-app | Email | Push | SMS |
|---------|--------|-------|------|-----|
| Đặt lớp thành công | ✅ | ✅ | ✅ | optional |
| Huỷ lớp | ✅ | ✅ | ✅ | – |
| Thanh toán thành công | ✅ | ✅ (receipt) | – | – |
| Nhắc lịch học 24h | ✅ | ✅ | – | optional |
| Nhắc lịch học 1h | ✅ | – | ✅ | – |
| Nhắc lịch học 10 phút | ✅ | – | ✅ | – |
| Giáo án mới được giao | ✅ | ✅ | ✅ | – |
| Bài học mới unlock | ✅ | – | ✅ | – |
| Assignment sắp deadline | ✅ | ✅ | ✅ | – |
| Cô chấm xong assignment | ✅ | ✅ | ✅ | – |
| Live session YTT nhắc | ✅ | ✅ | ✅ | optional |
| Membership sắp hết | ✅ | ✅ | – | – |
| Gói buổi còn 1 | ✅ | ✅ | – | – |
| Milestone đạt được | ✅ 🎉 | optional | ✅ | – |
| Certificate cấp | ✅ | ✅ (+ PDF) | ✅ | – |
| Cô broadcast | ✅ | ✅ | optional | – |
| Inactive 14 ngày | – | ✅ | – | – |
| Welcome mới | ✅ | ✅ | – | – |
| YTT enrollment | ✅ | ✅ (+ PDF) | – | – |

---


***
