```markdown
# Epic 9 – AI Assistant (Trợ lý AI)
> Platform: My Trầm Yoga | Phase: 4
> Last updated: 2026-03-25

---

## Mục tiêu Epic

Tích hợp AI vào platform để hỗ trợ cô My Trầm vận hành hiệu quả hơn: học phong cách viết từ bài mẫu của cô, tạo nội dung mới theo đúng giọng văn, gợi ý giáo án cá nhân hoá, tóm tắt tiến độ học viên, và tự động hoá các task lặp đi lặp lại. AI không thay thế cô – AI là trợ lý hậu cần thông minh để cô tập trung vào việc dạy.

---

## Định nghĩa chung

- **AI Engine**: OpenAI GPT-4o (primary) với fallback Anthropic Claude 3.5 Sonnet
- **Style learning**: Fine-tune prompts từ bài mẫu (Few-shot + RAG) – không cần fine-tune model
- **RAG knowledge base**: Toàn bộ bài viết của cô được index vào vector DB (Supabase pgvector hoặc Pinecone)
- **Language**: Hỗ trợ sinh nội dung bằng VI và EN
- **Privacy**: Dữ liệu học viên không được gửi ra ngoài để train model; chỉ dùng trong context window
- **Human-in-the-loop**: Mọi nội dung AI tạo ra đều phải cô duyệt trước khi publish hoặc giao cho học viên
- **Cost control**: Token usage được track, hiện trong Settings để cô theo dõi

---

## F9.1 – Style Learning (Học phong cách viết)

### User Stories

**US-9.1.1** – Thiết lập Style Profile từ bài mẫu
> *Tôi muốn cho AI học cách tôi viết từ các bài tôi đã có, để AI tạo nội dung mới đúng giọng tôi.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/ai/style-profile`
- [ ] Section "Bài mẫu của tôi": cô chọn 5–20 bài đã đăng trong Content Manager làm "training examples"
- [ ] Hệ thống phân tích và trích xuất style signature:
  - Độ dài đoạn văn trung bình
  - Tông văn phong (ấm áp / chuyên nghiệp / thơ mộng / giản dị)
  - Cách dùng từ đặc trưng (ví dụ: cô hay dùng "hơi thở", "an trú", "chạm vào")
  - Cấu trúc bài thường dùng (mở bài → kể chuyện → bài học → kết)
  - Cách kết bài đặc trưng
- [ ] Hiện Style Summary: "AI đã học: Văn phong ấm áp, thiên về cảm xúc, hay dùng ẩn dụ thiên nhiên, đoạn văn ngắn 3–4 câu, kết bài bằng câu hỏi mở."
- [ ] Cô có thể viết thêm mô tả thủ công về phong cách của mình (vài câu)
- [ ] Nút "Cập nhật Style" khi cô thêm bài mới vào mẫu

**US-9.1.2** – Test Style Profile
> *Tôi muốn kiểm tra AI có viết đúng phong cách của tôi không trước khi dùng thật.*

**Acceptance Criteria:**
- [ ] Trong Style Profile: ô "Thử nghiệm"
- [ ] Nhập chủ đề bất kỳ (ví dụ: "Tư thế chiến binh và sức mạnh nội tâm")
- [ ] AI sinh đoạn văn ~150 từ theo style đã học
- [ ] Cô đánh giá: 👍 Đúng phong cách / 👎 Chưa đúng → feedback ngắn → AI điều chỉnh
- [ ] Lưu lịch sử test để so sánh qua các lần chỉnh sửa

**US-9.1.3** – Tinh chỉnh Style thủ công
> *AI chưa bắt được 100% phong cách, tôi muốn bổ sung hướng dẫn cụ thể cho AI.*

**Acceptance Criteria:**
- [ ] Section "Hướng dẫn bổ sung cho AI" (custom instructions):
  - "Không dùng ngôn ngữ học thuật quá"
  - "Luôn có ít nhất 1 ví dụ thực tế trong cuộc sống"
  - "Kết bài bằng 1 câu hỏi mời gọi người đọc suy ngẫm"
  - "Tránh dùng từ: [list từ cô không muốn]"
