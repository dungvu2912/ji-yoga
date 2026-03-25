```markdown
# Sprint Plan – Phase 2
> My Trầm Yoga Platform | 6 Sprints × 1 tuần
> Duration: 6 weeks | Epics: 4 (advanced), 5, 12 (partial)
> Last updated: 2026-03-25
> Prerequisite: Phase 1 complete ✅

---

## Phase 2 Scope

| Epic | Tên | Focus Phase 2 |
|------|-----|--------------|
| Epic 4 (advanced) | Scheduling & Booking | Zoom auto-sync, attendance, Google Calendar, cancellation policy |
| Epic 5 | Payment & Membership | Stripe + PayOS, session packs, membership, invoices |
| Epic 12 (partial) | Notifications | Transactional emails (booking, payment, reminders) |
| **Total** | | **~90 US → 150 SP** |

**Phase 2 Definition of Done:**
- Học viên thanh toán online được (Stripe card + PayOS QR)
- Gói buổi và membership tự động grant credit
- Email tự động: booking confirm, receipt, reminder
- Cô quản lý doanh thu cơ bản
- Cancellation policy có hiệu lực
- Google Calendar sync

---

## Story Point Scale (giữ nguyên Phase 1)

| Points | Complexity |
|--------|-----------|
| 1 | Trivial |
| 2 | Simple CRUD |
| 3 | Feature UI + API + validation |
| 5 | Complex multi-state + integration |
| 8 | External API + edge cases + webhooks |
| 13 | Break down thêm |

**Velocity target**: 22–26 SP/sprint

---

## Sprint 9 – Resend Email Foundation & Transactional Emails
> Week 9 | Focus: Email infrastructure + transactional emails cơ bản
> **Target: 23 SP**

### Goals
- Resend + React Email setup hoàn chỉnh
- Email tự động: welcome, booking confirm, cancel
- Custom domain `@mytram.yoga`

---

### Tasks

#### 📧 Email Infrastructure

**TASK-072** · Resend + React Email setup · **3 SP**
```
packages/email/:
- resend client: lib/resend.ts
- Base email layout component (React Email):
  - Header: logo My Trầm Yoga + brand color
  - Content area
  - Footer: địa chỉ, unsubscribe link, social icons
- Preview server: email.mytram.yoga (dev)
- Custom domain setup: SPF, DKIM, DMARC records trên Cloudflare
- Verify sending domain trong Resend dashboard
- Send test email → verify inbox (không spam)
```

**TASK-073** · Welcome email · **2 SP**
```
Template: WelcomeEmail.tsx
- Subject: "🌿 Chào mừng đến với My Trầm Yoga, {{name}}!"
- Content: lời chào từ cô, 3 bước tiếp theo, CTA buttons
- Bilingual: VI (default) / EN
- Trigger: Inngest event 'user/registered' (đã send từ TASK-023)
- Test: gửi thật tới email test
```

**TASK-074** · Booking confirmation email · **3 SP**
```
Template: BookingConfirmationEmail.tsx
- Subject: "✅ Đặt lớp thành công – {{className}} | {{date}}"
- Content: class info, date/time, Zoom link (nếu online), location (nếu offline), cancel policy
- ICS attachment: calendar invite (ics package)
- Bilingual
- Trigger: Inngest 'booking/confirmed'
- Variables: studentName, className, startAt, zoomJoinUrl, locationName, cancelDeadline
```

**TASK-075** · Booking cancellation email · **2 SP**
```
Template: BookingCancellationEmail.tsx (2 variants)
- Variant A: Student tự huỷ → "Đã huỷ. Credit hoàn lại."
- Variant B: Cô huỷ → "Lớp học bị huỷ. Xin lỗi. Credit hoàn lại. Link đặt lớp khác."
- Trigger: Inngest 'booking/cancelled'
```

**TASK-076** · Class reminder emails · **3 SP**
```
Inngest scheduled functions:
- 'reminder/24h-before': query bookings where start_at BETWEEN now+23h AND now+25h
  → send BookingReminder24h email (class info + Zoom link + "Chuẩn bị gì")
- 'reminder/1h-before': query bookings where start_at BETWEEN now+55min AND now+65min
  → send BookingReminder1h email (Zoom join button lớn)
- Cron: chạy mỗi 30 phút
- Dedup: check đã gửi chưa (cache Redis key: reminder:{bookingId}:{type})
```

**TASK-077** · In-app Notification Center hoàn chỉnh · **5 SP**
```
Nâng cấp từ skeleton Sprint 8:
- notifications table full CRUD
- Bell icon: Supabase Realtime subscription → badge update real-time
- Notification panel: tabs (Tất cả | Học tập | Lịch học | Thanh toán)
- Mark single / mark all as read
- Infinite scroll (20 items/page)
- Deep link: click → navigate đúng trang
- Toast cho notification mới (bottom-right, 4s, dismiss)
- Notification types Phase 2:
  - booking_confirmed, booking_cancelled, class_reminder, payment_success
