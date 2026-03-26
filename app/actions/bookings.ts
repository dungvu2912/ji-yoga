'use server'

import { revalidatePath } from 'next/cache'

import { createClient } from '@/lib/supabase-server'
import { bookingSchema, cancelBookingSchema } from '@/lib/validations'
import {
  notifyBookingConfirmed,
  notifyBookingCancelled,
  notifyWaitlistAvailable,
} from '@/lib/notifications'
import {
  CANCELLATION_WINDOW_HOURS,
  WAITLIST_CONFIRM_WINDOW_HOURS,
} from '@/lib/constants'
import type { BookingsRow, ClassesRow, SessionsRow } from '@/types/database'

// ---------------------------------------------------------------------------
// Shared result type
// ---------------------------------------------------------------------------

type ActionResult<T = unknown> =
  | { success: true; data?: T }
  | { success: false; error: string }

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function getAuthenticatedStudent(supabase: Awaited<ReturnType<typeof createClient>>) {
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { user: null, profile: null, error: 'Vui lòng đăng nhập' }
  }

  const { data: profile } = await supabase
    .from('users')
    .select('role')
    .eq('id', user.id)
    .single()

  if (!profile) {
    return { user: null, profile: null, error: 'Không tìm thấy tài khoản' }
  }

  return { user, profile: profile as any as { role: string }, error: null }
}

async function getCreditBalance(
  supabase: Awaited<ReturnType<typeof createClient>>,
  studentId: string,
): Promise<number> {
  const { data: creditRows } = await supabase
    .from('credits')
    .select('amount')
    .eq('student_id', studentId)

  return (creditRows ?? []).reduce((sum, row) => sum + (row as any).amount, 0)
}

// ---------------------------------------------------------------------------
// 1. Create Booking
// ---------------------------------------------------------------------------

export async function createBookingAction(
  sessionId: string,
  paymentMethod: 'credit' | 'direct',
): Promise<ActionResult> {
  try {
    const parsed = bookingSchema.safeParse({
      session_id: sessionId,
      payment_method: paymentMethod,
    })
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ',
      }
    }

    const supabase = await createClient()
    const { user, profile, error: authError } =
      await getAuthenticatedStudent(supabase)

    if (!user || !profile) {
      return { success: false, error: authError ?? 'Không có quyền' }
    }

    if (profile.role !== 'student') {
      return { success: false, error: 'Chỉ học viên mới có thể đặt chỗ' }
    }

    // 1. Load session with class
    const { data: session, error: sessionErr } = await supabase
      .from('sessions')
      .select('*, class:classes!inner(*)')
      .eq('id', sessionId)
      .single()

    if (sessionErr || !session) {
      return { success: false, error: 'Buổi học không tồn tại' }
    }

    const s = session as any
    if (s.status !== 'scheduled') {
      return {
        success: false,
        error: 'Buổi học đã bị hủy hoặc đã hoàn thành',
      }
    }

    if (new Date(s.starts_at) <= new Date()) {
      return { success: false, error: 'Buổi học đã bắt đầu hoặc đã qua' }
    }

    // 2. Check duplicate booking
    const { data: existingBooking } = await supabase
      .from('bookings')
      .select('id, status')
      .eq('student_id', user.id)
      .eq('session_id', sessionId)
      .not('status', 'eq', 'cancelled')
      .maybeSingle()

    if (existingBooking) {
      return {
        success: false,
        error: 'Bạn đã đặt chỗ cho buổi học này rồi',
      }
    }

    // 3. Count confirmed bookings
    const classData = s.class as ClassesRow
    const { count: confirmedCount } = await supabase
      .from('bookings')
      .select('id', { count: 'exact', head: true })
      .eq('session_id', sessionId)
      .eq('status', 'confirmed')

    const slotsUsed = confirmedCount ?? 0
    const slotsAvailable = classData.max_slots - slotsUsed

    // --- Slots available: create confirmed booking ---
    if (slotsAvailable > 0) {
      if (paymentMethod === 'credit') {
        const creditBalance = await getCreditBalance(supabase, user.id)

        if (creditBalance < 1) {
          return {
            success: false,
            error: 'Không đủ credit. Vui lòng nạp thêm.',
          }
        }

        const { data: booking, error: bookingErr } = await supabase
          .from('bookings')
          .insert({
            student_id: user.id,
            session_id: sessionId,
            status: 'confirmed',
            payment_method: 'credit',
            credit_used: 1,
            amount_paid: 0,
          } as any)
          .select()
          .single()

        const b = booking as any
        if (bookingErr || !b) {
          console.error('[bookings/create] Insert:', bookingErr?.message)
          return { success: false, error: 'Không thể tạo đặt chỗ' }
        }

        // Deduct credit
        const { error: creditErr } = await supabase.from('credits').insert({
          student_id: user.id,
          amount: -1,
          source: 'purchase',
          reference_id: b.id,
          note: `Đặt chỗ lớp "${classData.title}"`,
        } as any)

        if (creditErr) {
          console.error(
            '[bookings/create] Credit deduction:',
            creditErr.message,
          )
        }

        await notifyBookingConfirmed(
          user.id,
          session as unknown as SessionsRow,
          classData,
        )

        revalidatePath('/learn/schedule')
        revalidatePath('/learn/schedule/bookings')
        revalidatePath('/dashboard/bookings')

        return {
          success: true,
          data: { booking: b, credit_balance: creditBalance - 1 },
        }
      }

      // Direct payment
      const { data: booking2, error: bookingErr } = await supabase
        .from('bookings')
        .insert({
          student_id: user.id,
          session_id: sessionId,
          status: 'confirmed',
          payment_method: 'direct',
          credit_used: 0,
          amount_paid: 0,
        } as any)
        .select()
        .single()

      const b2 = booking2 as any
      if (bookingErr || !b2) {
        console.error('[bookings/create] Insert:', bookingErr?.message)
        return { success: false, error: 'Không thể tạo đặt chỗ' }
      }

      await notifyBookingConfirmed(
        user.id,
        session as unknown as SessionsRow,
        classData,
      )

      revalidatePath('/learn/schedule')
      revalidatePath('/learn/schedule/bookings')
      revalidatePath('/dashboard/bookings')

      return { success: true, data: { booking: b2 } }
    }

    // --- No slots: waitlist ---
    const { count: waitlistCount } = await supabase
      .from('bookings')
      .select('id', { count: 'exact', head: true })
      .eq('session_id', sessionId)
      .eq('status', 'waitlist')

    const waitlistPosition = (waitlistCount ?? 0) + 1

    const { data: booking3, error: bookingErr } = await supabase
      .from('bookings')
      .insert({
        student_id: user.id,
        session_id: sessionId,
        status: 'waitlist',
        payment_method: paymentMethod,
        credit_used: 0,
        amount_paid: 0,
        waitlist_position: waitlistPosition,
      } as any)
      .select()
      .single()

    const b3 = booking3 as any
    if (bookingErr || !b3) {
      console.error('[bookings/create] Waitlist insert:', bookingErr?.message)
      return { success: false, error: 'Không thể thêm vào danh sách chờ' }
    }

    revalidatePath('/learn/schedule')
    revalidatePath('/learn/schedule/bookings')

    return {
      success: true,
      data: {
        booking: b3,
        waitlist_position: waitlistPosition,
        message: `Lớp đã hết chỗ. Bạn đang ở vị trí ${waitlistPosition} trong danh sách chờ.`,
      },
    }
  } catch (err) {
    console.error('[bookings/create] Unexpected:', err)
    return { success: false, error: 'Lỗi hệ thống' }
  }
}

