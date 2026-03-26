import { Link } from '@/i18n/routing'

export default async function UnauthorizedPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>
}) {
  const { reason } = await searchParams
  const isYttOnly = reason === 'ytt_required'

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-20 text-center">
      <h1 className="text-3xl font-semibold text-zinc-900">Khong co quyen truy cap</h1>
      <p className="mt-3 text-zinc-600">
        {isYttOnly
          ? 'Ban chua dang ky chuong trinh YTT 200h.'
          : 'Tai khoan cua ban khong duoc phep vao khu vuc nay.'}
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link
          href="/learn"
          className="rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-800"
        >
          Den khu hoc vien
        </Link>
        <Link
          href="/dashboard"
          className="rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-100"
        >
          Den dashboard
        </Link>
      </div>
    </main>
  )
}
