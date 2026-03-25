```markdown
# Sprint Plan – Phase 5
> My Trầm Yoga Platform | 10 Sprints × 1 tuần
> Duration: 10 weeks | Focus: React Native App + App Store
> Last updated: 2026-03-25
> Prerequisite: Phase 1–4 ✅ | PWA đang live ✅

---

## Tại sao cần Phase 5?

PWA (Phase 1) đã cho học viên trải nghiệm mobile tốt. Native app cần thiết khi:
- Push notification iOS cần APNs native (không qua Web Push)
- Offline video download cho YTT students
- Camera native: video submission, pose recording
- Haptic feedback, native gestures mượt hơn PWA
- App Store presence: tăng trust, discoverability
- Biometric login (Face ID / Fingerprint)
- Background audio playback (audio lessons)

**Strategy:** Build Student app trước (user volume cao hơn),
Teacher app sau (hoặc dùng web dashboard).

---

## Phase 5 Scope

| Module | Mô tả |
|--------|-------|
| Expo Foundation | Project setup, navigation, design system |
| Auth & Profile | Login, biometric, profile |
| Student Home | Dashboard, schedule, booking |
| Learning Portal | Lessons, video, quiz, assignments |
| YTT Student | YTT portal, hours, practice log |
| Notifications | APNs + FCM native push |
| Offline Mode | SQLite cache, background sync |
| Teacher Lite | Basic teacher view (optional) |
| App Store | EAS Build, submission, ASO |
| Post-launch | Analytics, crash monitoring, OTA updates |

**Total: 10 Sprints | ~60 tasks | ~185 SP**

---

## Story Point Scale
| Points | Complexity |
|--------|-----------|
| 1 | Trivial |
| 2 | Simple CRUD |
| 3 | Feature UI + logic |
| 5 | Complex với native APIs |
| 8 | External SDK + edge cases |
| 13 | Break down thêm |

**Velocity target**: 18–22 SP/sprint
*(Native dev chậm hơn web ~20%: native APIs, device testing, build times)*

---

## Sprint 31 – Expo Foundation & Design System
> Week 31 | Focus: Monorepo setup, navigation, shared components
> **Target: 20 SP**

### Goals
- Expo project trong monorepo, share types với web
- Navigation structure hoàn chỉnh
- Design system native (NativeWind)
- Dev environment: iOS Simulator + Android Emulator

---

### Tasks

**TASK-231** · Expo project setup trong Turborepo · **3 SP**
```
apps/mobile/:
- expo init với Expo SDK 52
- Expo Router (file-based routing)
- TypeScript + strict mode
- NativeWind (Tailwind cho RN)
- EAS project config: eas.json (development/preview/production)

Monorepo integration:
- packages/types shared với web ✅
- packages/api-client shared (React Native fetch compatible)
- packages/validators shared (Zod works in RN)
- packages/utils shared (date-fns, helpers)

Environment:
- expo-constants: app.config.ts với env variables
- .env.local cho dev secrets
- EAS secrets cho production

Dev workflow:
- iOS: Expo Go hoặc dev client
- Android: Expo Go hoặc dev client
- Physical device: Expo Orbit (Mac menu bar)
- pnpm mobile:dev → start Expo dev server
```

**TASK-232** · Tab navigation structure · **3 SP**
```
Expo Router file structure:
app/
├── (auth)/
│   ├── login.tsx
│   ├── register.tsx
│   └── forgot-password.tsx
├── (tabs)/                         ← Main tab navigator
│   ├── _layout.tsx                 ← Tab bar config
│   ├── index.tsx                   ← Home/Dashboard
│   ├── schedule.tsx                ← Class schedule
│   ├── learn.tsx                   ← Learning portal
│   ├── notifications.tsx           ← Notification center
│   └── profile.tsx                 ← Profile & settings
├── classes/[sessionId]/            ← Session detail (modal)
├── curriculum/[id]/                ← Curriculum detail
├── curriculum/[id]/lessons/[lid]/  ← Lesson viewer
└── ytt/                            ← YTT portal

Tab bar:
- Icons: Phosphor Icons (react-native-phosphor)
- Active tint: brand primary (earthy green)
- Badge: notification count trên bell tab
- Haptic feedback khi tap tab (Expo Haptics)
- Safe area bottom padding (iPhone home indicator)
```

**TASK-233** · NativeWind design system · **3 SP**
```
Design tokens → NativeWind theme:
- Colors: brand palette (match web)
- Typography: system fonts (San Francisco iOS, Roboto Android)
  + custom: Inter via @expo-google-fonts/inter
- Spacing: 4px grid system
- Border radius: sm/md/lg/full
- Shadows: platform-specific (elevation Android, shadow iOS)

Shared components:
- Button (primary/secondary/ghost, sizes, loading state)
- Card (white bg, rounded, shadow)
- Input (with label, error, secure entry)
- Badge (status, category, count)
- Avatar (image + initials fallback)
- Skeleton (loading placeholder, animated shimmer)
- Toast/Snackbar (react-native-toast-message)
- ProgressBar (animated)
- Divider

Theme provider: DarkMode support (System | Light | Dark)
```

**TASK-234** · Supabase client native setup · **2 SP**
```
lib/supabase.ts (React Native):
- createClient với AsyncStorage (không dùng cookie)
  import AsyncStorage from '@react-native-async-storage/async-storage'
- Session persistence: lưu vào SecureStore (expo-secure-store) cho token
- Auto token refresh
- Realtime: WebSocket support (native, works out of box)

API client config:
- packages/api-client: detect React Native → use fetch (không axios)
- Base URL từ expo-constants
- Auth header injection từ Supabase session
- Error handling: Network error → offline detection
```

**TASK-235** · Navigation utilities & deep links · **3 SP**
```
Deep linking config (app.config.ts):
scheme: 'mytramyoga'
Universal links: mytram.yoga/app/...
Mappings:
- mytramyoga://classes/[id] → /classes/[sessionId]
- mytramyoga://curriculum/[id]/lessons/[lid] → lesson viewer
- mytramyoga://notifications → notifications tab
- mytramyoga://ytt → YTT portal
- mytram.yoga/verify/[uuid] → certificate verify (browser, không vào app)

