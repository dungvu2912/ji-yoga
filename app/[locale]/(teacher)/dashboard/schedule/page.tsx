import { Metadata } from 'next'
import { createClient } from '@/lib/supabase-server'
import { getTeacherDashboardSessions } from '@/lib/db/queries'
import { startOfMonth, endOfMonth, addMonths, subMonths, formatISO } from 'date-fns'
import ScheduleCalendar from './ScheduleCalendar'
import { redirect } from 'next/navigation'

export const metadata: Metadata = {
  title: 'Lịch dạy | My Trầm Yoga',
  description: 'Quản lý lịch dạy và danh sách học viên.',
}

export default async function TeacherSchedulePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect(`/${locale}/login`)
  }

  // Fetch sessions for the current month +/- 1 month
  const now = new Date()
  const startDate = formatISO(subMonths(startOfMonth(now), 1))
  const endDate = formatISO(addMonths(endOfMonth(now), 1))

  const sessions = await getTeacherDashboardSessions(user.id, startDate, endDate)

  // Fetch teacher profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return (
    <ScheduleCalendar 
      sessions={sessions || []} 
      teacherProfile={profile} 
    />
  )
}
