export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const isVi = locale === 'vi'

  return (
    <main className="mx-auto max-w-screen-lg px-6 py-16 md:px-8">
      <h1 className="font-headline text-4xl font-bold text-primary">{isVi ? 'Điều khoản sử dụng' : 'Terms of Service'}</h1>
      <p className="mt-6 text-on-surface-variant">
        {isVi
          ? 'Khi sử dụng nền tảng, bạn đồng ý tuân thủ lịch học, chính sách đặt/hủy, và các quy định cộng đồng của My Trầm Yoga.'
          : 'By using the platform, you agree to follow schedule, booking/cancellation, and community rules of My Trầm Yoga.'}
      </p>
    </main>
  )
}
