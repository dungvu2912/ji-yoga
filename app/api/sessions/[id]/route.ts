import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase-server'
import { createAdminClient } from '@/lib/supabase-admin'
import { notifySessionCancelled } from '@/lib/notifications'
import type { ApiResponse } from '@/types'
import type { SessionsRow, ClassesRow, BookingsRow, UsersRow } from '@/types/database'

// ── Helpers ──────────────────────────────────────────────────────────────────

function json<T>(data: T, status = 200) {
  return NextResponse.json(data, { status })
}

function error(message: string, status = 400) {
  return NextResponse.json({ success: false, error: message } satisfies ApiResponse<never>, { status })
}

type RouteContext = { params: Promise<{ id: string }> }

type SessionDetail = SessionsRow & {
  class: ClassesRow
}

type TeacherSessionDetail = SessionDetail & {
  bookings: Array<
    BookingsRow & {
      student: Pick<UsersRow, 'id' | 'full_name' | 'email' | 'avatar_url'>
    }
  >
  booking_count: number
  available_slots: number
}

type StudentSessionDetail = SessionDetail & {
  booking_count: number
  available_slots: number
  user_booking_status: 'none' | 'confirmed' | 'waitlist'
  user_booking: BookingsRow | null
}

// ── GET: session detail ──────────────────────────────────────────────────────

export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { id } = await params
    const supabase = await createClient()

    // ── Optional auth ──
    const {
      data: { user },
    } = await supabase.auth.getUser()

    let userRole: string | null = null
    if (user) {
      const { data: dbUser } = await supabase
        .from('users')
        .select('role')
        .eq('id', user.id)
        .single()
      userRole = (dbUser as any)?.role ?? null
    }

    const isTeacher = userRole === 'teacher'

    // ── Fetch session with class ──
    const { data: session, error: sessionError } = await supabase
      .from('sessions')
      .select('*, class:classes!inner(*)')
      .eq('id', id)
      .maybeSingle()

    if (sessionError) {
      console.error('[sessions/[id]/GET] DB error:', sessionError.message)
      return error('Không thể tải buổi học', 500)
    }

    if (!session) {
      return error('Không tìm thấy buổi học', 404)
    }

    const sessionAny = session as any
    const classData = sessionAny.class as unknown as ClassesRow

    // Non-teachers can only see sessions of published classes
    if (!isTeacher && !classData.is_published) {
      return error('Không tìm thấy buổi học', 404)
    }

    // ── Get booking count ──
    const { data: bookings, error: bookingsError } = await supabase
      .from('bookings')
      .select('*')
      .eq('session_id', id)
      .in('status', ['confirmed', 'waitlist'])

    if (bookingsError) {
      console.error('[sessions/[id]/GET] Bookings error:', bookingsError.message)
      return error('Không thể tải thông tin đặt chỗ', 500)
    }

    const bookingsAny = (bookings ?? []) as any[]
    const confirmedCount = bookingsAny.filter((b) => b.status === 'confirmed').length
    const availableSlots = Math.max(0, classData.max_slots - confirmedCount)

    if (isTeacher) {
      // ── Teacher view: full booking list with student info ──
      const studentIds = bookingsAny.map((b) => b.student_id)

      let studentsMap = new Map<string, Pick<UsersRow, 'id' | 'full_name' | 'email' | 'avatar_url'>>()

      if (studentIds.length > 0) {
        const { data: students } = await supabase
          .from('users')
          .select('id, full_name, email, avatar_url')
          .in('id', studentIds)

        for (const s of (students ?? []) as any[]) {
          studentsMap.set(s.id, s)
        }
      }

      const bookingsWithStudents = bookingsAny.map((b: any) => ({
        ...b,
        student: studentsMap.get(b.student_id) ?? {
          id: b.student_id,
          full_name: 'Unknown',
          email: '',
          avatar_url: null,
        },
      }))

      const result: TeacherSessionDetail = {
        id: sessionAny.id,
        class_id: sessionAny.class_id,
        starts_at: sessionAny.starts_at,
        ends_at: sessionAny.ends_at,
        status: sessionAny.status,
        notes: sessionAny.notes,
        created_at: sessionAny.created_at,
        class: classData,
        bookings: bookingsWithStudents,
        booking_count: confirmedCount,
        available_slots: availableSlots,
      }

      return json<ApiResponse<TeacherSessionDetail>>({
        success: true,
        data: result,
      })
    } else {
      // ── Student / public view ──
      let userBookingStatus: 'none' | 'confirmed' | 'waitlist' = 'none'
      let userBooking: BookingsRow | null = null

      if (user) {
        const found = bookingsAny.find((b: any) => b.student_id === user.id)
        if (found) {
          userBookingStatus = found.status as 'confirmed' | 'waitlist'
          userBooking = found
        }
      }

      const result: StudentSessionDetail = {
        id: sessionAny.id,
        class_id: sessionAny.class_id,
        starts_at: sessionAny.starts_at,
        ends_at: sessionAny.ends_at,
        status: sessionAny.status,
        notes: sessionAny.notes,
        created_at: sessionAny.created_at,
        class: classData,
        booking_count: confirmedCount,
        available_slots: availableSlots,
        user_booking_status: userBookingStatus,
        user_booking: userBooking,
      }

      return json<ApiResponse<StudentSessionDetail>>({
        success: true,
        data: result,
      })
    }
  } catch (err) {
    console.error('[sessions/[id]/GET] Unexpected error:', err)
    return error('Lỗi hệ thống', 500)
  }
}