```

**TASK-078** · Notification preferences · **2 SP**
```
Route: /student/settings/notifications (+ /dashboard/settings nếu teacher)
- Grid: loại × kênh (in_app | email | push placeholder)
- Toggle từng ô
- "Email marketing" global off toggle
- Quiet hours: start/end time picker
- Lưu vào notification_preferences table
- Respect preferences trước khi gửi notification
```

**TASK-079** · Email unsubscribe + preference center · **3 SP**
```
Route: /unsubscribe?token=[jwt]
- JWT token encode userId + type
- One-click: "Đã huỷ đăng ký email [loại này]"
- Full preference center: chọn loại muốn nhận/không nhận
- List-Unsubscribe header trong tất cả marketing emails
- Suppression list: never re-add unsubscribed emails
- GDPR: lưu timestamp + action vào audit log
```

**Sprint 9 Total: 23 SP** ✓

---

## Sprint 10 – Stripe Integration (International)
> Week 10 | Focus: Stripe card payment, Apple Pay, Google Pay
> **Target: 24 SP**

### Goals
- Học viên quốc tế thanh toán bằng thẻ
- Apple Pay / Google Pay 1-tap
- Webhook xử lý payment events
- Order và credit tự động grant

---

### Tasks

#### 💳 Stripe Integration (Epic 5)

**TASK-080** · Products & Pricing setup · **3 SP**
```
Route: /dashboard/settings/products
- CRUD products: type, name VI+EN, price VNĐ+USD+SGD, sessions_count, validity_days
- Stripe Price sync: createPrice() khi tạo product, update khi sửa giá
- products table seed: 
  - Single session
  - Pack 5 buổi, Pack 10 buổi
  - Monthly membership
  - YTT 200h (placeholder, link Phase 3)
- Toggle active/inactive
- Sort order drag
```

**TASK-081** · Checkout page – Product selection · **3 SP**
```
Route: /checkout (hoặc /pricing)
- Public pricing page: hiện tất cả active products
- Cards: tên, mô tả, số buổi, validity, giá USD/VNĐ
- "Best value" badge cho pack 10 buổi
- CTA: "Mua ngay" → /checkout/[productId]
Route: /checkout/[productId]
- Order summary: product name, price, currency
- Currency selector: VNĐ | USD | SGD
- Chuyển sang payment method selection
```

**TASK-082** · Stripe Checkout / Payment Element · **5 SP**
```
- Stripe Payment Element (không tự build form thẻ)
- /api/stripe/create-payment-intent: 
  - Validate product, calculate amount theo currency
  - Create PaymentIntent với metadata (userId, productId)
  - Return clientSecret
- Client: Stripe.js loadStripe() + PaymentElement component
- Payment methods enabled: card, Apple Pay, Google Pay, Link
- Loading states: skeleton trong khi Stripe load
- Submit → confirmPayment() → redirect /checkout/success?payment_intent=[id]
```

**TASK-083** · Stripe Webhook handler · **5 SP**
```
Route: /api/webhooks/stripe
- Verify Stripe signature (stripe.webhooks.constructEvent)
- Handle events:
  payment_intent.succeeded:
    → INSERT orders (status='paid')
    → INSERT session_credits hoặc INSERT memberships
    → UPDATE profiles.role nếu YTT purchase
    → Inngest event: 'payment/succeeded'
  payment_intent.payment_failed:
    → UPDATE orders (status='failed')
    → Inngest event: 'payment/failed'
  customer.subscription.deleted:
    → UPDATE memberships (status='cancelled')
  invoice.payment_failed:
    → Notify học viên membership renewal failed
- Idempotency: check order đã tồn tại trước khi INSERT
- Log tất cả events vào webhook_events table
```

**TASK-084** · Payment success page · **2 SP**
```
Route: /checkout/success
- Verify payment_intent status via Stripe API
- Hiện:
  - ✅ Thanh toán thành công!
  - Order summary: sản phẩm, số tiền, ngày
  - Credit balance mới (nếu session pack)
  - CTA: "Đặt lớp ngay" → /schedule
- Loading state khi verify
- Fallback nếu payment chưa confirm (webhook delay): polling 3s
```

**TASK-085** · Payment failed page · **1 SP**
```
Route: /checkout/failed
- ❌ Thanh toán thất bại
- Lý do (từ Stripe error code)
- Retry CTA
- Liên hệ support
```

**TASK-086** · Order history (Student) · **2 SP**
```
Route: /student/billing
- Danh sách orders: ngày, sản phẩm, số tiền, currency, trạng thái
- Credit balance + expiry
- Membership status + next renewal date
- Download invoice PDF (tạo từ React PDF)
- Cancel membership button (confirm dialog)
```

**TASK-087** · Receipt email · **3 SP**
```
Template: PaymentReceiptEmail.tsx
- Subject: "🧾 Hoá đơn #{{orderNumber}} – {{productName}}"
- Order details: product, amount, currency, date, payment method
- Credit/membership info: granted credits, expiry date
- PDF invoice đính kèm (react-pdf generate)
- Trigger: Inngest 'payment/succeeded'
```

**Sprint 10 Total: 24 SP** ✓

---

## Sprint 11 – PayOS Integration (Vietnam)
> Week 11 | Focus: QR code payment, bank transfer cho học viên VN
> **Target: 22 SP**

### Goals
- Học viên VN thanh toán QR code / chuyển khoản
- PayOS webhook xử lý thanh toán
- Giao diện QR đẹp trên mobile

---

### Tasks

#### 🏦 PayOS Integration (Epic 5)

**TASK-088** · PayOS SDK setup · **2 SP**
```
- npm install @payos/node
- lib/payos/client.ts: PayOS({ clientId, apiKey, checksumKey })
- Environment variables: PAYOS_CLIENT_ID, PAYOS_API_KEY, PAYOS_CHECKSUM_KEY
- Test connection: createPaymentLink test
- Error handling wrapper
```

**TASK-089** · PayOS Checkout flow · **5 SP**
```
Route: /checkout/[productId] → chọn "Thanh toán VN"

