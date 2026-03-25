```markdown
# Sprint Plan – Phase 3
> My Trầm Yoga Platform | 8 Sprints × 1 tuần
> Duration: 8 weeks | Epics: 6, 7, 8, 3 (advanced), 12 (partial)
> Last updated: 2026-03-25
> Prerequisite: Phase 1 ✅ Phase 2 ✅

---

## Phase 3 Scope

| Epic | Tên | Focus Phase 3 |
|------|-----|--------------|
| Epic 6 | Student Learning Portal | Dashboard học tập, progress tracking, notes, Q&A |
| Epic 7 | Curriculum Builder | Tạo giáo án, modules, lessons, assign học viên |
| Epic 8 | YTT 200h Management | Cohort, live sessions, hour tracking, assignments, grading, certificates |
| Epic 3 (advanced) | Content Advanced | Social post manager, video management, members content |
| Epic 12 (partial) | Newsletter & Broadcast | Email campaigns, sequences, broadcast |
| **Total** | | **~110 US → 185 SP** |

**Phase 3 Definition of Done:**
- Học viên có portal học tập đầy đủ: xem giáo án, track progress, ghi chú
- Cô tạo được giáo án từ A-Z: modules, lessons (video/pdf/quiz/assignment)
- YTT 200h: live sessions, hour tracking, assignments, grading, cấp chứng chỉ
- Social media post management
- Email broadcast + basic automation sequences

---

## Story Point Scale (giữ nguyên)

| Points | Complexity |
|--------|-----------|
| 1 | Trivial |
| 2 | Simple CRUD |
| 3 | Feature UI + API + validation |
| 5 | Complex multi-state |
| 8 | External API + edge cases |
| 13 | Break down thêm |

**Velocity target**: 22–26 SP/sprint

---

## Sprint 16 – Student Portal Foundation
> Week 16 | Focus: Epic 6 – Student learning hub, progress dashboard
> **Target: 23 SP**

### Goals
- Học viên có dashboard học tập đẹp và có ích
- Progress tracking real-time
- History đầy đủ
- Mobile-first student experience

---

### Tasks

#### 🎓 Student Learning Portal (Epic 6)

**TASK-126** · Student Learning Dashboard · **5 SP**
```
Route: /student/dashboard (nâng cấp từ Phase 1 skeleton)

Sections:
1. Welcome strip: "Chào buổi sáng, [Tên] 🌿" (time-based greeting)
2. Next class card:
   - Tên lớp, ngày giờ, format, Zoom link (nếu < 2h)
   - Countdown timer: "Còn 1 giờ 23 phút"
   - "Huỷ chỗ" button
3. Active curriculum card:
   - Tên giáo án, % hoàn thành (progress ring)
   - Bài học tiếp theo → "Tiếp tục học"
   - Streak: "🔥 5 ngày học liên tiếp"
4. Credit / Membership widget:
   - Credits còn lại, hết hạn
   - Membership status + ngày gia hạn
5. Recent activity feed:
   - Lesson completed, class attended, assignment graded
6. Quick stats: Buổi đã học | Giờ học tích lũy | Bài học hoàn thành
```

**TASK-127** · Student progress tracking system · **5 SP**
```
Backend:
- lesson_progress table: status, completion_pct, watch_seconds
- Drizzle queries:
  getCurriculumProgress(studentId, curriculumId): {
    totalLessons, completedLessons, pct,
    modules: [{ id, name, completed, total, lessons: [...] }]
  }
- updateLessonProgress() Server Action:
  - Mark in_progress khi start
  - Mark completed khi watch 85%+ (video) hoặc submit (quiz/assignment)
  - Auto-unlock next lesson theo unlock_condition

Frontend:
- Progress ring component (SVG animated)
- Module progress bar (per module)
- Lesson checkmark states: not_started ○ | in_progress ◑ | completed ✓
- Smooth animation khi mark complete (confetti micro-interaction)
```

**TASK-128** · Streak & Gamification · **3 SP**
```
- learning_streaks table: student_id, current_streak, longest_streak, last_activity_date
- Streak logic: activity (lesson progress update) trong ngày → +1 streak
  - Miss 1 ngày → reset streak
  - Update mỗi khi lesson_progress updated
- Display trong dashboard: "🔥 7 ngày" badge
- Milestone notifications:
  - 7 ngày: "Bạn đã học 7 ngày liên tiếp! 🎉"
  - 30 ngày: "Incredible! 30 ngày không gián đoạn 🏆"
- Weekly summary (Sunday): "Tuần này bạn học X bài, Y giờ"
```

**TASK-129** · Student history & activity log · **3 SP**
```
Route: /student/history
Tabs:
1. Lịch sử học tập:
   - Timeline: lesson completed, quiz passed, assignment graded
   - Filter: theo tuần/tháng, theo curriculum
   - Total giờ học tích lũy chart (Recharts bar chart by week)

2. Lịch sử buổi học:
   - All past bookings + attendance status
   - Class name, date, teacher, duration
   - Filter: present / absent

3. Lịch sử thanh toán:
   - Link từ /student/billing (reuse)

Export: "Tải báo cáo học tập PDF" (react-pdf, Phase 4)
```

**TASK-130** · Student notes system · **3 SP**
```
Route: /student/notes (global notes list)
+ Inline trong mỗi lesson: "📝 Ghi chú của tôi"

- student_notes table (đã có schema)
- Rich text note editor (Tiptap mini, no toolbar clutter)
- Auto-save debounce 1s
- Tag: gắn với lesson_id (lesson note) hoặc free-form
- Search notes (client-side filter Phase 3, full-text Phase 4)
- Pin important notes
- "Ghi chú từ bài học này" vs "Tất cả ghi chú"
```

**TASK-131** · Student Q&A system · **2 SP**
```
Per-lesson Q&A (không phải forum chung):
- student_questions table
- Student submit question trong lesson page
- Cô xem tất cả questions trong /dashboard/qa
  - Filter: unanswered, by curriculum, by student
  - Type answer → Tiptap rich text
  - Mark as answered
  - Toggle: public (visible to cohort) / private (only student sees)