Push notification deep links:
- onNotificationResponse (Expo Notifications) → router.push(data.url)

Navigation helpers:
- useTypedRouter() hook
- goBack() với fallback
- Modal presentation (sheet từ bottom iOS / full screen Android)
```

**TASK-236** · Error boundary & crash reporting · **2 SP**
```
- Sentry Expo SDK: @sentry/react-native
  - Breadcrumbs: screen changes, user actions
  - Context: userId, platform, app version
  - Native crash reports (iOS + Android)
- ErrorBoundary component: show friendly error screen
- Network error handler: toast "Không có kết nối internet"
- Retry mechanism cho failed API calls
- App version + build number trong error reports
```

**TASK-237** · Splash screen & app icon · **2 SP**
```
Design assets:
- App icon: 1024×1024 (cô My Trầm logo)
  - iOS: rounded corners auto (no need to pre-round)
  - Android: adaptive icon (foreground + background layers)
- Splash screen: brand color bg + centered logo
  - expo-splash-screen: hide after fonts + auth check loaded
  - Animated fade-out transition
- App store screenshots: generate in Sprint 40

expo-image: replace Image cho performance (caching, progressive loading)
```

**TASK-238** · Offline detection & network state · **2 SP**
```
- NetInfo (@react-native-community/netinfo)
- useNetworkStatus() hook: { isConnected, isInternetReachable, type }
- Offline banner: "📡 Bạn đang offline. Một số tính năng bị giới hạn."
  → Slide down from top, dismissible
  → Auto-dismiss khi reconnect
- Queue failed mutations khi offline → sync khi reconnect (Sprint 38)
- Analytics: track offline usage time
```

**Sprint 31 Total: 20 SP** ✓

---

## Sprint 32 – Authentication & Onboarding
> Week 32 | Focus: Auth flows native, biometric, onboarding
> **Target: 20 SP**

### Goals
- Login/Register native flows đẹp
- Biometric auth (Face ID / Fingerprint)
- Student onboarding wizard native
- Profile management

---

### Tasks

**TASK-239** · Login screen · **3 SP**
```
app/(auth)/login.tsx

UI:
- Logo + tagline (hero area)
- Email input (keyboardType: email-address, autoComplete: email)
- Password input (secureTextEntry, autoComplete: password)
- "Quên mật khẩu?" link
- Login button (loading spinner khi submit)
- Divider "hoặc"
- "Đăng nhập với Google" (Expo Auth Session)
- "Chưa có tài khoản? Đăng ký"

UX details:
- Keyboard aware scroll (KeyboardAvoidingView)
- Auto-focus email on mount
- Paste detection cho email
- Error toast khi sai credentials
- Haptic: error shake on failed login (Expo Haptics)
- Remember me: save email in AsyncStorage
```

**TASK-240** · Register screen · **3 SP**
```
app/(auth)/register.tsx

Multi-step register (cleaner than single long form):
Step 1: Email + Password
  - Email validation real-time
  - Password strength indicator (zxcvbn)
  - Confirm password
  - Terms checkbox

Step 2: Basic info
  - Full name
  - Country picker (modal with search)
  - Language: Tiếng Việt | English

Step 3: Experience
  - Experience level: Mới bắt đầu | Trung cấp | Nâng cao
  - Goals: multi-select chips

Progress dots at top (3 steps)
"Bước tiếp theo" → animated slide transition
Submit → Supabase signUp → verification email
```

**TASK-241** · Google OAuth native · **2 SP**
```
expo-auth-session + expo-web-browser:

Google OAuth flow:
1. useAuthRequest(config) setup
2. Button press → promptAsync()
3. Browser popup → user login Google
4. Callback: exchange code → Supabase signInWithIdToken
5. Close browser → navigate to app

Handle edge cases:
- User cancels: no error shown
- Already registered with email: "Email này đã đăng ký bằng mật khẩu. Dùng mật khẩu để đăng nhập."
- First Google login → show complete profile screen (name + language)
```

**TASK-242** · Biometric authentication · **3 SP**
```
expo-local-authentication:

Setup (first time after login):
- Check biometric availability: hasFaceID() | hasFingerprint()
- Prompt: "Bật Face ID để đăng nhập nhanh hơn? [Bật] [Để sau]"
- If enabled: save in SecureStore { biometricEnabled: true }

Login flow:
- If biometricEnabled: show "Đăng nhập bằng Face ID" button
- LocalAuthentication.authenticateAsync({
    promptMessage: "Xác thực để đăng nhập My Trầm Yoga"
  })
- Success: retrieve saved session from SecureStore → setSession
- Fallback: "Dùng mật khẩu" if biometric fails 3 times

Security:
- Không lưu password → lưu refresh_token trong SecureStore (encrypted)
- Token refresh tự động
- Invalidate khi user explicitly logout
```

**TASK-243** · Mobile onboarding wizard · **3 SP**
```
app/onboarding/ (chỉ hiện lần đầu sau register)

Step flow với bottom sheet progress:
Step 1: Profile photo
  - Camera (expo-camera) hoặc Gallery (expo-image-picker)
  - Crop to circle
  - Upload to Supabase Storage
  - Skip option

Step 2: Timezone + goals
  - Auto-detect timezone (Intl.DateTimeFormat)
  - Confirm hoặc change
  - Goals: multi-select chips (animated)

Step 3: Notification permission
  - Friendly explanation: "Bật thông báo để nhận nhắc lịch học"
  - Illustration
  - "Bật thông báo" → request permission
  - "Để sau" → continue without

Step 4: Welcome
  - Personalized: "Chào [Tên]! Hành trình yoga của bạn bắt đầu từ đây 🌿"
  - CTA: "Xem lịch lớp học ngay"

Onboarding stored in AsyncStorage: {onboardingCompleted: true}
```

**TASK-244** · Profile screen · **2 SP**
```
app/(tabs)/profile.tsx