/api/payos/create-payment-link:
- Validate auth + product
- payos.createPaymentLink({
    orderCode: generateOrderCode(),   // unique int
    amount: priceVND,
    description: "My Tram Yoga - Pack 5 buoi",
    returnUrl: /checkout/success,
    cancelUrl: /checkout/cancelled,
    buyerName, buyerEmail, buyerPhone,
    items: [{ name, quantity, price }]
  })
- INSERT orders (status='pending', payos_order_code)
- Return { checkoutUrl, qrCode }

Client options:
Option A: Redirect sang PayOS checkout page (simplest)
Option B: Hiện QR code inline trong platform (better UX)
→ Phase 2: Option B (QR inline)

QR inline component:
- Hiển thị QR code to trên mobile (dễ scan)
- Bank info: Tên ngân hàng, số TK, tên TK, nội dung CK
- Countdown timer: "Thanh toán trong 15:00"
- Auto-check status: poll /api/payos/check-status mỗi 3s
- Khi paid: redirect success page
```

**TASK-090** · PayOS Webhook handler · **5 SP**
```
Route: /api/webhooks/payos
- Verify checksum: PayOS.verifyPaymentWebhookData(body)
- Handle events:
  PAID:
    → UPDATE orders (status='paid', paid_at)
    → Same flow như Stripe: grant credits/membership
    → Inngest 'payment/succeeded'
  CANCELLED:
    → UPDATE orders (status='cancelled')
  EXPIRED:
    → UPDATE orders (status='failed')
- Idempotency check
- Response: { code: '00', desc: 'success' } (PayOS yêu cầu)
```

**TASK-091** · Payment method selection UI · **3 SP**
```
Checkout step: chọn cách thanh toán
- Card layout (không phải tabs):
  Option A: 💳 Thẻ quốc tế / Apple Pay / Google Pay → Stripe
  Option B: 🏦 Chuyển khoản / QR Code → PayOS
- Detect: nếu học viên VN (country='VN') → show both, default PayOS
  nếu học viên quốc tế → show Stripe only
- Smooth transition giữa 2 flows
```

**TASK-092** · Payment status polling · **2 SP**
```
Client-side polling cho PayOS QR:
- usePaymentStatus(orderId) hook
- Poll /api/payos/check-status mỗi 3s (max 15 phút)
- States: pending → paid | cancelled | expired
- Khi paid: confetti animation + redirect success
- Khi expired: "QR hết hạn. Tạo mới?" → new QR
- Khi tab ẩn: pause polling, resume khi tab active
```

**TASK-093** · Revenue dashboard (Teacher) – Basic · **3 SP**
```
Route: /dashboard/analytics/revenue (Phase 1 basic)
- KPI cards: Doanh thu tháng này (VNĐ), tháng trước, % change
- Simple bar chart: doanh thu 30 ngày qua (Recharts)
- Bảng giao dịch gần nhất: 20 orders, tên học viên, sản phẩm, số tiền, trạng thái
- Filter: tháng này / 3 tháng / 6 tháng
- Export CSV
(Full analytics Epic 10 Phase 4)
```

**TASK-094** · Refund flow (Teacher) · **2 SP**
```
Route: /dashboard/students/[id] → Orders section
- Teacher action: "Hoàn tiền" trên order
- Form: số tiền hoàn (partial hoặc full), lý do
- Stripe: stripe.refunds.create({ payment_intent, amount })
- PayOS: payos không support refund API → ghi nhận thủ công, note
- UPDATE orders (refunded_at, refund_amount)
- Revoke credits/membership tương ứng
- Email notification tới học viên
```

**Sprint 11 Total: 22 SP** ✓

---

## Sprint 12 – Membership & Session Pack Management
> Week 12 | Focus: Membership lifecycle, credit system hoàn chỉnh, auto-renewal
> **Target: 24 SP**

### Goals
- Membership tự động gia hạn (Stripe Subscription)
- Session pack credit system hoàn chỉnh
- Expiry logic, grace period
- Membership perks (visibility, discount)

---

### Tasks

#### 🎟️ Membership & Credits (Epic 5)

**TASK-095** · Stripe Subscription setup · **5 SP**
```
Products loại 'membership':
- Stripe Product + Recurring Price (monthly/quarterly/yearly)
- /api/stripe/create-subscription:
  - Create/get Stripe Customer (lưu stripe_customer_id trong profiles)
  - stripe.subscriptions.create({ customer, items: [{ price }], payment_behavior: 'default_incomplete' })
  - Return clientSecret cho Payment Element