// ---------------------------------------------------------------------------
// 2. Cancel Booking
// ---------------------------------------------------------------------------

export async function cancelBookingAction(
  bookingId: string,
  reason?: string,
): Promise<ActionResult> {
  try {
    const parsed = cancelBookingSchema.safeParse({
      reason: reason ?? 'Không có lý do',
    })
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ',
      }
    }

    const supabase = await createClient()
    const { user, profile, error: authError } =
      await getAuthenticatedStudent(supabase)

    if (!user || !profile) {
      return { success: false, error: authError ?? 'Không có quyền' }
    }

    // Fetch booking with session + class
    const { data: booking, error: fetchErr } = await supabase
      .from('bookings')
      .select('*, session:sessions!inner(*, class:classes!inner(*))')
      .eq('id', bookingId)
      .single()

    if (fetchErr || !booking) {
      return { success: false, error: 'Không tìm thấy đặt chỗ' }
    }

    const bk = booking as any
    if (bk.status === 'cancelled') {
      return { success: false, error: 'Đặt chỗ này đã được hủy trước đó' }
    }

    const session = bk.session as SessionsRow & {
      class: ClassesRow
    }
    const classData = session.class

    const isTeacher = profile.role === 'teacher'
    const isOwner = bk.student_id === user.id

    if (!isTeacher && !isOwner) {
      return {
        success: false,
        error: 'Bạn không có quyền hủy đặt chỗ này',
      }
    }

    // Cancellation window check for students
    if (!isTeacher) {
      const sessionStart = new Date(session.starts_at)
      const now = new Date()
      const hoursUntilSession =
        (sessionStart.getTime() - now.getTime()) / (1000 * 60 * 60)

      if (hoursUntilSession < CANCELLATION_WINDOW_HOURS) {
        return {
          success: false,
          error: 'Không thể hủy trong vòng 2 giờ trước khi lớp bắt đầu',
        }
      }
    }

    // Update booking status
    const { error: cancelErr } = await (supabase
      .from('bookings') as any)
      .update({
        status: 'cancelled',
        cancellation_reason: parsed.data.reason,
      })
      .eq('id', bookingId)

    if (cancelErr) {
      console.error('[bookings/cancel]', cancelErr.message)
      return { success: false, error: 'Không thể hủy đặt chỗ' }
    }

    // Refund credits if applicable
    let refundedCredits = 0
    if (bk.credit_used > 0) {
      refundedCredits = bk.credit_used
      const { error: refundErr } = await supabase.from('credits').insert({
        student_id: bk.student_id,
        amount: bk.credit_used,
        source: 'refund',
        reference_id: bk.id,
        note: `Hoàn credit hủy lớp "${classData.title}"`,
      } as any)

      if (refundErr) {
        console.error('[bookings/cancel] Refund:', refundErr.message)
      }
    }

    // Notify student
    await notifyBookingCancelled(
      bk.student_id,
      session,
      classData,
      refundedCredits > 0 ? refundedCredits : undefined,
    )

    // Promote first waitlist booking
    const { data: waitlistBooking } = await supabase
      .from('bookings')
      .select('*')
      .eq('session_id', bk.session_id)
      .eq('status', 'waitlist')
      .order('waitlist_position', { ascending: true })
      .limit(1)
      .maybeSingle()

    const wlb = waitlistBooking as any
    if (wlb) {
      const confirmDeadline = new Date(
        Date.now() + WAITLIST_CONFIRM_WINDOW_HOURS * 60 * 60 * 1000,
      ).toISOString()

      await notifyWaitlistAvailable(
        wlb.student_id,
        session,
        classData,
        confirmDeadline,
      )
    }

    revalidatePath('/learn/schedule')
    revalidatePath('/learn/schedule/bookings')
    revalidatePath('/dashboard/bookings')

    return {
      success: true,
      data: {
        message: 'Đã hủy đặt chỗ thành công',
        refunded_credits: refundedCredits,
        waitlist_promoted: !!wlb,
      },
    }
  } catch (err) {
    console.error('[bookings/cancel] Unexpected:', err)
    return { success: false, error: 'Lỗi hệ thống' }
  }
}