- [ ] Text area tự do, cô viết như hướng dẫn ngắn
- [ ] Những hướng dẫn này được inject vào mọi prompt AI liên quan đến nội dung

---

## F9.2 – AI Content Writer (Viết nội dung)

### User Stories

**US-9.2.1** – AI gợi ý ý tưởng bài viết
> *Tôi bí ý tưởng, muốn AI gợi ý danh sách chủ đề bài viết phù hợp với tôi.*

**Acceptance Criteria:**
- [ ] Trong Content Manager: nút "✨ Gợi ý ý tưởng" (hoặc trong AI Assistant panel)
- [ ] AI phân tích: bài đã đăng của cô, xu hướng yoga hiện tại, câu hỏi từ học viên (từ Student Journal Epic 6)
- [ ] Sinh ra 10 ý tưởng bài viết: tiêu đề gợi ý + 1 câu mô tả + loại (bài viết / video script / series)
- [ ] Filter theo: chủ đề (phục hồi / triết học / YTT / sức khoẻ), độ dài (ngắn / dài), mục tiêu (SEO / cảm xúc / giáo dục)
- [ ] Click ý tưởng → "Tạo outline" hoặc "Viết bài đầy đủ"

**US-9.2.2** – AI tạo outline bài viết
> *Tôi có chủ đề rồi, muốn AI lên khung bài nhanh để tôi viết vào.*

**Acceptance Criteria:**
- [ ] Nhập: chủ đề, mục tiêu bài (giáo dục / cảm xúc / quảng bá lớp), độ dài ước tính, ngôn ngữ (VI/EN)
- [ ] AI sinh outline: H2, H3 với 1–2 bullet gợi ý nội dung mỗi phần
- [ ] Hiện trong editor dạng block, cô edit trực tiếp
- [ ] Nút "Regenerate" (sinh lại khác) và "Viết đầy đủ từ outline này"

**US-9.2.3** – AI viết bài đầy đủ theo phong cách cô
> *Tôi muốn AI viết bài hoàn chỉnh từ chủ đề hoặc outline, đúng giọng văn của tôi.*

**Acceptance Criteria:**
- [ ] Input: chủ đề / outline / từ khoá chính, ngôn ngữ đầu ra (VI / EN / cả hai)
- [ ] AI dùng Style Profile đã học + RAG từ bài cũ của cô để viết
- [ ] Output: bài hoàn chỉnh trong editor (tiêu đề, intro, body, kết luận)
- [ ] Streaming output: chữ hiện dần từng từ (không phải chờ lâu rồi hiện cả khối)
- [ ] Cô đọc và chỉnh sửa trực tiếp trong editor trước khi publish
- [ ] Badge "AI-assisted" nhỏ để cô nhớ bài này cần review kỹ

**US-9.2.4** – AI viết bài song ngữ VI–EN
> *Tôi viết bài tiếng Việt, muốn AI dịch và adapt sang tiếng Anh cho học viên quốc tế.*

**Acceptance Criteria:**
- [ ] Trong editor: viết xong bản VI → nút "✨ Dịch sang EN với AI"
- [ ] AI không dịch literal mà "adapt": giữ ý nghĩa, điều chỉnh idioms cho người đọc quốc tế, giữ tone ấm áp
- [ ] Output hiện trong tab EN của editor
- [ ] Cô review và sửa bản EN trước khi publish
- [ ] Ngược lại: viết EN trước → adapt sang VI

**US-9.2.5** – AI viết caption cho mạng xã hội
> *Tôi có bài viết rồi, muốn AI tạo caption ngắn để đăng lên Facebook và Instagram.*

