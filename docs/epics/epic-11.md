```markdown
# Epic 11 – Mobile App (PWA & React Native)
> Platform: My Trầm Yoga | Phase: 4–5
> Last updated: 2026-03-25

---

## Mục tiêu Epic

Xây dựng trải nghiệm mobile cho cả học viên lẫn cô My Trầm – ưu tiên **PWA (Progressive Web App)** trước để launch nhanh không cần app store, sau đó nâng lên **React Native** cho iOS và Android khi có đủ user base. Mobile không phải thu nhỏ web – phải được thiết kế lại hoàn toàn cho ngón tay, kết nối không ổn định, và thói quen dùng điện thoại của học viên yoga.

---

## Định nghĩa chung

- **Phase A – PWA** (Phase 4): Next.js PWA – installable, offline-capable, push notification
- **Phase B – React Native** (Phase 5): Expo + React Native, share business logic với web
- **Target devices**: iOS 16+ và Android 10+
- **Offline support**: Xem giáo án, ghi chú, xem tài liệu đã cache khi không có mạng
- **Push notifications**: Firebase Cloud Messaging (FCM) cho Android, APNs cho iOS
- **Shared backend**: Cùng API với web (không build backend riêng)
- **Design system**: Shared component tokens với web (màu, spacing, typography) – adapt layout cho mobile
- **Performance targets**: First contentful paint < 2s trên 4G; TTI < 3s

---

## F11.1 – PWA Foundation (Phase A)

### User Stories

**US-11.1.1** – Cài đặt PWA lên màn hình điện thoại
> *Là học viên dùng điện thoại, tôi muốn cài app lên màn hình chính như app thật mà không cần App Store.*

**Acceptance Criteria:**
- [ ] Web App Manifest đầy đủ: tên, short_name, icons (192px + 512px), theme_color, background_color, display: standalone
- [ ] Prompt "Thêm vào màn hình chính" xuất hiện sau 3 lần visit (hoặc manual)
- [ ] Khi mở từ home screen: không có browser bar, full-screen experience
- [ ] Icon đẹp trên cả iOS và Android
- [ ] Splash screen khi mở app: logo My Trầm Yoga + màu nền

**US-11.1.2** – Service Worker & Offline Mode
> *Khi mất mạng, tôi vẫn muốn xem được tài liệu và giáo án đã load trước đó.*

**Acceptance Criteria:**
- [ ] Service Worker caching strategy:
  - App shell (HTML/CSS/JS): cache-first
  - API responses (giáo án, lịch học): stale-while-revalidate
  - Ảnh và PDF đã xem: cache on demand
- [ ] Offline banner: "Bạn đang offline – Đang hiển thị nội dung đã lưu"
- [ ] Trang không có cache → friendly error: "Nội dung này cần kết nối mạng"
- [ ] Khi online trở lại: tự sync và refresh data ngầm

**US-11.1.3** – Push Notification (PWA)
> *Tôi muốn nhận thông báo trên điện thoại khi có lịch học sắp tới hoặc bài học mới.*

**Acceptance Criteria:**
- [ ] Permission prompt: hỏi cho phép thông báo sau khi login (không hỏi ngay lần đầu vào)
- [ ] Push notifications qua FCM Web Push:
  - Nhắc lịch học: 1h trước buổi học
  - Bài học mới được giao
  - Assignment sắp đến hạn (24h trước)
  - Cô gửi thông báo tới cả cohort
  - Nhắc gia hạn gói / membership
- [ ] Notification có deep link: click → mở đúng trang trong app
- [ ] Học viên manage preferences trong Settings (bật/tắt từng loại)

**US-11.1.4** – App Update Flow
> *Khi có version mới của app, tôi muốn được nhắc update mà không bị gián đoạn đột ngột.*

**Acceptance Criteria:**
- [ ] Khi service worker detect version mới: banner nhỏ "Có bản cập nhật mới. Tải ngay?"
- [ ] Click → reload với version mới
- [ ] Không tự force reload khi đang dùng app

---

## F11.2 – Mobile Navigation & Layout

### User Stories

**US-11.2.1** – Bottom Tab Navigation
> *Tôi muốn điều hướng bằng thanh tab ở dưới màn hình, dễ với ngón tay cái.*

**Acceptance Criteria:**
- [ ] Bottom navigation bar (học viên): 5 tabs
  - 🏠 Trang chủ (Dashboard)
  - 📅 Lịch học
  - 📚 Học tập (Tài liệu + Giáo án)
  - 🔔 Thông báo (badge số)
  - 👤 Tôi (Profile + Settings)
- [ ] Bottom navigation bar (teacher):
  - 🏠 Tổng quan
  - 👥 Học viên
  - 📝 Nội dung
  - 📅 Lịch
  - ⚙️ Quản lý
- [ ] Active tab: icon + text đổi màu primary
- [ ] Tab bar không che content khi scroll (safe area padding trên iPhone)

**US-11.2.2** – Mobile Header & Navigation Pattern
> *Tôi muốn header gọn, có nút back rõ ràng khi vào màn hình con.*

**Acceptance Criteria:**
- [ ] Top header: logo (trang chủ) hoặc tên trang + nút back (màn hình con)
- [ ] Không dùng sidebar drawer (reserved cho web) – dùng bottom tab + stack navigation
- [ ] Swipe back gesture hoạt động (iOS native feel)
- [ ] Header sticky, không scroll theo content

**US-11.2.3** – Responsive & Touch-optimized
> *Tất cả button và link phải dễ bấm bằng ngón tay, không bị bấm nhầm.*

**Acceptance Criteria:**
- [ ] Minimum touch target: 44×44px (Apple HIG standard)
- [ ] Spacing giữa các tap target ≥ 8px
- [ ] Form inputs: font-size ≥ 16px (tránh iOS auto-zoom)
- [ ] Không dùng hover states cho mobile
- [ ] Long press → context menu (nếu có action thứ cấp)

---

## F11.3 – Mobile Student Experience

### User Stories

**US-11.3.1** – Home screen học viên mobile
> *Mở app lên tôi muốn thấy ngay những gì quan trọng nhất hôm nay.*

**Acceptance Criteria:**
- [ ] Greeting card: "Chào [Tên]! 🌿" + ngày tháng
- [ ] Card "Buổi học tiếp theo": tên lớp, giờ, countdown, nút "Vào Zoom" (khi đến giờ)
- [ ] Strip thông báo chưa đọc (nếu có)
- [ ] Card tiến độ giáo án: progress bar + bài học tiếp theo cần làm
- [ ] Credit/membership status mini card
- [ ] Quick action buttons: "Đặt lớp" | "Xem giáo án" | "Ghi chú"
- [ ] Pull-to-refresh để cập nhật dữ liệu

**US-11.3.2** – Lịch học mobile
> *Tôi muốn xem lịch học của mình dạng list đẹp trên mobile.*

**Acceptance Criteria:**
- [ ] Default: list view theo ngày (calendar view quá nhỏ trên mobile)
- [ ] Mỗi session card: tên lớp, icon loại (online🎥/offline📍), giờ, địa điểm/link, action button
- [ ] Upcoming sessions: highlight ngày hôm nay, tomorrow section
- [ ] Swipe left trên session card → quick action "Huỷ" (confirm trước khi thực hiện)
- [ ] Tab: Sắp tới | Đã qua | Waitlist

**US-11.3.3** – Xem và học tài liệu trên mobile
> *Tôi muốn đọc bài và xem video trong giáo án trực tiếp trên điện thoại.*

**Acceptance Criteria:**
- [ ] PDF viewer mobile-optimized: pinch-to-zoom, horizontal swipe giữa trang
- [ ] Video player: fullscreen landscape mode, skip 10s, tốc độ phát
- [ ] Audio player: background playback (vẫn play khi khoá màn hình hoặc chuyển app)
- [ ] Rich text: font size tối thiểu 16px, line height thoải mái, dark mode support
- [ ] Download for offline: nút "Lưu offline" trên từng tài liệu (lưu vào cache)

**US-11.3.4** – Ghi chú nhanh trên mobile
> *Trong lúc tập yoga hoặc nghe giảng, tôi muốn ghi chú nhanh bằng điện thoại.*

**Acceptance Criteria:**
- [ ] Floating action button (FAB) "+" ở màn hình Learning → tạo ghi chú nhanh
- [ ] Quick note: chỉ text, auto-save, không cần điền form phức tạp
- [ ] Voice-to-text: nhấn giữ mic button → ghi âm → tự chuyển thành text (Web Speech API)
- [ ] Ghi chú được sync ngay lên web khi có mạng
- [ ] Swipe to delete trong danh sách ghi chú

**US-11.3.5** – Booking lớp học trên mobile
> *Tôi muốn đặt lớp học chỉ trong vài tap trên điện thoại.*

**Acceptance Criteria:**
- [ ] Lịch công khai (public schedule) mobile-friendly: list view, filter pills scrollable ngang
- [ ] Session detail: bottom sheet slide up (không mở trang mới)
- [ ] Checkout: 1 màn hình duy nhất (confirm + payment trong 1 scroll)
- [ ] Apple Pay / Google Pay: 1-tap payment (Stripe) – không cần nhập thẻ
- [ ] QR code thanh toán PayOS: hiển thị to trên màn hình, dễ scan
- [ ] Confirmation: full-screen success animation

**US-11.3.6** – Zoom join từ mobile
> *Đến giờ học, tôi muốn join Zoom chỉ 1 tap từ trong app.*

**Acceptance Criteria:**
- [ ] 30 phút trước giờ học: nút "Vào lớp" xuất hiện (trước đó disable + countdown)
- [ ] Tap → mở Zoom app (nếu đã cài) hoặc Zoom mobile web
- [ ] Deep link: `zoomus://zoom.us/join?confno=[id]&pwd=[pw]`
- [ ] Fallback: link https nếu Zoom app chưa cài
- [ ] Notification push 10 phút trước: "Lớp [X] bắt đầu sau 10 phút. Vào ngay →"

