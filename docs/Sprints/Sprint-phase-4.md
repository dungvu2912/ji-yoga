

```markdown
# Sprint Plan – Phase 4
> My Trầm Yoga Platform | 8 Sprints × 1 tuần
> Duration: 8 weeks | Epics: 9, 10, 11, 12 (remainder)
> Last updated: 2026-03-25
> Prerequisite: Phase 1 ✅ Phase 2 ✅ Phase 3 ✅

---

## Phase 4 Scope

| Epic | Tên | Focus Phase 4 |
|------|-----|--------------|
| Epic 9 | AI Assistant | Style learning RAG, content writing, curriculum AI, student insights, AI chat |
| Epic 10 | Analytics Dashboard | Revenue deep dive, student LTV, retention, SEO, cohort analytics |
| Epic 11 | Teacher Productivity | Schedule automation, bulk actions, templates, teacher calendar |
| Epic 12 (remainder) | Push Notifications + SMS | Web push, mobile push, SMS reminders, automation rules |
| **Total** | | **~100 US → 180 SP** |

**Phase 4 Definition of Done:**
- AI viết bài theo phong cách cô My Trầm (RAG)
- AI gợi ý giáo án, tóm tắt học viên
- Analytics dashboard toàn diện: revenue, retention, LTV
- Web push notifications hoạt động (PWA)
- Teacher có đủ automation tools để vận hành solo

---

## Story Point Scale (giữ nguyên)
| Points | Complexity |
|--------|-----------|
| 1 | Trivial |
| 2 | Simple CRUD |
| 3 | Feature UI + API + validation |
| 5 | Complex multi-state |
| 8 | External API + RAG + edge cases |
| 13 | Break down thêm |

**Velocity target**: 22–25 SP/sprint

---

## Sprint 24 – AI Infrastructure & Style Learning (RAG)
> Week 24 | Focus: Epic 9 – AI foundation, embeddings, style profile
> **Target: 23 SP**

### Goals
- AI đọc và học phong cách viết của cô My Trầm
- Style profile được tạo tự động từ bài mẫu
- OpenAI embeddings pipeline
- Cost tracking dashboard

---

### Tasks

**TASK-182** · AI infrastructure setup · **3 SP**
```
packages:
- openai (OpenAI SDK)
- @anthropic-ai/sdk (Claude backup)
- ai (Vercel AI SDK – streaming, useChat, useCompletion)

lib/ai/:
- openai.ts: OpenAI client singleton
- anthropic.ts: Anthropic client singleton
- embeddings.ts: generateEmbedding(text) → vector
- tokenizer.ts: estimateTokens(text) → number (cost estimate)
- rate-limiter.ts: per-user AI rate limits via Upstash

Supabase:
- Enable pgvector extension
- ai_style_samples table: đã có schema, add ivfflat index
- ai_generation_log: log every AI call