- Webhook: customer.subscription.created → INSERT memberships
- Webhook: invoice.paid → extend expires_at
- Webhook: customer.subscription.deleted → UPDATE memberships status='cancelled'
- Webhook: invoice.payment_failed → notify + grace period 3 ngày
```

**TASK-096** · Membership status check middleware · **2 SP**
```
- Membership utility: isMemberActive(userId): boolean
- Check: memberships WHERE student_id = userId AND status='active' AND expires_at > NOW()
- Cache Redis: 'membership:{userId}' TTL=5min (avoid DB hit every request)
- Invalidate cache khi membership status change
- Use trong: content visibility (members_only posts), booking (membership perks)
```

**TASK-097** · Session pack expiry logic · **3 SP**
```
- session_credits: expires_at field
- Booking check: credit phải chưa hết hạn VÀ có remaining credits
- Expiry warning:
  - 7 ngày trước: in-app notification
  - 1 ngày trước: email + notification
  - Hết hạn: update used_credits = total_credits (soft expire)
- Hiển thị trong Student dashboard: "5/10 buổi còn lại | Hết hạn 30/04/2026"
- Multiple packs: dùng pack sắp hết hạn trước (FIFO by expires_at)
```

**TASK-098** · Cancel membership (Student) · **2 SP**
```
Route: /student/billing → Cancel membership
- Confirm dialog: "Huỷ membership? Bạn vẫn có thể dùng đến hết kỳ thanh toán [ngày]."
- Stripe: stripe.subscriptions.update({ cancel_at_period_end: true })
- UPDATE memberships (auto_renew=false)
- Email: "Đã xác nhận huỷ. Membership còn hiệu lực đến [date]."
- In-app badge: "Huỷ vào [date]"
- Teacher thấy trong student detail
```

**TASK-099** · Membership perks enforcement · **3 SP**
```
Active membership benefits:
- Perk 1: Xem members_only posts (posts.visibility='members_only')
  → Server component check isMemberActive() trước khi render body
  → Nếu không có membership: blur + "Nội dung dành cho thành viên" + CTA upgrade
- Perk 2: Discount trên single session booking (nếu cô cấu hình)
  → Trong checkout: apply discount tự động nếu active member
  → Hiện crossed-out original price + discounted price
- Perk 3: Priority booking (member book trước non-member X giờ)
  → Check thời gian mở booking theo role
```

**TASK-100** · Teacher: Membership management · **2 SP**
```
Route: /dashboard/students/[id] → Membership section
- Current membership: type, started, expires, status, auto_renew
- History: past memberships
- Manually pause/resume membership (ví dụ: học viên đi du lịch)
  → UPDATE memberships (status='paused')
  → Extend expires_at by pause duration
- Grant free membership (manual, no payment)
```

**TASK-101** · Membership expiry reminder automation · **2 SP**
```
Inngest scheduled:
- Daily 9:00 AM: check memberships WHERE expires_at BETWEEN NOW() AND NOW()+7days
  → Send 'MembershipExpiringEmail' (7d warning)
- Daily 9:00 AM: check memberships WHERE expires_at BETWEEN NOW() AND NOW()+1day
  → Send 'MembershipExpiringEmail' (1d warning)
- Post-expiry: check memberships WHERE expires_at < NOW() AND status='active'
  → UPDATE status='expired'
  → Send 'MembershipExpiredEmail' với CTA renew
```

**TASK-102** · Session credits UI enhancements · **2 SP**
```
Student dashboard credit widget:
- Multiple packs: list từng pack (số buổi còn lại, hết hạn)
- Highlight pack sắp hết hạn (màu vàng/đỏ)
- Total available credits (tổng tất cả packs)
- Transaction history: last 10 (book, cancel, expire, grant)
- "Mua thêm" CTA → /checkout

Teacher dashboard:
- Student list thêm cột: credit balance, membership status
- Filter: học viên hết credit, membership sắp hết hạn
```

**TASK-103** · Invoice PDF generation · **3 SP**
```
packages/email/invoices/:
- @react-pdf/renderer: InvoiceDocument.tsx
- Fields: invoice number, date, bill to (name, email), 
  items (product, qty, price), subtotal, total, currency
- Logo My Trầm Yoga
- Lưu PDF lên R2: invoices/{orderId}.pdf
- Attach trong receipt email (link download)
- Download endpoint: /api/invoices/[orderId] (auth check)
```

**Sprint 12 Total: 24 SP** ✓

---

## Sprint 13 – Advanced Booking Features
> Week 13 | Focus: Cancellation policy, Zoom full integration, Attendance
> **Target: 22 SP**

### Goals
- Cancellation policy có hiệu lực (credit không hoàn nếu huỷ muộn)
- Attendance marking đầy đủ
- No-show handling
- Zoom attendance report (basic)

---

### Tasks

#### 📅 Advanced Booking (Epic 4 full)

**TASK-104** · Cancellation policy engine · **5 SP**
```
Route: /dashboard/settings/booking-policy
Teacher config:
- Free cancellation window: X giờ trước buổi học (default 24h)
- Late cancel: mất credit / hoàn X% / hoàn full
- No-show: mất credit / charge fee
- Grace period sau khai giảng cohort YTT (khác với lớp thường)

