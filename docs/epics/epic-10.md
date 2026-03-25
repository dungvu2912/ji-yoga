```markdown
# Epic 10 – Analytics & Reporting
> Platform: My Trầm Yoga | Phase: 4
> Last updated: 2026-03-25

---

## Mục tiêu Epic

Xây dựng hệ thống báo cáo và phân tích toàn diện giúp cô My Trầm hiểu rõ platform đang hoạt động như thế nào – từ doanh thu, học viên, nội dung, đến hiệu quả chương trình YTT 200h. Mọi số liệu được trình bày trực quan, dễ đọc, và có thể export để dùng ngoài platform. Mục tiêu: cô ra quyết định dựa trên dữ liệu thay vì cảm tính.

---

## Định nghĩa chung

- **Dashboard levels**: Executive Summary (tổng quan 1 trang) → Drill-down (chi tiết từng mảng)
- **Date ranges**: Hôm nay | 7 ngày | 30 ngày | 3 tháng | 6 tháng | 12 tháng | Custom range
- **Timezone**: Tất cả timestamp theo timezone của cô (mặc định Asia/Ho_Chi_Minh)
- **Data refresh**: Near real-time (< 5 phút delay) cho booking và doanh thu; daily cho SEO và social
- **Export formats**: CSV, PDF report, PNG chart
- **Privacy**: Analytics tổng hợp – không export dữ liệu cá nhân học viên ra ngoài nếu không có permission

---

## F10.1 – Executive Dashboard (Tổng quan)

### User Stories

**US-10.1.1** – Dashboard tổng quan 1 trang
> *Là cô My Trầm, mỗi sáng tôi muốn mở 1 trang và thấy ngay sức khoẻ tổng thể của platform.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/analytics`
- [ ] KPI Cards hàng đầu (so sánh với kỳ trước, hiện % tăng/giảm màu xanh/đỏ):
  - Doanh thu tháng này (VNĐ + USD)
  - Tổng học viên đang active
  - Tổng buổi học trong tháng
  - Tỉ lệ lấp đầy lớp trung bình (%)
  - Bài viết được xem nhiều nhất
  - Học viên YTT đang học
- [ ] Biểu đồ nhanh: doanh thu 30 ngày (line chart), booking theo ngày (bar chart)
- [ ] Feed "Hoạt động gần đây": 5 sự kiện mới nhất (học viên mới đăng ký, booking mới, bài viết mới)
- [ ] Quick links: "Xem chi tiết" → navigate đến từng section analytics

**US-10.1.2** – So sánh kỳ trước tự động
> *Tôi muốn biết tháng này so với tháng trước thế nào, không cần tự tính.*

**Acceptance Criteria:**
- [ ] Mỗi KPI card: giá trị kỳ hiện tại + badge so sánh kỳ trước
- [ ] Ví dụ: "Doanh thu tháng 4: 25.000.000đ ↑ +18% so tháng 3"
- [ ] Comparison period tự động theo date range đã chọn (chọn "tháng này" → so với "tháng trước")
- [ ] Toggle: so sánh với kỳ trước / với cùng kỳ năm ngoái

**US-10.1.3** – Alerts và cảnh báo thông minh
> *Tôi muốn được cảnh báo khi có chỉ số bất thường mà không cần tự kiểm tra.*

**Acceptance Criteria:**
- [ ] Alert system trong dashboard: banner màu vàng/đỏ khi:
  - Doanh thu tuần này giảm > 30% so tuần trước
  - Tỉ lệ lấp đầy lớp < 40% trong 7 ngày qua
  - Có học viên YTT không hoạt động > 14 ngày
  - Gói buổi của 3+ học viên sắp hết hạn trong 7 ngày
  - Membership sắp hết gia hạn của 5+ học viên
- [ ] Click alert → navigate đến section liên quan
- [ ] Dismiss alert (không hiện lại cho đến khi có thay đổi)

---

## F10.2 – Revenue Analytics (Doanh thu)

### User Stories