- Student nhận notification khi answered
- Public Q&A: hiện dưới lesson cho tất cả học viên cùng curriculum
```

**TASK-132** · Student profile public page (Optional) · **2 SP**
```
Route: /student/profile/[id] (teacher view) – đã có basic từ Phase 1
Enhancement:
- Learning summary: giáo án đang học, % hoàn thành
- YTT status badge (nếu đang học)
- Attendance rate: X% (buổi đã có mặt / tổng buổi đăng ký)
- Notes from teacher (private, chỉ cô xem)
- Milestone badges earned
Chỉ teacher xem được full info; student thấy phiên bản rút gọn của mình
```

**Sprint 16 Total: 23 SP** ✓

---

## Sprint 17 – Curriculum Builder (Teacher) – Core
> Week 17 | Focus: Epic 7 – Tạo và quản lý giáo án
> **Target: 25 SP**

### Goals
- Cô tạo curriculum với modules và lessons
- Drag-and-drop reorder
- Lesson types: video, article, PDF, external link
- Assign giáo án cho học viên cụ thể / nhóm

---

### Tasks

#### 📚 Curriculum Builder (Epic 7)

**TASK-133** · Curriculum list & dashboard (Teacher) · **2 SP**
```
Route: /dashboard/curriculum
- Grid cards: cover image, tên, type badge, status, số module, số lesson, số học viên đang học
- Filter: type (personal_plan/group_plan/template/ytt), status
- "Tạo giáo án mới" button
- Duplicate curriculum (với tất cả modules/lessons)
- Archive curriculum
- Quick stats: X giáo án active, Y học viên đang học
```

**TASK-134** · Create/Edit curriculum · **3 SP**
```
Route: /dashboard/curriculum/new và /dashboard/curriculum/[id]/edit
Form:
- Tên VI + EN
- Description VI + EN (Tiptap mini)
- Type: personal_plan | group_plan | template | ytt
- Cover image upload
- Language: VI | EN | Both
- Status: draft → active
- Is template toggle (nếu muốn dùng làm mẫu)
Auto-save draft
```

**TASK-135** · Module builder (drag-and-drop) · **5 SP**
```
Route: /dashboard/curriculum/[id]/builder

Left panel: Module list
- List modules với drag handle (@dnd-kit/sortable)
- Collapse/expand module
- Click module → show lessons in center
- "Thêm module" button ở cuối

Center panel: Lesson list trong module được chọn
- List lessons với drag handle
- Lesson type icon + tên + duration badge
- "Thêm bài học" button
- Drag lesson giữa modules

Right panel: Properties
- Khi click module: edit module name, description, unlock condition, credit_hours (YTT)
- Khi click lesson: edit lesson properties (xem TASK-136)

Actions:
- Bulk reorder lessons: drag nhiều lessons cùng lúc
- Copy lesson sang module khác
- Keyboard: Esc = deselect, Enter = open edit
```

**TASK-136** · Lesson editor – All types · **8 SP**
```
Right panel lesson editor (trong Builder):
Common fields (tất cả types):
- Title VI + EN
- Description VI + EN
- Lesson type selector (icon pills)
- Estimated time
- Credit hours + category (cho YTT)
- Is required toggle
- Unlock condition

Type-specific fields:
📹 VIDEO:
  - URL field: paste YouTube/Cloudflare Stream URL
  - Auto-fetch: title, thumbnail, duration
  - Private Cloudflare Stream: upload button (tạo signed URL)
  - Platform badge: YouTube | Private
  - Preview embed

📄 ARTICLE:
  - Body VI (Tiptap full editor)
  - Body EN (Tiptap full editor)
  - Tab toggle VI | EN

📎 PDF:
  - Upload PDF → R2 (max 50MB)
  - File name, size display
  - Preview button (open in new tab)

🔗 EXTERNAL LINK:
  - URL input → auto-fetch OG preview
  - Open in: new tab / embedded iframe
  - Note to student

🎵 AUDIO:
  - Upload MP3/M4A → R2 (max 100MB)
  - Duration auto-detect
  - Custom player (HTML5 audio)

📝 ASSIGNMENT:
  - Description VI + EN (Tiptap)
  - Submission type: text | file_upload | url | video_recording
  - Max score
  - Rubric (optional, markdown table)
  - Deadline offset days (từ ngày assign)
  - Attempts allowed

🧪 QUIZ:
  - Add questions (+)
  - Question types: multiple_choice | true_false | short_answer
  - Multiple choice: 2-6 options, mark correct answer(s)
  - Shuffle questions toggle
  - Pass score (%)
  - Attempts allowed
  - Show correct answers after: never | after_pass | always

💭 REFLECTION:
  - Guided questions (add/remove)
  - Response type: text only
  - Private (only teacher reads) / Public (cohort sees)
```

**TASK-137** · Curriculum preview (Teacher) · **2 SP**
```
Route: /dashboard/curriculum/[id]/preview
- Render curriculum như học viên sẽ thấy
- "Preview as student" button
- Mobile preview toggle
- Show lock states (locked lessons = dimmed)
- Click lesson → preview content
```

**TASK-138** · Assign curriculum to students · **3 SP**
```
Route: /dashboard/curriculum/[id]/assign
- Tab 1: Cá nhân (1-1)
  - Search học viên
  - Chọn 1 hoặc nhiều
  - Set start_date, end_date (optional)
  - INSERT curriculum_assignments per student
- Tab 2: Nhóm
  - Chọn nhóm (từ student tags/cohort)
  - Set shared start_date, end_date
  - INSERT curriculum_assignments per student in group
- Tab 3: Đang học
  - List học viên đang được assign curriculum này
  - Progress %, last activity
  - Remove assignment (confirm)
  - Extend end_date
