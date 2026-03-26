import { Metadata } from 'next'
import { Link } from '@/i18n/routing'
import { getClassTypeBySlug, getUpcomingSessionsByClassTypeSlug } from '@/lib/db/queries'
import { formatDate, formatTime } from '@/lib/utils'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase-server'
import BookingButton from './BookingButton'

type Props = {
  params: Promise<{ locale: string; slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const isVi = locale === 'vi'
  const classType = await getClassTypeBySlug(slug)

  if (!classType) {
    return {
      title: isVi ? 'Không tìm thấy lớp' : 'Class not found',
    }
  }

  const title = isVi ? classType.name_vi : (classType.name_en || classType.name_vi)
  const description = isVi ? classType.description_vi : (classType.description_en || classType.description_vi)

  return {
    title: `${title} | My Trầm Yoga`,
    description: description || undefined,
  }
}

export default async function ClassDetailPage({ params }: Props) {
  const { locale, slug } = await params
  const isVi = locale === 'vi'
  const classType = await getClassTypeBySlug(slug)

  if (!classType) notFound()

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const sessions = await getUpcomingSessionsByClassTypeSlug(slug, 20)
  
  // Fetch user bookings for these sessions if logged in
  let userBookingIds: string[] = []
  if (user) {
    const { data: bookings } = await supabase
      .from('bookings')
      .select('session_id')
      .eq('student_id', user.id)
      .in('session_id', sessions.map(s => s.id))
    
    userBookingIds = (bookings as any)?.map((b: any) => b.session_id) || []
  }

  const title = isVi ? classType.name_vi : (classType.name_en || classType.name_vi)
  const description = isVi ? classType.description_vi : (classType.description_en || classType.description_vi)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: title,
    description,
    provider: {
      '@type': 'Organization',
      name: 'My Trầm Yoga',
    },
  }

  return (
    <main className="mx-auto w-full max-w-screen-xl px-6 py-14 md:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="mb-6 text-sm text-on-surface-variant">
        <Link href="/classes" className="hover:text-primary">{isVi ? 'Lớp học' : 'Classes'}</Link>
        <span> / </span>
        <span>{title}</span>
      </nav>

      <h1 className="font-headline text-5xl font-bold text-primary">{title}</h1>
      <p className="mt-5 max-w-3xl text-on-surface-variant">{description}</p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl bg-surface-container-low p-5">
          <p className="text-xs uppercase tracking-[0.14em] text-on-surface-variant">{isVi ? 'Thời lượng' : 'Duration'}</p>
          <p className="mt-2 text-xl font-semibold">{classType.duration_min} {isVi ? 'phút' : 'mins'}</p>
        </div>
        <div className="rounded-2xl bg-surface-container-low p-5">
          <p className="text-xs uppercase tracking-[0.14em] text-on-surface-variant">{isVi ? 'Sức chứa' : 'Capacity'}</p>
          <p className="mt-2 text-xl font-semibold">{classType.max_capacity}</p>
        </div>
        <div className="rounded-2xl bg-surface-container-low p-5">
          <p className="text-xs uppercase tracking-[0.14em] text-on-surface-variant">{isVi ? 'Giá' : 'Price'}</p>
          <p className="mt-2 text-xl font-semibold">
            {classType.default_price ? Number(classType.default_price).toLocaleString(isVi ? 'vi-VN' : 'en-US') : (isVi ? 'Liên hệ' : 'Contact')}
          </p>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-primary">{isVi ? 'Lịch sắp tới' : 'Upcoming schedule'}</h2>
        <div className="mt-4 space-y-3">
          {sessions.length === 0 && (
            <p className="text-on-surface-variant">{isVi ? 'Hiện chưa có lịch mở.' : 'No upcoming sessions yet.'}</p>
          )}
          {sessions.map((session) => {
            const isFull = (session.current_booking || 0) >= (session.max_capacity || classType.max_capacity || 0)
            const isBooked = userBookingIds.includes(session.id)

            return (
              <article key={session.id} className="flex items-center justify-between rounded-xl border border-primary/10 p-4 transition-colors hover:bg-primary/[0.02]">
                <div>
                  <p className="font-medium text-primary">
                    {formatDate(session.start_at)} · {formatTime(session.start_at)} - {formatTime(session.end_at)}
                  </p>
                  <div className="mt-1 flex items-center gap-3">
                    <span className="text-xs text-on-surface-variant uppercase font-bold">{session.format}</span>
                    <span className="h-1 w-1 rounded-full bg-stone-300" />
                    <span className="text-xs text-on-surface-variant">
                      {session.current_booking || 0} / {session.max_capacity || classType.max_capacity} {isVi ? 'chỗ' : 'slots'}
                    </span>
                  </div>
                </div>
                
                <BookingButton 
                  sessionId={session.id}
                  isLoggedIn={!!user}
                  isFull={isFull}
                  isBooked={isBooked}
                  locale={locale}
                />
              </article>
            )
          })}
        </div>
      </section>

      {!user && (
        <div className="mt-10 p-6 rounded-3xl bg-surface-container-low border border-primary/5">
          <p className="text-on-surface-variant mb-4">
            {isVi ? 'Bạn cần đăng nhập để xem lịch và đặt chỗ thuận tiện hơn.' : 'Please login to view schedules and book more easily.'}
          </p>
          <Link href="/login" className="inline-flex rounded-full bg-primary px-6 py-3 text-white font-semibold">
            {isVi ? 'Đăng nhập ngay' : 'Login now'}
          </Link>
        </div>
      )}
    </main>
  )
}
