import { Metadata } from 'next'
import { createClient } from '@/lib/supabase-server'
import { getUserBookings } from '@/lib/db/queries'
import { formatDate, formatTime } from '@/lib/utils'
import { Link } from '@/i18n/routing'
import CancelBookingButton from './CancelBookingButton'

export const metadata: Metadata = {
  title: 'Lịch của tôi | My Trầm Yoga',
  description: 'Quản lý các buổi tập đã đăng ký và theo dõi lịch trình cá nhân.',
}

export default async function StudentSchedulePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const isVi = locale === 'vi'
  
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center p-8 text-center">
        <h1 className="font-headline text-3xl font-bold text-primary mb-4">
          {isVi ? 'Bạn chưa đăng nhập' : 'Not logged in'}
        </h1>
        <Link href="/login" className="rounded-full bg-primary px-8 py-3 text-white font-semibold shadow-lg shadow-primary/20">
          {isVi ? 'Đăng nhập ngay' : 'Login now'}
        </Link>
      </div>
    )
  }

  const bookings = await getUserBookings(user.id)

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 md:px-10">
      <header className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-headline text-5xl font-bold text-primary">
            {isVi ? 'Lịch của tôi' : 'My Schedule'}
          </h1>
          <p className="mt-3 text-on-surface-variant max-w-lg">
            {isVi 
              ? 'Theo dõi các buổi tập bạn đã đăng ký và quản lý việc tham gia của mình.' 
              : 'Track your registered sessions and manage your attendance.'}
          </p>
        </div>
        <Link 
          href="/classes" 
          className="inline-flex items-center gap-2 rounded-full border border-primary/20 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          {isVi ? 'Đăng ký thêm lớp' : 'Book more classes'}
        </Link>
      </header>

      {bookings.length === 0 ? (
        <div className="rounded-[2.5rem] bg-surface-container-low border border-dashed border-stone-300 p-16 text-center">
           <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-stone-100 text-stone-400">
             <span className="material-symbols-outlined text-4xl">event_busy</span>
           </div>
           <h3 className="text-xl font-bold text-primary mb-2">
             {isVi ? 'Chưa có buổi tập nào' : 'No sessions booked yet'}
           </h3>
           <p className="text-on-surface-variant mb-8 max-w-sm mx-auto">
             {isVi ? 'Khám phá các lớp học của chúng tôi và bắt đầu hành trình của bạn.' : 'Explore our classes and start your journey today.'}
           </p>
           <Link href="/classes" className="rounded-full bg-primary px-8 py-3 text-white font-semibold">
             {isVi ? 'Khám phá lớp học' : 'Explore classes'}
           </Link>
        </div>
      ) : (
        <div className="grid gap-6">
          {bookings.map((booking: any) => (
            <article 
              key={booking.id} 
              className="group relative flex flex-col gap-6 rounded-[2rem] bg-white p-8 shadow-sm border border-stone-100 transition-all hover:shadow-md md:flex-row md:items-center"
            >
              <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                <span className="text-xs font-bold uppercase">{format(new Date(booking.session.start_at), 'MMM')}</span>
                <span className="text-3xl font-bold font-headline">{format(new Date(booking.session.start_at), 'dd')}</span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                   <span className={['rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider', 
                     booking.status === 'confirmed' ? 'bg-green-50 text-green-700' :
                     booking.status === 'cancelled' ? 'bg-red-50 text-red-600' : 'bg-stone-100 text-stone-600'
                   ].join(' ')}>
                     {isVi 
                       ? (booking.status === 'confirmed' ? 'Đã xác nhận' : booking.status === 'cancelled' ? 'Đã hủy' : 'Chờ')
                       : booking.status
                     }
                   </span>
                </div>
                <h2 className="line-truncate text-2xl font-bold text-primary group-hover:text-secondary transition-colors uppercase">
                   {booking.session.class_type?.name_vi || booking.session.title_override}
                </h2>
                <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-on-surface-variant font-medium">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">schedule</span>
                    {formatTime(booking.session.start_at)} - {formatTime(booking.session.end_at)}
                  </div>
                  <div className="flex items-center gap-2 uppercase">
                    <span className="material-symbols-outlined text-[18px]">{booking.session.format === 'online' ? 'videocam' : 'location_on'}</span>
                    {booking.session.format === 'online' ? 'Online' : 'At Studio'}
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                {booking.status === 'confirmed' && (
                  <CancelBookingButton bookingId={booking.id} locale={locale} />
                )}
                <Link 
                  href={`/classes/${booking.session.class_type?.slug}`}
                  className="rounded-full border border-stone-200 px-5 py-2.5 text-sm font-bold text-stone-500 hover:bg-stone-50 transition-colors"
                >
                  {isVi ? 'Chi tiết' : 'Details'}
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

function format(date: Date, pattern: string) {
  // Simple format helper
  if (pattern === 'MMM') return date.toLocaleString('default', { month: 'short' })
  if (pattern === 'dd') return date.getDate().toString().padStart(2, '0')
  return ''
}