Enforcement trong bookSession và cancelBooking:
- Check: now() vs session.start_at vs policy window
- Hiện trong booking flow: "Huỷ miễn phí trước [datetime]"
- Cancel > deadline: confirm dialog "Huỷ muộn – bạn sẽ mất 1 credit"
- Policy stored trong teacher_settings JSONB
```

**TASK-105** · Attendance marking (Teacher) – Full · **3 SP**
```
Route: /dashboard/schedule/sessions/[id]/attendance
- Danh sách học viên đã book (với ảnh to, dễ nhận mặt)
- Swipe right → Có mặt ✅; swipe left → Vắng ❌
- Tap → toggle + optional note
- "Có mặt muộn": plus input số phút muộn
- Status: present | late | absent_excused | absent
- Batch: "Đánh dấu tất cả có mặt" button
- Submit attendance → INSERT attendance records
- Locked sau 48h (không edit được)
```

**TASK-106** · No-show handling · **2 SP**
```
Inngest scheduled: mỗi giờ check sessions đã kết thúc 2h trước
- Query bookings WHERE session.end_at < NOW()-2h AND attendance IS NULL AND status='confirmed'
- Mark as 'no_show'
- Apply no-show policy: deduct credit nếu cấu hình
- Send no-show notification tới học viên:
  "Hôm nay bạn vắng lớp [X]. [Credit đã bị trừ / Hy vọng gặp lại bạn sớm]"
```

**TASK-107** · Session recap & notes (Teacher) · **2 SP**
```
Sau buổi học, teacher có thể:
- Ghi notes nhanh về buổi học
- Tag học viên cần chú ý
- Upload tài liệu bổ sung (attach to session)
Học viên xem được notes/tài liệu này từ /student/classes/[bookingId]
```

**TASK-108** · Zoom full integration · **5 SP**
```
Nâng cấp từ TASK-043 (create only):

Zoom Webhook handler: /api/webhooks/zoom
- meeting.ended → trigger: mark session completed, fetch participant report
- meeting.participant_joined → log (optional)
- participant.joined/left → real-time attendance (optional)

Zoom Participant Report:
- Sau buổi học 1h: GET /report/meetings/{meetingId}/participants
- Extract: tên, email, join_time, leave_time, duration
- Auto-match tới bookings (email lookup)
- Pre-fill attendance form với data từ Zoom
- Teacher confirm hoặc override

Zoom Recurring meetings:
- Tạo recurring Zoom meeting cho recurring class sessions
- Link Zoom occurrence ID với session ID
```

**TASK-109** · Google Calendar sync · **3 SP**
```
Student opt-in:
Route: /student/settings → "Kết nối Google Calendar"
- OAuth flow: Google Calendar API scope
- Store access_token + refresh_token encrypted trong profiles
- Khi book lớp: create Google Calendar event
  (summary, description, start/end, location/Zoom link)
- Khi huỷ: delete Calendar event
- ICS fallback: button "Thêm vào lịch" → download .ics

Teacher:
- Lịch dạy sync ra Google Calendar (read-only link)
- /api/calendar/ics/[teacherToken] → iCal feed cho tất cả upcoming sessions
```

**TASK-110** · Waitlist automation · **2 SP**
```
Nâng cấp từ TASK-052:
Khi booking bị huỷ hoặc capacity tăng:
Inngest 'booking/cancelled':
  1. Check waitlist position 1
  2. Send email: "Có chỗ trống! Đặt lớp trong 24h →"
  3. In-app notification
  4. Set waitlist.notified=true, notified_at=NOW()
  5. After 24h: nếu không book → move to position 2, notify position 2
Cron: check expired waitlist notifications mỗi giờ
Teacher: xem waitlist count trong session card
```

**Sprint 13 Total: 22 SP** ✓

---

## Sprint 14 – YTT Payment & Landing Page Enhancement
> Week 14 | Focus: YTT enrollment payment, payment plan, pricing page
> **Target: 22 SP**

### Goals
- Học viên thanh toán và enroll YTT 200h
- Payment plan (trả góp)
- Pricing page đẹp, convert tốt

---

### Tasks

#### 🧘 YTT Payment (Epic 5 + Epic 8 partial)

**TASK-111** · Pricing page hoàn chỉnh · **3 SP**
```
Route: /pricing (public, SSG)
- Pricing tiers: Single | Pack 5 | Pack 10 | Monthly | Quarterly
- Toggle: VNĐ / USD
- Feature comparison table: buổi/gói, validity, perks
- Highlight "Best Value" pack
- CTA: "Mua ngay" → /checkout/[productId]
- FAQ mini section
- "Không chắc? Thử 1 buổi trước"
- YTT teaser: "Muốn trở thành giáo viên? Xem YTT 200h →"
- Social proof: "X học viên đã tham gia"
- SEO: structured data Offer schema
```

**TASK-112** · YTT Enrollment flow · **5 SP**
```
Route: /ytt/enroll
Step 1: Application form
- Name, email, phone, country
- Yoga experience (years, styles)
- "Tại sao muốn trở thành giáo viên?"
- Health considerations
- How did you find us?
→ INSERT ytt_applications table (status='pending')
→ Notify cô qua email + in-app

Step 2: Cô review và approve (Teacher Dashboard)
- Review application
- Approve → học viên nhận email invite với payment link
- Reject → email với lý do (optional)