---

## F11.4 – Mobile Teacher Experience

### User Stories

**US-11.4.1** – Teacher dashboard mobile
> *Khi không ở máy tính, tôi muốn check nhanh tình trạng platform trên điện thoại.*

**Acceptance Criteria:**
- [ ] Mobile teacher home: KPI cards xếp dọc (doanh thu hôm nay, booking hôm nay, học viên đang active)
- [ ] "Lịch dạy hôm nay": danh sách buổi với số học viên đã book
- [ ] Quick actions: "Điểm danh" | "Xem học viên" | "Đăng bài"
- [ ] Alert badges: assignment chờ chấm, câu hỏi học viên chưa trả lời

**US-11.4.2** – Điểm danh nhanh trên mobile
> *Trước/sau buổi học, tôi muốn điểm danh bằng điện thoại ngay tại lớp.*

**Acceptance Criteria:**
- [ ] Từ Teacher Home → tap buổi học hôm nay → màn hình điểm danh
- [ ] Danh sách học viên với ảnh đại diện to (dễ nhận diện)
- [ ] Tap tên → toggle "Có mặt ✓" / "Vắng ✗"
- [ ] Swipe right = Có mặt; Swipe left = Vắng (gesture shortcut)
- [ ] Nút "Lưu điểm danh" nổi bật ở cuối
- [ ] Offline support: lưu local, sync khi có mạng