**US-10.2.1** – Tổng quan doanh thu
> *Tôi muốn xem doanh thu theo thời gian, phân loại rõ ràng theo nguồn.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/analytics/revenue`
- [ ] Line chart: doanh thu theo ngày/tuần/tháng (toggle), có thể zoom vào khoảng thời gian
- [ ] Breakdown pie chart theo nguồn:
  - Buổi lẻ (single session)
  - Gói buổi (session pack)
  - Membership
  - YTT 200h
  - Workshop
- [ ] Bảng chi tiết: từng giao dịch (ngày, học viên, sản phẩm, số tiền, currency, trạng thái)
- [ ] Filter: theo currency (VNĐ / USD / SGD / all), theo loại sản phẩm, theo trạng thái

**US-10.2.2** – Doanh thu theo học viên
> *Tôi muốn biết học viên nào đóng góp doanh thu nhiều nhất (LTV – Lifetime Value).*

**Acceptance Criteria:**
- [ ] Bảng: học viên, tổng đã chi (LTV), lần mua đầu tiên, lần mua gần nhất, số giao dịch
- [ ] Sort theo LTV giảm dần
- [ ] Tag học viên VIP (top 20% LTV)
- [ ] Click học viên → profile + lịch sử giao dịch đầy đủ

**US-10.2.3** – Dự báo doanh thu
> *Tôi muốn biết tháng tới dự kiến thu được bao nhiêu từ subscriptions và gói đã bán.*

**Acceptance Criteria:**
- [ ] Section "Doanh thu dự kiến": tổng membership sắp gia hạn trong 30 ngày tới (số tiền)
- [ ] Tổng trả góp YTT sắp đến hạn
- [ ] Biểu đồ "committed revenue" vs "variable revenue" (buổi lẻ)
- [ ] Không dự báo bằng AI (chỉ dựa trên subscription đã có) – tránh sai số

**US-10.2.4** – Export báo cáo doanh thu
> *Tôi cần báo cáo doanh thu để báo cáo thuế hoặc gửi kế toán.*

**Acceptance Criteria:**
- [ ] Nút "Export CSV" và "Export PDF Report"
- [ ] CSV: toàn bộ giao dịch trong kỳ với đầy đủ cột
- [ ] PDF: báo cáo summary đẹp: tổng doanh thu, breakdown, top 10 học viên, biểu đồ
- [ ] Custom date range (ví dụ: export quý 1/2026)
- [ ] Logo My Trầm Yoga trên PDF report

---

## F10.3 – Student Analytics (Học viên)

### User Stories

**US-10.3.1** – Tổng quan học viên
> *Tôi muốn biết cộng đồng học viên của mình đang phát triển như thế nào.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/analytics/students`
- [ ] KPI: Tổng học viên đã đăng ký | Active tháng này | Mới tháng này | Churned (không quay lại > 60 ngày)
- [ ] Line chart: tăng trưởng học viên theo tháng (cumulative + new per month)
- [ ] Phân bổ theo quốc gia/khu vực: Vietnam | Singapore | US | Other (bar chart hoặc map)
- [ ] Phân bổ theo role: Regular | YTT Student | Cựu học viên

**US-10.3.2** – Retention & Churn Analysis
> *Tôi muốn biết học viên có quay lại không và ai đang "rời đi".*

**Acceptance Criteria:**
- [ ] Retention rate: % học viên đặt lớp lần 2 trong 30 ngày sau lớp đầu tiên
- [ ] Monthly retention: cohort chart (học viên đăng ký tháng 1 còn active bao nhiêu % tháng 2, 3...)
- [ ] Danh sách học viên "at-risk": login lần cuối > 30 ngày, booking gần nhất > 45 ngày
- [ ] 1-click: gửi "we miss you" email campaign tới danh sách at-risk

**US-10.3.3** – Booking patterns (Hành vi đặt lớp)
> *Tôi muốn hiểu học viên thường đặt lớp khi nào, lớp nào được ưa thích nhất.*

**Acceptance Criteria:**
- [ ] Heatmap: ngày trong tuần × giờ trong ngày → màu đậm = nhiều booking
- [ ] Lớp phổ biến nhất: ranking theo số bookings và tỉ lệ lấp đầy
- [ ] Average bookings per student per month
- [ ] Peak days và slow days: "Thứ 3 và Thứ 5 sáng là cao điểm. Chủ nhật ít booking nhất."

**US-10.3.4** – Phân tích học viên quốc tế
> *Tôi muốn biết học viên quốc tế (Singapore, Mỹ) đang chiếm bao nhiêu % và hành vi của họ khác VN không.*

**Acceptance Criteria:**
- [ ] Filter "Quốc tế" trong Student Analytics
- [ ] So sánh: VN vs International – LTV, booking frequency, class preference, language (VI/EN)
- [ ] Múi giờ phổ biến nhất của học viên quốc tế (gợi ý thêm lớp online giờ phù hợp)
- [ ] Revenue từ quốc tế: % tổng doanh thu, currency breakdown (USD/SGD vs VNĐ)

---

## F10.4 – Class & Schedule Analytics

### User Stories

