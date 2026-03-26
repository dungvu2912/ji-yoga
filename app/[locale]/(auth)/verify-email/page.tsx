import { Link } from '@/i18n/routing'
import ResendVerificationButton from './resend-verification-button'

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>
}) {
  const { email } = await searchParams

  return (
    <main className="mx-auto w-full max-w-xl px-4 py-16">
      <h1 className="text-3xl font-semibold">Kiem tra email cua ban</h1>
      <p className="mt-3 text-zinc-600">
        Chung toi da gui lien ket xac nhan den{' '}
        <span className="font-medium text-zinc-900">{email ?? 'hop thu cua ban'}</span>.
      </p>
      <p className="mt-2 text-sm text-zinc-500">
        Link xác nhận có hiệu lực trong 24 giờ. Sau khi xác nhận, bạn có thể đăng nhập ngay.
      </p>
      <div className="mt-6">{email ? <ResendVerificationButton email={email} /> : null}</div>
      <Link
        href="/login"
        className="mt-8 inline-block rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-800"
      >
        Quay lai dang nhap
      </Link>
    </main>
  )
}