Step 3: YTT Payment page (approved students)
- Full price hoặc payment plan
- Stripe: full payment hoặc installment (series of PaymentIntents)
- PayOS: full payment QR
→ On payment: INSERT ytt_enrollments, UPDATE role='ytt_student'
→ Send YTT welcome email với Welcome Pack PDF
```

**TASK-113** · YTT Payment Plan (Trả góp) · **5 SP**
```
Cô cấu hình trong /dashboard/settings/ytt:
- Số đợt (2, 3, hoặc custom)
- Số tiền từng đợt + deadline

Student view: chọn "Trả góp"
- Hiện schedule: "Đợt 1: X.XXX.XXX đ – 01/04/2026, Đợt 2: ... – 01/05/2026"
- Pay đợt 1 ngay
- Đợt 2, 3: hệ thống tự nhắc 7 ngày trước deadline
  → Gửi payment link qua email
  → In-app notification "Đợt thanh toán tiếp theo: [amount] – [date]"
- Nếu quá hạn 7 ngày: cảnh báo, enrollment có thể bị suspend

Teacher: track payment status từng học viên YTT
- Bảng: tên, đợt đã trả, còn nợ, trạng thái
```

**TASK-114** · YTT Application management (Teacher) · **2 SP**
```
Route: /dashboard/ytt/applications
- Danh sách: tên, email, ngày apply, status (pending/approved/rejected/enrolled)
- Click → xem full application
- Approve → gửi payment invite email
- Reject → optional message
- Enrolled: link tới cohort
- Export CSV danh sách applicants
```

**TASK-115** · YTT enrollment email sequence · **3 SP**
```
Template 1: ApplicationReceived.tsx
- "Cảm ơn bạn đã đăng ký YTT. Chúng tôi sẽ liên hệ trong 3 ngày."

Template 2: ApplicationApproved.tsx (cô approve)
- "Chúc mừng! Bạn được chấp nhận vào YTT 200h!"
- Link thanh toán
- Deadline thanh toán

Template 3: YTTWelcome.tsx (sau khi thanh toán)
- Welcome + cohort info
- Start date, schedule overview
- Portal login instructions
- Welcome Pack PDF attachment (cô upload)

Template 4: InstallmentReminder.tsx
- "Nhắc: Đợt thanh toán [X] đến hạn [date]"
- Payment link
```

**TASK-116** · Cohort creation (Teacher) – Basic · **2 SP**
```
Route: /dashboard/ytt/cohorts/new (Phase 2 basic, full Phase 3)
- Form: tên cohort, start_date, max_students, timezone, status
- INSERT ytt_cohorts
- Cohort hiện trong /ytt landing page nếu status='open_enrollment'
(Full curriculum + live sessions Phase 3 Epic 8)
```

**TASK-117** · Teacher: Revenue analytics upgrade · **2 SP**
```
Nâng cấp TASK-093:
- Breakdown pie chart: Single | Pack | Membership | YTT
- Top 10 học viên theo LTV
- MRR (Monthly Recurring Revenue) từ memberships
- Committed revenue: upcoming renewals + YTT installments
- Currency toggle: All | VNĐ | USD | SGD
- Export PDF report (basic)
```

**Sprint 14 Total: 22 SP** ✓

---

## Sprint 15 – Phase 2 Polish, Testing & Launch
> Week 15 | Focus: Integration testing, edge cases, soft launch
> **Target: 20 SP**

### Goals
- Payment flows tested end-to-end (Stripe + PayOS)
- Edge cases handled (webhook failures, duplicate payments, refunds)
- Email delivery verified
- Phase 2 soft launch với cohort học viên thật

---

### Tasks

#### 🔧 Testing & Hardening

**TASK-118** · Stripe payment E2E testing · **3 SP**
```
Test matrix:
□ Visa card thành công (Stripe test: 4242 4242 4242 4242)
□ Card bị từ chối (4000 0000 0000 0002)
□ 3D Secure required (4000 0025 0000 3155)
□ Apple Pay (Safari iOS simulator)
□ Google Pay (Chrome Android)
□ Subscription: create → renewal → cancel
□ Webhook: test với Stripe CLI (stripe listen --forward-to)
□ Refund: full và partial
□ Double webhook (idempotency check)
Fix tất cả bugs
```

**TASK-119** · PayOS payment E2E testing · **3 SP**
```
Test với PayOS sandbox:
□ Tạo QR code → scan → pay → webhook received
□ QR timeout (15 phút) → expired handling
□ Cancel trên PayOS page → webhook CANCELLED
□ Duplicate webhook (idempotency)
□ Manual refund flow (note)
□ Test với thật VietQR sandbox nếu available
Fix bugs
```

**TASK-120** · Email delivery testing · **2 SP**
```
Test tất cả email templates:
□ Welcome email (mới đăng ký)
□ Booking confirmation + ICS
□ Booking cancellation (student / teacher huỷ)
□ Class reminder 24h
□ Class reminder 1h
□ Payment receipt + PDF invoice
□ Membership expiring 7d
□ YTT application received
□ YTT approved + payment link
□ YTT welcome pack