Sections:
1. Profile card: avatar, name, membership badge
2. Account: Edit profile, Change password, Linked accounts (Google)
3. Learning: Credit balance, Booking history, My Curriculum
4. Preferences: Language, Timezone, Notifications, Biometric auth
5. Support: Help center link, Contact, Rate the app
6. Danger zone: Logout (red), Delete account

Edit profile sheet (bottom sheet modal):
- Avatar change (camera/gallery)
- Display name, bio
- Country, timezone (picker modals)
- Save → optimistic update → API sync
```

**TASK-245** · Forgot password + Reset native · **2 SP**
```
app/(auth)/forgot-password.tsx:
- Email input
- Submit → Supabase resetPasswordForEmail
- Success screen: "Kiểm tra email [address] của bạn"
- Resend (30s cooldown)

Deep link: mytramyoga://reset-password?token=[token]
app/(auth)/reset-password.tsx:
- New password + confirm
- Submit → Supabase updateUser
- Success → navigate to login with toast

Handle expired link:
"Link đặt lại mật khẩu đã hết hạn. Yêu cầu link mới?"
```

**TASK-246** · Session management & auto-refresh · **2 SP**
```
Auth state manager (Zustand):
- useAuthStore: { user, profile, session, isLoading }
- onAuthStateChange listener: update store + navigate
- Token auto-refresh: Supabase handles, ensure configured
- Session expiry: graceful logout + "Phiên đăng nhập hết hạn. Đăng nhập lại."

App startup sequence:
1. Show splash screen
2. Load fonts
3. Check SecureStore for session
4. If session: refresh token silently
5. If valid: navigate to tabs
6. If expired: navigate to login
7. Hide splash screen

Background fetch (optional):
- Refresh token khi app về foreground (AppState change)
```

**Sprint 32 Total: 20 SP** ✓

---

## Sprint 33 – Student Home & Class Schedule
> Week 33 | Focus: Home dashboard, class schedule, booking flow native
> **Target: 22 SP**

### Goals
- Student home dashboard native (giống web nhưng native feel)
- Lịch lớp học đẹp, filter được
- Booking flow native (credit + payment link)
- My classes list

---

### Tasks

**TASK-247** · Student home dashboard · **5 SP**
```
app/(tabs)/index.tsx

Layout (FlatList với header):
Hero card: "Chào [Tên] 👋"
  - Time-based greeting (sáng/chiều/tối)
  - Current date + day

Next class card (đẹp, prominent):
  - Class name, time countdown: "Còn 2 giờ 15 phút"
  - Format badge (Online/Offline)
  - Zoom CTA button (hiện khi < 1 giờ, animated pulsing)
  - Skeleton nếu không có lớp upcoming: "Chưa có lớp. Đặt ngay →"

Stats row:
  - 🎯 X buổi đã học | 🔥 Y ngày streak | 📚 Z% curriculum

Active curriculum progress card:
  - Progress ring + next lesson title
  - "Tiếp tục học" → lesson viewer

Credit widget (compact):
  - "8 buổi còn lại | Hết hạn 30/05"
  - "Mua thêm" button

Recent activity (3 items):
  - Lesson completed, class attended, grade received
  - "Xem tất cả →"

Pull-to-refresh (RefreshControl)
```

**TASK-248** · Class schedule screen · **5 SP**
```
app/(tabs)/schedule.tsx

Header: Lịch lớp học
Filter bar (horizontal scroll):
  - All | Yoga Phục Hồi | Yoga Cân Bằng | Online | Offline | Còn chỗ

Session cards (FlatList):
  Each card:
    - Left: date column (day name + date number, màu accent)
    - Right: class type badge (color), name, time, duration
    - Bottom row: format icon, instructor, available slots (X/Y)
    - Full card → navigate to /classes/[id]
    - Booked: green checkmark, "Đã đặt" badge

Group by date:
  - Section headers: "Thứ 2, 28/03" | "Thứ 3, 29/03" ...
  - SectionList for performance

Empty state (filter returns nothing):
  "Không có lớp học phù hợp. Thử bỏ filter →"

Upcoming vs Past toggle (tab bar on screen)
```

**TASK-249** · Session detail screen · **3 SP**
```
app/classes/[sessionId].tsx (modal, sheet presentation)

Content:
- Hero: class type image (blur hash placeholder)
- Class name + category badge
- Date, time, duration row
- Format: 🌐 Online | 📍 [Địa chỉ] (map thumbnail for offline)
- Instructor card: avatar, name, "Xem thêm về cô"
- About: class description
- What to bring / prepare
- Available: "5/8 chỗ còn lại" (progress bar)
- Price: formatted VNĐ / USD

Bottom bar (sticky):
  - Credit balance pill: "8 credits"
  - "Đặt chỗ" button (large, primary)
  → Loading state khi booking
  → Success: modal dismiss + home refresh

Already booked:
  - "Đã đặt chỗ ✓" badge
  - "Huỷ chỗ" (ghost button, smaller)
  - Zoom link (nếu < 2h: prominent; else: grayed)

Full state:
  - "Hết chỗ" badge
  - "Vào danh sách chờ" CTA
```

**TASK-250** · Booking action (native) · **3 SP**
```
Server Action call từ native app (via API client):

bookSession(sessionId):
1. Check auth
2. GET /api/sessions/[id]/availability → confirm still available
3. POST /api/bookings với { sessionId }
   → Deduct credit, INSERT booking
4. Handle responses:
   - 200: Success confirmation bottom sheet
     ✅ "Đặt chỗ thành công!"
     Class details summary
     "Thêm vào lịch" (expo-calendar)
     "Về trang chủ" | "Xem lịch của tôi"
   - 409 Conflict: "Hết chỗ. Vào danh sách chờ?"
   - 400 No credits: "Hết credit. Mua thêm →"

Add to Calendar (expo-calendar):
  - Request calendar permission
  - createEventAsync với class details + Zoom link
  - "Đã thêm vào lịch 📅" toast

Haptic: success = notificationAsync(SUCCESS), error = notificationAsync(ERROR)
```

**TASK-251** · My classes screen · **3 SP**
```
Route trong profile tab hoặc home: "Lịch học của tôi"