/api/ai/*: streaming Route Handlers (Response with ReadableStream)
Server Actions: non-streaming mutations (save draft, save style)
```

**TASK-183** · Style sample management (Teacher) · **3 SP**
```
Route: /dashboard/ai/style-samples

Purpose: Cô chọn bài viết nào làm mẫu để AI học văn phong

UI:
- List tất cả published posts: checkbox select
- "Đang dùng làm mẫu" badge (nếu đã chọn)
- Recommended: 10-30 bài mẫu đa dạng chủ đề
- Min/max guidance: "Nên chọn ít nhất 10 bài"
- Quality indicator: "Mẫu đủ tốt ✅" / "Cần thêm mẫu ⚠️"

Actions:
- Toggle sample: SELECT/DESELECT
- "Tạo embeddings": batch generate embeddings cho tất cả selected samples
  → Background job via Inngest: generateStyleEmbeddings()
  → OpenAI text-embedding-3-small per post (batch)
  → UPDATE ai_style_samples với embedding vector
- Progress bar khi đang process
- "Cập nhật style profile" khi xong
```

**TASK-184** · AI style profile generation · **5 SP**
```
After embeddings ready → generate style profile:

Inngest function: generateStyleProfile(teacherId):
1. Fetch all sample posts (title + body_vi text)
2. Prompt GPT-4o:
   SYSTEM: "Bạn là chuyên gia phân tích văn phong tiếng Việt."
   USER: "Đây là {N} bài viết của một giáo viên yoga.
   Phân tích và mô tả:
   1. Giọng văn tổng thể (2-3 câu)
   2. Cấu trúc bài điển hình (mở-thân-kết như thế nào)
   3. Từ ngữ đặc trưng (list 10-15 từ/cụm từ hay dùng)
   4. Độ dài đoạn văn trung bình
   5. Cách dùng ẩn dụ/hình ảnh
   6. Tone: học thuật / truyền cảm hứng / thực hành / thiền định"
3. Parse response → UPDATE ai_style_profile

Route: /dashboard/ai/style-profile
- Display generated style summary
- "Từ đặc trưng": tag cloud
- Tone tags: pill badges
- Structure pattern: text description
- Custom instructions field: cô thêm hướng dẫn thủ công
  (ví dụ: "Luôn kết thúc bằng câu hỏi để học viên suy ngẫm")
- Regenerate button
- Sample quality: X bài mẫu | Y embeddings sẵn sàng
```

**TASK-185** · AI content writing – Core · **8 SP**
```
Route: /dashboard/ai/write (standalone AI writer)
+ "✨ AI Viết" button trong Post Editor toolbar

AI Writer panel (right sidebar hoặc modal):
─────────────────────────────
Step 1: Brief
- Chủ đề (topic): text input
- Loại bài: Bài hướng dẫn | Chia sẻ cá nhân | Kiến thức yoga | Chuỗi bài học
- Độ dài: Ngắn (~300 chữ) | Vừa (~600) | Dài (~1000+)
- Ngôn ngữ: Tiếng Việt | English | Cả hai
- Thêm context: "Viết cho học viên beginner về hơi thở trong warrior pose"

Step 2: Generate (streaming)
- Call /api/ai/write với:
  {
    topic, type, length, language, context,
    teacherId → fetch style_profile + top-K similar posts via pgvector cosine similarity
  }
- Prompt:
  SYSTEM: "Bạn là trợ lý viết bài cho [cô My Trầm].
  Phong cách: {style_summary}
  Hướng dẫn riêng: {custom_instructions}
  Từ đặc trưng hay dùng: {signature_words}
  Cấu trúc thường dùng: {structure_pattern}"
  USER: "Đây là {K} bài mẫu của cô:
  [retrieved similar posts]
  Hãy viết bài mới về: {topic}
  Loại: {type} | Độ dài: {length} | Ngôn ngữ: {language}
  Context: {context}"
- Stream response → hiện từng chữ real-time (useCompletion)
- Stop button

Step 3: Review & Edit
- Generated text trong editable textarea
- "Tạo lại" (regenerate)
- "Viết tiếp" (extend)
- "Rút gọn" (shorten)
- "Chuyển sang Post Editor" → populate editor với content
- "Lưu nháp"

Cost estimate: hiện trước khi generate "~$0.04"
```

**TASK-186** · AI token usage & cost tracking · **2 SP**
```
Route: /dashboard/ai/usage

Cards:
- Tháng này: X tokens used | Est. cost: $Y
- So với tháng trước: % change
- Breakdown per feature:
  - Content writing: X calls, Y tokens
  - Translation: ...
  - Student summaries: ...
  - Curriculum AI: ...

Line chart: daily token usage (30 ngày)
Cost projection: "Ước tính tháng này: $Z"
Rate limit status: "Bạn còn 15/20 AI calls hôm nay"

Budget alert: cô set budget threshold (ví dụ $50/tháng)
→ Email warning khi đạt 80% budget
→ Disable AI features khi đạt 100% (với option override)

DB: ai_generation_log aggregated by feature + day
```

**TASK-187** · AI translation (VI ↔ EN) · **2 SP**
```
In Post Editor:
- "✨ Dịch sang English" button (khi đang edit VI tab)
- "✨ Dịch sang Tiếng Việt" (khi đang edit EN tab)
- Streaming translation trong target language tab
- Preserve formatting: headings, bold, lists (translate JSON structure)
- "Dịch lại" nếu không ưng
- Cost: ~$0.02 per 500 words

Standalone: trong AI Assistant panel
- Paste text → select language pair → translate
- Useful cho caption, email, etc.

Prompt:
"Dịch bài viết sau từ Tiếng Việt sang English.
Giữ nguyên giọng văn ấm áp, gần gũi và cảm hứng của tác giả.
Không dịch từng chữ cứng nhắc, hãy dịch tự nhiên.
Format: giữ nguyên markdown structure."
```

**Sprint 24 Total: 23 SP** ✓

---

## Sprint 25 – AI Content Tools & Social Caption
> Week 25 | Focus: Epic 9 – AI caption, curriculum suggestions, title generator
> **Target: 22 SP**

### Goals
- AI tạo social media captions
- AI gợi ý tiêu đề, excerpt, meta description
- AI phân tích bài viết hiện có
- AI gợi ý giáo án từ mô tả

---

### Tasks

**TASK-188** · AI social caption generator · **3 SP**
```
In Post Editor và Social Manager:
"✨ Tạo caption social"

Modal:
- Source text (auto-fill từ post excerpt hoặc paste)
- Platform: Facebook | Instagram
- Tone: Truyền cảm hứng | Giáo dục | Personal story | Announcement
- Hashtag suggestions: on/off (AI tạo relevant hashtags)
- CTA: Link in bio | Đặt lớp | Đọc thêm | None
- Generate → stream caption
- Character counter: FB 63k / IG 2200 chars
- Copy to clipboard
- Regenerate (different take)

Prompt:
"Viết caption {platform} cho bài viết yoga sau.
Phong cách của cô My Trầm: {style_summary}
Tone: {tone} | CTA: {cta}
Hashtags: {on/off}
Độ dài phù hợp với {platform}.
Bài viết: {source_text}"
```

**TASK-189** · AI SEO optimizer · **3 SP**
```
In Post Editor, SEO tab:
"✨ AI gợi ý SEO"

Generate per click:
1. Meta title (VI + EN): 3 options, pick one
2. Meta description (VI + EN): 2 options (155 chars each)
3. Focus keyword suggestion: "Bài viết này nên target từ khoá: [yoga phục hồi cho người mới, yoga phục hồi sau chấn thương]"
4. Heading suggestions: "Thêm H2 về [lợi ích cụ thể] để cải thiện SEO"
5. Internal link suggestions: "Có thể link tới: [bài viết liên quan X, Y]"

SEO score component:
- Real-time checklist: focus keyword in title ✓, in meta ✓, in H1 ✓, content length > 300 ✓
- Score: 7/10 (như Yoast nhưng đơn giản hơn)
- Không dùng external API, tự tính toán
```

**TASK-190** · AI curriculum builder assistant · **5 SP**
```
Route: /dashboard/curriculum/new → AI Assist tab

"Mô tả giáo án bạn muốn tạo":
Textarea: "Giáo án 8 tuần cho học viên mới bắt đầu yoga phục hồi.
Mỗi tuần 2 buổi, 60 phút. Focus: breathwork, yin yoga, restorative poses.
Học viên: người bị stress cao, ngồi văn phòng nhiều."

→ Generate curriculum structure:
SYSTEM: "Bạn là chuyên gia thiết kế chương trình yoga với kinh nghiệm 10 năm."
USER: {description} + style của cô + existing lesson library

Output (JSON parsed):
{
  title: "...",
  modules: [
    {
      name: "Tuần 1-2: Nền tảng hơi thở",
      lessons: [
        { title: "Giới thiệu hơi thở bụng", type: "video", estimated_min: 20 },
        { title: "Quiz: Kiểm tra cơ bản", type: "quiz" },
        ...
      ]
    },
    ...
  ]
}

Display: Preview structure → teacher review
- Edit tên modules/lessons trực tiếp
- Add/remove modules/lessons
- "Import vào Curriculum Builder" → populate builder với structure
- Lessons chưa có content: badge "Cần tạo nội dung"
- Match với existing lessons nếu có tên giống: "Lesson này trùng với [bài đã có]. Dùng bài sẵn có?"
```

**TASK-191** · AI student progress summary · **5 SP**
```
Route: /dashboard/students/[id] → "AI Tóm tắt" tab
Route: /dashboard/ytt/cohorts/[id] → Student row → "AI Insights"

Per student AI summary (generate on demand):
Input data:
- Lesson progress (% per module, completed lessons)
- Quiz scores (average, pass/fail)
- Assignment grades
- Attendance rate
- Practice log hours (YTT)
- Last activity date
- Notes from teacher (manual)

Prompt:
"Tóm tắt tiến độ học tập của học viên [tên] dựa trên dữ liệu sau:
{student_data_json}
Viết tóm tắt ngắn gọn (3-5 câu) bằng tiếng Việt:
1. Điểm mạnh hiện tại
2. Điểm cần cải thiện
3. Gợi ý cho cô giáo trong buổi tiếp theo"

Display:
- AI summary card (expandable)
- Refresh button ("Cập nhật phân tích")
- "Dùng làm ghi chú" → save to teacher notes

Cohort batch summary:
- /dashboard/ytt/cohorts/[id]/insights
- "Generate insights cho toàn cohort"
- Identify: top performers, at-risk students, average progress
- Batch limit: max 20 summaries/request
```

**TASK-192** · AI assistant chat panel · **3 SP**
```
Route: /dashboard/ai/chat (và floating button trong tất cả dashboard pages)

Floating AI button: ? góc dưới phải → slide-in panel

Chat interface (useChat – Vercel AI SDK):
- Message history trong session (không lưu DB, Phase 4 chỉ in-memory)
- Streaming responses
- Suggested questions khi mới mở:
  "📊 Tóm tắt doanh thu tháng này"
  "✍️ Viết email thông báo lịch học tuần tới"
  "📚 Gợi ý bài học tiếp theo cho học viên [search]"
  "📅 Tôi cần tạo recap buổi học hôm nay"

Context-aware: cô đang xem trang nào → inject context
ví dụ đang ở /dashboard/students/[id] → AI biết đang talk về học viên này

System prompt (teacher context):
"Bạn là trợ lý AI của cô My Trầm, giáo viên yoga.
Ngày hôm nay: {date}.
Thống kê: {summary_stats}.
Trả lời ngắn gọn, thực tế, bằng tiếng Việt.
Xưng hô: 'Cô' với teacher."
```

**TASK-193** · AI image alt text generator · **1 SP**
```
In image upload flow (Post Editor + Curriculum):
- After upload: "✨ Tạo alt text" button
- Gửi image URL → GPT-4o Vision
- Generate descriptive alt text (bilingual)
- Auto-fill alt text field
Improves SEO + accessibility
```

**TASK-194** · AI-powered related posts · **2 SP**
```
Blog post page: "Bài viết liên quan" section
Current Phase 1: same category (keyword-based)
Phase 4 upgrade: semantic similarity via embeddings

- Tất cả published posts đã có embedding (generate via cron sau Phase 4 deploy)
- getRelatedPosts(postId, limit=3):
  SELECT ... ORDER BY embedding <=> (SELECT embedding FROM posts WHERE id=$1) LIMIT $2
- Cache result: Redis key 'related:{postId}' TTL=24h
- Invalidate khi post updated
Quality improvement: semantically similar > just same category
```

**Sprint 25 Total: 22 SP** ✓

---

## Sprint 26 – Full Analytics Dashboard
> Week 26 | Focus: Epic 10 – Revenue analytics, student analytics, retention
> **Target: 24 SP**

### Goals
- Dashboard analytics hoàn chỉnh cho cô My Trầm
- Revenue: MRR, LTV, churn, projections
- Student: retention, cohort analysis, engagement
- Content: SEO ranking, top content

---

### Tasks

#### 📊 Analytics Dashboard (Epic 10)

**TASK-195** · Analytics overview dashboard · **3 SP**
```
Route: /dashboard/analytics

Period selector: This week | This month | Last 3 months | Last 12 months | Custom range
Currency toggle: VNĐ | USD

KPI row (8 cards):
┌─────────────┬──────────────┬───────────────┬─────────────┐
│ Revenue     │ MRR          │ Active        │ New         │
│ tháng này   │ (membership) │ Students      │ Students    │
├─────────────┼──────────────┼───────────────┼─────────────┤
│ Classes     │ Attendance   │ Avg Class     │ Churn       │
│ Held        │ Rate %       │ Fill Rate %   │ Rate %      │
└─────────────┴──────────────┴───────────────┴─────────────┘
Mỗi card: value lớn, trend arrow (vs period trước), % change
```

**TASK-196** · Revenue analytics deep dive · **5 SP**
```
Route: /dashboard/analytics/revenue

Charts (Recharts):
1. Revenue over time (line chart, 12 tháng, stacked by product type)
2. Revenue breakdown pie: Single | Pack | Membership | YTT
3. MRR trend (monthly recurring revenue)
4. Top products by revenue (horizontal bar)

Tables:
- Transactions table: date, student, product, amount, method
- Top 10 students by LTV (Lifetime Value)
  LTV = sum(orders) per student
- Cohort revenue analysis: YTT cohort vs regular students

Financial summaries:
- Gross revenue, refunds, net revenue
- Average order value
- Revenue per student
- Committed future revenue (upcoming YTT installments + auto-renewing memberships)

Export: CSV + PDF report (basic react-pdf)
```

**TASK-197** · Student analytics · **5 SP**
```
Route: /dashboard/analytics/students

Acquisition:
- New students per month (bar chart)
- Acquisition source: organic / referral / social (manual tag on registration)
- Student demographics: country breakdown (pie/donut)

Retention:
- Retention rate: % students still active after 30/60/90 days
- Churn: students who haven't booked in 30+ days
- Re-engagement: churned students who came back

Engagement:
- Average classes per student per month
- Most popular class types (horizontal bar)
- Best attended time slots (heatmap: hour × day-of-week)
- Content engagement: top posts by views, avg read time

Cohort analysis table:
- Cohort = month of first booking
- Row: Jan 2026, Feb 2026, Mar 2026...
- Columns: M0 (100%), M1 (X%), M2 (Y%)... (retention %)
- Color heat: green=high retention, red=low
```

**TASK-198** · Class & scheduling analytics · **3 SP**
```
Route: /dashboard/analytics/classes

Per class type metrics:
- Total sessions held, avg attendance, fill rate %, revenue generated
- Cancellation rate per class type
- Most popular: by booking count

Session-level insights:
- Best time slots: Mon 7am fills fastest vs Thu 8pm always has spots
- Seasonal trends: month-over-month attendance
- Zoom vs offline: engagement comparison

Waitlist analytics:
- Sessions that hit waitlist → demand signal
- Avg waitlist size → should cô add more sessions?

Recommendation box (simple rule-based):
"📈 Thứ 3 7:00 sáng có waitlist trung bình 4 người. Cân nhắc thêm 1 buổi/tuần."
"📉 Thứ 6 6:00 chiều chỉ fill 40%. Cân nhắc giảm hoặc đổi giờ."
```

**TASK-199** · Content analytics (SEO + engagement) · **3 SP**
```
Route: /dashboard/analytics/content

Blog performance:
- Top 10 posts: pageviews, avg time on page, bounce rate (Plausible API)
- Traffic sources: Organic / Social / Direct / Email
- Organic traffic trend: monthly pageviews from Google

SEO (Google Search Console API):
- Top keywords: impressions, clicks, avg position
- Pages with most impressions
- Click-through rate by position
- "Quick wins": pages with position 4-10 (almost page 1)

Social performance (from social_posts data):
- IG: avg likes per post, best performing posts
- Facebook: reach, engagement rate
- YouTube: views, watch time, subscriber change

Content recommendations:
"🔍 Từ khoá 'yoga phục hồi cho người mới' có 1200 impressions/tháng nhưng CTR chỉ 1.2%. Cân nhắc viết thêm bài về chủ đề này."
```

**TASK-200** · YTT cohort analytics summary · **2 SP**
```
Route: /dashboard/analytics/ytt

Overview across all cohorts:
- Total YTT graduates all time
- Current cohorts: X active, Y students total
- Avg completion rate per cohort
- Revenue from YTT program: total + by cohort

Per cohort comparison:
- Cohort 1 vs Cohort 2: completion rate, avg hours, assignment scores
- Dropout analysis: which week/module do students most often drop

Graduate tracking (if cô collects data):
- Graduates who became active teachers (manual tag)
- Testimonial collection prompt
```

**TASK-201** · Real-time dashboard updates · **3 SP**
```
Dashboard live data (không cần F5):
- Supabase Realtime subscriptions:
  - New booking → "New student just booked!" toast + update booking count
  - New payment → revenue KPI update
  - Student going online → online indicator

Daily digest email (Inngest cron 7:30 AM daily):
Template: DailyDigestEmail.tsx
- Yesterday summary: bookings, revenue, new students
- Today: upcoming sessions, ungraded assignments
- At-a-glance format, scannable
- One-click: "Xem dashboard đầy đủ"

Weekly digest (Monday 8 AM):
- Weekly summary vs last week
- Top performing content last week
- Students to re-engage (inactive > 14 days)
```

**Sprint 26 Total: 24 SP** ✓

---

## Sprint 27 – Push Notifications & SMS
> Week 27 | Focus: Epic 12 remainder – Web push, mobile push, SMS
> **Target: 22 SP**

### Goals
- Web push notifications qua PWA
- FCM integration cho Android
- APNs cho iOS (via Safari Web Push)
- SMS nhắc lịch học (optional)
- Notification automation rules

---

### Tasks

**TASK-202** · Web push setup (FCM + PWA) · **5 SP**
```
Firebase Cloud Messaging setup:
- Firebase project config trong Next.js
- Service Worker: firebase-messaging-sw.js
  - Handle background messages (app closed)
  - Show notification: title, body, icon, click action (deep link)
- Client: requestNotificationPermission()
  - Show permission prompt sau khi học viên book lớn đầu tiên
  - Or: "🔔 Bật thông báo để không bỏ lỡ lịch học" banner
  - If granted: getToken(messaging, { vapidKey }) → save to push_subscriptions
- Foreground messages: show as in-app toast (không dùng browser notif nếu app đang mở)

/api/notifications/push endpoint:
- Input: { userId | segment, title, body, data: { url } }
- Fetch push_subscriptions for users
- FCM: admin.messaging().sendEachForMulticast({ tokens, notification, data })
- Log: delivered, failed
- Handle: expired tokens → delete from push_subscriptions

iOS Safari Web Push:
- iOS 16.4+ hỗ trợ Web Push via PWA (add to homescreen)
- Same FCM flow works
- APNs credential setup trong Firebase Console
```

**TASK-203** · Push notification permission UX · **2 SP**
```
Contextual permission prompts (không hỏi ngay khi load trang):
Trigger 1: Sau khi book lớn đầu tiên
  → Banner: "Bật thông báo để nhận nhắc lịch học không? [Bật] [Để sau]"
  → Nếu bật: request browser permission → save FCM token

Trigger 2: Sau 3 lần đăng nhập (chưa được hỏi)
  → Subtle prompt trong settings page, không popup

Trigger 3: Khi vào /student/settings/notifications
  → "Push notifications: [Bật] [Không, cảm ơn]"
  → Nếu đã granted: show toggle (on/off)
  → Nếu denied: "Bạn đã chặn thông báo. Bật lại trong cài đặt trình duyệt."

Respect: never ask more than 1 time per session
```

**TASK-204** · Notification automation rules (Teacher) · **3 SP**
```
Route: /dashboard/notifications/rules
Visual rule builder (simple, linear):

Rule card:
WHEN: [Trigger dropdown]
  → Student books a class
  → Student hasn't logged in for X days
  → Assignment due in X days
  → Credit balance drops below X
  → Membership expires in X days
  → Student completes curriculum
  → Custom date/time

THEN: [Action dropdown]
  → Send push notification: [title] [body]
  → Send email: [select template]
  → Send in-app notification: [message]
  → Tag student: [tag name]
  → Send SMS: [message] (nếu SMS enabled)

CONDITIONS (optional filter):
  → Only if: student has role [ytt_student / student]
  → Only if: student in cohort [select]

Toggle active/inactive
Test rule: "Chạy thử với học viên test"

Pre-built rule templates:
- "Nhắc học viên không hoạt động 14 ngày"
- "Chúc mừng sinh nhật" (nếu có DOB)
- "Nhắc gia hạn credit sắp hết"
```

**TASK-205** · SMS notifications (Optional, Vietnam) · **3 SP**
```
Provider: ESMS (Vietnam, cost-effective) + Twilio fallback

lib/sms/client.ts:
- sendSMS(phone, message): via ESMS API
- Vietnam phone format: +84xxx → 0xxx (normalize)
- Character limit: 160 chars (1 SMS), split if longer

Use cases (SMS chỉ cho quan trọng):
1. Class reminder 2h before (nếu học viên bật SMS pref)
2. Booking confirmed (nếu học viên VN, không có email app)
3. YTT payment due (installment reminder)

Opt-in flow:
- /student/settings: "Số điện thoại + Bật nhắc SMS"
- Verify phone: OTP SMS verify trước khi enable
- Opt-out: reply STOP → auto-disable

Cost tracking:
- SMS count per month trong /dashboard/ai/usage
- Estimated cost: ~150-200 đ/SMS (ESMS VN)
```

**TASK-206** · Notification history & audit · **2 SP**
```
Route: /dashboard/notifications/log (nâng cấp từ Phase 1 placeholder)
Full notification log với filter:
- All | Email | Push | In-app | SMS
- By recipient, by type, by date range
- Status: sent/delivered/opened/failed
- Failed notifications: retry button
- Click → full notification details

Student side: /student/settings/notifications → "Lịch sử thông báo"
- Last 30 notifications received (all channels)
- Mark as read from here

Rate limiting protection:
- Max push/day per user: 5 (trừ transactional)
- Max SMS/week per user: 3
- Respect quiet hours (từ notification_preferences)
```

**TASK-207** · Notification analytics · **2 SP**
```
Route: /dashboard/notifications/analytics
- Push: opt-in rate (subscribers/total students %)
- Push: delivery rate, open rate (click-through)
- Email: summary của Resend analytics (delivered, opened, clicked)
- SMS: sent count, delivery rate, opt-out rate
- In-app: notification panel open rate, avg unread count

By type breakdown:
Which notification type gets highest engagement?
→ Inform automation strategy

A/B test capability (Phase 5, placeholder):
Note field: "Phase 5: Test 2 subject lines cho reminder email"
```

**TASK-208** · Notification center V2 (Student) · **5 SP**
```
Nâng cấp từ Phase 1 basic:
- Grouped notifications: Today | Yesterday | This Week | Earlier
- Notification categories with icons:
  📅 Lịch học | 📚 Học tập | 💳 Thanh toán | 📢 Thông báo | 🏆 Thành tích
- Rich notifications: thumbnail image, action buttons inline
  ví dụ: "Lớp yoga 7:00 sáng mai" + [Xem chi tiết] [Huỷ chỗ]
- Swipe to dismiss (mobile)
- Mark all read with animation
- Empty state: "Bạn đã đọc hết! 🎉 Thật ra bạn siêng ghê 😄"
- Pagination: "Load 20 thêm"
- Unread dot on tab bar (mobile)
```

**Sprint 27 Total: 22 SP** ✓

---

## Sprint 28 – Teacher Productivity Tools
> Week 28 | Focus: Epic 11 – Bulk tools, templates, teacher calendar view
> **Target: 23 SP**

### Goals
- Cô quản lý toàn bộ platform một mình hiệu quả
- Bulk actions tiết kiệm thời gian
- Teacher personal calendar
- Quick actions dashboard

---

### Tasks

#### ⚡ Teacher Productivity (Epic 11)

**TASK-209** · Teacher personal calendar · **5 SP**
```
Route: /dashboard/calendar (nâng cấp từ schedule calendar)

Full calendar view tích hợp mọi thứ:
- Class sessions (color by type, show booking count)
- YTT live sessions (different color)
- Content publish schedule (blog posts)
- Email broadcast schedule
- Personal blocks: "Nghỉ", "Chuẩn bị lesson", "Meeting"
- Student 1-1 appointments (nếu cô dùng)

Views: Day | Week | Month | Agenda (list view)
Today view: hour-by-hour timeline, siêu chi tiết

Actions từ calendar:
- Click empty slot → quick create (class / content / block)
- Click event → detail popup + edit/delete
- Drag to reschedule (class sessions)
- Color legend toggle

External sync (read):
- Google Calendar 2-way sync (cô's personal calendar + platform)
- iCal feed: mytram.yoga/api/calendar/teacher/[token]
```

**TASK-210** · Bulk student actions · **3 SP**
```
In /dashboard/students (nâng cấp):
- Checkbox select multiple students
- Bulk actions toolbar khi có selection:
  [Grant X credits] [Send message] [Assign curriculum] [Add tag] [Export]

Grant credits bulk:
- Input: số credits, validity, note
- SELECT → confirm → batch INSERT session_credits

Send message bulk:
- Compose in-app notification
- Send to selected students

Assign curriculum bulk:
- Select curriculum + start date
- Batch INSERT curriculum_assignments

Export selected: CSV với tất cả student data
```

**TASK-211** · Student tags & segments · **3 SP**
```
Flexible tagging system:
- Teacher tạo tags tự do: "YTT Alumni", "VIP", "1-1 Student", "Needs followup"
- Tag học viên: từ student list hoặc student detail
- Auto-tags (rule-based):
  - "Inactive" nếu không login 30 ngày
  - "At Risk YTT" nếu hours < 50% tại midpoint
  - "High LTV" nếu total spend > threshold

In student list: filter by tag
In broadcast: send to tag segment
In automation rules: condition on tag

Manage tags: /dashboard/settings/tags
- Create, rename, delete, color
- Student count per tag
```

**TASK-212** · Quick actions panel · **2 SP**
```
Dashboard homepage: Quick Actions section
────────────────────────────────────
[📝 Viết bài mới]  [📅 Tạo lớp học]
[✉️ Gửi thông báo] [📊 Xem báo cáo]
[👤 Thêm học viên] [🤖 AI Viết nội dung]
────────────────────────────────────
Each: keyboard shortcut tooltip
Customizable: drag to reorder

Command palette: Cmd+K
- Search tất cả actions, pages, students, posts
- Recent: last 5 pages visited
- Shortcuts: "/ = new post", "b = bookings today"
```

**TASK-213** · Post scheduling calendar view · **2 SP**
```
Route: /dashboard/content/calendar (upgrade từ Phase 3 TASK-161)

Content pipeline view:
- Kanban columns: Ideas | Drafts | Scheduled | Published
- Drag post từ Ideas → Draft → Scheduled → Published
- Scheduled column: calendar mini với posts positioned on days
- "Content gap": highlight weeks với không có published content
  → Warning: "Tuần 14/04 chưa có bài. Tạo ngay?"

Bulk schedule:
- Select multiple drafts
- "Schedule all": assign dates automatically (cô set frequency, ví dụ 3x/week)
→ Distribute drafts across days
```

**TASK-214** · Lesson + curriculum templates library (Teacher) · **2 SP**
```
Route: /dashboard/curriculum/lesson-templates

Save any lesson as template:
- In lesson editor: "💾 Lưu làm template"
- Template name, category
- Useful for: Quiz templates (reuse question formats), Assignment templates (same rubric)

Browse templates khi tạo lesson mới:
- "Dùng template" → pre-fill lesson content
- My Templates | Default Templates (cô tạo sẵn)

Default templates pre-built:
- Quiz: Anatomy check 10 questions
- Assignment: Teaching practicum reflection
- Reflection: Post-class reflection 5 questions
```

**TASK-215** · AI-generated class recap · **3 SP**
```
Post-session feature: /dashboard/schedule/sessions/[id]/recap

After class ends:
"✨ Tạo recap buổi học"

AI generates using:
- Session: name, date, duration, class type
- Attendance: N/M students present
- Teacher notes (nếu cô đã ghi trong attendance)
- Previous recap context (optional)

Output:
- Recap email body (gửi cho học viên đã attend)
  Subject: "Recap: [Class Name] – [Date]"
  Content: tóm tắt buổi học, highlight, homework/bài tập tự luyện gợi ý
- Short social post: "Hôm nay chúng ta đã..." (Facebook/Instagram)
- Quick notes for teacher records

Send options: "Gửi email cho học viên hôm nay" | "Lưu nháp" | "Đăng social"
```

**TASK-216** · Waitlist + booking surge management · **3 SP**
```
When session is frequently full (waitlist > 3):
- Alert in dashboard: "Lớp [X] có waitlist trung bình 5 người trong 4 tuần gần nhất"
- Quick action: "Thêm buổi học mới" → duplicate session config, pick new time
- Auto-notify waitlist when new session added: "Có buổi học mới, đặt ngay →"

Surge pricing (optional, teacher toggle):
- Nếu session fill trong X giờ → suggest increase price for next similar session
- Dashboard insight: "Yoga Phục Hồi thứ 3 7:00 fill 100% trong 2 giờ. Cân nhắc tăng giá?"
```

**Sprint 28 Total: 23 SP** ✓

---

## Sprint 29 – Advanced SEO & Marketing Tools
> Week 29 | Focus: SEO nâng cao, marketing automation, re-engagement
> **Target: 22 SP**

### Goals
- SEO tools tích hợp
- Win-back campaigns
- Referral program (basic)
- Landing page builder (basic)

---

### Tasks

**TASK-217** · SEO audit tool · **3 SP**
```
Route: /dashboard/analytics/seo

Integrated Google Search Console data (GSC API):
- Site-wide: impressions, clicks, avg CTR, avg position (line chart 90 ngày)
- Top queries table: keyword | impressions | clicks | CTR | position
- Top pages table: page | impressions | clicks | position

Quick wins section (rule-based AI analysis):
"Cơ hội SEO phát hiện được:"
- Posts ranking position 4-10 (almost page 1) → "Cần tối ưu thêm"
- Posts với CTR < 2% → "Tiêu đề chưa hấp dẫn, thử A/B"
- Posts without internal links → "Thêm liên kết nội bộ"
- Pages missing meta description → highlight list

Keyword tracker:
- Add target keywords manually (ví dụ: "yoga phục hồi Hà Nội")
- Track rank weekly (via GSC API)
- Alert khi keyword tụt > 3 positions
```

**TASK-218** · Win-back campaign automation · **3 SP**
```
Route: /dashboard/email/sequences → Win-back sequence

Trigger: học viên không có booking trong 30 ngày + có ít nhất 3 past bookings

Win-back sequence (3 emails):
Day 0: "Chúng tôi nhớ bạn, [Tên] 🌿"
  - Last class recap, what's new
  - No CTA pressure
Day 7: "Bạn đang bỏ lỡ..." 
  - Link 3 bài viết hay nhất tháng này
  - Highlight upcoming special session/workshop
Day 14: "Quà nhỏ cho bạn"
  - Discount code (optional, cô quyết định)
  - "Đặt lớp thử lại, không có áp lực" 
  - Or: "Buổi đầu tiên quay lại free" (cô toggle)

Pause when: học viên book lại
Unsubscribe link trong mỗi email

Analytics: win-back rate (% churned students who return after sequence)
```

**TASK-219** · Referral program (Basic) · **3 SP**
```
Simple referral: học viên giới thiệu bạn bè
Route: /student/referral

Student gets: unique referral link (mytram.yoga/ref/[code])
When referred friend:
  - Registers using link → friend gets 1 free class (configurable)
  - First purchase → referring student gets 1 credit reward (configurable)

Teacher configures rewards in /dashboard/settings/referral:
- Referee reward: X free classes / X% discount
- Referrer reward: X credits / X% discount
- Max rewards per student (cap)

Tracking:
- referrals table: referrer_id, referee_id, status, reward_issued
- /student/referral page: "Bạn đã giới thiệu X người, nhận Y credits"
- Share buttons: copy link, WhatsApp, Facebook

NOT a complex MLM – just 1-level simple referral
```

**TASK-220** · Review & testimonial system · **2 SP**
```
After class attended (2h after):
In-app prompt: "Buổi học hôm nay thế nào?"
- Star rating (1-5)
- Optional comment (2-3 sentences)

Teacher receives:
- In-app: "Học viên [X] để lại đánh giá 5⭐"
- Approve testimonial for public display
  → Add to homepage testimonials section
  → Add to YTT landing page (if YTT student)

/dashboard/reviews: list tất cả reviews, approve/reject for public
Public display: star rating aggregate + approved testimonials on /classes page
Student review history: /student/reviews (own reviews)
```

**TASK-221** · Student milestone notifications · **2 SP**
```
Milestone events trigger in-app celebration + email:
- 1st class attended: "Chào mừng đến với hành trình yoga! 🌿"
- 10th class: "Bạn đã học 10 buổi! Tiếp tục nhé 💪"
- 50th class: "50 buổi! Bạn thật sự kiên trì 🏆"
- 100th class: special certificate + feature in newsletter (opt-in)
- 1 year anniversary: "1 năm bên nhau! Cảm ơn bạn ❤️"
- YTT: 50h, 100h, 150h, 200h milestones → special badges

Badges display trong /student/achievements:
- Badge grid với earned/unearned states
- Share badge: "Tôi vừa đạt 100 buổi yoga! #MyTramYoga"
```

**TASK-222** · Advanced content features · **3 SP**
```
Content improvements not yet built:

1. Audio-only lesson with transcript (ASR):
   - Upload MP3 → optional: generate transcript via OpenAI Whisper
   - Display transcript alongside audio player
   - Highlight current sentence while playing
   - Search within transcript

2. PDF annotation (basic):
   - Student highlight PDF (via PDF.js annotation API)
   - Save annotations server-side
   - See own annotations next time

3. Content version history:
   - Save post versions on each significant edit
   - Restore to previous version
   - Compare versions (diff view – simple)
```

**TASK-223** · Performance audit Phase 4 · **3 SP**
```
New additions in Phase 4 that could hurt performance:
- AI streaming: test under concurrent load (5 users simultaneously)
- Analytics queries: heavy aggregations → add materialized views
  - daily_revenue_summary (materialized, refresh daily)
  - student_engagement_summary (materialized, refresh 6h)
- Charts: lazy load Recharts (dynamic import)
- Push notifications: FCM batch send performance
- Recommendation: pgvector query performance (check EXPLAIN ANALYZE)
  → If slow: increase ivfflat lists parameter

Lighthouse audit all new pages:
- /dashboard/analytics: may have many charts → code split
- /dashboard/ai/write: streaming should not block page render
Target: Lighthouse performance > 85 for all dashboard pages
```

**TASK-224** · Phase 4 launch checklist · **3 SP**
```
AI features:
□ Style samples: cô đã chọn 15+ bài mẫu
□ Embeddings generated successfully
□ Style profile generated, looks accurate
□ AI writing: test 5 topics → quality review by cô
□ AI translation: test 2 posts → quality check
□ Cost tracking: verify ai_generation_log working
□ Rate limiting: AI endpoint không bị abuse

Analytics:
□ Google Search Console API connected
□ Historical data: verify charts show correct data
□ Export CSV: test tất cả export buttons
□ Daily digest email: test gửi, format correct

Push notifications:
□ Chrome (desktop): subscribe + receive test push
□ Safari iOS (PWA): subscribe + receive test push
□ Android Chrome: subscribe + receive test push
□ Quiet hours: test không gửi push ngoài giờ

Teacher productivity:
□ Bulk actions: test với 10 students
□ Command palette: Cmd+K working
□ Teacher calendar: all event types showing

🚀 Phase 4 deploy
```

**Sprint 29 Total: 22 SP** ✓

---

## Sprint 30 – Integration Polish & Phase 4 UAT
> Week 30 | Focus: Final testing, edge cases, soft launch Phase 4
> **Target: 20 SP**

### Tasks

**TASK-225** · AI quality testing · **3 SP**
```
Test suite cho AI features:
□ Writing: 10 different topics → evaluate style match (cô review)
□ Translation: 5 posts → compare VI↔EN quality
□ Social caption: 5 posts × 2 platforms → review quality
□ Student summary: 5 students → verify data accuracy
□ Curriculum builder: 3 different descriptions → review structure
□ Chat: 20 common questions → verify helpful responses
□ Related posts: 10 posts → verify semantic relevance

Issues to watch:
- Hallucination: AI invents fake class info
- Style drift: AI sounds too formal / too casual
- Vietnamese tone: ensure warm, không cứng nhắc
- Cost: verify không có runaway token usage
```

**TASK-226** · Analytics data validation · **3 SP**
```
Cross-validate analytics numbers:
□ Revenue dashboard vs Stripe dashboard (must match)
□ Revenue vs PayOS dashboard
□ Student count vs Supabase auth.users
□ Attendance rate vs attendance table
□ Class fill rate vs bookings count
□ YTT hours vs manual calculation spot-check

Common issues:
- Timezone mismatch in date grouping
- Double-counting refunded orders
- Deleted users in aggregates
Fix all discrepancies before launch
```

**TASK-227** · Mobile PWA final polish · **2 SP**
```
Phase 4 new pages mobile test:
□ /dashboard/ai/write: textarea, streaming text, mobile keyboard
□ /dashboard/analytics: charts responsive, scroll
□ Notification permission prompt: mobile UX
□ Push notification receive (iOS Safari PWA)
□ Command palette (Cmd+K): touch equivalent (search icon)
□ Teacher calendar: pinch zoom, touch event drag

Fix all mobile issues
```

**TASK-228** · Accessibility audit · **2 SP**
```
WCAG 2.1 AA compliance:
- Screen reader: test với VoiceOver (iOS) và TalkBack (Android)
- Keyboard navigation: tất cả interactive elements reachable
- Color contrast: check brand colors (tools: axe DevTools)
- Focus indicators: visible focus rings
- Images: alt text coverage (AI-generated from TASK-193 helps)
- Forms: label associations, error messages
- Modals: focus trap, Escape to close
- Charts: provide data table alternative

Fix high-priority issues
```

**TASK-229** · Error resilience & graceful degradation · **3 SP**
```
What if services are down?
- OpenAI down: AI buttons show "AI tạm thời không khả dụng. Thử lại sau." (không crash)
- Stripe down: payment page shows "Thanh toán tạm thời gián đoạn. Thử sau hoặc dùng PayOS."
- Zoom API down: session shows "Zoom link sẽ được cập nhật trước buổi học."
- Supabase Realtime: fall back to polling (5s interval)
- GSC API down: analytics shows cached data with "Dữ liệu từ [last_updated]"
- Push notification failed: fall back to in-app only

Circuit breaker pattern cho external APIs:
- If 3 consecutive failures → disable feature, log, alert
- Auto-retry after 5 minutes
```

**TASK-230** · Cô My Trầm admin tour · **2 SP**
```
First-time teacher onboarding tour trong dashboard:
- Guided tour (React Joyride hoặc custom)
- Steps:
  1. "Đây là tổng quan dashboard của bạn"
  2. "Tạo lớp học đầu tiên →"
  3. "Viết bài hoặc dù