// ---------------------------------------------------------------------------
// 3. Confirm Waitlist
// ---------------------------------------------------------------------------

export async function confirmWaitlistAction(
  bookingId: string,
): Promise<ActionResult> {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return { success: false, error: 'Vui lòng đăng nhập' }
    }

    // Fetch the waitlist booking
    const { data: booking, error: fetchErr } = await supabase
      .from('bookings')
      .select('*, session:sessions!inner(*, class:classes!inner(*))')
      .eq('id', bookingId)
      .eq('student_id', user.id)
      .eq('status', 'waitlist')
      .single()

    if (fetchErr || !booking) {
      return { success: false, error: 'Không tìm thấy đặt chỗ trong danh sách chờ' }
    }

    const cwb = booking as any
    const session = cwb.session as SessionsRow & {
      class: ClassesRow
    }
    const classData = session.class

    // Check session is still scheduled and in the future
    if (session.status !== 'scheduled') {
      return {
        success: false,
        error: 'Buổi học đã bị hủy hoặc đã hoàn thành',
      }
    }

    if (new Date(session.starts_at) <= new Date()) {
      return { success: false, error: 'Buổi học đã bắt đầu hoặc đã qua' }
    }

    // Check there is actually a slot available
    const { count: confirmedCount } = await supabase
      .from('bookings')
      .select('id', { count: 'exact', head: true })
      .eq('session_id', cwb.session_id)
      .eq('status', 'confirmed')

    const slotsUsed = confirmedCount ?? 0
    if (slotsUsed >= classData.max_slots) {
      return { success: false, error: 'Không còn chỗ trống' }
    }

    // Handle credit deduction if payment method is credit
    let creditBalance: number | undefined
    if (cwb.payment_method === 'credit') {
      const balance = await getCreditBalance(supabase, user.id)

      if (balance < 1) {
        return {
          success: false,
          error: 'Không đủ credit. Vui lòng nạp thêm.',
        }
      }

      // Deduct credit
      const { error: creditErr } = await supabase.from('credits').insert({
        student_id: user.id,
        amount: -1,
        source: 'purchase',
        reference_id: cwb.id,
        note: `Xác nhận chỗ từ waitlist lớp "${classData.title}"`,
      } as any)

      if (creditErr) {
        console.error(
          '[bookings/confirmWaitlist] Credit deduction:',
          creditErr.message,
        )
      }

      creditBalance = balance - 1
    }

    // Promote booking to confirmed
    const { error: updateErr } = await (supabase
      .from('bookings') as any)
      .update({
        status: 'confirmed',
        credit_used: cwb.payment_method === 'credit' ? 1 : 0,
        waitlist_position: null,
      })
      .eq('id', bookingId)

    if (updateErr) {
      console.error('[bookings/confirmWaitlist]', updateErr.message)
      return { success: false, error: 'Không thể xác nhận đặt chỗ' }
    }

    await notifyBookingConfirmed(
      user.id,
      session,
      classData,
    )

    revalidatePath('/learn/schedule')
    revalidatePath('/learn/schedule/bookings')
    revalidatePath('/dashboard/bookings')

    return {
      success: true,
      data: {
        message: 'Xác nhận đặt chỗ thành công',
        credit_balance: creditBalance,
      },
    }
  } catch (err) {
    console.error('[bookings/confirmWaitlist] Unexpected:', err)
    return { success: false, error: 'Lỗi hệ thống' }
  }
}