Tabs: Sắp tới | Đã qua | Đã huỷ

Upcoming list:
  - Session card với countdown
  - Actions: "Vào Zoom" (< 2h) | "Huỷ chỗ"

Past list:
  - Session card + attendance badge (Có mặt ✓ / Vắng ✗)
  - "Đánh giá buổi học" (star rating inline)

Cancel flow:
  - Swipe left → "Huỷ" red button (iOS-style swipe action)
  - Confirm bottom sheet: policy warning, credit refund info
  - Haptic + toast on success
```

**TASK-252** · Waitlist management native · **2 SP**
```
Session full → "Vào danh sách chờ" CTA in session detail

JOIN waitlist:
  - POST /api/waitlist { sessionId }
  - Success bottom sheet: "Bạn đang ở vị trí #2"
  - "Nhận thông báo khi có chỗ" (ensure push enabled)

My waitlists:
  - Section trong My Classes: "Danh sách chờ"
  - Per entry: class name, date, position #N
  - "Rời danh sách" swipe action

When notified (push):
  - Notification: "Có chỗ trống! Đặt ngay trước khi hết"
  - CTA → session detail với 24h timer badge
```

**TASK-253** · Class schedule calendar view (native) · **1 SP**
```
Toggle trong Schedule screen: List View ⇄ Calendar View

Calendar view:
  - react-native-calendars (week strip view)
  - Dots below dates with sessions
  - Tap date → scroll list to that date
  - Today button

Month picker: pull down to expand to month view
Performance: memo all session cards
```

**Sprint 33 Total: 22 SP** ✓

---

## Sprint 34 – Learning Portal Native
> Week 34 | Focus: Curriculum, lesson viewer, video, quiz native
> **Target: 22 SP**

### Goals
- Student xem curriculum + lesson trên native
- Video player native (YouTube + Cloudflare Stream)
- Quiz engine native
- Progress sync với web

---

### Tasks

**TASK-254** · Learning tab & curriculum list · **3 SP**
```
app/(tabs)/learn.tsx

Header: "Học tập"
Search bar: search lessons, curricula

Section: Đang học
  - Curriculum progress cards (horizontal scroll)
  - Each: cover, name, progress ring %, "Tiếp tục" CTA

Section: Hoàn thành
  - Completed curricula (compact list)

Section: YTT 200h (nếu enrolled)
  - Quick link card → /ytt portal

Section: Khám phá
  - Blog bài viết ngắn (top 5 recent posts)
  - Link mở trong in-app browser (expo-web-browser)

Empty state (không có curriculum):
  "Chưa có giáo án. Cô sẽ giao giáo án sau buổi học đầu tiên của bạn."
```

**TASK-255** · Curriculum detail screen · **3 SP**
```
app/curriculum/[id].tsx

Header: Tên curriculum + progress (animated circle)

Module accordion list:
  - Tap module → expand/collapse (Animated.Value height)
  - Module header: icon, name, progress X/Y, credit hours (YTT)
  - Lock state: 🔒 "Hoàn thành module trước"

Lesson item trong module:
  - Type icon: 🎬 video | 📄 article | 📎 pdf | 🧪 quiz | 📝 assignment | 💭 reflection
  - Title, duration estimate
  - Status: ○ Not started | ◑ In progress | ✓ Completed (with check animation)
  - Locked: dimmed + lock icon
  - Tap → /curriculum/[id]/lessons/[lid]

Sticky bottom: "Tiếp tục học" → next incomplete lesson
```

**TASK-256** · Video lesson viewer (native) · **5 SP**
```
app/curriculum/[id]/lessons/[lid].tsx (type=video)

YouTube native:
  - react-native-youtube-iframe
  - Fullscreen support: auto-rotate landscape
  - Custom overlay controls (pause/play, seek bar)
  - Picture-in-picture (iOS 14+, Android)

Cloudflare Stream (private YTT):
  - expo-av (Video component)
  - Fetch signed URL từ /api/stream/token/[id]
  - HLS streaming (expo-av hỗ trợ)
  - Controls: play/pause, seek, speed (0.75x/1x/1.25x/1.5x/2x)
  - Full screen (SystemBars.hide())

Progress tracking:
  - onPlaybackStatusUpdate: save watch_seconds mỗi 10s
  - POST /api/lessons/progress { lessonId, watchSeconds, completionPct }
  - Mark complete khi watchSeconds >= duration × 0.85

Landscape optimization:
  - StatusBar: hidden in landscape
  - Safe area: handle notch
  - Controls auto-hide sau 3s khi playing

Note panel (collapsible, bên dưới video):
  - Tiptap → replaced bằng simple TextInput (native)
  - Auto-save draft
```

**TASK-257** · Article & PDF lesson viewer · **3 SP**
```
Article (type=article):
  - Render Tiptap JSON → React Native components
  - Custom renderer: Heading, Paragraph, Bold, Italic, List, Quote, Image, Link
  - Scroll progress tracking (onScroll → pct)
  - Mark complete khi scroll > 80% (ScrollView contentOffset)
  - Language toggle VI | EN (nếu có)
  - Font size adjustable (trong settings)

PDF viewer:
  - expo-pdf: react-native-pdf (WebView-based PDF renderer)
  - Pinch to zoom
  - Page indicator: "3 / 12"
  - "Tải về" button (expo-file-system + expo-sharing)
  - Mark complete: manual button

External link:
  - expo-web-browser: openBrowserAsync (in-app browser)
  - Manual mark complete button
  - iOS: SFSafariViewController feel
```

**TASK-258** · Quiz engine (native) · **5 SP**
```
app/curriculum/[id]/lessons/[lid].tsx (type=quiz)

Intro screen:
  - Quiz name, số câu, pass score, attempts remaining
  - "Bắt đầu làm bài" button (large)

Quiz screen (fullscreen, no tab bar):
  - Progress bar top: Câu 3/10 + timer (nếu có time limit)
  - Question card (animated slide-in per question):
    - Question text
    - Multiple choice: large tap targets (min 48px height)
    - True/False: 2 large cards
    - Short answer: TextInput multiline
  - Navigation: "← Câu trước" | "Câu tiếp →"
  - Question dots: tap to jump to any question
  - "Nộp bài" bottom button (khi đã trả lời tất cả)

