import { NextResponse, type NextRequest } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import {
  notifyBookingCancelled,
  notifyWaitlistAvailable,
} from '@/lib/notifications'
import { cancelBookingSchema } from '@/lib/validations'
import {
  CANCELLATION_WINDOW_HOURS,
  WAITLIST_CONFIRM_WINDOW_HOURS,
} from '@/lib/constants'
import type { BookingsRow, ClassesRow, SessionsRow, UsersRow } from '@/types/database'

type RouteContext = { params: Promise<{ id: string }> }
type SessionWithClass = SessionsRow & { class: ClassesRow }
type BookingFull = BookingsRow & { session: SessionWithClass }

// ---------------------------------------------------------------------------
// POST /api/bookings/[id]/cancel — cancel a booking
// ---------------------------------------------------------------------------

export async function POST(
  request: NextRequest,
  { params }: RouteContext,
) {
  try {
    const { id } = await params
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Vui lòng đăng nhập' },
        { status: 401 },
      )
    }

    // Determine role
    const { data: profileData } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()

    const profile = profileData as Pick<UsersRow, 'role'> | null

    if (!profile) {
      return NextResponse.json(
        { success: false, error: 'Không tìm thấy tài khoản' },
        { status: 404 },
      )
    }

    // Validate body
    const body = await request.json()
    const parsed = cancelBookingSchema.safeParse(body)

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]
      return NextResponse.json(
        {
          success: false,
          error: firstIssue?.message ?? 'Dữ liệu không hợp lệ',
        },
        { status: 400 },
      )
    }

    const { reason } = parsed.data

    // Fetch booking with session + class
    const { data: bookingData, error: fetchErr } = await supabase
      .from('bookings')
      .select('*, session:sessions!inner(*, class:classes!inner(*))')
      .eq('id', id)
      .single()

    const booking = bookingData as unknown as BookingFull | null

    if (fetchErr || !booking) {
      return NextResponse.json(
        { success: false, error: 'Không tìm thấy đặt chỗ' },
        { status: 404 },
      )
    }

    if (booking.status === 'cancelled') {
      return NextResponse.json(
        { success: false, error: 'Đặt chỗ này đã được hủy trước đó' },
        { status: 400 },
      )
    }

    const session = booking.session
    const classData = session.class

    const isTeacher = profile.role === 'teacher'
    const isOwner = booking.student_id === user.id

    // Auth check: student can only cancel own, teacher can cancel any
    if (!isTeacher && !isOwner) {
      return NextResponse.json(
        { success: false, error: 'Bạn không có quyền hủy đặt chỗ này' },
        { status: 403 },
      )
    }

    // Student cancellation window check
    if (!isTeacher) {
      const sessionStart = new Date(session.starts_at)
      const now = new Date()
      const hoursUntilSession =
        (sessionStart.getTime() - now.getTime()) / (1000 * 60 * 60)

      if (hoursUntilSession < CANCELLATION_WINDOW_HOURS) {
        return NextResponse.json(
          {
            success: false,
            error: 'Không thể hủy trong vòng 2 giờ trước khi lớp bắt đầu',
            code: 'CANCELLATION_WINDOW_EXPIRED',
          },
          { status: 400 },
        )
      }
    }

    // a. Update booking status to cancelled
    const { error: cancelErr } = await supabase
      .from('bookings')
      .update({
        status: 'cancelled',
        cancellation_reason: reason,
      } as never)
      .eq('id', id)

    if (cancelErr) {
      console.error('[bookings/cancel]', cancelErr.message)
      return NextResponse.json(
        { success: false, error: 'Không thể hủy đặt chỗ' },
        { status: 500 },
      )
    }

    // b. If credit_used > 0, refund credits
    let refundedCredits = 0
    if (booking.credit_used > 0) {
      refundedCredits = booking.credit_used
      const { error: refundErr } = await supabase.from('credits').insert({
        student_id: booking.student_id,
        amount: booking.credit_used,
        source: 'refund',
        reference_id: booking.id,
        note: `Hoàn credit hủy lớp "${classData.title}"`,
      } as never)

      if (refundErr) {
        console.error('[bookings/cancel] Refund credits:', refundErr.message)
      }
    }

    // Notify the student about cancellation
    await notifyBookingCancelled(
      booking.student_id,
      session,
      classData,
      refundedCredits > 0 ? refundedCredits : undefined,
    )

    // c. Check waitlist: find first waitlist booking for same session, promote
    const { data: waitlistData } = await supabase
      .from('bookings')
      .select('*')
      .eq('session_id', booking.session_id)
      .eq('status', 'waitlist')
      .order('waitlist_position', { ascending: true })
      .limit(1)
      .maybeSingle()

    const waitlistBooking = waitlistData as unknown as BookingsRow | null

    if (waitlistBooking) {
      // Calculate confirm deadline
      const confirmDeadline = new Date(
        Date.now() + WAITLIST_CONFIRM_WINDOW_HOURS * 60 * 60 * 1000,
      ).toISOString()

      // d. Send notification with confirm deadline (keep booking as waitlist
      // until student explicitly confirms via /api/waitlist)
      await notifyWaitlistAvailable(
        waitlistBooking.student_id,
        session,
        classData,
        confirmDeadline,
      )
    }

    return NextResponse.json({
      success: true,
      data: {
        message: 'Đã hủy đặt chỗ thành công',
        refunded_credits: refundedCredits,
        waitlist_promoted: !!waitlistBooking,
      },
    })
  } catch (err) {
    console.error('[bookings/cancel] Unexpected:', err)
    return NextResponse.json(
      { success: false, error: 'Lỗi hệ thống' },
      { status: 500 },
    )
  }
}
