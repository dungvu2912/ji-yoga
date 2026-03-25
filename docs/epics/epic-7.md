```markdown
# Epic 7 – Curriculum Builder (Giáo án)
> Platform: My Trầm Yoga | Phase: 3
> Last updated: 2026-03-25

---

## Mục tiêu Epic

Xây dựng công cụ để cô My Trầm thiết kế và giao giáo án cá nhân hoá cho từng học viên hoặc nhóm học viên – bao gồm: tạo chương trình học nhiều module, gắn nội dung đa dạng (video, PDF, bài đọc, bài tập), đặt điều kiện unlock, giao bài và theo dõi tiến độ. Đây là tính năng tạo khác biệt lớn nhất so với các platform yoga thông thường.

---

## Định nghĩa chung

- **Curriculum types**:
  - `personal_plan` – giáo án riêng cho 1 học viên
  - `group_plan` – giáo án chung cho 1 nhóm học viên
  - `template` – giáo án mẫu để tái sử dụng (cô tạo 1 lần, clone cho nhiều người)
- **Lesson types**: `video` | `article` | `pdf` | `audio` | `external_link` | `assignment` | `reflection`
- **Unlock conditions**: `immediate` | `after_date` | `after_previous_lesson` | `after_previous_module` | `manual_by_teacher`
- **Completion**: Học viên tự mark hoàn thành hoặc hệ thống tự mark khi xem đủ (video >80%)
- **Privacy**: Giáo án cá nhân chỉ học viên đó thấy; giáo án nhóm thì cả nhóm thấy

---

## F7.1 – Tạo và quản lý Curriculum (Teacher)

### User Stories

**US-7.1.1** – Tạo curriculum mới
> *Là cô My Trầm, tôi muốn tạo một chương trình học mới để giao cho học viên.*

**Acceptance Criteria:**
- [ ] Nút "Tạo giáo án mới" trong Teacher Dashboard > Curriculum
- [ ] Form: tên giáo án, mô tả ngắn, loại (personal / group / template), ảnh cover (optional)
- [ ] Chọn ngôn ngữ nội dung: VI | EN | Cả hai
- [ ] Curriculum được tạo ở trạng thái `draft` cho đến khi giao cho học viên
- [ ] Sau khi tạo → redirect vào Curriculum Editor

**US-7.1.2** – Curriculum Editor: tạo cấu trúc module
> *Tôi muốn chia giáo án thành các module theo chủ đề hoặc tuần học.*

**Acceptance Criteria:**
- [ ] Giao diện drag-and-drop: cột trái là danh sách module, cột phải là bài học trong module
- [ ] Thêm module mới: click "+ Thêm module", đặt tên (VI + EN), mô tả ngắn
- [ ] Kéo thả đổi thứ tự module
- [ ] Duplicate module (clone cả bài học bên trong)
- [ ] Xoá module: cảnh báo nếu có bài học bên trong
- [ ] Số module không giới hạn

**US-7.1.3** – Thêm bài học vào module
> *Tôi muốn thêm các bài học khác nhau vào từng module.*

**Acceptance Criteria:**
- [ ] Click "+ Thêm bài học" trong module → chọn loại bài
- [ ] Mỗi bài học có: tiêu đề (VI + EN), mô tả ngắn, loại content, estimated duration
- [ ] Kéo thả đổi thứ tự bài học trong module
- [ ] Kéo bài từ module này sang module khác
- [ ] Duplicate bài học
- [ ] Xoá bài học (confirm dialog)

**US-7.1.4** – Thiết lập điều kiện unlock cho module và bài học
> *Tôi muốn học viên chỉ được xem bài tiếp theo sau khi hoàn thành bài trước.*

**Acceptance Criteria:**
- [ ] Mỗi module/bài có dropdown "Điều kiện mở":
  - Mở ngay (default)
  - Sau ngày cụ thể (date picker)
  - Sau khi hoàn thành bài/module trước
  - Mở thủ công (cô bấm mở cho từng học viên)
- [ ] Preview: timeline unlock trực quan (học viên sẽ thấy gì khi nào)
- [ ] Bài locked hiện với icon 🔒 và lý do chưa mở được

**US-7.1.5** – Xem trước giáo án (Preview as Student)
> *Trước khi giao, tôi muốn xem giáo án trông như thế nào từ góc nhìn học viên.*

**Acceptance Criteria:**
- [ ] Nút "Preview as Student" trong Curriculum Editor
- [ ] Hiện đúng giao diện student portal với nội dung giáo án này
- [ ] Badge "Preview Mode" để phân biệt với thật
- [ ] Không lưu completion hay progress trong preview mode

**US-7.1.6** – Duplicate và tạo template từ giáo án
> *Tôi đã tạo giáo án cho một học viên, muốn dùng lại cấu trúc đó cho học viên khác.*

**Acceptance Criteria:**
- [ ] Nút "Lưu thành Template" trên curriculum
- [ ] Template hiện trong thư viện template của cô
- [ ] Khi tạo mới: option "Tạo từ template" → chọn template → clone toàn bộ cấu trúc
- [ ] Clone không copy học viên được giao, chỉ copy cấu trúc và nội dung

---

## F7.2 – Nội dung bài học (Lesson Content)

### User Stories

**US-7.2.1** – Bài học dạng Video
> *Tôi muốn gắn video YouTube (unlisted) hoặc video private vào bài học.*

**Acceptance Criteria:**
- [ ] Option 1: Dán link YouTube → auto-fetch title, thumbnail, duration
- [ ] Option 2: Upload video lên Cloudflare Stream (cho video private YTT)
- [ ] Video player trong student portal: controls chuẩn, quality selector, fullscreen
- [ ] Auto-track: nếu học viên xem > 80% → tự mark "Đã xem"
- [ ] Ghi nhận watch timestamp để resume từ chỗ dừng

**US-7.2.2** – Bài học dạng PDF/Tài liệu
> *Tôi muốn đính kèm file PDF giáo án, bài đọc hoặc worksheet vào bài học.*

**Acceptance Criteria:**
- [ ] Upload PDF (max 20MB) lên Supabase Storage / R2
- [ ] PDF viewer inline (không cần tải về mới đọc được)
- [ ] Nút tải về PDF
- [ ] Học viên tự mark "Đã đọc" sau khi xem

**US-7.2.3** – Bài học dạng Rich Text (Bài viết)
> *Tôi muốn viết hướng dẫn, lý thuyết hoặc chuỗi asana trực tiếp trong bài học.*

**Acceptance Criteria:**
- [ ] Rich text editor (Tiptap): heading, paragraph, bold, italic, list, image inline, table, blockquote
- [ ] Bilingual: tab "Tiếng Việt" và "English" để viết 2 bản
- [ ] Nếu chỉ có 1 bản: hiện bản đó dù học viên chọn ngôn ngữ nào
- [ ] Auto-save khi gõ

**US-7.2.4** – Bài học dạng Audio (Meditation / Breathing)
> *Tôi muốn thêm file audio hướng dẫn thiền hoặc pranayama vào giáo án.*

**Acceptance Criteria:**
- [ ] Upload file mp3/m4a/wav (max 50MB)
- [ ] Audio player đẹp trong portal: play/pause, seek bar, speed (0.75x, 1x, 1.25x, 1.5x), volume
- [ ] Hiện thumbnail / artwork cover cho audio
- [ ] Auto-mark hoàn thành khi nghe > 85%

**US-7.2.5** – Bài học dạng Reflection (Nhật ký suy ngẫm)
> *Tôi muốn học viên viết cảm nhận sau khi học xong một bài.*

**Acceptance Criteria:**
- [ ] Loại bài đặc biệt: cô đặt câu hỏi gợi ý, học viên viết câu trả lời
- [ ] Cô viết 1–3 câu hỏi (VI + EN) trong lúc tạo bài
- [ ] Học viên thấy câu hỏi → text area để trả lời → submit
- [ ] Cô thấy câu trả lời trong trang theo dõi tiến độ học viên
- [ ] Bài Reflection mark hoàn thành khi học viên submit (dù ngắn)

**US-7.2.6** – Bài học dạng Link ngoài
> *Tôi muốn link học viên sang một tài liệu ngoài (bài báo, nghiên cứu, video khác).*

**Acceptance Criteria:**
- [ ] Nhập URL → auto-fetch Open Graph preview (title, image, description)
- [ ] Hiện preview card trong bài học, nút "Mở link" → tab mới
- [ ] Học viên tự mark "Đã xem" sau khi click link

---

## F7.3 – Giao giáo án cho học viên

### User Stories

**US-7.3.1** – Giao giáo án cho 1 học viên cụ thể
> *Tôi muốn giao giáo án cá nhân cho một học viên.*

**Acceptance Criteria:**
- [ ] Trong Curriculum Editor: nút "Giao giáo án"
- [ ] Search và chọn học viên từ danh sách
- [ ] Chọn ngày bắt đầu (mặc định: hôm nay)
- [ ] Optional: ngày kết thúc (deadline hoàn thành)
- [ ] Confirm → học viên nhận email thông báo có giáo án mới
- [ ] Giáo án hiện ngay trong Student Portal của học viên

**US-7.3.2** – Giao giáo án cho nhóm học viên
> *Tôi muốn giao cùng một giáo án cho cả nhóm lớp (ví dụ: nhóm yoga phục hồi sáng thứ 3).*

**Acceptance Criteria:**
- [ ] Chọn nhiều học viên cùng lúc (multi-select checkbox)
- [ ] Hoặc chọn theo nhóm lớp (giao giáo án cho tất cả học viên của lớp X)
- [ ] Mỗi học viên trong nhóm nhận giáo án riêng, progress track riêng
- [ ] 1 email thông báo duy nhất gửi tới mỗi người

**US-7.3.3** – Thiết lập ngày bắt đầu và deadline
> *Tôi muốn giáo án tự động mở cho học viên từ ngày khai giảng, không cần tôi thao tác thủ công.*

**Acceptance Criteria:**
- [ ] Khi giao: chọn "Ngày bắt đầu" → giáo án locked cho đến ngày đó, sau đó tự mở
- [ ] Optional: "Ngày kết thúc" → sau ngày này học viên vẫn xem được nhưng có badge "Đã hết hạn"
- [ ] Cảnh báo teacher nếu học viên chưa bắt đầu sau 7 ngày từ ngày giao

**US-7.3.4** – Thu hồi hoặc tạm dừng giáo án
> *Học viên nghỉ dài hạn, tôi muốn tạm dừng giáo án của họ.*

**Acceptance Criteria:**
- [ ] Trong danh sách học viên được giao: nút "Tạm dừng" và "Thu hồi"
- [ ] Tạm dừng: giáo án vẫn hiện trong portal học viên nhưng locked toàn bộ, có badge "Tạm dừng"
- [ ] Thu hồi: giáo án ẩn khỏi portal học viên hoàn toàn
- [ ] Kích hoạt lại: mở từ dashboard, progress được giữ nguyên

---

## F7.4 – Theo dõi tiến độ học viên (Teacher View)

### User Stories

**US-7.4.1** – Bảng tổng quan tiến độ tất cả học viên
> *Tôi muốn xem một bảng: ai đang học đến đâu trong giáo án được giao.*

**Acceptance Criteria:**
- [ ] Trong Teacher Dashboard > Curriculum > [Tên giáo án] > tab "Học viên"
- [ ] Bảng: ảnh, tên học viên, % hoàn thành, bài học cuối cùng đã xem, ngày hoạt động cuối, trạng thái (đúng tiến độ / chậm / hoàn thành)
- [ ] Sort theo % hoàn thành hoặc ngày hoạt động
- [ ] Highlight đỏ học viên không hoạt động > 7 ngày

**US-7.4.2** – Xem chi tiết tiến độ từng học viên
> *Tôi muốn drill down vào 1 học viên để xem họ đã làm xong bài nào, bài nào chưa.*

**Acceptance Criteria:**
- [ ] Click vào học viên → trang chi tiết progress
- [ ] Danh sách tất cả module và bài học với trạng thái: ✅ Hoàn thành | 🔄 Đang xem | ⬜ Chưa bắt đầu | 🔒 Chưa mở
- [ ] Với bài Reflection: hiện nội dung học viên đã viết
- [ ] Timestamp hoàn thành từng bài
- [ ] Video: đã xem bao nhiêu % (nếu track được)

**US-7.4.3** – Ghi chú phản hồi cho học viên theo từng bài
> *Tôi muốn để lại nhận xét cho học viên trên một bài học cụ thể.*

**Acceptance Criteria:**
- [ ] Trong trang chi tiết progress: click vào bài học → text area "Phản hồi từ cô"
- [ ] Nhập feedback → save → học viên thấy feedback khi mở bài đó trong portal
- [ ] Badge "Cô đã nhận xét" trên bài học trong student portal
- [ ] Học viên nhận email/notification: "Cô My Trầm đã để lại phản hồi cho bài [Tên bài]"

**US-7.4.4** – Mở thủ công bài/module bị locked
> *Học viên tiến bộ nhanh hoặc có trường hợp đặc biệt, tôi muốn mở bài trước điều kiện unlock.*

**Acceptance Criteria:**
- [ ] Trong trang chi tiết progress: nút "Mở khoá" bên cạnh bài/module đang locked
- [ ] Confirm dialog: "Mở bài [X] cho [Tên học viên]?"
- [ ] Sau khi mở: học viên thấy bài ngay, không cần refresh
- [ ] Ghi log: "Cô My Trầm đã mở khoá bài X lúc HH:mm DD/MM"

**US-7.4.5** – Cảnh báo học viên chậm tiến độ
> *Tôi muốn được nhắc khi có học viên không học trong nhiều ngày.*

**Acceptance Criteria:**
- [ ] Hệ thống tự phát hiện: học viên không hoàn thành bài mới trong N ngày (cô thiết lập, mặc định 7 ngày)
- [ ] Badge cảnh báo 🟡 trong danh sách học viên
- [ ] Daily digest email cho cô: danh sách học viên chậm tiến độ hôm nay
- [ ] Nút "Gửi nhắc học viên": gửi email động viên cá nhân hoá tới học viên đó

---

## F7.5 – Thư viện Template Giáo án

### User Stories

**US-7.5.1** – Quản lý thư viện template
> *Tôi muốn lưu các giáo án hay dùng thành template để dùng lại nhanh.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/curriculum/templates`
- [ ] Danh sách template: tên, số module, số bài học, lần tạo, lần dùng gần nhất
- [ ] Preview template (xem cấu trúc không cần clone)
- [ ] Sửa template: thay đổi áp dụng cho lần clone mới (không ảnh hưởng giáo án đã giao)
- [ ] Xoá template (confirm dialog)