Check: inbox (không spam), mobile render, dark mode, links hoạt động
Tools: Resend preview + send to test emails (Gmail, Outlook, Apple Mail)
```

**TASK-121** · Booking + payment integration test · **3 SP**
```
Scenarios:
□ Register → buy pack → book class → attend → rebook
□ Register → buy membership → book members-only content → cancel membership → verify access revoked
□ Book class → cancel on time → credit refunded → rebook
□ Book class → cancel late → credit NOT refunded (policy)
□ Session full → waitlist → someone cancels → waitlist notified → book
□ No-show → credit deducted
□ YTT: apply → approved → pay → enrolled → portal access granted
Fix bugs
```

**TASK-122** · Error handling & edge cases · **3 SP**
```
Edge cases:
- Webhook arrives before DB write (race condition) → retry logic
- Session deleted after booking → show "Lớp đã huỷ" gracefully
- Credit expires during checkout → refresh + show updated balance
- Two users book last slot simultaneously → one gets rejected gracefully
- Stripe webhook retry after failure → idempotency key
- PayOS ngừng phản hồi → timeout handling + manual check link
- User with no profile (OAuth) → force complete onboarding
Implement: global error boundary, error logging Sentry
```

**TASK-123** · Performance: Database query optimization · **2 SP**
```
Slow query analysis (Supabase dashboard):
- Add missing indexes (identified from slow query log)
- N+1 query fixes (use JOIN hoặc batch queries)
- Pagination: ensure all lists use cursor-based not offset
- Check: student list, booking list, order list, session list
- Redis cache cho: session details (hot data), student credit balance
Target: all pages < 500ms server response
```

**TASK-124** · Security hardening Phase 2 · **2 SP**
```
- Rate limiting: /api/checkout (5 req/min), /api/auth (10 req/min)
- Webhook signature verify: tất cả 3 webhooks (Stripe, PayOS, Zoom)
- RLS audit: tất cả payment tables có đúng RLS policies
- OWASP check: XSS (Tiptap sanitize), CSRF (SameSite cookie), injection
- Secrets rotation: verify không có secret trong code/logs
- Sensitive logs: mask card digits, redact PII trong Sentry
```

**TASK-125** · Phase 2 launch checklist · **2 SP**
```
□ Stripe: switch từ test keys → live keys (production)
□ PayOS: switch sang production credentials
□ Zoom: production App credentials
□ Verify webhook endpoints reachable từ Stripe/PayOS/Zoom
□ Test 1 payment thật với thẻ thật (small amount)
□ Test PayOS với 1 giao dịch thật
□ Backup DB trước launch
□ Announce tới học viên hiện tại: "Đặt lớp online được rồi!"
□ Monitor Sentry + Better Uptime 48h sau launch
□ Cô My Trầm UAT sign-off
```

**Sprint 15 Total: 20 SP** ✓

---

## Sprint Summary – Phase 2

| Sprint | Focus | Tasks | SP | Cumulative (P1+P2) |
|--------|-------|-------|-----|-------------------|
| Sprint 9 | Email foundation + Notifications | 8 tasks | 23 | 206 |
| Sprint 10 | Stripe integration | 8 tasks | 24 | 230 |
| Sprint 11 | PayOS integration | 8 tasks | 22 | 252 |
| Sprint 12 | Membership & Credits | 9 tasks | 24 | 276 |
| Sprint 13 | Advanced Booking | 7 tasks | 22 | 298 |
| Sprint 14 | YTT Payment & Landing | 7 tasks | 22 | 320 |
| Sprint 15 | Polish, Testing & Launch | 8 tasks | 20 | 340 |
| **Total P2** | | **55 tasks** | **157 SP** | |

---

## Dependency Map – Phase 2

```
Sprint 9 (Email + Notifications)
    ├── Required by: Sprint 10, 11, 12 (all send emails)
    └── Parallel with: Sprint 10 start (Stripe setup)

Sprint 10 (Stripe) ────────────────────────────────┐
    └── Required for: Sprint 12 (Membership)       │
                                                    ↓
Sprint 11 (PayOS) ─────────────────────────────────→ Sprint 12 (Membership)
                                                    │
Sprint 12 (Membership & Credits) ──────────────────┘
    └── Required for: Sprint 13 (Cancellation policy uses credits)

Sprint 13 (Advanced Booking) ← requires Sprint 12 ✓
    └── Required for: Sprint 14 (YTT uses booking concepts)

