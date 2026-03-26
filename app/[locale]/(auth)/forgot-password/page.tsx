import { Link } from '@/i18n/routing'
import ForgotPasswordForm from './forgot-password-form'

export default async function ForgotPasswordPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  return (
    <main className="mx-auto w-full max-w-lg px-4 py-16">
      <div className="rounded-3xl border border-outline-variant/30 bg-white/70 p-8 shadow-sm">
        <h1 className="text-3xl font-headline font-bold text-primary">Quên mật khẩu</h1>
        <p className="mt-2 text-sm text-on-surface-variant">
          Nhập email đã đăng ký. Chúng tôi sẽ gửi liên kết đặt lại mật khẩu (hiệu lực 1 giờ).
        </p>

        <div className="mt-8">
          <ForgotPasswordForm locale={locale} />
        </div>

        <div className="mt-6 text-sm">
          <Link href="/login" className="font-medium text-secondary hover:underline">
            Quay lại đăng nhập
          </Link>
        </div>
      </div>
    </main>
  )
}