**US-11.4.3** – Xem và reply câu hỏi học viên trên mobile
> *Học viên gửi câu hỏi, tôi muốn đọc và trả lời ngay từ điện thoại.*

**Acceptance Criteria:**
- [ ] Notification push khi có câu hỏi mới từ học viên
- [ ] Màn hình "Câu hỏi học viên": list, filter Chưa trả lời / Đã trả lời
- [ ] Mở câu hỏi → text area reply → send
- [ ] Reply gắn với bài học trong giáo án của học viên

**US-11.4.4** – Chấm assignment trên mobile (light version)
> *Tôi muốn chấm bài nộp đơn giản (text) trên mobile, không cần laptop.*

**Acceptance Criteria:**
- [ ] Danh sách assignment chờ chấm trong Teacher mobile
- [ ] Mở bài nộp (text): scroll đọc, slider điểm, text nhận xét
- [ ] Upload bài nộp dạng file: preview image/PDF inline
- [ ] Submit chấm điểm → notification tới học viên
- [ ] Bài nộp video → link mở YouTube/native player

**US-11.4.5** – Đăng bài viết nhanh từ mobile
> *Tôi có cảm xúc muốn viết bài ngay lúc này, không cần mở laptop.*

**Acceptance Criteria:**
- [ ] Trong Teacher mobile: FAB "+" → "Viết bài mới"
- [ ] Mobile editor: simplified (không đầy đủ toolbar như web) – bold, italic, list, ảnh, YouTube link
- [ ] Upload ảnh từ camera roll trực tiếp
- [ ] Lưu draft → hoàn thiện và publish sau trên web
- [ ] AI assist button: "✨ Cô muốn viết về gì?" → gợi ý và viết draft

