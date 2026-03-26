import { Link } from '@/i18n/routing'
import ResetPasswordForm from './reset-password-form'

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>
}) {
  const params = await searchParams
  const code = params.code ?? ''

  return (
    <main className="mx-auto w-full max-w-lg px-4 py-16">
      <div className="rounded-3xl border border-outline-variant/30 bg-white/70 p-8 shadow-sm">
        <h1 className="text-3xl font-headline font-bold text-primary">Đặt lại mật khẩu</h1>
        <p className="mt-2 text-sm text-on-surface-variant">
          Liên kết đặt lại mật khẩu có hiệu lực trong 1 giờ kể từ khi gửi email.
        </p>

        {!code && (
          <div className="mt-6 rounded-xl bg-error-container px-4 py-3 text-sm text-on-error-container">
            Liên kết không hợp lệ hoặc đã hết hạn. Vui lòng yêu cầu gửi lại email đặt lại mật khẩu.
          </div>
        )}

        <div className="mt-8">
          <ResetPasswordForm code={code} />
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