```

**TASK-139** · Student curriculum view · **2 SP**
```
Route: /student/curriculum (list tất cả giáo án được assign)
- Cards: tên, cô giáo, progress %, deadline, next lesson
- "Tiếp tục học" CTA

Route: /student/curriculum/[id]
- Header: tên curriculum, progress overall
- Module accordion list
- Mỗi module: title, progress bar (X/Y lessons), credit hours (YTT)
- Mỗi lesson: type icon, title, duration, status (locked/available/in_progress/completed)
- Locked: show lock icon + "Hoàn thành bài trước để mở khoá"
- Click available lesson → /student/curriculum/[id]/lessons/[lessonId]
```

**Sprint 17 Total: 25 SP** ✓

---

## Sprint 18 – Lesson Viewer & Quiz/Assignment Engine
> Week 18 | Focus: Epic 7 – Student học lesson, quiz, assignment
> **Target: 24 SP**

### Goals
- Student xem được tất cả loại lesson
- Quiz engine hoàn chỉnh
- Assignment submit + grading
- Progress tự động cập nhật

---

### Tasks

**TASK-140** · Video lesson viewer · **5 SP**
```
Route: /student/curriculum/[id]/lessons/[lessonId] (type=video)

YouTube player:
- YouTube IFrame API (react-youtube)
- Track watch progress: onStateChange + onTimeUpdate
- Save watch_seconds mỗi 10s (debounce Server Action)
- Mark complete khi watched 85%+
- Resume từ last position (restore currentTime)

Cloudflare Stream player:
- Stream Player SDK
- Signed URL: fetch từ /api/stream/token/[videoId] (1h expiry)
- HLS adaptive bitrate
- Quality selector
- Same progress tracking

UI Layout:
- Video top (16:9)
- Below video: lesson title, description, notes panel (collapsible)
- Sidebar: module outline, lesson list (highlight current)
- Navigation: ← Bài trước | Tiếp theo →
- "Đánh dấu hoàn thành" button (manual override)
```

**TASK-141** · Article & PDF lesson viewer · **3 SP**
```
Article (type=article):
- Render Tiptap JSON → React components
- Language toggle VI | EN (nếu có cả hai)
- Reading progress indicator (scroll %)
- Estimated read time display
- Mark complete sau khi scroll 80%+ HOẶC manual

PDF viewer (type=pdf):
- Embed PDF: <iframe> hoặc react-pdf (PDF.js)
- Download button (khi cô cho phép)
- Page X/Y indicator
- Mark complete: manual button (không thể track PDF reading)

External link (type=external_link):
- Preview card với OG image, title, description
- "Mở liên kết" → new tab
- Manual "Đánh dấu đã xem" button

Audio (type=audio):
- Custom audio player: play/pause, seek, speed (1x/1.25x/1.5x/2x)
- Progress bar
- Save position
- Mark complete sau khi nghe 80%+
```

**TASK-142** · Quiz engine (Student) · **5 SP**
```
Route: /student/curriculum/.../lessons/[id] (type=quiz)

Quiz UI:
- Intro: số câu, thời gian, pass score, số lần thử còn lại
- Start button
- Question display:
  - One question per page (không hiện tất cả)
  - Progress: Câu 3/10
  - Multiple choice: radio buttons (nice custom styled)
  - True/False: 2 large buttons
  - Short answer: textarea
- Navigation: prev / next (allow going back)
- Submit: "Nộp bài" + confirm dialog
- Auto-submit nếu có time limit (countdown timer)

Results screen:
- Score: X/Y (% lớn, pass/fail badge)
- Confetti animation nếu pass
- Per-question review (nếu cô cho phép show_answers)
  - ✅ Đúng (màu xanh) | ❌ Sai → correct answer highlighted
- "Thử lại" nếu fail + còn lượt
- "Tiếp tục" nếu pass → mark complete, go to next lesson

Backend:
- INSERT quiz_attempts với answers JSON + score + passed
- Mark lesson complete nếu passed
- Notify teacher nếu student fail nhiều lần (> 2)
```

**TASK-143** · Assignment submission (Student) · **3 SP**
```
Route: /student/curriculum/.../lessons/[id] (type=assignment)

States:
1. Not started: description, rubric, deadline, submission type
2. Draft: auto-save draft
3. Submitted: "Đã nộp lúc [time]" → wait for grading
4. Graded: score + feedback

Submission types:
- Text: Tiptap editor (rich text)
- File upload: PDF/doc/image (→ R2), max 20MB per file, max 5 files
- URL: paste link (video recording, Google Doc, etc.)
- Video recording: record via browser MediaRecorder → upload R2 (Phase 4)

Actions:
- Save draft: Server Action, debounce 3s
- Submit: confirm dialog ("Sau khi nộp không sửa được")
- INSERT assignment_submissions
- Notify teacher: Inngest event → in-app + email
- Deadline: show countdown, red when < 24h
```

**TASK-144** · Assignment grading (Teacher) · **3 SP**
```
Route: /dashboard/curriculum/grading
- Queue view: assignments cần chấm, sorted by submission time
- Filter: by curriculum, by student, by status
- Badge: số bài chờ chấm

Grading panel (right side on click):
- Student info, submission time
- Submission content (render text/file/link)
- Download files
- Score input: X / max_score
- Feedback editor: Tiptap (rich text, có thể attach ảnh)
- Status: grade | request_resubmit
- Submit grade → UPDATE assignment_submissions
  → Notify student: "Bài tập của bạn đã được chấm"
  → In-app + email notification

Rubric display (nếu có): collapsible panel khi grading
```

**TASK-145** · Reflection lesson + Teacher response · **2 SP**
```
Route: /student/curriculum/.../lessons/[id] (type=reflection)
- Guided questions (từ lesson content)
- Text areas per question
- Auto-save draft
- Submit: mark complete, teacher notified
- If public: after submit → see other students' reflections (anonymized option)