---

## F11.5 – React Native App (Phase B)

### User Stories

**US-11.5.1** – Setup Expo + React Native project
> *Cần có foundation vững để build native app chia sẻ code với web.*

**Acceptance Criteria:**
- [ ] Expo managed workflow với EAS Build
- [ ] Shared packages với web: types, API client, business logic (turborepo monorepo)
- [ ] Navigation: Expo Router (file-based, tương tự Next.js)
- [ ] State management: Zustand (same as web)
- [ ] Styling: NativeWind (Tailwind for React Native)
- [ ] Auth: shared Supabase client

**US-11.5.2** – iOS App Store submission
> *Tôi muốn app có mặt trên App Store để học viên iOS tải về.*

**Acceptance Criteria:**
- [ ] Apple Developer Account setup
- [ ] App Store Connect: app name "My Trầm Yoga", screenshots VI + EN, description, keywords
- [ ] Privacy policy URL (required by Apple)
- [ ] In-app purchase nếu có (Stripe không vi phạm guideline nếu là physical service)
- [ ] Review checklist Apple: không vi phạm content guidelines
- [ ] TestFlight: beta test trước khi public

**US-11.5.3** – Google Play Store submission
> *Tôi muốn app có mặt trên Google Play cho học viên Android.*

**Acceptance Criteria:**
- [ ] Google Play Console: app listing VI + EN
- [ ] Signed APK / AAB qua EAS Build
- [ ] Privacy policy + data safety form
- [ ] Open testing track → production
- [ ] Target API level ≥ 34 (Android requirement 2025+)

**US-11.5.4** – Biometric Authentication (Native)
> *Trên native app, tôi muốn login bằng Face ID / Touch ID cho nhanh.*

**Acceptance Criteria:**
- [ ] Expo Local Authentication: Face ID (iOS) + Fingerprint (Android)
- [ ] Lần đầu: login bằng email/password → prompt "Bật Face ID để login nhanh hơn?"
- [ ] Lần sau: mở app → Face ID → login ngay (token lưu Secure Store)
- [ ] Fallback: nếu biometric fail → login bằng mật khẩu
- [ ] Tắt biometric trong Settings

**US-11.5.5** – Native Push Notifications (APNs + FCM)
> *Native app cần push notification mạnh hơn PWA – hiện kể cả khi app bị đóng.*

**Acceptance Criteria:**
- [ ] Expo Notifications + FCM (Android) + APNs (iOS)
- [ ] Rich notifications: ảnh thumbnail, action buttons
  - Ví dụ: "Lớp yoga bắt đầu sau 10 phút" → [Vào lớp] [Huỷ]
  - "Cô đã chấm assignment của bạn" → [Xem nhận xét]
- [ ] Notification categories: schedule, learning, payment, system
- [ ] Badge count trên app icon (số thông báo chưa đọc)
- [ ] Silent push: sync data ngầm khi có thay đổi

**US-11.5.6** – Offline-first Data Sync (Native)
> *Native app cần hoạt động tốt hơn PWA khi không có mạng.*

**Acceptance Criteria:**
- [ ] Local database: WatermelonDB hoặc SQLite (qua Expo SQLite)
- [ ] Sync strategy: pull data khi có mạng, queue writes khi offline
- [ ] Conflict resolution: server wins (simple strategy cho v1)
- [ ] Sync status indicator: "🔄 Đang sync..." | "✅ Đã cập nhật lúc 14:23"
- [ ] Manual sync: pull-to-refresh