Results screen:
  - Score circle animation (Animated.Value → easeOut)
  - Pass: 🎉 confetti (react-native-confetti-cannon)
  - Fail: 😔 "Thử lại" button
  - Review: per-question correct/incorrect (nếu được phép)
  - Haptic: SUCCESS / ERROR

State persistence:
  - AsyncStorage: save draft answers (không mất khi app bị kill)
  - Clear after submit
```

**TASK-259** · Assignment submission native · **3 SP**
```
app/curriculum/[id]/lessons/[lid].tsx (type=assignment)

States handled:
1. Not started: description + deadline countdown + "Bắt đầu"
2. Draft: edit + auto-save
3. Submitted: "Đã nộp" + waiting animation
4. Graded: score + feedback

Submission types:
- Text: TextInput multiline (expandable, min 200px)
  → auto-save draft mỗi 3s (AsyncStorage)
- File upload:
  → expo-document-picker (PDF, doc)
  → expo-image-picker (images)
  → Upload to R2 via presigned URL
  → Show file list với delete option
- URL: TextInput với URL validation
- Video recording:
  → expo-camera (record mode)
  → Max 3 minutes (configurable)
  → Auto-compress (expo-video-thumbnails)
  → Upload to Cloudflare R2

Submit confirmation:
  - Bottom sheet: "Sau khi nộp không sửa được"
  - Confirm → POST → success animation
```

**Sprint 34 Total: 22 SP** ✓

---

## Sprint 35 – YTT Student Portal Native
> Week 35 | Focus: YTT mobile experience, hours tracking, practice log
> **Target: 20 SP**

### Goals
- YTT student có portal đầy đủ trên mobile
- Hour tracking với charts native
- Self-practice log dễ dàng
- Live session access

---

### Tasks

**TASK-260** · YTT portal home · **3 SP**
```
app/ytt/index.tsx (chỉ visible khi role=ytt_student)

Sections:
1. 200h Progress hero:
   - Circular progress (large, animated)
   - "87.5 / 200 giờ" số lớn
   - "Còn X tuần để kết thúc chương trình"

2. Category hours breakdown (horizontal bars):
   Techniques  ████████░░ 32/40h
   Methodology ████░░░░░░ 18/30h
   Anatomy     ██████░░░░ 24/30h
   Philosophy  ████░░░░░░ 16/25h
   Ethics      ████████░░  8/10h
   Practicum   ███░░░░░░░ 18/50h (YTT thực hành → lowest)

3. Upcoming live session card
4. Self-practice log quick add (bottom sheet trigger)
5. Assignments pending: badge count
```

**TASK-261** · YTT hour tracking detail · **3 SP**
```
app/ytt/hours.tsx

Radar chart (Victory Native / react-native-chart-kit):
  - 6 axes: categories
  - Filled area: actual hours
  - Dashed line: required hours
  - Tap axis → show detail

Session log list:
  - Per session: date, title, category, hours
  - Status badge: approved / pending
  - Attendance: present / absent

Self-practice log list:
  - Per log: date, type, duration, status
  - "Thêm log" FAB (Floating Action Button)

Summary stats:
  - % per category complete
  - Total approved vs pending
  - Remaining per category
  - Projected graduation date (at current pace)
```

**TASK-262** · Self-practice log quick add · **3 SP**
```
FAB → Bottom sheet:
  - Date: DateTimePicker (today default)
  - Duration: slider + manual input (minutes)
  - Practice type: large icon grid
    🧘 Asana | 🌬️ Pranayama | 🕯️ Meditation | 👩‍🏫 Teaching Practice | ➕ Other
  - Notes: TextInput (optional)
  - Submit → POST → optimistic update
  - Success haptic + "Đã ghi nhận 45 phút Asana" toast

Từ home screen: quick-log button:
  - "Log hôm nay: ?" → open bottom sheet

Streak tracking display:
  "🔥 7 ngày tự tập liên tiếp"
  Weekly goal: "45/60 phút tuần này"
```

**TASK-263** · YTT live sessions list · **2 SP**
```
app/ytt/sessions.tsx

Tabs: Sắp tới | Đã qua

Upcoming session card:
  - Date, time, title
  - Category badge (Techniques / Anatomy...)
  - Credit hours: "2.5h Anatomy"
  - Mandatory/Optional badge
  - "Vào Zoom" button (khi < 1h trước)
  - Materials attachments (download/open)

Past session card:
  - Attendance status: ✓ Present / ✗ Absent
  - Hours credited
  - Recording available: "▶ Xem lại" → video player
  - Materials

Filter: by category, by month
```

**TASK-264** · YTT assignment list & submission native · **3 SP**
```
app/ytt/assignments.tsx

Tabs: Cần nộp | Đã nộp | Đã chấm

Pending card:
  - Assignment title, curriculum module
  - Deadline: "Còn 3 ngày" (red nếu < 24h)
  - Submission type icon
  - "Làm bài" CTA → lesson viewer (type=assignment)

Graded card:
  - Score: X/Y (badge màu xanh/vàng/đỏ theo %)
  - "Xem phản hồi" → expand card với feedback text + teacher notes

Summary bar top:
  - X pending | Y submitted | Z graded | W avg score
```

**TASK-265** · YTT community tab (Basic) · **3 SP**
```
app/ytt/cohort.tsx
Cohort mates list (first name only, privacy):
  - Avatar + first name
  - Country flag
  - Progress bar (% completion)
  - "Cùng cohort" vibe

Cohort announcements (read-only):
  - Teacher broadcasts targeted to cohort
  - Pinned messages from cô
  - No student-to-student messaging Phase 5 (future Phase 6)

Resources section:
  - Files cô upload cho cohort (PDF, links)
  - Tap → expo-file-system download + expo-sharing
  - Or open links in expo-web-browser
```

**TASK-266** · Certificate display native · **3 SP**
```
app/ytt/certificate.tsx (visible khi graduated)