// ── PATCH: update session (teacher only) ─────────────────────────────────────

export async function PATCH(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { id } = await params
    const supabase = await createClient()

    // ── Auth check ──
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return error('Vui lòng đăng nhập', 401)
    }

    const { data: dbUser } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()

    if (!dbUser || (dbUser as any).role !== 'teacher') {
      return error('Chỉ giáo viên mới có thể cập nhật buổi học', 403)
    }

    // ── Validate session exists ──
    const { data: existing } = await supabase
      .from('sessions')
      .select('id, status')
      .eq('id', id)
      .maybeSingle()

    if (!existing) {
      return error('Không tìm thấy buổi học', 404)
    }

    const existingAny = existing as any
    if (existingAny.status === 'cancelled') {
      return error('Không thể cập nhật buổi học đã hủy', 409)
    }

    // ── Parse body ──
    const body = (await request.json()) as Record<string, unknown>

    const allowedFields = [
      'starts_at',
      'ends_at',
      'notes',
      'status',
    ] as const

    const updateData: Record<string, unknown> = {}
    for (const field of allowedFields) {
      if (field in body) {
        updateData[field] = body[field]
      }
    }

    if (Object.keys(updateData).length === 0) {
      return error('Không có dữ liệu cần cập nhật', 422)
    }

    // ── Validate time consistency if both dates are being updated ──
    if (updateData.starts_at && updateData.ends_at) {
      if (new Date(updateData.ends_at as string) <= new Date(updateData.starts_at as string)) {
        return error('Thời gian kết thúc phải sau thời gian bắt đầu', 422)
      }
    }

    const { data: updated, error: updateError } = await (supabase
      .from('sessions') as any)
      .update(updateData)
      .eq('id', id)
      .select()
      .single()

    if (updateError) {
      console.error('[sessions/[id]/PATCH] Update error:', updateError.message)
      return error('Không thể cập nhật buổi học', 500)
    }

    return json<ApiResponse<SessionsRow>>({ success: true, data: updated })
  } catch (err) {
    console.error('[sessions/[id]/PATCH] Unexpected error:', err)
    return error('Lỗi hệ thống', 500)
  }
}

// ── DELETE: cancel session (teacher only) ────────────────────────────────────

