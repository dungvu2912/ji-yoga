import { Metadata } from 'next'
import ContactForm from '@/components/contact/contact-form'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const isVi = locale === 'vi'
  return {
    title: isVi ? 'Liên hệ | My Trầm Yoga' : 'Contact | My Trầm Yoga',
    description: isVi ? 'Gửi câu hỏi cho My Trầm Yoga.' : 'Send your inquiry to My Trầm Yoga.',
  }
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const isVi = locale === 'vi'

  return (
    <main className="mx-auto w-full max-w-screen-xl px-6 py-16 md:px-8">
      <h1 className="font-headline text-5xl font-bold text-primary">{isVi ? 'Liên hệ' : 'Contact'}</h1>
      <p className="mt-4 max-w-2xl text-on-surface-variant">
        {isVi ? 'Bạn có thể gửi câu hỏi qua form bên dưới. Cô sẽ phản hồi trong 24h.' : 'Please send your question via the form below. You will receive a reply within 24h.'}
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ContactForm locale={locale} />
          <p className="mt-3 text-xs text-on-surface-variant">reCAPTCHA v3 enabled when `RECAPTCHA_SECRET_KEY` is configured.</p>
        </div>
        <aside className="rounded-3xl bg-surface-container-low p-6">
          <h2 className="font-semibold text-primary">{isVi ? 'Thông tin liên hệ' : 'Contact details'}</h2>
          <ul className="mt-4 space-y-3 text-sm text-on-surface-variant">
            <li>Email: namaste@mytramyoga.vn</li>
            <li>Phone: +84 90 123 4567</li>
            <li>Zalo/WhatsApp: +84 90 123 4567</li>
            <li>Address: 123 Đường Thiền Định, Quận 1, TP.HCM</li>
          </ul>
        </aside>
      </div>
    </main>
  )
}