Teacher:
- /dashboard/curriculum/reflections
- List submissions per lesson
- Read + optional comment
- Cannot grade (reflection = completion-based)
```

**TASK-146** · Curriculum completion certificate (Placeholder) · **3 SP**
```
Khi học viên hoàn thành 100% required lessons:
- Auto-detect: check lesson_progress WHERE is_required=true, all completed
- Trigger: Inngest event 'curriculum/completed'
  → In-app celebration: full-screen congrats modal với confetti
  → Email: "Chúc mừng! Bạn đã hoàn thành [tên curriculum]"
  → Teacher notification
  → Show "Hoàn thành" badge trên curriculum card

Completion certificate (basic, PDF Phase 4 full):
- Digital badge trong /student/achievements
- Share button: "Chia sẻ thành tích"
(Full certificate generation → Phase 4 for regular curriculums; YTT cert = Sprint 22)
```

**Sprint 18 Total: 24 SP** ✓

---

## Sprint 19 – YTT Cohort & Live Session Management
> Week 19 | Focus: Epic 8 – YTT cohort setup, live sessions, attendance
> **Target: 24 SP**

### Goals
- Cô quản lý cohort YTT đầy đủ
- Live sessions với Zoom auto-create
- Attendance marking + Zoom report sync
- YTT student portal

---

### Tasks

#### 🧘‍♀️ YTT Management (Epic 8)

**TASK-147** · Cohort management (Teacher) · **3 SP**
```
Route: /dashboard/ytt/cohorts/[id]
- Cohort overview: tên, start/end date, số học viên, status
- Tabs: Học viên | Live Sessions | Tài liệu | Cài đặt

Cohort overview cards:
- X học viên enrolled
- Tổng giờ trung bình: Y/200h
- Upcoming live session: [date]
- Assignments pending grading: Z

Student list trong cohort:
- Ảnh, tên, status (active/paused/dropped)
- Total hours / 200h progress bar
- Last activity
- Click → YTT student detail
```

**TASK-148** · YTT Live Session management · **5 SP**
```
Route: /dashboard/ytt/cohorts/[id]/sessions

Session list:
- Past sessions (with recording link) | Upcoming sessions
- Each: date, title, duration, category, credit_hours, attendance count

Create YTT live session form:
- Title, description
- Date, time, duration (minutes)
- Credit hours + hour_category (techniques/methodology/anatomy/philosophy/ethics/practicum)
- Is mandatory toggle
- Auto-create Zoom meeting (reuse lib từ Phase 1)
- Materials attach (PDF, links)

After session:
- Upload recording URL (YouTube unlisted hoặc Cloudflare Stream private)
- Materials finalize
- Mark session as done
```

**TASK-149** · YTT Attendance marking · **3 SP**
```
Route: /dashboard/ytt/cohorts/[id]/sessions/[sessionId]/attendance

Attendance UI:
- List YTT students: large avatar, tên
- Swipe/click: Present Full ✅ | Present Late ⚡ | Absent Excused 📋 | Absent ❌
- Late: input minutes late → auto-calculate hours_credited (deduct proportionally)
- Excused absence: note field (reason)
- Zoom auto-fill: "Import từ Zoom Participant Report"
  → Call Zoom API → match email → pre-fill attendance
  → Teacher review + confirm
- Submit → INSERT ytt_attendance
- Trigger: update ytt_hour_totals (recalculate per category)
- Locked after 72h submit (can request unlock)
```

**TASK-150** · YTT Hour tracking dashboard · **5 SP**
```
Route: /dashboard/ytt/cohorts/[id]/hours

Teacher view:
Table: học viên × categories
| Tên | Techniques | Methodology | Anatomy | Philosophy | Ethics | Practicum | TOTAL |
|-----|-----------|------------|--------|-----------|--------|----------|-------|
Color coding:
- < 50% required: red
- 50-80%: yellow
- > 80%: green
- ✅ 100%: checkmark

Filters: sort by total hours (asc/desc), filter by at-risk (<80%)
Export CSV

Student view (/student/ytt/hours):
- Radar chart (Recharts) showing hours per category
- Progress vs required (each category)
- Detailed log: per session attendance
- Self-practice hours included
- "Còn thiếu: X giờ Anatomy, Y giờ Philosophy"
```

**TASK-151** · Self-practice log (YTT Student) · **3 SP**
```
Route: /student/ytt/practice-log
- Log entry form:
  - Date (date picker, không cho ngày tương lai)
  - Duration (minutes)
  - Practice type: Asana | Pranayama | Meditation | Teaching Practice | Other
  - Notes (textarea)
  - Submit
- List: past logs với status (pending/approved/rejected)
- Total self-practice hours (pending + approved)
- Weekly target widget: "Tuần này: 45/60 phút"
- Calendar view: ngày có practice = dot marker

Teacher approval (/dashboard/ytt/practice-logs):
- Queue of pending logs
- Student name, date, type, duration, notes
- Approve ✓ | Reject ✗ (with note)
- Bulk approve
- → Update ytt_hour_totals on approval
```

**TASK-152** · YTT Student portal · **3 SP**
```
Route: /student/ytt (YTT-specific hub)

Sections:
1. Progress overview:
   - 200h progress circle (total/200)
   - Hours per category (mini bar charts)
   - Assignments status

2. Upcoming live sessions:
   - Next 3 sessions: date, title, Zoom link (nếu < 2h)
   - Recording library (past sessions)

3. Curriculum progress:
   - YTT curriculum modules + lessons progress

4. Practice log shortcut

5. Cohort mates (nếu cô cho phép): list học viên cùng cohort
   - First name only (privacy)

6. Resources:
   - Files/materials cô upload cho cohort
   - Important links
```

**TASK-153** · YTT Recording library · **2 SP**
```
Route: /student/ytt/recordings
- List past live sessions với recording available
- Filter: by category, by month
- Each recording: title, date, duration, category badge
- Click → inline video player (Cloudflare Stream signed URL hoặc YouTube embed)
- Download transcript (nếu có)
- Mark as watched → log hours nếu recording-watch counts toward hours
  (cô cấu hình: recording = 50% credit hoặc 0%)