**US-11.5.7** – Camera & Media Integration (Native)
> *Trên native app, tôi muốn chụp ảnh và upload trực tiếp từ camera.*

**Acceptance Criteria:**
- [ ] Expo Camera + ImagePicker: chụp hoặc chọn từ album
- [ ] Upload ảnh profile trực tiếp từ camera
- [ ] Teacher: upload thumbnail bài viết từ camera khi viết trên mobile
- [ ] YTT Student: chụp ảnh tư thế để đính kèm practice log
- [ ] Video recording: quay video ngắn (< 2 phút) để nộp assignment practicum

---

## F11.6 – Cross-platform Shared Features

### User Stories

**US-11.6.1** – Deep linking
> *Khi nhận email hoặc notification, click link mở đúng màn hình trong app.*

**Acceptance Criteria:**
- [ ] Universal Links (iOS) và App Links (Android) setup
- [ ] Deep link scheme: `mytramyoga://` và `https://mytram.yoga`
- [ ] Routes: session detail, bài học, assignment, cohort, profile
- [ ] Fallback: nếu app chưa cài → mở web browser

**US-11.6.2** – Share content từ app
> *Tôi muốn share bài viết hoặc link lịch lớp từ app sang Zalo/Facebook/Instagram.*

**Acceptance Criteria:**
- [ ] Native share sheet: sử dụng Expo Sharing
- [ ] Share bài viết: title + URL + OG image
- [ ] Share lịch lớp: "Tôi vừa đặt lớp Yoga Phục Hồi với cô My Trầm. Xem thêm tại..."
- [ ] Share chứng chỉ: ảnh certificate + verification link
- [ ] Copy link cũng được (không chỉ share native)

**US-11.6.3** – Localization & Accessibility
> *App phải dùng được tốt cho cả người Việt và người nước ngoài, kể cả người dùng assistive technology.*

**Acceptance Criteria:**
- [ ] i18n: VI và EN, detect từ device language setting
- [ ] Dynamic type: text scale theo accessibility setting của thiết bị
- [ ] VoiceOver (iOS) / TalkBack (Android): tất cả interactive elements có accessibility label
- [ ] Contrast ratio ≥ 4.5:1 (WCAG AA)
- [ ] Không dùng màu duy nhất để convey thông tin (kèm icon/text)

**US-11.6.4** – Dark Mode
> *Tôi muốn dùng app ban đêm mà không bị chói mắt.*

**Acceptance Criteria:**
- [ ] Hỗ trợ system dark mode: tự động switch theo thiết bị
- [ ] Color tokens đầy đủ cho light và dark variant
- [ ] Override thủ công trong app Settings: Light | Dark | System
- [ ] Dark mode đặc biệt quan trọng cho: video player, PDF reader, meditation audio

---

## F11.7 – App Performance & Quality

### User Stories

**US-11.7.1** – Performance optimization
> *App phải chạy mượt, không lag, không giật kể cả trên thiết bị tầm trung.*

**Acceptance Criteria:**
- [ ] Target: 60fps animations trên iPhone 11 / Samsung A-series
- [ ] FlatList virtualization cho danh sách dài (học viên, bài viết, booking history)
- [ ] Image: progressive loading + blurhash placeholder
- [ ] Code splitting: lazy load màn hình ít dùng (Analytics, YTT Management)
- [ ] Bundle size: < 5MB initial download (React Native)

**US-11.7.2** – Crash reporting & monitoring
> *Cần biết ngay khi app bị crash trên thiết bị của học viên.*

**Acceptance Criteria:**
- [ ] Sentry integration: capture JS errors + native crashes
- [ ] User context trong crash report: role, screen hiện tại, OS version
- [ ] Alert khi crash rate > 1% trong 1h
- [ ] Performance monitoring: slow screens, API timeout

**US-11.7.3** – App Store Ratings
> *Tôi muốn học viên hài lòng để rate app 5 sao.*

**Acceptance Criteria:**
- [ ] In-app review prompt (expo-store-review) sau milestone:
  - Sau buổi học thứ 5
  - Sau khi hoàn thành module đầu tiên
  - Sau khi nhận chứng chỉ YTT