export async function DELETE(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { id } = await params
    const supabase = await createClient()

    // ── Auth check ──
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return error('Vui lòng đăng nhập', 401)
    }

    const { data: dbUser } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()

    if (!dbUser || (dbUser as any).role !== 'teacher') {
      return error('Chỉ giáo viên mới có thể hủy buổi học', 403)
    }

    // ── Fetch session + class ──
    const { data: session, error: sessionError } = await supabase
      .from('sessions')
      .select('*, class:classes(*)')
      .eq('id', id)
      .maybeSingle()

    if (sessionError || !session) {
      return error('Không tìm thấy buổi học', 404)
    }

    const deleteSessionAny = session as any
    if (deleteSessionAny.status === 'cancelled') {
      return error('Buổi học này đã bị hủy trước đó', 409)
    }

    const classData = deleteSessionAny.class as unknown as ClassesRow

    // ── Get all confirmed bookings for this session ──
    const { data: confirmedBookings, error: bookingsError } = await supabase
      .from('bookings')
      .select('*')
      .eq('session_id', id)
      .eq('status', 'confirmed')

    if (bookingsError) {
      console.error('[sessions/[id]/DELETE] Bookings error:', bookingsError.message)
      return error('Không thể tải thông tin đặt chỗ', 500)
    }

    // Use admin client for operations that bypass RLS
    const admin = createAdminClient()

    // ── Cancel the session ──
    const { data: cancelledSession, error: cancelError } = await (admin
      .from('sessions') as any)
      .update({ status: 'cancelled' })
      .eq('id', id)
      .select()
      .single()

    if (cancelError) {
      console.error('[sessions/[id]/DELETE] Cancel error:', cancelError.message)
      return error('Không thể hủy buổi học', 500)
    }

    // ── Process bookings: cancel + refund credits ──
    const studentIdsToNotify: string[] = []
    let hasCreditsRefunded = false
    const confirmedBookingsAny = (confirmedBookings ?? []) as any[]

    if (confirmedBookingsAny.length > 0) {
      const bookingIds = confirmedBookingsAny.map((b) => b.id)

      // Cancel all confirmed bookings
      const { error: cancelBookingsError } = await (admin
        .from('bookings') as any)
        .update({
          status: 'cancelled',
          cancellation_reason: 'Buổi học đã bị hủy bởi giáo viên',
        })
        .in('id', bookingIds)

      if (cancelBookingsError) {
        console.error(
          '[sessions/[id]/DELETE] Cancel bookings error:',
          cancelBookingsError.message
        )
        // Continue - session is already cancelled
      }

      // Also cancel any waitlisted bookings
      const { error: cancelWaitlistError } = await (admin
        .from('bookings') as any)
        .update({
          status: 'cancelled',
          cancellation_reason: 'Buổi học đã bị hủy bởi giáo viên',
        })
        .eq('session_id', id)
        .eq('status', 'waitlist')

      if (cancelWaitlistError) {
        console.error(
          '[sessions/[id]/DELETE] Cancel waitlist error:',
          cancelWaitlistError.message
        )
      }

      // Refund credits to students who paid with credits
      const creditBookings = confirmedBookingsAny.filter(
        (b: any) => b.payment_method === 'credit' && b.credit_used > 0
      )

      if (creditBookings.length > 0) {
        hasCreditsRefunded = true

        const creditRefunds = creditBookings.map((b: any) => ({
          student_id: b.student_id,
          amount: b.credit_used,
          source: 'refund' as const,
          reference_id: b.id,
          note: `Hoàn credit do buổi học "${classData.title}" bị hủy`,
        }))

        const { error: creditError } = await admin
          .from('credits')
          .insert(creditRefunds as any)

        if (creditError) {
          console.error(
            '[sessions/[id]/DELETE] Credit refund error:',
            creditError.message
          )
          // Log but don't fail - manual reconciliation may be needed
        }
      }

      // Collect student IDs for notifications
      for (const b of confirmedBookingsAny) {
        studentIdsToNotify.push(b.student_id)
      }
    }

    // ── Send cancellation notifications ──
    if (studentIdsToNotify.length > 0) {
      try {
        await notifySessionCancelled(
          studentIdsToNotify,
          cancelledSession,
          classData,
          hasCreditsRefunded ? 1 : undefined
        )
      } catch (notifyErr) {
        console.error(
          '[sessions/[id]/DELETE] Notification error:',
          notifyErr
        )
        // Non-critical: don't fail the request
      }
    }

    return json<ApiResponse<SessionsRow>>({
      success: true,
      data: cancelledSession,
    })
  } catch (err) {
    console.error('[sessions/[id]/DELETE] Unexpected error:', err)
    return error('Lỗi hệ thống', 500)
  }
}
