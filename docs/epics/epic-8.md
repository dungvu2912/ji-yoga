```markdown
# Epic 8 – YTT 200h Teacher Training Program
> Platform: My Trầm Yoga | Phase: 3–4
> Last updated: 2026-03-25

---

## Mục tiêu Epic

Xây dựng hệ thống quản lý chương trình đào tạo giáo viên yoga 200 giờ (Yoga Teacher Training – YTT) – bao gồm: quản lý cohort, curriculum 200h chuyên biệt, live session, bài kiểm tra, assignment nộp bài, chấm điểm, theo dõi giờ tích luỹ, và cấp chứng chỉ hoàn thành. Đây là sản phẩm cao cấp nhất của platform, yêu cầu trải nghiệm học tập có cấu trúc, nghiêm túc và chuyên nghiệp ở tầm quốc tế.

---

## Định nghĩa chung

- **Role access**: `ytt_student` (được cấp sau thanh toán YTT, Epic 5) + `teacher`
- **Program structure**: 200h chia thành modules → units → lessons + live sessions
- **Hour tracking**: Hệ thống track từng giờ: self-study (online), live session (Zoom), practice teaching
- **Cohort**: Mỗi khoá học là một `cohort` có ngày bắt đầu, ngày kết thúc, danh sách học viên
- **Assessment**: Quiz tự động chấm + Assignment nộp bài (cô chấm thủ công)
- **Certificate**: Tự động sinh PDF certificate sau khi đủ điều kiện
- **Language**: Toàn bộ chương trình có bản VI và EN; học viên quốc tế (Singapore, Mỹ) dùng EN

---

## F8.1 – Quản lý Cohort (Teacher)

### User Stories

**US-8.1.1** – Tạo cohort mới
> *Là cô My Trầm, tôi muốn tạo một khoá YTT 200h mới với thông tin đầy đủ.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/ytt/cohorts/new`
- [ ] Form: tên cohort (ví dụ: "YTT 200h – Khoá Tháng 4/2026"), ngày bắt đầu, ngày kết thúc (dự kiến), số học viên tối đa, mô tả ngắn, timezone chính của khoá
- [ ] Chọn curriculum template sẽ dùng cho cohort này (từ Epic 7)
- [ ] Trạng thái: `draft` | `open_enrollment` | `in_progress` | `completed`
- [ ] Cohort được tạo → xuất hiện trong trang YTT landing (Epic 1) nếu status `open_enrollment`