**US-10.4.1** – Hiệu quả từng lớp học
> *Tôi muốn biết lớp nào đang chạy tốt, lớp nào nên điều chỉnh.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/analytics/classes`
- [ ] Bảng mỗi lớp: tên, tổng sessions, avg attendance rate (%), avg bookings/session, doanh thu tổng, cancellation rate
- [ ] Sort theo attendance rate hoặc doanh thu
- [ ] Highlight lớp attendance < 50% (cần review)
- [ ] Trend: lớp đang tăng hay giảm popularity (so 30 ngày gần nhất vs 30 ngày trước đó)

**US-10.4.2** – Phân tích tỉ lệ lấp đầy
> *Tôi muốn tối ưu capacity – lớp nào cần tăng chỗ, lớp nào nên giảm giờ.*

**Acceptance Criteria:**
- [ ] Fill rate chart theo lớp: bar chart, line theo thời gian
- [ ] "Consistently full" classes: gợi ý "Mở thêm session hoặc tăng capacity"
- [ ] "Consistently low" classes: gợi ý "Xem lại giờ học, giá, hoặc format"
- [ ] Waitlist to fill rate: lớp nào có waitlist nhiều nhất (nhu cầu cao hơn supply)

**US-10.4.3** – Phân tích cancellation
> *Tôi muốn hiểu học viên hay huỷ lớp nào, huỷ trước bao lâu.*

**Acceptance Criteria:**
- [ ] Cancellation rate theo lớp: %
- [ ] Cancellation timing: phân bổ theo "trước bao lâu" (> 24h / 1–24h / < 1h)
- [ ] Lý do huỷ phổ biến (nếu học viên điền khi huỷ)
- [ ] Late cancellation rate: gợi ý "Lớp yoga sáng thứ 2 có late cancel cao. Cân nhắc nhắc nhở 2h trước."

**US-10.4.4** – Giờ học tối ưu
> *Tôi muốn biết giờ học nào thu hút học viên nhất để sắp xếp lịch mới.*

**Acceptance Criteria:**
- [ ] Heatmap giờ × ngày: booking density
- [ ] Top 5 time slots phổ biến nhất
- [ ] So sánh online vs offline: giờ nào học viên online nhiều hơn
- [ ] Gợi ý: "Giờ 7:00–8:00 sáng thứ 3 và thứ 5 có demand cao nhất. Cân nhắc thêm lớp."

---

## F10.5 – Content Analytics (Nội dung)

### User Stories

**US-10.5.1** – Hiệu quả bài viết và video
> *Tôi muốn biết bài nào được đọc nhiều, video nào được xem nhiều, để biết học viên thích nội dung gì.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/analytics/content`
- [ ] Bảng bài viết: tiêu đề, lượt xem, thời gian đọc trung bình, lượt share, ngày đăng
- [ ] Sort theo lượt xem, share, hoặc engagement
- [ ] Video analytics: lượt xem, watch time trung bình, completion rate (%), click-through từ thumbnail
- [ ] Top 10 bài viết và video mọi thời đại

**US-10.5.2** – Nguồn traffic đến nội dung
> *Tôi muốn biết học viên tìm thấy bài viết của tôi từ đâu: Google, Facebook, hay link trực tiếp.*

**Acceptance Criteria:**
- [ ] Traffic sources: Organic (Google) | Direct | Facebook | Instagram | Email newsletter | Other
- [ ] Pie chart phân bổ nguồn traffic
- [ ] Bài nào được organic traffic nhiều nhất → SEO đang hoạt động tốt
- [ ] Bài nào được referral từ social nhiều nhất → content viral tốt

**US-10.5.3** – Hiệu quả tags và categories
> *Tôi muốn biết chủ đề nào học viên quan tâm nhất.*

**Acceptance Criteria:**
- [ ] Tag performance: lượt xem tổng theo tag, bài trung bình / tag
- [ ] Category ranking: category nào có nhiều lượt xem nhất
- [ ] Gợi ý: "Tag 'Phục hồi cột sống' đang trending. Cân nhắc đăng thêm nội dung về chủ đề này."

**US-10.5.4** – Email newsletter analytics
> *Tôi muốn biết open rate và click rate của các email đã gửi.*

**Acceptance Criteria:**
- [ ] Danh sách email campaigns đã gửi: subject, ngày gửi, số người nhận, open rate %, click rate %
- [ ] So sánh với benchmark trung bình (email marketing yoga ~25% open rate)
- [ ] Ai đã mở email (danh sách, dùng để follow up)
- [ ] Unsubscribe rate theo từng email

---

## F10.6 – YTT Program Analytics

### User Stories

**US-10.6.1** – Tổng quan sức khoẻ chương trình YTT
> *Tôi muốn thấy ngay chương trình YTT đang đi đúng tiến độ không.*