Sprint 14 (YTT Payment) ← requires Sprint 10, 11, 13
Sprint 15 (Testing) ← requires all above
```

---

## New Tables Added in Phase 2

```sql
-- Sprint 10
CREATE TABLE webhook_events (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source      TEXT NOT NULL CHECK (source IN ('stripe','payos','zoom')),
  event_id    TEXT UNIQUE NOT NULL,           -- Stripe event ID / PayOS ref
  event_type  TEXT NOT NULL,
  payload     JSONB NOT NULL,
  processed   BOOLEAN DEFAULT false,
  processed_at TIMESTAMPTZ,
  error       TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Sprint 14
CREATE TABLE ytt_applications (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cohort_id       UUID REFERENCES ytt_cohorts(id),
  name            TEXT NOT NULL,
  email           TEXT NOT NULL,
  phone           TEXT,
  country         TEXT,
  experience_years INTEGER,
  yoga_styles     TEXT[],
  motivation      TEXT,
  health_notes    TEXT,
  referral_source TEXT,
  status          TEXT DEFAULT 'pending'
                  CHECK (status IN ('pending','approved','rejected','enrolled','withdrawn')),
  reviewed_by     UUID REFERENCES profiles(id),
  reviewed_at     TIMESTAMPTZ,
  review_notes    TEXT,
  payment_deadline TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE ytt_installment_schedule (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enrollment_id UUID REFERENCES ytt_enrollments(id),
  installment_number INTEGER NOT NULL,
  amount      DECIMAL(12,0) NOT NULL,
  currency    TEXT DEFAULT 'VND',
  due_date    DATE NOT NULL,
  paid_at     TIMESTAMPTZ,
  order_id    UUID REFERENCES orders(id),
  status      TEXT DEFAULT 'pending'
              CHECK (status IN ('pending','paid','overdue','waived')),
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Sprint 9
CREATE TABLE email_logs (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  to_email    TEXT NOT NULL,
  to_name     TEXT,
  subject     TEXT NOT NULL,
  template    TEXT NOT NULL,
  resend_id   TEXT,                           -- Resend message ID
  status      TEXT DEFAULT 'sent'
              CHECK (status IN ('sent','delivered','opened','bounced','complained')),
  metadata    JSONB DEFAULT '{}',
  sent_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE teacher_settings (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id          UUID UNIQUE REFERENCES profiles(id),
  -- Booking policy
  cancellation_window_hours INTEGER DEFAULT 24,
  late_cancel_policy  TEXT DEFAULT 'no_refund'
                      CHECK (late_cancel_policy IN ('no_refund','half_refund','full_refund')),
  no_show_policy      TEXT DEFAULT 'no_refund',
  -- YTT settings
  ytt_installments_enabled BOOLEAN DEFAULT false,
  ytt_installments_count INTEGER DEFAULT 2,
  -- Notification settings
  notify_new_booking  BOOLEAN DEFAULT true,
  notify_cancellation BOOLEAN DEFAULT true,
  notify_new_student  BOOLEAN DEFAULT true,
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Phase 2 Tech Debt Log

| Item | Deferred to | Reason |
|------|-------------|--------|
| Student Portal full (Epic 6) | Phase 3 | Not needed for payment flow |
| Curriculum Builder (Epic 7) | Phase 3 | After payment works |
| YTT cohort management full | Phase 3 | Phase 2 chỉ enrollment + payment |
| Zoom recording + materials | Phase 3 | Need student portal first |
| Automatic Zoom attendance | Phase 3 | Complex, low priority Phase 2 |
| Marketing email campaigns | Phase 3 | Need subscriber base first |
| AI-powered content | Phase 4 | After core stable |
| Full analytics | Phase 4 | Need data history |
| React Native app | Phase 5 | PWA first |
| SGD payment localization | Phase 3 | Focus VN/USD first |

---

## Definition of Done – Phase 2

### P0 – Must Have
- [ ] Học viên VN mua gói bằng QR PayOS → credit granted tự động
- [ ] Học viên quốc tế mua bằng Stripe card / Apple Pay → credit granted
- [ ] Membership auto-renew Stripe hoạt động
- [ ] Email tự động: booking confirm, receipt, reminder gửi đúng
- [ ] Cancellation policy có hiệu lực (credit không hoàn khi huỷ muộn)
- [ ] YTT enrollment + payment (full + installment)
- [ ] Refund flow hoạt động (cô có thể hoàn tiền)

### P1 – Should Have
- [ ] Google Calendar sync
- [ ] Zoom attendance auto-fetch từ report
- [ ] Waitlist automation (notify khi có chỗ trống)
- [ ] Invoice PDF download
- [ ] Membership perks (members-only content)

### P2 – Phase 3
- [ ] Student learning portal
- [ ] Curriculum builder
- [ ] YTT cohort management full

---

## Vibe Coding Prompt Template – Phase 2

```
"Tôi đang build [feature] cho My Trầm Yoga platform.
Phase 2: Payment & Membership system.

Stack đã có từ Phase 1:
- Next.js 15 App Router, TypeScript, Tailwind, shadcn/ui
- Supabase + Drizzle ORM
- Inngest (background jobs)
- Resend + React Email

Mới thêm trong Phase 2:
- Stripe (stripe package) – đã có STRIPE_SECRET_KEY
- PayOS (@payos/node) – đã có PAYOS credentials
- Upstash Redis (rate limiting + cache)

Context files cần attach:
- /lib/drizzle/schema.ts (orders, products, memberships, session_credits)
- /lib/stripe/client.ts
- /lib/payos/client.ts
- /lib/inngest/client.ts
- /types/index.ts

Task: [TASK-XXX description]
Acceptance Criteria: [paste từ sprint plan]

Important:
- Webhook handlers: ALWAYS verify signature trước khi process
- Idempotency: check webhook_events table trước khi process duplicate
- Currency: lưu amount_vnd trong orders (cho reporting), amount+currency theo user
- Errors: log to Sentry, return user-friendly messages
- Stripe test mode: dùng test keys trong dev, live keys production only"
```

---
