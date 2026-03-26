import { Metadata } from 'next'
import { Link } from '@/i18n/routing'
import { getActiveYttCohorts } from '@/lib/db/queries'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isVi = locale === 'vi'
  return {
    title: isVi ? 'YTT 200h | My Trầm Yoga' : 'YTT 200h | My Trầm Yoga',
    description: isVi ? 'Chương trình đào tạo giáo viên Yoga 200 giờ.' : '200-hour yoga teacher training program.',
  }
}

export default async function YTTPage({ params }: Props) {
  const { locale } = await params
  const isVi = locale === 'vi'
  const cohorts = await getActiveYttCohorts()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'YTT 200h - My Trầm Yoga',
    provider: { '@type': 'Organization', name: 'My Trầm Yoga' },
  }

  return (
    <main className="bg-[#fef9f2] text-[#1d1c18]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-primary text-white px-6 py-20 md:px-8">
        <div className="mx-auto max-w-screen-xl">
          <h1 className="text-5xl md:text-7xl font-semibold">
            200-Hour <span className="italic font-light">Yoga Teacher Training</span>
          </h1>
          <p className="mt-6 max-w-3xl text-primary-fixed/80">
            {isVi
              ? 'Hành trình trở thành giáo viên yoga chuyên nghiệp, cân bằng giữa kỹ thuật, triết lý và thực hành giảng dạy.'
              : 'A complete path to become a professional yoga teacher with balanced anatomy, philosophy, and teaching practice.'}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/ytt/apply" className="rounded-full bg-secondary px-6 py-3 font-semibold text-on-secondary">
              {isVi ? 'Đăng ký ngay' : 'Apply now'}
            </Link>
            <Link href="/ytt" className="rounded-full border border-white/30 px-6 py-3">
              {isVi ? 'Tải brochure (PDF)' : 'Download brochure (PDF)'}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-screen-xl px-6 py-14 md:px-8">
        <h2 className="text-3xl font-semibold text-primary">{isVi ? 'Tổng quan chương trình' : 'Program overview'}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl bg-white p-5 border border-primary/10"><p className="text-sm uppercase">{isVi ? 'Giờ học' : 'Hours'}</p><p className="text-2xl font-bold">200h</p></div>
          <div className="rounded-2xl bg-white p-5 border border-primary/10"><p className="text-sm uppercase">{isVi ? 'Hình thức' : 'Format'}</p><p className="text-2xl font-bold">{isVi ? 'Online/Hybrid' : 'Online/Hybrid'}</p></div>
          <div className="rounded-2xl bg-white p-5 border border-primary/10"><p className="text-sm uppercase">{isVi ? 'Thời lượng' : 'Duration'}</p><p className="text-2xl font-bold">{isVi ? '6 tháng' : '6 months'}</p></div>
          <div className="rounded-2xl bg-white p-5 border border-primary/10"><p className="text-sm uppercase">{isVi ? 'Ngôn ngữ' : 'Language'}</p><p className="text-2xl font-bold">{isVi ? 'VI/EN' : 'VI/EN'}</p></div>
        </div>
      </section>

      <section className="mx-auto max-w-screen-xl px-6 py-10 md:px-8">
        <h2 className="text-3xl font-semibold text-primary">{isVi ? 'Curriculum Preview' : 'Curriculum Preview'}</h2>
        <div className="mt-5 space-y-3">
          {[
            isVi ? 'Kỹ thuật Asana, định tuyến và chỉnh sửa an toàn' : 'Asana techniques, cueing and safe adjustments',
            isVi ? 'Triết lý Yoga, Pranayama và Thiền' : 'Yoga philosophy, pranayama and meditation',
            isVi ? 'Giải phẫu học ứng dụng cho giảng dạy' : 'Applied anatomy for teaching',
            isVi ? 'Teaching practicum và đánh giá cuối kỳ' : 'Teaching practicum and final assessment',
          ].map((line) => (
            <article key={line} className="rounded-xl border border-primary/10 bg-white p-4">{line}</article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-screen-xl px-6 py-10 md:px-8">
        <h2 className="text-3xl font-semibold text-primary">{isVi ? 'Lịch khai giảng' : 'Upcoming cohorts'}</h2>
        <div className="mt-5 space-y-3">
          {cohorts.length === 0 && <p className="text-on-surface-variant">{isVi ? 'Chưa có cohort mở mới.' : 'No active cohorts currently.'}</p>}
          {cohorts.map((cohort: any) => {
            const status = cohort.status === 'active' ? (isVi ? 'Đang mở' : 'Open') : cohort.status === 'upcoming' ? (isVi ? 'Sắp mở' : 'Upcoming') : (isVi ? 'Hết chỗ' : 'Closed')
            return (
              <article key={cohort.id} className="rounded-xl border border-primary/10 bg-white p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-primary">{isVi ? cohort.name_vi : (cohort.name_en || cohort.name_vi)}</p>
                  <p className="text-sm text-on-surface-variant">{cohort.start_date} - {cohort.end_date}</p>
                </div>
                <span className="rounded-full bg-surface-container px-3 py-1 text-sm">{status}</span>
              </article>
            )
          })}
        </div>
      </section>

      <section className="mx-auto max-w-screen-xl px-6 py-10 md:px-8">
        <h2 className="text-3xl font-semibold text-primary">{isVi ? 'Học phí & Thanh toán' : 'Tuition & Payment'}</h2>
        <p className="mt-3 text-on-surface-variant">
          {isVi
            ? 'Hỗ trợ thanh toán full hoặc trả góp 2-3 đợt. Chính sách hoàn tiền áp dụng theo từng cohort.'
            : 'Full payment and 2-3 installments are supported. Refund policy applies by cohort.'}
        </p>
      </section>

      <section className="mx-auto max-w-screen-xl px-6 py-14 md:px-8">
        <h2 className="text-3xl font-semibold text-primary">{isVi ? 'FAQ' : 'FAQ'}</h2>
        <div className="mt-5 space-y-3">
          {[
            isVi ? 'Người mới có tham gia được không?' : 'Can beginners join?',
            isVi ? 'Có ghi hình bài giảng không?' : 'Are sessions recorded?',
            isVi ? 'Chứng chỉ có giá trị quốc tế không?' : 'Is the certificate internationally recognized?',
            isVi ? 'Có hỗ trợ sau tốt nghiệp không?' : 'Is there post-graduation mentorship?',
          ].map((q) => (
            <article key={q} className="rounded-xl border border-primary/10 bg-white p-4">{q}</article>
          ))}
        </div>
      </section>
    </main>
  )
}