**Acceptance Criteria:**
- [ ] Trang `/dashboard/analytics/ytt`
- [ ] Per cohort dashboard: chọn cohort từ dropdown
- [ ] KPIs: % học viên đúng tiến độ | % chậm | % hoàn thành | Giờ trung bình tích luỹ
- [ ] Progress distribution: histogram phân bổ % hoàn thành (ví dụ: 3 học viên 0–20%, 5 học viên 40–60%, 4 học viên 80–100%)
- [ ] Timeline cohort: tuần hiện tại so với kế hoạch

**US-10.6.2** – Assessment performance
> *Tôi muốn biết học viên đang làm tốt ở phần nào, phần nào cần cải thiện.*

**Acceptance Criteria:**
- [ ] Quiz analytics: mỗi quiz – điểm trung bình, pass rate, câu sai nhiều nhất
- [ ] Assignment analytics: tỉ lệ nộp đúng hạn, điểm trung bình, tỉ lệ nộp lại
- [ ] Practicum scores: điểm trung bình theo từng tiêu chí evaluation
- [ ] Identify weak areas: "75% học viên thất bại Quiz Anatomy Module 4 lần đầu → nội dung cần simplify"

**US-10.6.3** – Hour distribution analytics
> *Tôi muốn xem giờ tích luỹ của cả cohort đang phân bổ đúng chuẩn Yoga Alliance chưa.*

**Acceptance Criteria:**
- [ ] Stacked bar chart: mỗi học viên là 1 bar, màu phân theo category giờ
- [ ] Đường kẻ ngang: ngưỡng tối thiểu từng category
- [ ] Học viên nào dưới ngưỡng nào → highlight màu đỏ
- [ ] Cohort average vs Yoga Alliance requirement: "Cohort đang average 12h Anatomy, cần 20h"

**US-10.6.4** – Completion và Certificate analytics
> *Tôi muốn biết bao nhiêu học viên đã tốt nghiệp và thời gian trung bình hoàn thành.*

**Acceptance Criteria:**
- [ ] Tổng số chứng chỉ đã cấp
- [ ] Thời gian trung bình từ ngày bắt đầu đến khi hoàn thành (trong ngày)
- [ ] Completion rate theo cohort: cohort nào có tỉ lệ tốt nghiệp cao nhất
- [ ] Dropout analysis: học viên bỏ giữa chừng thường bỏ ở giai đoạn nào (module nào)

---

## F10.7 – SEO & Website Analytics

### User Stories

**US-10.7.1** – Tổng quan traffic website
> *Tôi muốn biết có bao nhiêu người vào website, họ xem gì và làm gì.*

**Acceptance Criteria:**
- [ ] Tích hợp Google Analytics 4 (GA4) hoặc Plausible Analytics (privacy-first)
- [ ] Trong dashboard: embed widget tổng quan: sessions, unique visitors, bounce rate, avg time on site
- [ ] Top pages: trang nào được xem nhiều nhất
- [ ] Device breakdown: mobile % vs desktop %
- [ ] Geographic: top quốc gia (VN, SG, US, etc.)

**US-10.7.2** – Conversion funnel
> *Tôi muốn biết bao nhiêu % visitor → đăng ký tài khoản → đặt lớp → mua gói.*

**Acceptance Criteria:**
- [ ] Funnel visualization:
  - Bước 1: Visitor (100%)
  - Bước 2: Xem trang lớp học (X%)
  - Bước 3: Click "Đặt chỗ" (X%)
  - Bước 4: Đăng ký/login (X%)
  - Bước 5: Hoàn thành booking (X%)
- [ ] Drop-off rate từng bước → "30% drop ở bước 3: có thể giá hoặc UX checkout cần cải thiện"
- [ ] Funnel theo landing page: trang nào convert tốt nhất

**US-10.7.3** – SEO keyword performance
> *Tôi muốn biết website đang rank cho từ khoá nào trên Google.*

**Acceptance Criteria:**
- [ ] Tích hợp Google Search Console API
- [ ] Bảng: keyword, impressions, clicks, CTR%, average position
- [ ] Top 20 keywords đang mang traffic
- [ ] Keywords có impressions cao nhưng CTR thấp → cơ hội cải thiện meta title/description
- [ ] Trend: keyword nào đang tăng rank, keyword nào đang giảm

**US-10.7.4** – Trang YTT landing page analytics
> *Tôi muốn biết trang YTT 200h đang convert enrollment tốt không.*

