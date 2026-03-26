'use client'

import { useEffect, useMemo, useState, useTransition } from 'react'
import Link from 'next/link'
import { SupabaseClassSession, SupabaseBooking, SupabaseAttendance } from '@/lib/db/types'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, parseISO, startOfWeek, endOfWeek } from 'date-fns'
import { getSessionDetailsAction, markAttendanceAction } from '@/app/actions/scheduler'
import { toast } from 'sonner'

type SessionTone = 'primary' | 'secondary' | 'tertiary' | 'solid'

interface ScheduleCalendarProps {
  sessions: SupabaseClassSession[]
  teacherProfile: any
}

const weekDays = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']

const toneClassMap: Record<SessionTone, string> = {
  primary: 'bg-primary/10 text-primary',
  secondary: 'bg-secondary/10 text-secondary',
  tertiary: 'bg-amber-700/10 text-amber-800',
  solid: 'bg-primary text-on-primary',
}

export default function ScheduleCalendar({ sessions, teacherProfile }: ScheduleCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [isPending, startTransition] = useTransition()
  
  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 })
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 })

  const calendarDays = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd,
  })

  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(sessions[0]?.id || null)
  const [details, setDetails] = useState<{ bookings: SupabaseBooking[], attendance: SupabaseAttendance[] } | null>(null)
  const [isLoadingDetails, setIsLoadingDetails] = useState(false)

  const selectedSession = sessions.find(s => s.id === selectedSessionId)

  useEffect(() => {
    if (selectedSessionId) {
      setIsLoadingDetails(true)
      getSessionDetailsAction(selectedSessionId).then(res => {
        if (res.success) {
          setDetails({ bookings: res.bookings || [], attendance: res.attendance || [] })
        }
        setIsLoadingDetails(false)
      })
    }
  }, [selectedSessionId])

  const handleMarkAttendance = async (studentId: string, status: 'present' | 'absent' | 'late' | 'absent_excused') => {
    if (!selectedSessionId) return

    startTransition(async () => {
      const res = await markAttendanceAction(selectedSessionId, studentId, status)
      if (res.success) {
        toast.success('Đã cập nhật điểm danh')
        // Refresh details
        const detailsRes = await getSessionDetailsAction(selectedSessionId)
        if (detailsRes.success) {
          setDetails({ bookings: detailsRes.bookings || [], attendance: detailsRes.attendance || [] })
        }
      } else {
        toast.error('Lỗi: ' + res.error)
      }
    })
  }

  const getSessionTone = (session: SupabaseClassSession): SessionTone => {
    if (session.format === 'online') return 'primary'
    if (session.format === 'offline') return 'secondary'
    return 'tertiary'
  }

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-background px-4 pb-24 pt-8 sm:px-6 lg:px-10">
      <section className="mb-8 flex flex-col gap-4 xl:mb-10 xl:flex-row xl:items-center xl:justify-between">
        <div className="inline-flex w-fit items-center gap-1 rounded-full bg-surface-container-low p-1.5">
          <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm sm:px-6">Tháng</button>
          <button className="rounded-full px-4 py-2 text-sm font-medium text-on-surface-variant transition-colors hover:bg-white/70 sm:px-6">Tuần</button>
          <button className="rounded-full px-4 py-2 text-sm font-medium text-on-surface-variant transition-colors hover:bg-white/70 sm:px-6">
            Danh sách
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <button 
              onClick={() => setCurrentDate(d => new Date(d.setMonth(d.getMonth() - 1)))}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 text-primary transition-colors hover:bg-white"
            >
              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            </button>
            <p className="min-w-[200px] text-center font-headline text-4xl font-semibold leading-none text-primary uppercase">
              {format(currentDate, 'MMMM, yyyy')}
            </p>
            <button 
              onClick={() => setCurrentDate(d => new Date(d.setMonth(d.getMonth() + 1)))}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 text-primary transition-colors hover:bg-white"
            >
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </div>
          <button 
            onClick={() => setCurrentDate(new Date())}
            className="text-sm font-semibold text-primary/70 transition-colors hover:text-primary"
          >
            Hôm nay
          </button>
          <Link
            href={`/dashboard/classes/new`}
            className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-on-secondary shadow-lg shadow-secondary/20 transition-transform hover:scale-[1.01]"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Tạo lớp học mới
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_25rem]">
        <div className="overflow-hidden rounded-[2rem] border border-stone-200/70 bg-white shadow-sm">
          <div className="grid grid-cols-7 border-b border-stone-200/70 bg-surface-container-low px-2 py-4 text-center">
            {weekDays.map((day) => (
              <div key={day} className="text-xs font-bold uppercase tracking-[0.16em] text-primary/40">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7">
            {calendarDays.map((date, index) => {
              const dateSessions = sessions.filter(s => isSameDay(parseISO(s.start_at), date))
              const isToday = isSameDay(date, new Date())
              const isCurrentMonth = date.getMonth() === currentDate.getMonth()

              return (
                <article
                  key={date.toString()}
                  className={[
                    'min-h-[124px] border-b border-r border-stone-200/60 p-2.5 transition-colors hover:bg-surface-container-low/30 sm:min-h-[140px] sm:p-3',
                    isToday ? 'bg-primary/5 ring-1 ring-inset ring-primary/20' : '',
                    !isCurrentMonth ? 'opacity-40' : ''
                  ].join(' ')}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className={['text-sm font-bold', isToday ? 'text-primary' : 'text-stone-500'].join(' ')}>
                      {format(date, 'd')}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {dateSessions.map(session => (
                      <button
                        key={session.id}
                        onClick={() => setSelectedSessionId(session.id)}
                        className={[
                          'group flex flex-col rounded-xl p-1.5 text-left transition-all hover:scale-[1.02] active:scale-[0.98]',
                          toneClassMap[getSessionTone(session)],
                          selectedSessionId === session.id ? 'ring-2 ring-primary ring-offset-1' : ''
                        ].join(' ')}
                      >
                        <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                          {format(parseISO(session.start_at), 'HH:mm')}
                        </span>
                        <span className="truncate text-[11px] font-bold leading-tight">
                          {session.title_override || session.class_type?.name_vi || 'Class'}
                        </span>
                        <div className="mt-1 flex items-center justify-between opacity-80">
                           <span className="text-[9px] font-medium">{session.current_booking}/{session.max_capacity}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        {/* Detail Panel */}
        <aside className="sticky top-24 self-start rounded-[2rem] border border-stone-200/70 bg-white p-8 shadow-sm">
          {selectedSession ? (
            <>
              <div className="mb-8 flex items-start justify-between">
                <div>
                   <h2 className="font-headline text-3xl font-bold text-primary">
                     {selectedSession.title_override || selectedSession.class_type?.name_vi}
                   </h2>
                   <p className="mt-1 text-sm font-medium text-stone-500">Giảng viên: {selectedSession.teacher?.display_name || 'My Tràm'}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                  <span className="material-symbols-outlined text-[24px]">self_improvement</span>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-primary">
                    <span className="material-symbols-outlined text-[20px]">schedule</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-primary uppercase">
                       {format(parseISO(selectedSession.start_at), 'HH:mm')} - {format(parseISO(selectedSession.end_at), 'HH:mm')}
                    </p>
                    <p className="text-xs text-stone-500">{format(parseISO(selectedSession.start_at), 'EEEE, MMM d, yyyy')}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-primary">
                    <span className="material-symbols-outlined text-[20px]">{selectedSession.format === 'online' ? 'videocam' : 'location_on'}</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-primary uppercase">{selectedSession.format === 'online' ? 'Học trực tuyến' : 'Học tại Studio'}</p>
                    <p className="text-xs text-stone-500">{selectedSession.location_name || selectedSession.zoom_meeting_id || 'Chưa cập nhật'}</p>
                  </div>
                </div>

                <div className="rounded-2xl bg-surface-container-low p-5">
                   <div className="mb-4 flex items-center justify-between">
                      <p className="text-sm font-bold text-primary">{selectedSession.current_booking} / {selectedSession.max_capacity} Học viên đã đăng ký</p>
                      <span className="text-xs font-bold text-secondary">{Math.round((selectedSession.current_booking / (selectedSession.max_capacity || 1)) * 100)}%</span>
                   </div>
                   <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200">
                      <div 
                        className="h-full bg-secondary transition-all" 
                        style={{ width: `${(selectedSession.current_booking / (selectedSession.max_capacity || 1)) * 100}%` }}
                      />
                   </div>
                </div>
              </div>

              <div className="mt-10">
                <div className="mb-4 flex items-center justify-between">
                  <p className="font-headline text-lg font-bold text-primary">Học viên tham gia</p>
                  <Link href={`/dashboard/classes/${selectedSession.id}/students`} className="text-xs font-bold text-stone-400 hover:text-primary">Xem tất cả</Link>
                </div>
                
                {isLoadingDetails ? (
                  <p className="text-sm text-stone-400 animate-pulse">Đang tải danh sách...</p>
                ) : details?.bookings.length ? (
                  <div className="space-y-3">
                    {details.bookings.map(booking => {
                      const studentAttendance = details.attendance.find(a => a.student_id === booking.student_id)
                      return (
                        <div key={booking.id} className="flex items-center justify-between rounded-xl border border-stone-100 p-3 transition-colors hover:bg-stone-50">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-stone-100 flex items-center justify-center text-xs font-bold text-stone-400">
                              {booking.student?.display_name?.charAt(0) || 'U'}
                            </div>
                            <div>
                               <p className="text-sm font-medium text-primary">{booking.student?.display_name || 'Học viên'}</p>
                               <span className="text-[10px] text-stone-400 uppercase font-bold">{booking.status}</span>
                            </div>
                          </div>
                          <div className="flex gap-1">
                             <button 
                               onClick={() => handleMarkAttendance(booking.student_id, 'present')}
                               disabled={isPending || studentAttendance?.status === 'present'}
                               title="Đã tham gia"
                               className={['p-1.5 rounded-lg transition-colors', studentAttendance?.status === 'present' ? 'bg-green-100 text-green-600' : 'hover:bg-green-50 text-stone-300'].join(' ')}
                             >
                               <span className="material-symbols-outlined text-[18px]">check_circle</span>
                             </button>
                             <button 
                               onClick={() => handleMarkAttendance(booking.student_id, 'absent')}
                               disabled={isPending || studentAttendance?.status === 'absent'}
                               title="Vắng mặt"
                               className={['p-1.5 rounded-lg transition-colors', studentAttendance?.status === 'absent' ? 'bg-red-100 text-red-600' : 'hover:bg-red-50 text-stone-300'].join(' ')}
                             >
                               <span className="material-symbols-outlined text-[18px]">cancel</span>
                             </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <p className="text-sm text-stone-500 italic">Chưa có học viên nào đăng ký.</p>
                )}
              </div>

              <div className="mt-10 flex gap-3">
                {selectedSession.format === 'online' && selectedSession.zoom_meeting_id && (
                  <button className="flex-1 rounded-full bg-primary py-3 text-sm font-bold text-on-primary shadow-lg shadow-primary/20 transition-all hover:opacity-90">
                    Mở link Zoom
                  </button>
                )}
                <button className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 text-stone-400 transition-colors hover:bg-stone-50 hover:text-primary">
                  <span className="material-symbols-outlined text-[18px]">more_vert</span>
                </button>
              </div>
            </>
          ) : (
            <div className="flex h-64 flex-col items-center justify-center text-center">
               <span className="material-symbols-outlined text-4xl text-stone-300">event_note</span>
               <p className="mt-4 text-sm font-medium text-stone-400">Chọn một buổi tập để xem chi tiết</p>
            </div>
          )}
        </aside>
      </section>
    </div>
  )
}
