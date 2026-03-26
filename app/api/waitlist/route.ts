import { NextResponse, type NextRequest } from 'next/server'
import { z } from 'zod'

import { createClient } from '@/lib/supabase-server'
import { notifyBookingConfirmed } from '@/lib/notifications'
import { WAITLIST_CONFIRM_WINDOW_HOURS } from '@/lib/constants'
import type {
  BookingsRow,
  ClassesRow,
  CreditsRow,
  NotificationsRow,
  SessionsRow,
} from '@/types/database'

type SessionWithClass = SessionsRow & { class: ClassesRow }
type BookingFull = BookingsRow & { session: SessionWithClass }

const confirmWaitlistSchema = z.object({
  booking_id: z
    .string({ message: 'Booking ID không được để trống' })
    .uuid({ message: 'Booking ID không hợp lệ' }),
})

// ---------------------------------------------------------------------------
// POST /api/waitlist — student confirms a waitlist slot
// ---------------------------------------------------------------------------

export async function POST(request: NextRequest) {
  try {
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

    // Validate body
    const body = await request.json()
    const parsed = confirmWaitlistSchema.safeParse(body)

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

    const { booking_id } = parsed.data

    // Fetch booking with session + class
    const { data: bookingData, error: fetchErr } = await supabase
      .from('bookings')
      .select('*, session:sessions!inner(*, class:classes!inner(*))')
      .eq('id', booking_id)
      .single()

    const booking = bookingData as unknown as BookingFull | null

    if (fetchErr || !booking) {
      return NextResponse.json(
        { success: false, error: 'Không tìm thấy đặt chỗ' },
        { status: 404 },
      )
    }

    // Must be own booking
    if (booking.student_id !== user.id) {
      return NextResponse.json(
        { success: false, error: 'Bạn không có quyền xác nhận đặt chỗ này' },
        { status: 403 },
      )
    }

    // Must be waitlist status
    if (booking.status !== 'waitlist') {
      return NextResponse.json(
        { success: false, error: 'Đặt chỗ này không nằm trong danh sách chờ' },
        { status: 400 },
      )
    }

    // Check confirmation window: find the waitlist_promoted notification
    const { data: notificationData } = await supabase
      .from('notifications')
      .select('created_at')
      .eq('user_id', user.id)
      .eq('type', 'waitlist_promoted')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    const notification = notificationData as unknown as Pick<NotificationsRow, 'created_at'> | null

    if (notification) {
      const notifiedAt = new Date(notification.created_at)
      const deadline = new Date(
        notifiedAt.getTime() + WAITLIST_CONFIRM_WINDOW_HOURS * 60 * 60 * 1000,
      )
      if (new Date() > deadline) {
        return NextResponse.json(
          {
            success: false,
            error: 'Thời gian xác nhận đã hết. Vui lòng đặt lại.',
            code: 'CONFIRM_WINDOW_EXPIRED',
          },
          { status: 400 },
        )
      }
    }

    const session = booking.session
    const classData = session.class

    // If payment_method='credit': check credits, deduct
    if (booking.payment_method === 'credit') {
      const { data: creditData } = await supabase
        .from('credits')
        .select('amount')
        .eq('student_id', user.id)

      const creditRows = (creditData ?? []) as unknown as Pick<CreditsRow, 'amount'>[]
      const creditBalance = creditRows.reduce(
        (sum, row) => sum + row.amount,
        0,
      )

      if (creditBalance < 1) {
        return NextResponse.json(
          {
            success: false,
            error: 'Không đủ credit. Vui lòng nạp thêm.',
            code: 'INSUFFICIENT_CREDITS',
          },
          { status: 400 },
        )
      }

      // Deduct credit
      const { error: creditErr } = await supabase.from('credits').insert({
        student_id: user.id,
        amount: -1,
        source: 'purchase',
        reference_id: booking.id,
        note: `Xác nhận chỗ chờ lớp "${classData.title}"`,
      } as never)

      if (creditErr) {
        console.error('[waitlist/POST] Credit deduction:', creditErr.message)
        return NextResponse.json(
          { success: false, error: 'Không thể trừ credit' },
          { status: 500 },
        )
      }

      // Update booking to confirmed with credit_used=1
      const { data: updated, error: updateErr } = await supabase
        .from('bookings')
        .update({
          status: 'confirmed',
          credit_used: 1,
          waitlist_position: null,
        } as never)
        .eq('id', booking_id)
        .select()
        .single()

      if (updateErr || !updated) {
        console.error('[waitlist/POST] Update booking:', updateErr?.message)
        return NextResponse.json(
          { success: false, error: 'Không thể xác nhận đặt chỗ' },
          { status: 500 },
        )
      }

      await notifyBookingConfirmed(user.id, session, classData)

      const newBalance = creditBalance - 1
      return NextResponse.json({
        success: true,
        data: { booking: updated, credit_balance: newBalance },
      })
    }

    // Direct payment: just confirm
    const { data: updated, error: updateErr } = await supabase
      .from('bookings')
      .update({
        status: 'confirmed',
        credit_used: 0,
        waitlist_position: null,
      } as never)
      .eq('id', booking_id)
      .select()
      .single()

    if (updateErr || !updated) {
      console.error('[waitlist/POST] Update booking:', updateErr?.message)
      return NextResponse.json(
        { success: false, error: 'Không thể xác nhận đặt chỗ' },
        { status: 500 },
      )
    }

    await notifyBookingConfirmed(user.id, session, classData)

    return NextResponse.json({
      success: true,
      data: { booking: updated },
    })
  } catch (err) {
    console.error('[waitlist/POST] Unexpected:', err)
    return NextResponse.json(
      { success: false, error: 'Lỗi hệ thống' },
      { status: 500 },
    )
  }
}