**US-7.5.2** – Chia sẻ template giữa các loại lớp
> *Tôi có giáo án mẫu cho lớp phục hồi vai, muốn dùng cho nhiều nhóm học viên.*

**Acceptance Criteria:**
- [ ] Tag template theo loại lớp / mục tiêu (Phục hồi / Cân bằng / Linh hoạt / Sức mạnh lõi)
- [ ] Filter template theo tag khi tạo giáo án mới
- [ ] Clone template → tùy chỉnh nội dung cho từng học viên/nhóm

---

## F7.6 – Nhóm học viên (Group Management)

### User Stories

**US-7.6.1** – Tạo và quản lý nhóm học viên
> *Tôi muốn gom học viên cùng lớp thành nhóm để giao giáo án cho cả nhóm một lần.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/groups`
- [ ] Tạo nhóm: tên nhóm, mô tả, thêm học viên (multi-select)
- [ ] Ví dụ: "Nhóm Yoga Phục Hồi – Sáng T3T5", "Cohort YTT 200h Tháng 4/2026"
- [ ] Thêm/xoá thành viên khỏi nhóm sau khi tạo
- [ ] 1 học viên có thể thuộc nhiều nhóm

**US-7.6.2** – Giao giáo án theo nhóm
> *Tôi muốn giao 1 giáo án cho cả nhóm chỉ 1 thao tác.*

**Acceptance Criteria:**
- [ ] Khi giao giáo án: option "Giao cho nhóm" → chọn nhóm
- [ ] Hệ thống tự tạo bản giáo án riêng cho từng thành viên trong nhóm
- [ ] Progress của từng người track riêng, độc lập nhau
- [ ] Thêm thành viên mới vào nhóm sau: cô chọn có tự giao giáo án nhóm hay không

---

## F7.7 – Sequence Builder (Chuỗi Asana)

### User Stories

**US-7.7.1** – Tạo chuỗi asana trong bài học
> *Tôi muốn thiết kế một chuỗi bài tập yoga trong bài học với tên tư thế, thời gian giữ và ghi chú.*

**Acceptance Criteria:**
- [ ] Loại bài học mới: `sequence`
- [ ] Builder: thêm từng tư thế (asana) vào danh sách
- [ ] Mỗi asana: tên (VI + EN), thời gian giữ (giây/nhịp thở), bên trái/phải (nếu cần), ghi chú cho học viên, ảnh tư thế (upload hoặc từ thư viện)
- [ ] Kéo thả đổi thứ tự tư thế
- [ ] Tổng thời gian ước tính tự tính dựa vào thời gian từng tư thế
- [ ] Học viên xem dưới dạng card list đẹp, có thể check từng tư thế khi tập

**US-7.7.2** – Thư viện asana
> *Tôi muốn có thư viện tư thế yoga để chèn nhanh vào sequence mà không cần gõ lại.*

**Acceptance Criteria:**
- [ ] Thư viện asana riêng: cô thêm tư thế (tên VI, tên EN, tên Sanskrit, ảnh, mô tả)
- [ ] Khi tạo sequence: search asana từ thư viện để chèn nhanh
- [ ] Tư thế trong thư viện có thể dùng lại nhiều lần trong nhiều sequence
- [ ] Cô tự mở rộng thư viện theo thời gian

---

## Definition of Done – Epic 7

- [ ] Tạo curriculum với module và bài học đa dạng loại ✓
- [ ] Drag-and-drop sắp xếp module và bài học ✓
- [ ] Unlock conditions hoạt động đúng (date, sequential, manual) ✓
- [ ] Giao giáo án cho 1 người và nhóm, học viên thấy ngay trong portal ✓
- [ ] Video tracking (>80% → auto-complete), PDF và audio tracking ✓
- [ ] Reflection: học viên submit → cô thấy ✓
- [ ] Teacher xem bảng tiến độ tất cả học viên ✓
- [ ] Teacher feedback trên từng bài, học viên nhận notification ✓
- [ ] Cảnh báo học viên chậm tiến độ ✓
- [ ] Template: lưu, clone, tái sử dụng ✓
- [ ] Sequence builder với thư viện asana ✓
- [ ] Bilingual content trong mỗi bài học ✓

---
*Epic tiếp theo: Epic 8 – YTT 200h Program*
```

***

**Epic 7 xong!** Gồm **7 Feature, 31 User Stories** – đây là Epic phức tạp nhất Phase 3:

| Feature | # US |
|---------|------|
| F7.1 Curriculum Editor (tạo, module, unlock, preview, template) | 6 |
| F7.2 Nội dung bài học (video, PDF, rich text, audio, reflection, link) | 6 |
| F7.3 Giao giáo án (cá nhân, nhóm, ngày bắt đầu, thu hồi) | 4 |
| F7.4 Theo dõi tiến độ (bảng, chi tiết, feedback, unlock thủ công, cảnh báo) | 5 |
| F7.5 Thư viện Template | 2 |
| F7.6 Group Management | 2 |
| F7.7 Sequence Builder + thư viện Asana | 2 |