Graduation screen (đặc biệt):
  - Full screen celebration animation (confetti, particles)
  - Certificate card: digital display
    - Tên học viên (lớn)
    - "200-Hour Yoga Teacher Training"
    - My Trầm Yoga | Ngày cấp
    - Certificate number
    - QR code → verify URL

Actions:
  - "Tải PDF" → expo-file-system download → expo-sharing
  - "Chia sẻ lên LinkedIn" → expo-sharing với custom message
  - "Chia sẻ ảnh" → generate image từ certificate card (react-native-view-shot)
  - Copy verify link

Lock screen widget (Phase 6 idea):
  - Homescreen widget hiển thị progress hours
```

**Sprint 35 Total: 20 SP** ✓

---

## Sprint 36 – Push Notifications Native
> Week 36 | Focus: APNs + FCM native, notification preferences, deep links
> **Target: 20 SP**

### Goals
- Native push notifications iOS + Android
- Rich notifications với actions
- Deep linking từ notification
- Notification center native

---

### Tasks

**TASK-267** · Expo Notifications setup · **5 SP**
```
expo-notifications setup:

Permissions:
  - requestPermissionsAsync() với rationale
  - Context: after first booking (same strategy as web)
  - iOS: alert + badge + sound options
  - Android: createNotificationChannelAsync()
    Channels: classes, learning, payments, general

Token registration:
  - getExpoPushTokenAsync({ projectId }) → Expo Push Token
  - POST /api/notifications/register-device { token, platform, deviceInfo }
  - INSERT push_subscriptions (type: 'expo' | 'fcm' | 'apns')

APNs (iOS production):
  - EAS credentials: auto-managed APNs key via EAS Secrets
  - Test: EAS Build → physical iPhone → receive push

FCM (Android):
  - google-services.json via EAS Secrets
  - Test: EAS Build → physical Android → receive push

Background notifications:
  - setNotificationHandler: priority HIGH
  - Background fetch: refresh unread count
```

**TASK-268** · Rich notifications with actions · **3 SP**
```
Notification categories with action buttons:
iOS: UNNotificationCategory
Android: notification actions

Category: 'CLASS_REMINDER'
  Actions: [View Details] [Cancel Booking]
  → "Lớp yoga 7:00 sáng mai"

Category: 'ASSIGNMENT_DUE'
  Actions: [Start Now] [Remind Later]
  → "Bài tập deadline trong 24h"

Category: 'GRADE_RECEIVED'
  Actions: [View Feedback]
  → "Bài tập đã được chấm: 8.5/10"

Category: 'WAITLIST_SPOT'
  Actions: [Book Now] [Decline]
  → "Có chỗ trống! Còn 24h để đặt"

Handle notification action:
  addNotificationResponseReceivedListener:
  - CANCEL_BOOKING action → call cancelBooking API
  - BOOK_NOW action → navigate + auto-book
```

**TASK-269** · Notification deep linking native · **3 SP**
```
onNotificationResponse listener:
Map notification data.type → navigation action:

'booking_confirmed' → navigate('/classes/[bookingId]')
'class_reminder' → navigate('/classes/[sessionId]')
'lesson_graded' → navigate('/curriculum/[id]/lessons/[lid]')
'assignment_due' → navigate('/curriculum/[id]/lessons/[lid]')
'payment_success' → navigate('/profile/billing')
'ytt_hours_update' → navigate('/ytt/hours')
'milestone' → navigate('/profile/achievements')
'broadcast' → navigate('/notifications')
'certificate_issued' → navigate('/ytt/certificate')

Handle:
- App in foreground: show in-app banner, navigate on tap
- App in background: navigate on tap
- App killed: launch app → navigate to correct screen
```

**TASK-270** · Notification center screen native · **3 SP**
```
app/(tabs)/notifications.tsx

Header: "Thông báo" + "Đọc tất cả" (nếu có unread)

FlatList grouped:
  - "Hôm nay" | "Hôm qua" | "Tuần này" | "Trước đó"

Notification item:
  - Icon (loại) + avatar (nếu từ teacher)
  - Title + body (2 lines, truncate)
  - Relative time: "5 phút trước"
  - Unread: left border accent + slightly highlighted bg
  - Read: normal
  - Tap → mark read + navigate (deep link)

Swipe actions:
  - Right swipe: Mark as read (blue)
  - Left swipe: Delete (red)

Category filter tabs (horizontal scroll):
  Tất cả | Lịch học | Học tập | Thanh toán

Empty state:
  - Bell icon with zzz
  - "Bạn đã đọc hết thông báo ✨"

Badge sync:
  - Badge count = unread from DB
  - Real-time update via Supabase Realtime
  - App icon badge: setApplicationBadgeCountAsync(unreadCount)
```

**TASK-271** · Notification preferences native · **3 SP**
```
app/profile/notifications.tsx

Visual preference matrix (scrollable):
Per notification type:
  - Label + description
  - Toggles: Push | Email | SMS (nếu enabled)
  - Some types: email only, cannot disable (transactional)

Quick settings:
  "Tắt tất cả marketing" → single toggle
  Quiet hours: TimePicker start/end

Push opt-out warning:
  "Tắt push notifications? Bạn sẽ không nhận nhắc lịch học."
  → Confirm dialog

System settings link:
  "Quản lý quyền notification trong cài đặt"
  → Linking.openSettings()

Sync preferences với DB (notification_preferences table)
```

**TASK-272** · Background notification handling · **3 SP**
```
TaskManager (expo-task-manager):
Define background task: 'BACKGROUND_NOTIFICATION_HANDLER'
- Run when notification received while app in background
- Update unread count in AsyncStorage
- Update app badge
- Log notification receipt

App state transitions:
AppState.addEventListener:
- 'active': sync unread count from server, refresh home data
- 'background': save pending updates

Schedule local notifications:
- expo-notifications: scheduleNotificationAsync
- Local class reminders (backup if FCM fails):
  When booking created → schedule local notif for 1h before
  Cancel local notif when booking cancelled