- [ ] Chỉ prompt 1 lần / 3 tháng (không spam)
- [ ] Timing: sau action tích cực (vừa hoàn thành buổi học), không khi đang có lỗi

---

## F11.8 – Mobile-specific Features

### User Stories

**US-11.8.1** – Yoga Timer tích hợp
> *Khi tự tập theo giáo án, tôi muốn có timer ngay trong app để bấm giờ từng tư thế.*

**Acceptance Criteria:**
- [ ] Trong bài học dạng sequence: nút "Bắt đầu tập có timer"
- [ ] Timer hiển thị full-screen minimizable: tên asana hiện tại, thời gian còn lại, tư thế tiếp theo
- [ ] Âm thanh chuông nhẹ khi hết giờ tư thế (có thể tắt)
- [ ] Screen không tắt trong lúc timer chạy (keep-awake)
- [ ] Background audio guide: cô My Trầm có thể upload audio hướng dẫn cả sequence

**US-11.8.2** – Breathing Exercise Timer
> *Tôi muốn có tool thở pranayama với hướng dẫn trực quan.*

**Acceptance Criteria:**
- [ ] Breathing patterns cô có thể tạo: tên, hít vào (giây), giữ (giây), thở ra (giây), giữ (giây), số vòng
- [ ] Visual: vòng tròn animation expand/contract theo nhịp thở
- [ ] Haptic feedback nhẹ (rung) khi chuyển phase (iOS + Android)
- [ ] Audio guide: âm thanh nhẹ hoặc giọng hướng dẫn
- [ ] Các pattern mặc định: Box Breathing, 4-7-8, Nadi Shodhana basic

**US-11.8.3** – Widget màn hình chính (iOS/Android)
> *Tôi muốn thấy buổi học tiếp theo ngay trên màn hình chính mà không cần mở app.*

**Acceptance Criteria:**
- [ ] iOS: Widget (WidgetKit via React Native) – kích thước small và medium
  - Small: tên lớp + giờ + countdown
  - Medium: + ảnh lớp + nút "Vào Zoom"
- [ ] Android: Glance Widget
- [ ] Data refresh: mỗi 15 phút
- [ ] Tap widget → mở đúng màn hình chi tiết buổi học

---

## Definition of Done – Epic 11

### PWA (Phase A)
- [ ] Lighthouse PWA score = 100 ✓
- [ ] Installable trên iOS Safari và Android Chrome ✓
- [ ] Offline: tài liệu cached xem được khi mất mạng ✓
- [ ] Push notification hoạt động trên Android (iOS PWA push limited) ✓
- [ ] Bottom navigation, mobile layout toàn bộ student portal ✓
- [ ] Apple Pay / Google Pay checkout ✓
- [ ] Yoga timer và breathing exercise ✓

### React Native (Phase B)
- [ ] Build chạy được trên iOS simulator và Android emulator ✓
- [ ] Submitted và approved trên App Store + Google Play ✓
- [ ] Face ID / Touch ID login ✓
- [ ] Rich push notifications với action buttons ✓
- [ ] Offline-first với local DB sync ✓
- [ ] Deep linking hoạt động từ email và notification ✓
- [ ] Dark mode ✓
- [ ] Crash rate < 0.5% (Sentry) ✓
- [ ] Performance: 60fps, no janky animations ✓
- [ ] Localization VI + EN ✓

---

## Roadmap Mobile

```
Phase A – PWA (Q3 2026)
├── PWA manifest + service worker
├── Mobile-responsive toàn bộ Student Portal
├── Bottom navigation
├── Push notifications (FCM Web)
├── Apple Pay / Google Pay
├── Yoga Timer + Breathing tool
└── Offline caching tài liệu

Phase B – React Native (Q1 2027)
├── Expo project setup (monorepo)
├── Student app: full feature parity với PWA
├── Biometric auth
├── Native push (APNs + FCM)
├── Offline-first sync (WatermelonDB)
├── Camera integration
├── Home screen widget
├── App Store + Google Play submission
└── Teacher app (light version)
```

---
*Epic tiếp theo: Epic 12 – Notifications & Email System hoặc bắt đầu Tech Spec*
```

***