**Acceptance Criteria:**
- [ ] Scroll depth của trang YTT: bao nhiêu % visitor đọc đến cuối
- [ ] Click heatmap (tích hợp Hotjar nếu budget cho phép, hoặc tự track click events)
- [ ] CTA conversion: "Đăng ký ngay" bao nhiêu lần click → bao nhiêu chuyển thành payment
- [ ] "Tải brochure" download rate

---

## F10.8 – Custom Reports

### User Stories

**US-10.8.1** – Tạo báo cáo tuỳ chỉnh
> *Tôi muốn tạo báo cáo kết hợp nhiều chỉ số mà tôi quan tâm nhất.*

**Acceptance Criteria:**
- [ ] Report Builder: chọn metrics muốn hiện (drag từ danh sách vào canvas)
- [ ] Chọn date range và filters
- [ ] Lưu report template (đặt tên, dùng lại)
- [ ] Ví dụ custom report: "Báo cáo tháng cô My Trầm" = Doanh thu + Học viên mới + Bài viết mới + Lớp học summary

**US-10.8.2** – Báo cáo tự động gửi email
> *Tôi muốn nhận báo cáo tóm tắt hàng tuần qua email mà không cần vào dashboard.*

**Acceptance Criteria:**
- [ ] Settings: tạo scheduled report
  - Chọn report template (hoặc mặc định Weekly Summary)
  - Chọn tần suất: hàng ngày / hàng tuần / hàng tháng
  - Chọn ngày và giờ gửi
  - Email nhận (mặc định email cô, có thể thêm email khác)
- [ ] Email gồm: KPI chính, biểu đồ nhúng (inline image), link "Xem chi tiết trên dashboard"
- [ ] Pause / resume scheduled report

**US-10.8.3** – Export linh hoạt
> *Tôi muốn export bất kỳ biểu đồ hoặc bảng nào tôi đang xem.*

**Acceptance Criteria:**
- [ ] Mọi chart: nút download PNG/SVG ở góc trên phải
- [ ] Mọi bảng dữ liệu: nút "Export CSV"
- [ ] PDF report: export toàn bộ section analytics đang xem thành 1 file PDF đẹp
- [ ] Print-friendly layout cho PDF (ẩn nav, sidebar, chỉ giữ content)

---

## F10.9 – Mobile Analytics View

### User Stories

**US-10.9.1** – Xem analytics trên điện thoại
> *Khi không ở máy tính, tôi muốn check nhanh số liệu trên điện thoại.*

**Acceptance Criteria:**
- [ ] Mobile-optimized analytics: layout 1 cột, cards KPI xếp dọc
- [ ] Chỉ hiện KPIs quan trọng nhất trên mobile (không phải toàn bộ charts)
- [ ] Swipe giữa các section: Revenue | Students | Classes | Content
- [ ] Charts responsive, readable trên màn hình 375px
- [ ] Tap vào chart → modal full-screen để đọc rõ hơn

---

## Definition of Done – Epic 10

- [ ] Executive Dashboard load < 3 giây với dữ liệu thật ✓
- [ ] Revenue analytics: breakdown đúng theo loại sản phẩm và currency ✓
- [ ] Student analytics: retention chart, churn list, international breakdown ✓
- [ ] Class analytics: fill rate, cancellation, peak hours heatmap ✓
- [ ] Content analytics: page views, traffic sources, top content ✓
- [ ] YTT analytics: progress distribution, assessment performance, hour chart ✓
- [ ] SEO: Google Search Console tích hợp, keyword ranking ✓
- [ ] Conversion funnel end-to-end ✓
- [ ] Custom reports: tạo, lưu, schedule email ✓
- [ ] Export: CSV, PDF, PNG hoạt động ✓
- [ ] Alerts thông minh khi có chỉ số bất thường ✓
- [ ] Mobile-responsive analytics view ✓
- [ ] Data privacy: không export PII mà không có permission ✓

---

## Phụ lục – Tổng hợp KPIs quan trọng nhất

| Category | KPI | Mục tiêu tham khảo |
|----------|-----|-------------------|
| Revenue | MRR (Monthly Recurring Revenue) | Tăng 10%/tháng |
| Revenue | LTV trung bình / học viên | > 3.000.000đ |
| Students | Monthly Active Students | > 80% tổng học viên |
| Students | Retention rate (tháng 2) | > 60% |
| Classes | Average fill rate | > 70% |
| Classes | Cancellation rate | < 15% |
| Content | Monthly page views | Tăng 15%/tháng |
| Content | Email open rate | > 25% |
| SEO | Organic sessions | Tăng 20%/tháng |
| YTT | Completion rate / cohort | > 85% |
| YTT | Assignment on-time rate | > 90% |

---
*Epic tiếp theo: Epic 11 – Mobile App (PWA / React Native)*
```