```

**Sprint 36 Total: 20 SP** ✓

---

## Sprint 37 – Payments Native & Offline Foundation
> Week 37 | Focus: In-app payment, purchase flow, Offline Mode foundation
> **Target: 20 SP**

### Goals
- Học viên mua gói trong app
- Apple Pay / Google Pay native
- PayOS QR trong app
- SQLite local cache foundation

---

### Tasks

**TASK-273** · Pricing & products screen · **2 SP**
```
app/profile/pricing.tsx (or từ booking flow "Hết credit")

Product cards:
  - Name, description, sessions count, validity
  - Price: toggle VNĐ | USD
  - Popular badge
  - "Mua ngay" → checkout flow

Free trial card (nếu có):
  - "Thử 1 buổi miễn phí" → Claim flow

Current subscription card:
  - Active membership info
  - Next renewal date
  - "Quản lý" → manage subscription
```

**TASK-274** · Stripe native checkout · **5 SP**
```
@stripe/stripe-react-native setup:
  - StripeProvider wrapping app
  - publishableKey từ env

Payment flow:
1. Tap "Mua ngay" → POST /api/stripe/create-payment-intent
2. usePaymentSheet() → initPaymentSheet({ paymentIntentClientSecret })
3. presentPaymentSheet()
   → Stripe native sheet (modal bottom sheet iOS style)
   → Supports: Card | Apple Pay | Google Pay | Link
   → Native Apple Pay: Passkit style sheet (beautiful)
   → Google Pay: Google Pay button
4. onConfirm → navigate to success screen

Apple Pay:
  - Requires: paid Apple Developer account + merchant ID
  - Setup trong EAS credentials
  - Test: Stripe test cards + Apple Pay Sandbox

Google Pay:
  - Google Pay API integration via @stripe/stripe-react-native
  - Test: Stripe test environment
```

**TASK-275** · PayOS QR native · **3 SP**
```
PayOS QR flow trong app:

1. POST /api/payos/create-payment-link → { qrCodeUrl, qrData, amount, orderCode }
2. Display QR:
   - react-native-qrcode-svg: generate QR từ qrData
   - Bank info: tên ngân hàng, số TK, nội dung CK
   - Amount lớn, prominent
   - Countdown timer: 15 phút
3. Poll status:
   - GET /api/payos/check-status mỗi 3s
   - AppState: pause poll khi app in background, resume on active
4. Paid: navigate success
5. Expired: "QR hết hạn" + "Tạo mới" button

"Mở app ngân hàng" shortcut:
  - Detect popular VN banking apps (VCB, BIDV, MB, Techcombank)
  - Linking.openURL('vcb://...') nếu installed
  - Universal: Linking.openURL('https://dl.vietqr.io/pay?...')
```

**TASK-276** · Purchase success & receipt · **2 SP**
```
app/checkout/success.tsx

Animated success screen:
- Checkmark animation (Lottie: lottie-react-native)
- "🎉 Thanh toán thành công!"
- Order summary: sản phẩm, số tiền, ngày
- Credits granted: "8 buổi học đã được thêm vào tài khoản"
- CTA: "Đặt lớp ngay" | "Về trang chủ"
- "Xem hoá đơn" → PDF download

Receipt PDF:
- Download từ /api/invoices/[orderId]
- expo-file-system downloadAsync
- expo-sharing shareAsync → open in Files, Email, etc.
```

**TASK-277** · SQLite local cache (Offline Foundation) · **5 SP**
```
expo-sqlite setup:

Schema (local mirror của key data):
CREATE TABLE cached_sessions (id, data JSON, cached_at);
CREATE TABLE cached_curriculum (id, data JSON, cached_at);
CREATE TABLE cached_lessons (id, data JSON, cached_at, downloaded);
CREATE TABLE pending_mutations (id, type, payload, created_at, synced);

Cache strategy:
- upcoming_sessions: cache 24h (refresh on app open)
- active_curriculum: cache 7 days
- lesson content (article/quiz): cache per-lesson on first view
- lesson progress: always write local first, sync background

Cache manager (lib/cache.ts):
- getWithFallback(key, fetchFn, ttl): check cache → if fresh return; else fetch + update
- invalidate(key): delete cache entry
- clearOld(): delete entries older than TTL

Offline read:
- getUpcomingSessions(): SQLite first, fallback empty if offline
- getCurriculumProgress(): SQLite always (frequently read)
```

**TASK-278** · Offline mutation queue · **3 SP**
```
When offline and user actions:
- Mark lesson complete → INSERT pending_mutations { type: 'lesson_complete', payload }
- Add practice log → INSERT pending_mutations { type: 'practice_log', payload }
- Save note → INSERT pending_mutations { type: 'save_note', payload }
- NOT queued: booking, payment (require real-time)

Sync on reconnect:
NetInfo.addEventListener → when isConnected=true:
  1. Fetch all pending_mutations WHERE synced=false
  2. Process in order: POST to respective APIs
  3. On success: UPDATE synced=true
  4. On conflict (lesson already marked by another device): resolve silently
  5. Toast: "Đã đồng bộ X thay đổi"

Indicator: "📴 Offline – X thay đổi chưa đồng bộ" banner
```

**Sprint 37 Total: 20 SP** ✓

---

## Sprint 38 – Offline Mode Full & Content Downloads
> Week 38 | Focus: Offline lesson reading, video download, full offline support
> **Target: 20 SP**

### Goals
- YTT students download video lesson offline
- Article lessons readable offline
- Full background sync
- Download manager

---

### Tasks

**TASK-279** · Lesson download manager · **5 SP**
```
app/profile/downloads.tsx

Download a lesson:
- In lesson detail: "⬇ Tải xuống" button (cho video + PDF + article)
- expo-file-system: downloadAsync(url, localPath)
  - Videos: download MP4 (Cloudflare Stream: generate download link)
  - PDF: download PDF file
  - Article: serialize JSON → local SQLite
- Progress bar per download (EventSource hoặc polling)
- Background download: expo-background-fetch (iOS) / DownloadManager (Android via Expo)

Download management screen:
- List downloaded lessons: name, size, date
- Total storage used: "1.2 GB"
- Delete individual: swipe left
- "Xoá tất cả" option
- Auto-delete: "Tự động xoá sau 30 ngày"