**Acceptance Criteria:**
- [ ] Trong bài đã viết: nút "✨ Tạo social caption"
- [ ] Chọn platform: Facebook (dài hơn, 150–300 từ) | Instagram (ngắn, 80–150 từ + hashtags)
- [ ] AI đọc bài → tóm tắt điểm chính → viết caption theo format từng platform
- [ ] Thêm hashtags tiếng Việt và tiếng Anh phù hợp (#yogavietnam, #restorative yoga, etc.)
- [ ] Copy to clipboard 1 click
- [ ] Regenerate caption nếu chưa ưng

**US-9.2.6** – AI viết email newsletter
> *Tôi muốn gửi email newsletter hàng tuần cho học viên, AI giúp tôi viết nhanh.*

**Acceptance Criteria:**
- [ ] Trong AI Assistant: chọn "Email Newsletter"
- [ ] Input: tuần này có gì (lớp mới, bài viết nổi bật, chương trình YTT), tone (ấm áp / thông tin / động viên)
- [ ] AI sinh draft email: subject line (3 options), body theo phong cách cô
- [ ] Hiện trong email editor (liên kết với hệ thống gửi email Epic 6)
- [ ] Cô review → gửi thật hoặc lên lịch

---

## F9.3 – AI Curriculum Assistant (Hỗ trợ thiết kế giáo án)

### User Stories

**US-9.3.1** – AI gợi ý giáo án cá nhân hoá dựa trên học viên
> *Tôi muốn AI đọc thông tin học viên và gợi ý cấu trúc giáo án phù hợp với mục tiêu của họ.*

**Acceptance Criteria:**
- [ ] Trong Curriculum Builder: nút "✨ AI gợi ý cấu trúc"
- [ ] AI đọc: thông tin học viên (mục tiêu, kinh nghiệm, tình trạng sức khoẻ từ profile Epic 2)
- [ ] Sinh ra: cấu trúc giáo án đề xuất (số module, tên module, loại bài học, thứ tự ưu tiên)
- [ ] Ví dụ: "Học viên mới, mục tiêu phục hồi lưng. Gợi ý: 6 module – Bắt đầu với Hít thở → Tư thế nền → Cột sống..."
- [ ] Cô chấp nhận toàn bộ / chọn từng phần / bỏ qua

**US-9.3.2** – AI gợi ý bài học tiếp theo trong giáo án
> *Khi tôi đang xây giáo án và không biết nên thêm gì tiếp theo, AI gợi ý.*

**Acceptance Criteria:**
- [ ] Trong Curriculum Editor: button "✨ AI gợi ý bài tiếp theo" ở cuối mỗi module
- [ ] AI phân tích: nội dung đã có trong module/curriculum → đề xuất 3 bài học có thể thêm vào
- [ ] Mỗi gợi ý: tiêu đề, loại bài, lý do phù hợp ("Sau module thở, nên có bài về nền tảng hông để chuẩn bị cho tư thế đứng")
- [ ] Chấp nhận → bài học được thêm vào, cô điền nội dung

**US-9.3.3** – AI viết mô tả bài học
> *Tôi lười viết mô tả cho từng bài học trong giáo án, muốn AI viết nhanh.*

**Acceptance Criteria:**
- [ ] Trong bài học: nhập tiêu đề → nút "✨ AI viết mô tả"
- [ ] AI sinh mô tả 2–3 câu: bài học này là gì, học viên sẽ được gì, cần chuẩn bị gì
- [ ] Hiện trong text field, cô sửa trực tiếp
- [ ] Bilingual: sinh VI và EN cùng lúc

**US-9.3.4** – AI gợi ý chuỗi Asana (Sequence)
> *Tôi muốn AI đề xuất chuỗi tư thế yoga phù hợp với chủ đề buổi học.*

**Acceptance Criteria:**
- [ ] Trong Sequence Builder (Epic 7): nút "✨ AI gợi ý sequence"
- [ ] Input: chủ đề buổi học (ví dụ: "Phục hồi cột sống", "Mở ngực"), level học viên, thời gian buổi học (phút)
- [ ] AI sinh chuỗi: danh sách asana theo thứ tự hợp lý (warm-up → peak → cool-down), thời gian giữ
- [ ] Import vào Sequence Builder dưới dạng draft, cô chỉnh sửa từng tư thế
- [ ] AI giải thích: "Chuỗi này xây dựng từ nền tảng hông, mở dần lên cột sống, tránh áp lực lưng dưới"

---

## F9.4 – AI Student Insights (Phân tích học viên)

### User Stories

**US-9.4.1** – AI tóm tắt tiến độ học viên
> *Tôi quản lý nhiều học viên, muốn AI tóm tắt nhanh tình trạng từng người để không cần đọc thủ công.*

**Acceptance Criteria:**
- [ ] Trong trang chi tiết học viên (Teacher Dashboard): nút "✨ Tóm tắt AI"
- [ ] AI đọc: attendance, progress giáo án, quiz scores, assignments, practice log, ghi chú của cô
- [ ] Sinh tóm tắt 5–7 câu: "Học viên Lan đang tiến bộ tốt trong module Phục hồi (85% hoàn thành). Điểm mạnh: chăm chỉ self-practice (15h/tháng). Cần chú ý: chưa nộp Assignment 3 (deadline còn 3 ngày). Gợi ý: có thể nâng độ khó bài học tuần tới."
- [ ] Tóm tắt không lưu vào DB, generate mới mỗi lần (real-time)

**US-9.4.2** – AI gợi ý hành động với học viên chậm tiến độ
> *Học viên X đang chậm, tôi không biết nên làm gì. AI gợi ý cho tôi.*

**Acceptance Criteria:**
- [ ] Khi học viên được flag "Chậm tiến độ" (Epic 7): nút "✨ AI gợi ý hành động"
- [ ] AI phân tích nguyên nhân có thể: "Học viên thường không hoạt động vào tuần thứ 3 của module. Khả năng: quá tải nội dung hoặc module này quá khó."
- [ ] Gợi ý 3 hành động cụ thể:
  1. "Gửi email động viên cá nhân hoá (AI soạn sẵn, cô chỉ cần review)"
  2. "Xem xét unlock bài học đơn giản hơn để học viên có momentum"
  3. "Đặt buổi 1-1 để trao đổi trực tiếp"
- [ ] Click hành động → AI thực hiện phần có thể tự động (soạn email)

**US-9.4.3** – AI phân tích câu hỏi học viên
> *Học viên đặt nhiều câu hỏi, AI giúp tôi phân loại và ưu tiên.*

**Acceptance Criteria:**
- [ ] Trong Teacher Dashboard > Student Questions (từ Epic 6 Student Journal):
- [ ] AI phân loại câu hỏi theo chủ đề: Kỹ thuật tư thế | Hơi thở | Triết học | Lịch học | Khác
- [ ] Highlight câu hỏi được nhiều học viên hỏi giống nhau ("3 học viên hỏi về cách thở trong Warrior II")
- [ ] Gợi ý: "Chủ đề này nên tạo 1 bài học mới hoặc video ngắn giải thích"
- [ ] AI soạn draft câu trả lời cho câu hỏi phổ biến, cô review và gửi

**US-9.4.4** – AI tóm tắt cohort YTT tuần/tháng
> *Tôi muốn báo cáo nhanh về cả khoá YTT: ai đang tốt, ai cần giúp đỡ.*

**Acceptance Criteria:**
- [ ] Trong Cohort Dashboard (Epic 8): nút "✨ Báo cáo AI tuần này"
- [ ] AI đọc: toàn bộ activity của cohort trong 7 ngày qua
- [ ] Sinh báo cáo:
  - Tổng quan: "Tuần 5 – 8/12 học viên hoàn thành đúng tiến độ"
  - Nổi bật: học viên tiến bộ nhanh nhất
  - Cần chú ý: học viên đang tụt lại
  - Live session tuần tới: nhắc nội dung cần chuẩn bị
  - Gợi ý cho cô: "Nên tổ chức Q&A session vì nhiều học viên đang gặp khó với Module Anatomy"

---

## F9.5 – AI Schedule Manager (Quản lý thời gian biểu)

### User Stories

**US-9.5.1** – AI gợi ý lịch đăng bài tối ưu
> *Tôi muốn đăng bài đều đặn nhưng hay quên, AI giúp tôi lên lịch.*

**Acceptance Criteria:**
- [ ] Trong Content Calendar (Epic 3): nút "✨ AI lên lịch đăng bài"
- [ ] AI phân tích: tần suất đăng bài hiện tại của cô, các bài draft chưa publish, xu hướng engagement
- [ ] Gợi ý lịch đăng cho 2–4 tuần tới: ngày, giờ, bài nào đăng (từ draft hiện có)
- [ ] Lý do: "Thứ Ba 8:00 sáng thường có nhiều người đọc nhất; bài về phục hồi phù hợp sau cuối tuần"
- [ ] Cô chấp nhận toàn bộ hoặc chỉnh từng ngày → tự động set scheduled date trong Content Manager

**US-9.5.2** – AI nhắc việc thông minh
> *Tôi hay quên các task quan trọng, muốn AI nhắc nhở theo context.*

**Acceptance Criteria:**
- [ ] AI Daily Digest trong Teacher Dashboard (hiện mỗi sáng khi cô login):
  - "Hôm nay: 2 lớp lúc 7:00 và 9:00 | 1 assignment chờ chấm (deadline hôm nay) | 3 học viên chưa được phản hồi"
  - "Tuần này: Đăng bài đã lên lịch thứ 4 | Live session YTT thứ 6 | Cohort report đến hạn"
- [ ] Nhắc dựa trên dữ liệu thật trong hệ thống (không phải static reminder)
- [ ] Click từng item → navigate thẳng đến task

**US-9.5.3** – AI gợi ý thời gian rảnh để tạo nội dung
> *Lịch dạy của tôi dày, AI giúp tôi tìm khung giờ tốt để viết bài hoặc làm curriculum.*

**Acceptance Criteria:**
- [ ] AI nhìn vào lịch dạy (Epic 4) và thói quen hoạt động của cô
- [ ] Gợi ý: "Thứ 4 từ 14:00–16:00 thường không có lớp. Đây là thời điểm tốt để viết bài / review assignment."
- [ ] Option: "Chặn giờ này cho việc tạo nội dung" → tạo block event trong lịch
- [ ] Không gợi ý trong giờ có lớp hoặc buổi 1-1

---

## F9.6 – AI Chat Assistant (Trợ lý hỏi đáp)

### User Stories

**US-9.6.1** – Chat với AI về platform và dữ liệu của mình
> *Tôi muốn hỏi AI câu hỏi nhanh mà không cần tự tìm trong dashboard.*

**Acceptance Criteria:**
- [ ] Floating button "✨ Hỏi AI" ở góc phải dưới trong Teacher Dashboard
- [ ] Chat panel slide in từ phải
- [ ] AI có context về dữ liệu của cô (không gửi dữ liệu nhạy cảm, chỉ aggregate):
  - "Tuần này tôi có bao nhiêu học viên đặt lớp?" → "Bạn có 18 bookings tuần này, cao hơn tuần trước 20%"
  - "Assignment nào chưa chấm?" → "Bạn có 3 assignment chưa chấm: [danh sách]"
  - "Học viên Lan đang ở đâu trong giáo án?" → Summary tiến độ
- [ ] AI không có quyền tự thay đổi dữ liệu – chỉ đọc và trả lời
- [ ] Lịch sử chat được lưu trong session, xóa khi logout

**US-9.6.2** – AI trả lời câu hỏi về yoga (Knowledge base)
> *Trong lúc soạn bài, tôi muốn hỏi AI về kiến thức yoga để tham khảo nhanh.*

**Acceptance Criteria:**
- [ ] AI Chat có mode "Yoga Knowledge":
  - Giải phẫu học liên quan đến tư thế
  - Tên Sanskrit của asana
  - Lợi ích và chống chỉ định của tư thế
  - Triết học yoga (8 nhánh, Patanjali, etc.)
  - Thông tin về pranayama
- [ ] AI trích dẫn nguồn khi có thể (tên sách/tác giả)
- [ ] Disclaimer: "Thông tin chỉ mang tính tham khảo, không thay thế tư vấn y tế"
- [ ] Cô có thể chèn câu trả lời AI vào bài đang viết (nút "Thêm vào editor")

**US-9.6.3** – AI hỗ trợ viết phản hồi cho học viên
> *Tôi cần viết nhận xét cho bài assignment của học viên, AI giúp tôi viết nhanh và đủ ý.*

**Acceptance Criteria:**
- [ ] Trong form chấm assignment (Epic 8): nút "✨ AI gợi ý nhận xét"
- [ ] AI đọc: yêu cầu assignment + bài nộp của học viên + điểm mạnh/yếu
- [ ] Sinh draft nhận xét: điểm tốt, điểm cần cải thiện, gợi ý cụ thể, lời động viên
- [ ] Cô sửa trực tiếp trước khi gửi
- [ ] Tone nhận xét: có thể chọn "Nhẹ nhàng" / "Thẳng thắn" / "Chi tiết kỹ thuật"

---

## F9.7 – AI Settings & Transparency

### User Stories

**US-9.7.1** – Bật/tắt AI theo từng tính năng
> *Tôi muốn kiểm soát AI được dùng ở đâu trong platform.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/settings/ai`
- [ ] Toggle ON/OFF từng tính năng:
  - AI Content Writer
  - AI Curriculum Assistant
  - AI Student Insights
  - AI Schedule Manager
  - AI Chat Assistant
- [ ] Tắt tính năng → ẩn tất cả nút "✨" liên quan
- [ ] Mặc định: tất cả ON

**US-9.7.2** – Xem lịch sử nội dung AI đã tạo
> *Tôi muốn xem lại những gì AI đã tạo cho tôi.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/ai/history`
- [ ] Danh sách: ngày giờ, loại tác vụ (viết bài / dịch / gợi ý / tóm tắt), input ngắn, output (có thể xem lại)
- [ ] Filter theo loại tác vụ và ngày
- [ ] Xoá lịch sử (xoá khỏi hệ thống)

**US-9.7.3** – Theo dõi chi phí AI (Token usage)
> *Tôi muốn biết đang dùng bao nhiêu token / tháng để kiểm soát chi phí.*

**Acceptance Criteria:**
- [ ] Trong AI Settings: chart token usage theo ngày/tuần/tháng
- [ ] Breakdown theo tính năng: Content Writer dùng nhiều nhất, Chat Assistant dùng ít
- [ ] Ước tính chi phí USD tương đương (informational, không charge thêm trong phase này)
- [ ] Cảnh báo nếu usage vượt ngưỡng cô tự đặt

**US-9.7.4** – Privacy và dữ liệu AI
> *Tôi muốn hiểu rõ dữ liệu nào được gửi cho AI và dữ liệu nào được bảo mật.*

**Acceptance Criteria:**
- [ ] Trang AI Settings: section "Quyền riêng tư & AI"
- [ ] Giải thích rõ: "Dữ liệu nào được gửi cho OpenAI: nội dung bài viết, mô tả giáo án. Dữ liệu KHÔNG gửi: thông tin cá nhân học viên, lịch sử thanh toán, mật khẩu."
- [ ] Link Privacy Policy liên quan đến AI
- [ ] Nút "Xoá toàn bộ dữ liệu Style Profile" (xoá vector embeddings của cô)

---

## F9.8 – AI Content Quality Control

### User Stories

**US-9.8.1** – AI kiểm tra bài viết trước khi đăng
> *Trước khi đăng bài, tôi muốn AI check lỗi và gợi ý cải thiện.*

**Acceptance Criteria:**
- [ ] Trong editor: nút "✨ AI review bài" (hiện ở bước trước publish)
- [ ] AI kiểm tra:
  - Lỗi chính tả và ngữ pháp (VI và EN)
  - SEO: tiêu đề có keyword chính không, meta description đủ dài chưa
  - Readability: đoạn văn có quá dài không, có heading phân cấp rõ không
  - Consistency: giọng văn có nhất quán với style profile không
- [ ] Hiện sidebar "AI Suggestions" với các gợi ý, click từng gợi ý → highlight chỗ cần sửa trong editor
- [ ] Accept suggestion → tự động áp dụng thay đổi
- [ ] Skip suggestion → bỏ qua, không nhắc lại

**US-9.8.2** – AI tối ưu SEO cho bài viết
> *Tôi muốn AI gợi ý từ khoá và tối ưu SEO cho bài để tăng traffic từ Google.*

**Acceptance Criteria:**
- [ ] Trong SEO section của editor: nút "✨ AI tối ưu SEO"
- [ ] Input: keyword chính cô muốn target (hoặc AI tự gợi ý từ nội dung bài)
- [ ] AI gợi ý:
  - Keyword chính và phụ nên dùng
  - Meta title tối ưu (< 60 ký tự)
  - Meta description hấp dẫn (< 160 ký tự)
  - Heading H2/H3 có nên chứa keyword không
  - Internal link: "Bài này nên link đến bài [X] đã đăng trước đó"
- [ ] Click gợi ý → tự điền vào field SEO

---

## Definition of Done – Epic 9

- [ ] Style Profile: học từ 5+ bài mẫu, sinh nội dung đúng phong cách ✓
- [ ] AI Content Writer: viết bài, dịch VI↔EN, caption social, newsletter ✓
- [ ] AI viết theo phong cách cô (test: người ngoài đọc không phân biệt được AI vs cô) ✓
- [ ] Streaming output hoạt động (không lag) ✓
- [ ] AI Curriculum: gợi ý cấu trúc giáo án, sequence asana, mô tả bài học ✓
- [ ] AI Student Insights: tóm tắt học viên, gợi ý hành động, cohort report ✓
- [ ] AI Schedule: gợi ý lịch đăng bài, daily digest, khung giờ rảnh ✓
- [ ] AI Chat: trả lời câu hỏi data + yoga knowledge trong < 3s ✓
- [ ] Human-in-the-loop: không có gì AI tự publish mà không qua cô duyệt ✓
- [ ] Privacy: data học viên không leak vào prompt AI ✓
- [ ] Settings: bật/tắt từng tính năng, xem usage, xoá history ✓
- [ ] Bilingual: AI sinh được cả VI và EN đúng phong cách ✓

---
*Epic tiếp theo: Epic 10 – Analytics & Reporting*
```

***

**Epic 9 xong!** Đây là Epic AI với **8 Feature, 32 User Stories** – trái tim thông minh của platform:

| Feature | # US |
|---------|------|
| F9.1 Style Learning (học phong cách, test, tinh chỉnh) | 3 |
| F9.2 AI Content Writer (ý tưởng, outline, viết đầy đủ, dịch, caption, newsletter) | 6 |
| F9.3 AI Curriculum Assistant (giáo án, bài tiếp theo, mô tả, sequence) | 4 |
| F9.4 AI Student Insights (tóm tắt học viên, gợi ý, câu hỏi, cohort report) | 4 |
| F9.5 AI Schedule Manager (lịch đăng bài, daily digest, khung giờ rảnh) | 3 |
| F9.6 AI Chat Assistant (hỏi data, yoga knowledge, viết phản hồi) | 3 |
| F9.7 AI Settings & Transparency (bật/tắt, lịch sử, usage, privacy) | 4 |
| F9.8 AI Content Quality Control (review, SEO tối ưu) | 2 |