```

**Sprint 19 Total: 24 SP** ✓

---

## Sprint 20 – YTT Assignments, Grading & Practice Teaching
> Week 20 | Focus: Epic 8 – YTT assignments, practicum, final assessment
> **Target: 22 SP**

### Goals
- YTT-specific assignments (teaching practicum, anatomy quizzes)
- Final assessment module
- Student grade book (full)
- Practice teaching tracking

---

### Tasks

**TASK-154** · YTT Grade book (Teacher) · **5 SP**
```
Route: /dashboard/ytt/cohorts/[id]/gradebook

Spreadsheet-like view:
Rows: học viên
Columns: từng assignment (từ YTT curriculum)

Cells:
- Not submitted: empty
- Submitted, ungraded: ⏳ (orange)
- Graded: score (click → open grading panel inline)
- Excused: E badge
- Late submission: score + 🕐

Bulk actions:
- "Nhắc học viên chưa nộp" (bulk notification)
- Export gradebook CSV / Excel

Summary column:
- Average score
- Completion % (assignments submitted / total)
- Pass/fail status per student (based on minimum grade policy)

Grading policy config (per cohort):
- Minimum score to graduate (e.g., 70%)
- Minimum assignment completion (e.g., 80% submitted)
- Weight per assignment type
```

**TASK-155** · Practice teaching log · **3 SP**
```
YTT students cần log giờ dạy thực hành:
- Separate from self-practice
- Log entry: date, partner/class, duration, style/focus, reflection notes
- Teacher reviews: giống self-practice approval flow
- Count toward Practicum hours

Teacher can also:
- Create "Peer teaching" assignment:
  - Pair students to teach each other
  - Submission: reflection form + optional video recording URL
  - Graded by teacher + self-evaluation score
```

**TASK-156** · YTT Final Assessment · **5 SP**
```
Final assessment = combination of:
1. Written exam (quiz engine từ Epic 7, type=quiz, big quiz)
2. Practical teaching video submission (assignment, type=file/url)
3. Anatomy & philosophy written answers (assignment, type=text)

Teacher setup:
- Mark certain lessons/assignments as "Final Assessment" (is_final_assessment=true flag)
- Final assessment section trong grade book higlighted differently
- Cannot be retaken without teacher approval

Student:
- "Final Assessment" tab dalam YTT portal
- Status: Not Started | In Progress | Submitted | Graded
- Countdown to deadline

After grading final assessment:
- If pass: trigger graduation eligibility check (TASK-157)
- If fail: teacher can allow one retake
```

**TASK-157** · Graduation eligibility check · **3 SP**
```
Inngest function triggered when:
- All hours approved (total >= 200)
- All required assignments graded (score >= minimum)
- Final assessment passed
- Self-practice hours approved (>= X hours configured)

Check runs:
- Automatically when any of above conditions change
- Manually via teacher button "Check Eligibility"

Result:
- Eligible ✅ → flag student in cohort dashboard + notify teacher
  "Học viên [Tên] đủ điều kiện tốt nghiệp!"
- Not eligible ❌ → show what's missing (list)

Teacher action: "Xác nhận tốt nghiệp" → trigger certificate flow (TASK-158)
```

**TASK-158** · Certificate generation & issuance · **3 SP**
```
Route: /dashboard/ytt/cohorts/[id]/certificates

Certificate generation:
- @react-pdf/renderer: YTTCertificateDocument.tsx
  - Design: trang ngang, elegant
  - Fields: tên học viên, ngày sinh (optional), program name "200-Hour Yoga Teacher Training",
    total hours, completion date, issued by (cô My Trầm + chữ ký ảnh), seal/stamp
  - Unique certificate number: MYTRAM-YTT-2026-001
  - QR code: link đến verify page
- Generate → upload to R2: certificates/{uuid}.pdf
- INSERT certificates record

Issuance flow:
- Teacher: click "Cấp chứng chỉ" per student
- Confirm dialog
- Generate PDF
- Send certificate email (Epic 12 template đã có)
- Student: /student/ytt/certificate → view + download
- Public verify: mytram.yoga/verify/[uuid] → show valid/invalid

Bulk issue: issue tất cả eligible students cùng lúc
```

**TASK-159** · YTT Cohort analytics · **3 SP**
```
Route: /dashboard/ytt/cohorts/[id]/analytics
- Cohort completion rate: X/Y graduated, Z in progress, W dropped
- Average hours per category (radar chart)
- Assignment average scores (bar chart per assignment)
- Attendance rate per session (line chart over time)
- Self-practice log compliance (% students logging consistently)
- "At risk" alert: students with < 60% progress past midpoint
- Export full cohort report PDF
```

**Sprint 20 Total: 22 SP** ✓

---

## Sprint 21 – Social Media Post Manager
> Week 21 | Focus: Epic 3 Advanced – Social post, video library, content calendar
> **Target: 22 SP**

### Goals
- Cô quản lý posts từ Facebook, Instagram, YouTube trong 1 nơi
- Content calendar đa kênh
- Video library
- Content repurposing (bài viết → social caption)

---

### Tasks

#### 📱 Social Media Manager (Epic 3 Advanced)

**TASK-160** · Social post aggregator (read) · **5 SP**
```
Route: /dashboard/content/social

OAuth connections (cô connect tài khoản):
- Facebook Page: Facebook Graph API (Page Access Token)
- Instagram: Instagram Basic Display API (Business Account)
- YouTube: YouTube Data API v3

After connect:
- Fetch recent posts/videos (last 50)
- Store in social_posts table: platform, external_id, url, caption, thumbnail, posted_at
- Refresh: manual "Đồng bộ" button + auto daily cron

