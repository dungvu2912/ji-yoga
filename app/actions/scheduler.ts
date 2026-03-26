'use server'

import { createClient } from '@/lib/supabase-server'
import { updateAttendance, getSessionBookings, getSessionAttendance } from '@/lib/db/queries'
import { revalidatePath } from 'next/cache'

export async function markAttendanceAction(
  sessionId: string,
  studentId: string,
  status: 'present' | 'late' | 'absent_excused' | 'absent',
  notes?: string
) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      throw new Error('Unauthorized')
    }

    // Verify user is the teacher of this session or an admin
    const { data: session, error: sessError } = await supabase
      .from('class_sessions')
      .select('teacher_id')
      .eq('id', sessionId)
      .single()

    if (sessError || !session || ((session as any).teacher_id !== user.id)) {
      // In a real app, we'd also check if user.role is 'admin' or 'super_admin'
      throw new Error('Forbidden')
    }

    await updateAttendance({
      session_id: sessionId,
      student_id: studentId,
      status,
      notes,
      marked_by: user.id,
      marked_at: new Date().toISOString()
    } as any) // Using any to bypass strict partial type issues with generated schema

    revalidatePath('/dashboard/schedule')
    return { success: true }
  } catch (error: any) {
    console.error('Error in markAttendanceAction:', error)
    return { success: false, error: error.message }
  }
}

export async function getSessionDetailsAction(sessionId: string) {
  try {
    const bookings = await getSessionBookings(sessionId)
    const attendance = await getSessionAttendance(sessionId)
    
    return { success: true, bookings, attendance }
  } catch (error: any) {
    console.error('Error in getSessionDetailsAction:', error)
    return { success: false, error: error.message }
  }
}