Offline access indicator trong lesson:
- "📱 Có thể xem offline" badge
- "📲 Tải xuống để xem offline" CTA (không có badge)

Storage limit check:
- Warn khi device < 500MB free
- Check trước khi bắt đầu tải
```

**TASK-280** · Offline video playback · **3 SP**
```
expo-av local playback:

When lesson has localPath in SQLite:
  → use Asset.fromURI(localPath) instead of network URL
  → No signed URL needed (already downloaded)

Quality options khi download:
  - Standard (480p, ~200MB/h)
  - HD (720p, ~500MB/h)
  - Auto (based on WiFi/mobile data)

Download on WiFi only option:
  - Setting: "Chỉ tải khi có WiFi" (default: on)
  - Check NetInfo.type === 'wifi' before download
  - Queue downloads when not on WiFi

Playback speed offline: same controls as online (0.75x → 2x)
```

**TASK-281** · Smart prefetch · **3 SP**
```
Background prefetch (không làm chậm UI):
- When user starts lesson N: prefetch lesson N+1 content
- When user opens curriculum: prefetch next 3 lessons metadata
- When booking confirmed: prefetch that session's related lessons
- When connected to WiFi + charging (ideal): optionally prefetch all curriculum

expo-background-fetch (BackgroundFetch):
  - Runs periodically when app in background
  - Refresh upcoming sessions cache
  - Sync pending mutations
  - Prefetch next lessons in active curricula

Battery optimization:
  - Skip prefetch when battery < 20%
  - Use TaskManager priority: BACKGROUND (not HIGH)
```

**TASK-282** · Offline-first state management · **3 SP**
```
Optimistic updates throughout app:
- Mark lesson complete: update local state instantly, sync background
- Add practice log: show in list immediately, pending badge
- Book class: show confirmation immediately (if credit verified locally), sync
- Save note: save locally, sync when online

Conflict resolution:
- Server wins for: bookings, credits (financial data)
- Last write wins for: lesson progress, notes
- Merge for: practice logs (add, never override)

Zustand persistence (zustand/middleware persist):
  - Persist key stores to AsyncStorage:
    - auth store (user data)
    - curriculum progress store (local)
    - notification unread count
  - Hydrate on app start (no flash of empty state)
```

**TASK-283** · Offline blog reading · **2 SP**
```
Blog posts: lighter than video, good offline candidate

In-app browser (expo-web-browser) for blog:
→ Replace with native reading mode:

app/blog/index.tsx (tab or from home):
  - FlatList of published posts (cached in SQLite)
  - Cache: last 20 posts on WiFi automatically
  - Refresh on pull

app/blog/[slug].tsx:
  - Render from SQLite cache if offline
  - "📴 Phiên bản ngoại tuyến" banner
  - Missing images: placeholder (expo-image has cache built-in)
  - Full article readable offline

Save for later:
  - Bookmark icon → save article to SQLite permanently
  - /profile/saved → list bookmarked articles
```

**TASK-284** · Storage & cache settings · **2 SP**
```
app/profile/storage.tsx

Storage overview:
  - Total app size
  - Cache breakdown:
    - Videos: X MB
    - PDFs: Y MB
    - Lesson content: Z KB
    - Other: W KB
  - Device free space

Actions:
  - Clear cache (keep downloads): removes temp, thumbnails
  - Clear all downloads: removes downloaded lessons
  - Clear all: factory reset app data (keeps account)

Auto-management:
  - Toggle "Tự động xoá downloads sau 30 ngày"
  - Toggle "Chỉ tải trên WiFi"
  - Max storage limit slider: 1GB / 2GB / 5GB / Unlimited
```

**TASK-285** · Sync status indicator · **2 SP**
```
Global sync status (visible when relevant):
- Syncing: rotating icon in header "🔄"
- Sync error: "⚠ Không thể đồng bộ. Thử lại" (tap to retry)
- Offline: "📴 Offline" persistent banner
- Back online: "✅ Đã kết nối lại" toast (3s, dismissible)

Per-item sync status:
- Practice log: "Đang chờ đồng bộ..." badge
- Lesson progress: "Lưu cục bộ" badge (nếu offline)

Sync log (debug, only in dev build):
- List of all pending/failed mutations
- Manual retry button
```

**Sprint 38 Total: 20 SP** ✓

---

## Sprint 39 – Teacher Lite & App Polish
> Week 39 | Focus: Teacher basic mobile view, UX polish, accessibility
> **Target: 20 SP**

### Goals
- Cô My Trầm dùng app để xem nhanh bookings, Q&A
- UX animations mượt
- Accessibility audit
- Crash-free rate > 99.5%

---

### Tasks

**TASK-286** · Teacher mode (mobile) · **5 SP**
```
Detect role='teacher' → switch to Teacher Tab structure:
app/(teacher-tabs)/
├── index.tsx     ← Teacher home (today overview)
├── classes.tsx   ← Today's classes + quick attendance
├── students.tsx  ← Student list + quick search
├── content.tsx   ← Recent posts + quick publish
└── profile.tsx   ← Settings

Teacher Home (mobile):
  - Today's sessions: list, tap → session detail + attendance
  - Pending: ungraded assignments badge
  - Recent bookings feed
  - Quick action FAB: "Tạo lớp" | "Ghi chú học viên" | "Broadcast"

Teacher does NOT get full CMS on mobile:
  → "Soạn bài đầy đủ? Dùng web dashboard tại mytram.yoga"
  → Mobile: read + quick actions only

Attendance marking on mobile:
  - Session detail → Attendance tab
  - Student avatars large (camera-based recognition aid)
  - Tap → mark present/absent
  - Submit attendance → sync

Quick broadcast (mobile):
  - Compose short message (plain text)
  - Select: All | Cohort | Class today
  - Send → in-app + push
```

**TASK-287** · Smooth animations & micro-interactions · **3 SP**
```
react-native-reanimated v3:
- Screen transitions: shared element transitions (navigate to session detail)
- Progress ring: useAnimatedProps →