Display: Grid view tất cả posts từ tất cả platforms
- Filter: platform (FB | IG | YT | All), date range
- Post card: platform icon, thumbnail, caption preview, date, engagement stats (likes, views)
- Click → modal: full caption, stats, "Xem trên [platform]" link
- Pin post: pin lên homepage blog sidebar (manual curation)
- Tag post: link tới platform post → platform tag system
```

**TASK-161** · Social content calendar · **3 SP**
```
Route: /dashboard/content/calendar

Calendar view (month):
- Events: published blog posts (green), scheduled posts (blue), YTT milestones (purple), past social posts (grey)
- Click day → side panel: danh sách content đó ngày
- Content idea capture: click empty day → quick note "Idea: [text]"
  → lưu content_ideas table, show as light bubble

Filter: kênh (blog | FB | IG | YT | All)
Week view: more detail, drag content ideas to reschedule
```

**TASK-162** · Video library management · **3 SP**
```
Route: /dashboard/content/videos
- Library of all videos: YouTube + Cloudflare Stream
- YouTube: synced từ TASK-160
- Cloudflare Stream: direct upload (private YTT) + public

Each video card:
- Thumbnail, title, platform, duration, date, view count (if public)
- Actions: Edit title/description, Delete from Stream, Pin to blog, Assign to lesson

Upload to Cloudflare Stream:
- Drag-drop hoặc file picker
- Progress bar % upload
- Auto-generate thumbnail
- Set: public / members_only / ytt_only
- After upload → available to use in lesson editor (TASK-136)

YouTube import:
- Paste YouTube URL → fetch metadata
- Add to library as "linked" (not stored, just reference)
```

**TASK-163** · Content repurposing shortcuts · **3 SP**
```
In post editor toolbar: "Tạo caption social"
→ Opens modal: 
  - Source: current blog post excerpt (auto)
  - Platform select: Facebook | Instagram
  - Length: Short (100 chars) | Medium (250) | Long (500)
  - Tone: Professional | Casual | Inspirational
  - CTA: "Link in bio" / "Đặt lớp ngay" / "Xem bài đầy đủ"
  - "✨ AI Generate" → Phase 4 (placeholder in Phase 3)
  - Manual write area (copy-paste ready)
  - Copy to clipboard button
  - Character counter for platform limits

In video library: "Tạo thumbnail text" (text overlay suggestion)
```

**TASK-164** · Content performance dashboard · **2 SP**
```
Route: /dashboard/content/performance
- Top 10 bài viết: views, read time avg, shares
- Blog traffic chart: daily pageviews (Plausible API)
- Top referrers: Google, Facebook, Direct, Instagram
- YouTube: views, watch time, subscriber change (YT API)
- Social engagement: FB likes/comments, IG likes/comments (from social_posts table)
- Best performing content type: article vs video vs audio (by avg engagement)
Note: Data từ Plausible + YouTube API + stored social_posts stats
```

**TASK-165** · Members-only content gate (UI) · **3 SP**
```
Implementation của membership perk từ Phase 2 TASK-099:

In blog post page (/blog/[slug]):
- Check post.visibility
- 'members_only': nếu không có active membership:
  - Show first 2 paragraphs
  - Blur effect ở cuối
  - Overlay: "Nội dung dành cho thành viên"
    - Brief benefit description
    - "Xem gói thành viên" → /pricing
    - Nếu đã login nhưng không có membership: personalized "Nâng cấp, [Tên]"
    - Nếu chưa login: "Đăng nhập hoặc đăng ký"
- 'ytt_only': tương tự nhưng check ytt_enrollment
- Server-side check (không để client bypass)

In course lesson: tương tự unlock check
```

**TASK-166** · RSS + Newsletter signup widget · **3 SP**
```
Blog RSS:
- /api/rss.xml đã có từ Phase 1, ensure working
- RSS icon trong blog listing header

Email capture widget (nhúng trong blog):
- /dashboard/email/forms → Create "Blog newsletter" form
- Widget: "Nhận bài viết mới qua email"
  - Email input, submit
  - Double opt-in flow (Resend confirmation)
  - Add to 'newsletter' segment
- Place: sau mỗi blog post (sticky) + sidebar (desktop) + footer
- Lead magnet option: "Đăng ký nhận FREE: [PDF Yoga Sequence]"
  → Upload lead magnet PDF → auto-send khi confirm email
```

**Sprint 21 Total: 22 SP** ✓

---

## Sprint 22 – Email Newsletter & Broadcast System
> Week 22 | Focus: Epic 12 full – Newsletter, campaigns, automation sequences
> **Target: 23 SP**

### Goals
- Cô gửi broadcast tới học viên từ platform
- Email newsletter campaigns
- Welcome sequence automation
- Subscriber management

---

### Tasks

#### 📧 Newsletter & Broadcast (Epic 12 Part 2)

**TASK-167** · Subscriber management · **3 SP**
```
Route: /dashboard/email/subscribers
- Danh sách: tên, email, source (registered/newsletter/ytt), status (active/unsubscribed/bounced), tags
- Filter, search, sort
- Segments tự động (Drizzle views):
  - All students (role: student/ytt_student)
  - YTT students (current + alumni)
  - Newsletter only (signed up via form, no purchase)
  - Inactive > 30 days
  - VIP (>= 2 purchases)
- Create custom segment: rule builder (AND/OR conditions)
- Manually add/remove
- Import CSV: validate emails, dedup, preview before import
- Export selected → CSV
- Bulk: unsubscribe, tag, delete
```

**TASK-168** · Broadcast composer · **5 SP**
```
Route: /dashboard/email/broadcast/new

Step 1: Recipients
- Chọn segment hoặc manual list
- Preview: "Sẽ gửi đến 124 học viên"
- Exclusions: exclude segment (e.g., exclude unsubscribed)

Step 2: Email design
- Mode A: Simple (rich text WYSIWYG)
- Mode B: Block builder (drag-drop):
  Blocks: Hero image | Heading | Text | Button | Divider | Image | Image+Text | Footer
  Brand colors auto-applied
  Mobile preview toggle
- Subject line + preheader text
- From name override (default: "Cô My Trầm")
- Send test to my email

