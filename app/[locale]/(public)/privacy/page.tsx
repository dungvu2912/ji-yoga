export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const isVi = locale === 'vi'

  return (
    <main className="mx-auto max-w-screen-lg px-6 py-16 md:px-8">
      <h1 className="font-headline text-4xl font-bold text-primary">{isVi ? 'Chính sách bảo mật' : 'Privacy Policy'}</h1>
      <p className="mt-6 text-on-surface-variant">
        {isVi
          ? 'Chúng tôi chỉ sử dụng thông tin của bạn cho mục đích vận hành lớp học, liên hệ và cải thiện trải nghiệm học tập.'
          : 'We use your information only for class operations, communication, and improving your learning experience.'}
      </p>
    </main>
  )
}