**US-8.1.2** – Quản lý học viên trong cohort
> *Tôi muốn xem và quản lý danh sách học viên của từng khoá.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/ytt/cohorts/[id]/students`
- [ ] Bảng: ảnh, tên, email, quốc gia/timezone, ngày gia nhập, % hoàn thành, trạng thái (active / pause / dropped)
- [ ] Thêm học viên thủ công (search email → add) ngoài flow tự động từ payment
- [ ] Remove học viên: soft-remove, dữ liệu học tập được giữ lại
- [ ] Export danh sách CSV

**US-8.1.3** – Dashboard tổng quan cohort
> *Tôi muốn thấy tiến độ tổng thể của cả khoá: ai đang ở đâu, giờ tích luỹ thế nào.*

**Acceptance Criteria:**
- [ ] Cards: Tổng học viên | Đang active | Trung bình % hoàn thành | Live sessions đã tổ chức
- [ ] Bảng xếp hạng tiến độ: top 5 học viên tích cực nhất
- [ ] Cảnh báo: học viên chưa login > 10 ngày, học viên sắp hết hạn nộp assignment
- [ ] Timeline cohort: đã qua bao nhiêu tuần, còn bao nhiêu tuần

**US-8.1.4** – Giao tiếp với cả cohort
> *Tôi muốn gửi thông báo hoặc email đến toàn bộ học viên của một khoá.*

**Acceptance Criteria:**
- [ ] Nút "Thông báo tới cả khoá" trong dashboard cohort
- [ ] Soạn thảo: tiêu đề + nội dung rich text (VI hoặc EN hoặc cả hai)
- [ ] Preview trước khi gửi
- [ ] Gửi qua: in-app notification + email
- [ ] Lịch sử thông báo đã gửi

---

## F8.2 – Curriculum YTT 200h

### User Stories

**US-8.2.1** – Cấu trúc chương trình 200h
> *Tôi muốn thiết kế toàn bộ cấu trúc 200 giờ theo chuẩn Yoga Alliance.*

**Acceptance Criteria:**
- [ ] Dùng lại Curriculum Builder (Epic 7) với tính năng bổ sung cho YTT
- [ ] Thêm trường "Giờ tín chỉ" cho mỗi bài học / module (số giờ được tính vào tổng 200h)
- [ ] Phân loại giờ theo chuẩn Yoga Alliance: Techniques/Training/Practice | Teaching Methodology | Anatomy | Yoga Philosophy | Ethics | Practicum
- [ ] Dashboard tổng giờ theo từng category (cô thiết lập, hệ thống tự cộng)
- [ ] Cảnh báo nếu phân bổ giờ không đạt chuẩn tối thiểu từng category

**US-8.2.2** – Module chuyên biệt YTT
> *Tôi muốn có các module đặc thù cho chương trình đào tạo giáo viên.*

**Acceptance Criteria:**
- [ ] Module types bổ sung cho YTT:
  - `live_session_module` – buổi học trực tuyến bắt buộc (Zoom)
  - `practice_teaching` – thực hành dạy (học viên dạy lại, cô quan sát)
  - `self_practice_log` – nhật ký tự tập (học viên ghi giờ tự tập)
  - `anatomy_study` – giải phẫu học
  - `philosophy_reading` – đọc triết học yoga
- [ ] Mỗi module type có icon riêng để phân biệt trực quan
- [ ] Học viên thấy loại module ngay từ danh sách curriculum

**US-8.2.3** – Lộ trình học tập theo tuần
> *Tôi muốn chia chương trình thành lộ trình tuần để học viên biết tuần này cần làm gì.*

**Acceptance Criteria:**
- [ ] Curriculum YTT có thêm view "Theo tuần" bên cạnh view "Theo module"
- [ ] Cô kéo thả bài học vào từng tuần (Week 1, Week 2 ... Week N)
- [ ] Học viên thấy "Tuần hiện tại" được highlight, checklist công việc tuần này
- [ ] Thanh tiến độ theo tuần: "Tuần 5/16 – Hoàn thành 60% nội dung tuần này"

---

## F8.3 – Live Session (Buổi học Zoom YTT)

### User Stories

**US-8.3.1** – Lên lịch live session YTT
> *Tôi muốn tạo buổi học Zoom cho cả cohort với đầy đủ thông tin.*

**Acceptance Criteria:**
- [ ] Tạo từ Dashboard Cohort > Live Sessions > "+ Thêm buổi"
- [ ] Form: tiêu đề, ngày giờ, thời lượng, số giờ tín chỉ, category giờ (Techniques / Methodology / etc.), mô tả, tài liệu cần chuẩn bị trước
- [ ] Zoom meeting tự tạo qua API (như Epic 4)
- [ ] Thông báo tự động gửi tới cả cohort ngay khi tạo
- [ ] Live session xuất hiện trong lịch học YTT của học viên

**US-8.3.2** – Điểm danh live session
> *Sau buổi học Zoom, tôi muốn điểm danh để tính giờ tín chỉ cho học viên.*

**Acceptance Criteria:**
- [ ] Trong trang chi tiết live session: bảng điểm danh sau buổi
- [ ] Mark từng học viên: Có mặt (full) | Có mặt (muộn) | Vắng có phép | Vắng không phép
- [ ] "Có mặt muộn > 15 phút" → tính 50% giờ tín chỉ (cô cấu hình)
- [ ] Vắng → 0 giờ tín chỉ cho buổi đó
- [ ] Tổng giờ live session tự động cập nhật vào hồ sơ từng học viên
- [ ] Học viên nhận email xác nhận giờ tín chỉ sau mỗi buổi

**US-8.3.3** – Tài liệu và ghi chú sau live session
> *Sau buổi học Zoom, tôi muốn đăng tài liệu và recording để học viên xem lại.*

**Acceptance Criteria:**
- [ ] Upload recording (link Zoom cloud recording hoặc upload file)
- [ ] Đăng tài liệu buổi học: PDF, slide
- [ ] Ghi chú tổng kết buổi (rich text): điểm chính, homework
- [ ] Tất cả tài liệu xuất hiện trong trang live session của học viên
- [ ] Notification: "Recording buổi [X] đã có. Xem ngay →"

**US-8.3.4** – Học viên xem recording và tài liệu live session
> *Tôi không tham dự được buổi live, muốn xem lại recording.*

**Acceptance Criteria:**
- [ ] Trong Student YTT Portal > Live Sessions: list tất cả buổi (sắp tới + đã qua)
- [ ] Buổi đã qua: trạng thái điểm danh của mình, link recording (nếu có), tài liệu
- [ ] Vắng mặt → xem recording → mark "Đã xem recording" → được tính giờ bù (cô cấu hình: có cho phép bù giờ không)
- [ ] Countdown đến live session tiếp theo

---

## F8.4 – Assessment: Quiz

### User Stories

**US-8.4.1** – Tạo quiz cho bài học / module
> *Tôi muốn tạo bài kiểm tra ngắn sau mỗi module để đảm bảo học viên nắm được kiến thức.*

**Acceptance Criteria:**
- [ ] Loại bài học mới: `quiz`
- [ ] Quiz builder:
  - Thêm câu hỏi: multiple choice, true/false, short answer (tự điền)
  - Mỗi câu: điểm số, giải thích đáp án đúng (hiện sau khi làm xong)
  - Thứ tự câu hỏi: cố định hoặc random
- [ ] Cài đặt quiz: số lần được làm lại (1 lần / unlimited), thời gian làm bài (optional), điểm đạt tối thiểu để pass
- [ ] Bilingual: câu hỏi và đáp án có VI + EN

**US-8.4.2** – Học viên làm quiz
> *Tôi muốn làm bài kiểm tra và biết kết quả ngay.*

**Acceptance Criteria:**
- [ ] Giao diện quiz sạch, 1 câu / trang hoặc toàn bộ trang (cô cấu hình)
- [ ] Progress bar: "Câu 3/10"
- [ ] Submit → kết quả ngay: điểm số, % đúng, câu sai + giải thích
- [ ] Pass: badge "✅ Đạt – X/10 điểm" + mở bài học tiếp theo
- [ ] Fail: badge "❌ Chưa đạt – Thử lại" (nếu còn lần làm) hoặc "Liên hệ cô để được hỗ trợ"
- [ ] Lưu lịch sử tất cả lần làm quiz

**US-8.4.3** – Cô xem kết quả quiz của học viên
> *Tôi muốn xem ai đã làm quiz, điểm bao nhiêu, câu nào nhiều người sai.*

**Acceptance Criteria:**
- [ ] Teacher Dashboard > Quiz analytics:
  - Bảng kết quả: tên học viên, điểm, số lần làm, lần làm gần nhất
  - Câu hỏi nào có tỉ lệ sai cao nhất (> 50%) → highlight để cô biết cần giảng lại
  - Điểm trung bình cả cohort cho quiz đó
- [ ] Export kết quả quiz CSV

---

## F8.5 – Assessment: Assignment (Bài tập nộp)

### User Stories

**US-8.5.1** – Tạo assignment
> *Tôi muốn giao bài tập cho học viên nộp: viết essay, soạn giáo án, hoặc upload video thực hành.*

**Acceptance Criteria:**
- [ ] Loại bài học mới: `assignment`
- [ ] Assignment builder: tiêu đề, mô tả yêu cầu (rich text), loại nộp bài (text / file upload / video URL), deadline, điểm tối đa, rubric chấm điểm (optional)
- [ ] Hướng dẫn chi tiết: rich text + file đính kèm ví dụ (sample assignment)
- [ ] Bilingual: yêu cầu bài có VI + EN

**US-8.5.2** – Học viên nộp assignment
> *Tôi muốn nộp bài tập đúng hạn từ trong Student Portal.*

**Acceptance Criteria:**
- [ ] Trang assignment trong Student Portal: đọc yêu cầu, xem deadline, trạng thái nộp
- [ ] Nộp dạng text: rich text editor, có thể đính kèm ảnh
- [ ] Nộp dạng file: upload PDF/docx/mp4 (max 100MB), hoặc dán link Google Drive / YouTube
- [ ] Draft tự lưu, submit khi sẵn sàng
- [ ] Sau khi submit: trạng thái "Đã nộp – Chờ chấm" + email xác nhận
- [ ] Chỉnh sửa được trước deadline nếu chưa bị chấm
- [ ] Quá deadline → form nộp bài disable + badge "Quá hạn", học viên liên hệ cô

**US-8.5.3** – Cô chấm assignment
> *Tôi muốn xem bài nộp của học viên và cho điểm, ghi nhận xét.*

**Acceptance Criteria:**
- [ ] Teacher Dashboard > Assignments > [Tên assignment]: danh sách bài nộp
- [ ] Bảng: tên học viên, thời điểm nộp, trạng thái (chờ chấm / đã chấm / quá hạn chưa nộp)
- [ ] Mở bài nộp: đọc text hoặc xem file/video ngay trong dashboard
- [ ] Form chấm điểm: slider điểm (0 → max), text nhận xét (rich text), rating theo rubric (nếu có)
- [ ] Submit → học viên nhận email + notification: "Cô đã chấm bài [X]. Điểm: Y/Z. Xem nhận xét →"
- [ ] Chấm lại được (cô có thể update điểm)

**US-8.5.4** – Học viên xem điểm và nhận xét
> *Sau khi cô chấm, tôi muốn đọc nhận xét để cải thiện.*

**Acceptance Criteria:**
- [ ] Trong Student Portal > Assignment: badge "Đã được chấm ✅"
- [ ] Hiện điểm, nhận xét của cô (rich text, đầy đủ định dạng)
- [ ] Nếu được phép nộp lại: nút "Nộp lại" + deadline nộp lại (cô đặt)
- [ ] Học viên có thể reply (text ngắn) để hỏi thêm về nhận xét

---

## F8.6 – Theo dõi Giờ tích luỹ (Hour Tracking)

### User Stories

**US-8.6.1** – Dashboard giờ học của học viên
> *Tôi muốn xem mình đã tích luỹ được bao nhiêu giờ trong từng category.*

**Acceptance Criteria:**
- [ ] Trang `/student/ytt/hours`
- [ ] Donut chart hoặc progress bars: tổng giờ đã tích luỹ / 200h
- [ ] Breakdown theo category Yoga Alliance: Techniques | Teaching Methodology | Anatomy | Philosophy | Ethics | Practicum
- [ ] Mỗi category: giờ đã đạt / giờ yêu cầu tối thiểu, % và màu sắc (đỏ nếu thiếu)
- [ ] Danh sách chi tiết từng giờ: nguồn (bài học / live session / practice log), ngày, số giờ

**US-8.6.2** – Nhật ký tự tập (Self-Practice Log)
> *Tôi muốn ghi lại giờ tự tập yoga ngoài lớp để được tính vào tổng giờ.*

**Acceptance Criteria:**
- [ ] Trang `/student/ytt/practice-log`
- [ ] Form ghi nhật ký: ngày, thời lượng (giờ:phút), loại tập (asana / pranayama / meditation / teaching practice), ghi chú
- [ ] Submit → giờ được cộng vào total (category: Practicum hoặc Techniques)
- [ ] Cô My Trầm xem được log của học viên và có thể approve/reject từng entry
- [ ] Giờ chỉ được tính sau khi cô approve
- [ ] Tổng giờ tự tập được giới hạn (ví dụ: tối đa 30h/200h được tính từ self-practice, theo chuẩn Yoga Alliance)

**US-8.6.3** – Cô xem và approve giờ tự tập
> *Tôi muốn xem và duyệt nhật ký tự tập của từng học viên.*

**Acceptance Criteria:**
- [ ] Teacher Dashboard > YTT > Hour Tracking
- [ ] Danh sách pending self-practice logs: tên học viên, ngày, loại, số giờ, ghi chú
- [ ] Approve / Reject từng entry (có thể reject kèm lý do)
- [ ] Bulk approve nếu tin tưởng học viên
- [ ] Học viên nhận notification khi được approve/reject

**US-8.6.4** – Cảnh báo giờ lệch chuẩn
> *Tôi muốn biết học viên nào đang thiếu giờ ở category nào để can thiệp kịp thời.*

**Acceptance Criteria:**
- [ ] Teacher Dashboard: bảng heat map giờ các category của tất cả học viên
- [ ] Màu đỏ: thiếu giờ category; màu xanh: đủ; màu vàng: sắp đủ
- [ ] Alert khi học viên chỉ còn 30 ngày đến deadline nhưng thiếu > 20h
- [ ] Gợi ý: "Học viên X cần thêm 8h Anatomy. Giao thêm bài anatomy ngay →"

---

## F8.7 – Practicum (Thực hành Dạy)

### User Stories

**US-8.7.1** – Lên lịch buổi thực hành dạy
> *Tôi muốn sắp xếp buổi practice teaching: học viên dạy lại trước cô và các bạn cùng khoá.*

**Acceptance Criteria:**
- [ ] Tạo `practice_teaching_session` trong cohort calendar
- [ ] Assign học viên nào sẽ dạy buổi đó (1 hoặc 2 học viên / buổi)
- [ ] Thông báo tới học viên được assign và cả cohort (audience)
- [ ] Zoom link tự tạo (như Epic 4)
- [ ] Học viên được assign thấy yêu cầu: thời gian dạy, chủ đề, tiêu chí đánh giá

**US-8.7.2** – Cô đánh giá buổi thực hành dạy
> *Sau khi học viên dạy thử, tôi muốn cho điểm và nhận xét theo tiêu chí.*

**Acceptance Criteria:**
- [ ] Evaluation form gắn với buổi practice teaching:
  - Tiêu chí: Alignment cues | Voice & Language | Sequencing | Time Management | Student Connection | Overall
  - Thang điểm: 1–5 cho từng tiêu chí
  - Text nhận xét tự do (VI + EN)
  - Điểm tổng tự tính
- [ ] Submit → học viên thấy nhận xét trong Student Portal
- [ ] Điểm practicum được ghi vào hồ sơ và tính vào giờ Practicum
- [ ] Option: peer review – học viên cùng khoá cũng điền form đánh giá ngắn

**US-8.7.3** – Học viên nộp giáo án thực hành trước buổi
> *Trước khi dạy thử, tôi muốn nộp giáo án buổi dạy để cô duyệt trước.*

**Acceptance Criteria:**
- [ ] Task tự động tạo trước buổi practice teaching 48h: "Nộp giáo án buổi dạy"
- [ ] Học viên upload giáo án (PDF hoặc điền form sequence builder của Epic 7)
- [ ] Cô xem và comment trên giáo án trước buổi dạy
- [ ] Học viên thấy comment, có thể chỉnh sửa và nộp lại

---

## F8.8 – Certificate (Chứng chỉ hoàn thành)

### User Stories

**US-8.8.1** – Thiết lập điều kiện cấp chứng chỉ
> *Tôi muốn định nghĩa học viên cần đáp ứng điều kiện gì để nhận chứng chỉ 200h.*

**Acceptance Criteria:**
- [ ] Teacher Dashboard > YTT > Certificate Settings:
  - Tổng giờ tích luỹ tối thiểu (ví dụ: 200h)
  - % hoàn thành curriculum tối thiểu (ví dụ: 100%)
  - Live sessions bắt buộc (ví dụ: tham dự ít nhất 80%)
  - Assignments bắt buộc phải nộp + pass
  - Quiz pass rate tối thiểu
  - Practicum sessions bắt buộc
- [ ] Hệ thống tự check và tính toán eligibility tự động
- [ ] Cô có thể override: cấp chứng chỉ thủ công cho trường hợp đặc biệt

**US-8.8.2** – Tự động kiểm tra eligibility và thông báo
> *Khi học viên đủ điều kiện nhận chứng chỉ, tôi muốn hệ thống tự phát hiện và thông báo.*

**Acceptance Criteria:**
- [ ] Hàng ngày: system job kiểm tra eligibility tất cả học viên đang học
- [ ] Học viên vừa đủ điều kiện → notification tới cô: "🎉 [Tên học viên] đã đủ điều kiện nhận chứng chỉ!"
- [ ] Cô xác nhận cấp (click 1 nút) → certificate được generate tự động
- [ ] Học viên nhận email chúc mừng + link download chứng chỉ PDF

**US-8.8.3** – Sinh chứng chỉ PDF đẹp
> *Tôi muốn chứng chỉ PDF của học viên có thiết kế đẹp, chuyên nghiệp và thông tin đầy đủ.*

**Acceptance Criteria:**
- [ ] Template chứng chỉ: cô upload design (hoặc dùng template mặc định)
- [ ] Tự động điền: tên học viên, tên chương trình "200-Hour Yoga Teacher Training", ngày hoàn thành, chữ ký cô My Trầm (upload chữ ký ảnh), số chứng chỉ duy nhất
- [ ] Bilingual certificate: tiêu đề và nội dung chính bằng EN (chuẩn quốc tế) + phụ đề VI
- [ ] Font và layout sang trọng (A4 landscape)
- [ ] Certificate PDF: high-res, có thể print

**US-8.8.4** – Verification link (Xác minh chứng chỉ)
> *Nhà tuyển dụng hoặc studio muốn xác minh chứng chỉ của học viên có thật không.*

**Acceptance Criteria:**
- [ ] Mỗi chứng chỉ có UUID duy nhất
- [ ] URL xác minh public: `mytram.yoga/verify/[uuid]`
- [ ] Trang verify: hiện tên học viên, tên chương trình, ngày cấp, trạng thái "✅ Chứng chỉ hợp lệ"
- [ ] Không hiện thông tin cá nhân nhạy cảm khác
- [ ] QR code in trên chứng chỉ PDF dẫn đến URL verify

**US-8.8.5** – Học viên tải và chia sẻ chứng chỉ
> *Tôi muốn tải chứng chỉ về và chia sẻ lên LinkedIn.*

**Acceptance Criteria:**
- [ ] Trong Student Portal > YTT > Chứng chỉ:
  - Preview chứng chỉ đẹp ngay trong portal
  - Nút "Tải PDF"
  - Nút "Chia sẻ lên LinkedIn" (LinkedIn certification share URL)
  - Copy link xác minh
- [ ] Certificate page hiện ngay sau khi được cô approve

---

## F8.9 – Student YTT Portal

### User Stories

**US-8.9.1** – Dashboard riêng cho YTT student
> *Là học viên YTT, tôi muốn có một không gian học tập riêng, khác biệt với lớp yoga thường.*

**Acceptance Criteria:**
- [ ] Trang `/student/ytt` – chỉ `ytt_student` truy cập được
- [ ] Hero: tên cohort, ngày bắt đầu – kết thúc, % tiến độ tổng thể
- [ ] Widgets:
  - Giờ tích luỹ: X/200h (donut mini)
  - Live session tiếp theo (countdown)
  - Assignment sắp đến hạn
  - Bài học tuần này (checklist)
  - Cohort activity feed (ai vừa hoàn thành gì – tạo cảm giác cộng đồng)
- [ ] Link nhanh: Curriculum | Live Sessions | Hours | Assignments | Chứng chỉ

**US-8.9.2** – Xem curriculum YTT theo tuần
> *Tôi muốn biết tuần này cần làm gì, không bị lạc trong 200h bài.*

**Acceptance Criteria:**
- [ ] Tab "Tuần này" trong trang curriculum YTT
- [ ] Checklist: bài học self-study, live session, bài tập, self-practice log cần ghi
- [ ] Progress bar tuần: "3/7 nhiệm vụ hoàn thành"
- [ ] Tab "Toàn bộ chương trình" cho cái nhìn macro

**US-8.9.3** – Community feed của cohort
> *Tôi muốn thấy các bạn cùng khoá đang học gì, cảm giác không học một mình.*

**Acceptance Criteria:**
- [ ] Feed nhỏ trong YTT dashboard: activity của cả cohort (không có tên cụ thể để tránh áp lực – chỉ "[Học viên X] vừa hoàn thành Module 3")
- [ ] Cô có thể post "Tin tức từ cô" lên feed (động viên, nhắc nhở, chia sẻ)
- [ ] Học viên không thể comment/react (feed 1 chiều ở Phase 3 – Phase 4 mở rộng thành community)

**US-8.9.4** – Resource library riêng cho YTT
> *Tôi muốn có thư viện tài nguyên dành riêng cho học viên YTT: sách, nghiên cứu, reading list.*

**Acceptance Criteria:**
- [ ] Tab "Tài nguyên YTT" riêng trong Student Portal
- [ ] Categories: Anatomy | Philosophy | Yoga History | Teaching Resources | Recommended Books
- [ ] Cô thêm/xoá tài nguyên bất kỳ lúc nào
- [ ] Tài nguyên có thể là: PDF upload, link ngoài, video YouTube, ghi chú từ cô

---

## Definition of Done – Epic 8

- [ ] Cohort tạo được, học viên tự thêm vào sau thanh toán (Epic 5) ✓
- [ ] Curriculum YTT với giờ tín chỉ và category Yoga Alliance ✓
- [ ] Live session: tạo, điểm danh, recording, giờ tín chỉ tự cộng ✓
- [ ] Quiz: tạo, làm, chấm tự động, analytics ✓
- [ ] Assignment: giao, nộp, chấm tay, nhận xét học viên ✓
- [ ] Hour tracking: tất cả nguồn giờ cộng đúng vào dashboard ✓
- [ ] Self-practice log: ghi, approve, giới hạn giờ tối đa ✓
- [ ] Practicum: lên lịch, evaluation form, peer review ✓
- [ ] Certificate: eligibility check tự động, generate PDF, verify URL ✓
- [ ] Student YTT Portal: dashboard, weekly view, community feed ✓
- [ ] Bilingual: toàn bộ YTT portal VI + EN ✓
- [ ] Test học viên quốc tế (Singapore/Mỹ): timezone, ngôn ngữ, Zoom ✓

---
*Epic tiếp theo: Epic 9 – AI Assistant (Trợ lý AI)*
```

***

**Epic 8 xong!** Đây là Epic phức tạp nhất toàn platform – gồm **9 Feature, 35 User Stories**:

| Feature | # US |
|---------|------|
| F8.1 Cohort Management (tạo, học viên, dashboard, thông báo) | 4 |
| F8.2 Curriculum YTT 200h (giờ tín chỉ, Yoga Alliance, weekly view) | 3 |
| F8.3 Live Session (lên lịch, điểm danh, recording, bù giờ) | 4 |
| F8.4 Quiz (tạo, làm, chấm auto, analytics) | 3 |
| F8.5 Assignment (tạo, nộp, chấm tay, nộp lại) | 4 |
| F8.6 Hour Tracking (dashboard, self-log, approve, cảnh báo) | 4 |
| F8.7 Practicum (lên lịch, evaluation, nộp giáo án trước) | 3 |
| F8.8 Certificate (điều kiện, auto-generate PDF, verify URL, LinkedIn) | 5 |
| F8.9 Student YTT Portal (dashboard, weekly, community feed, resource) | 4 |