Step 3: Schedule
- Send now | Schedule: date + time picker (timezone-aware)
- Estimated: "Email sẽ đến inbox lúc 9:00 sáng thứ 2, 30/03/2026"
- Confirm + Send

After send:
- Real-time delivery status (Resend webhook)
- Analytics: delivered, opens, clicks (TASK-169)
```

**TASK-169** · Email analytics (Broadcasts) · **2 SP**
```
Route: /dashboard/email/broadcasts (list)
Per broadcast stats card:
- Sent, Delivered (%), Opened (%), Clicked (%), Unsubscribed, Bounced
- Best time to send suggestion (based on open rate by hour)

Route: /dashboard/email/broadcasts/[id]/analytics
- Funnel: Sent → Delivered → Opened → Clicked
- Open rate over time chart (first 48h)
- Click map: which links clicked most
- Subscriber list: who opened, who clicked, who unsubscribed
- Device breakdown: desktop vs mobile
```

**TASK-170** · Welcome email sequence (Automation) · **5 SP**
```
Route: /dashboard/email/sequences

Sequence builder UI:
- Visual flow (linear, Phase 3):
  Trigger → Wait → Email → Wait → Email → ...
- Trigger: "User registered", "First purchase", "Enrolled YTT", etc.
- Wait: X days/hours
- Send email: chọn từ template library
- Condition branch (Phase 4, placeholder)

Default sequences (pre-built, teacher edits content):
Sequence 1: "Welcome – New Student" (trigger: registered)
  Day 0: Welcome email (đã có TASK-073)
  Day 2: "Lịch học tuần này" → link /schedule
  Day 5: "Cô My Trầm chia sẻ: hành trình yoga của tôi" → link blog post
  Day 7: "Bạn đã sẵn sàng đặt lớp?" → CTA + current promotions

Sequence 2: "Post-class follow-up" (trigger: class attended)
  2h after: "Cảm ơn bạn đã đến lớp hôm nay 🙏"
  Day 3: "Gợi ý bài tập tự luyện tại nhà" → link bài viết liên quan
  Day 7: "Đặt lớp tiếp theo" → link schedule

Sequence 3: "YTT Nurture" (trigger: visited /ytt page 3 times, no purchase)
  Day 1: "Bạn đang cân nhắc YTT 200h?" → FAQ blog post
  Day 4: "Gặp gỡ học viên YTT trước đây" → testimonial
  Day 8: "Cohort tiếp theo bắt đầu [date]" → urgency CTA

Analytics per sequence: enrolled, completed, open rates per step, conversions
```

**TASK-171** · Teacher broadcast (In-app + Push) · **3 SP**
```
Route: /dashboard/notifications/broadcast

In-app broadcast:
- Message title + body
- Recipient: All | Segment | Cohort | Manual list
- Send now hoặc schedule
- → INSERT notifications for all recipients
- Realtime delivery via Supabase Realtime

Push notification broadcast (Web Push):
- Requires user opt-in (already captured in push_subscriptions)
- Send via FCM to all subscribed users in recipient list
- Rate limit: max 1 push broadcast/day per user (không spam)

In-app announcement banner:
- Quick message (< 100 chars) với màu + CTA link
- Set duration: show từ ngày A đến ngày B
- Dismiss per user
- Preview how banner looks on dashboard
```

**TASK-172** · Resend webhook → Email tracking · **3 SP**
```
Route: /api/webhooks/resend
Events to track:
- email.sent → log email_logs (status=sent)
- email.delivered → update status=delivered
- email.opened → update status=opened + opened_at
- email.clicked → log clicked links
- email.bounced → update status=bounced, add to suppression list
- email.complained (spam) → immediately unsubscribe, log

Process:
- Verify Resend webhook signature
- UPDATE email_logs
- Bounced emails: flag in subscriber list, never send again
- High bounce rate alert (> 5%): notify teacher in dashboard
```

**TASK-173** · Email preference center (full) · **2 SP**
```
Route: /unsubscribe/[token] (improvement of TASK-079)
- Decode JWT → userId
- Option 1: Unsubscribe from this type only (e.g., marketing)
- Option 2: Unsubscribe from ALL marketing (keep transactional)
- Option 3: Full preference center:
  - Toggle each type: news & blog | class reminders | promotions | YTT updates
- One-click unsubscribe header compliance (RFC 8058)
- Re-subscribe option (with confirmation)
- Log all preference changes
```

**Sprint 22 Total: 23 SP** ✓

---

## Sprint 23 – Polish, Advanced Features & Phase 3 Launch
> Week 23 | Focus: Integration, search, SEO improvements, Phase 3 UAT
> **Target: 22 SP**

### Goals
- Full-text search
- Advanced SEO (schema markup)
- Phase 3 integration testing
- Content + learning flow E2E tested

---

### Tasks

#### 🔧 Polish & Advanced Features

**TASK-174** · Full-text search (Supabase FTS) · **5 SP**
```
Route: /search?q=[query]

Indexed content:
- posts: title_vi, title_en, excerpt_vi, excerpt_en, body_vi (full-text)
- lessons: title_vi, title_en, description_vi
- ytt_live_sessions: title, description
- class_types: name_vi, name_en, description_vi

Supabase FTS implementation:
- tsvector columns + GIN indexes per table
- Combined search function: search_all(query TEXT)
  → returns { type, id, title, excerpt, url, score }
  UNION across all tables, order by rank

Search UI:
- Global search bar: Cmd+K shortcut → modal
- Results: grouped by type (Bài viết | Bài học | Lớp học)
- Highlight matching terms
- Recent searches (localStorage)
- Empty state: "Không tìm thấy. Gợi ý: [related searches]"
- Mobile: full-screen search
```

**TASK-175** · Structured data (Schema.org) · **3 SP**
```
JSON-LD additions:
- Homepage: Organization schema (name, logo, sameAs: social links, contactPoint)
- Blog post: Article schema (author, datePublished, image, description)
- YTT page: Course schema (name, description, provider, courseMode, price)
- Individual class: Event schema (name, startDate, location, organizer, offers)
- FAQ pages: FAQPage schema
- Certificate: already has verify URL (supports EducationalOccupationalCredential)

Validate: Google Rich Results Test
Goal: Enable rich snippets in Google Search
```

**TASK-176** · Student mobile experience audit · **2 SP**
```
Full audit on iOS Safari + Android Chrome:
- Student learning portal on mobile: lesson viewing, quiz, assignment submit
- YTT hours dashboard on mobile: radar chart responsive
- Video player on mobile: portrait + landscape
- PDF viewer fallback on mobile (native browser)
- File upload from mobile (camera, files app)
- Audio player on mobile background play

Fix all mobile-specific bugs found
Test: iPhone 15 (iOS 17), Samsung S24 (Android 14)
```

**TASK-177** · Curriculum template library · **2 SP**
```
Route: /dashboard/curriculum/templates
- Cô lưu curriculum làm template (toggle is_template)
- Template gallery: tên, description, số modules, số lessons, preview
- "Use this template" → duplicate curriculum, assign to student
- Future: public template marketplace (Phase 5 idea)

Pre-built templates Phase 3:
- "Giáo án 1-1 Yoga Phục Hồi – 8 tuần" (demo)
- "Giáo án Yoga Cân Bằng – Beginner 4 tuần" (demo)
- Cô chỉnh sửa nội dung trước khi dùng
```

**TASK-178** · Offline support (PWA cache) · **2 SP**
```
Service Worker enhancements:
- Cache: homepage, blog listing, /student/dashboard
- Cache lesson content (text/article) when opened online
- Offline lesson reading: "Bạn đang offline. Nội dung đã tải sẵn được hiển thị."
- Offline video: không cache (too large), show message
- Background sync: lesson progress updates khi offline → sync khi online
- Add to homescreen prompt: show sau 3 visits + không đã dismiss
```

**TASK-179** · E2E testing – Learning flow · **3 SP**
```
Playwright tests (critical paths):
□ Teacher: tạo curriculum → add module → add lesson (video + quiz) → assign to student
□ Student: nhận assignment → xem video → làm quiz → pass → lesson complete
□ Student: submit assignment → Teacher grade → Student xem grade + feedback
□ YTT: mark attendance → hours updated → self-practice log → approved → hours updated
□ YTT: complete all requirements → graduation check → certificate issued → verify URL
□ Broadcast email: compose → send → Resend webhook → email_logs updated
□ Newsletter signup → double opt-in confirm → in subscriber list
Fix all failures
```

**TASK-180** · Performance optimization Phase 3 · **2 SP**
```
New pages added in Phase 3:
- Curriculum builder: dnd-kit bundle size check (code-split)
- Video player: lazy load YouTube IFrame API + Cloudflare Stream SDK
- Quiz engine: no SSR needed (fully client) → dynamic import
- Charts (Recharts): dynamic import
- react-pdf: dynamic import (large bundle)

Database:
- ytt_hour_totals: ensure it's updated via trigger, not recalculated on read
- lesson_progress: batch update (not one write per second while watching)
- Add missing indexes after Phase 3 queries analyzed

Supabase:
- Connection pooling: switch to Supabase pooler for all serverless functions
```

**TASK-181** · Phase 3 launch checklist · **3 SP**
```
□ All curriculum builder features tested by cô My Trầm
□ YTT cohort: full test với 2-3 test students
□ Certificate generation: test PDF looks correct + verify URL works
□ Email sequences: all triggered correctly in staging
□ Social media OAuth: Facebook Page + Instagram + YouTube connected
□ Broadcast email: test send to 10 real emails
□ Search: test 20 queries across content types
□ Mobile: tested on 3 devices

Data migration (if applicable):
□ Import existing học viên data (if cô has Excel/CSV from before)
□ Import past bookings (if manual records exist)
□ Seed curriculum templates

Announce to existing học viên:
□ "Portal học tập đã ra mắt!"
□ YTT students: "YTT portal đầy đủ rồi – theo dõi tiến độ của bạn tại đây"

🚀 Phase 3 production deploy
```

**Sprint 23 Total: 22 SP** ✓

---

## Sprint Summary – Phase 3

| Sprint | Focus | Tasks | SP | Cumulative (P1+P2+P3) |
|--------|-------|-------|-----|----------------------|
| Sprint 16 | Student Portal Foundation | 7 | 23 | 363 |
| Sprint 17 | Curriculum Builder Core | 7 | 25 | 388 |
| Sprint 18 | Lesson Viewer + Quiz/Assignment | 7 | 24 | 412 |
| Sprint 19 | YTT Cohort + Live Sessions | 7 | 24 | 436 |
| Sprint 20 | YTT Grading + Certificates | 6 | 22 | 458 |
| Sprint 21 | Social Media Manager | 7 | 22 | 480 |
| Sprint 22 | Newsletter + Broadcast | 7 | 23 | 503 |
| Sprint 23 | Polish + Launch | 8 | 22 | 525 |
| **Total P3** | | **56 tasks** | **185 SP** | |

---

## Dependency Map – Phase 3

```
Sprint 16 (Student Portal)
    ├── Requires: Phase 1 Auth ✅, Phase 2 Membership ✅
    └── Enables: Sprint 17 (student sees curriculum)

Sprint 17 (Curriculum Builder)
    ├── Requires: Sprint 16 (student portal)
    └── Enables: Sprint 18 (lessons to view), Sprint 19 (YTT curriculum)

Sprint 18 (Lesson Viewer + Quiz)
    ├── Requires: Sprint 17 (lessons exist)
    └── Enables: Sprint 20 (YTT assignments use same engine)

Sprint 19 (YTT Cohort)
    ├── Requires: Phase 2 YTT enrollment ✅, Sprint 17 (YTT curriculum)
    └── Enables: Sprint 20 (hours