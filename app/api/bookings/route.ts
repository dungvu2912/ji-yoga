import { NextResponse, type NextRequest } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import { notifyBookingConfirmed } from '@/lib/notifications'
import { bookingSchema } from '@/lib/validations'
import type { BookingsRow, ClassesRow, CreditsRow, SessionsRow, UsersRow } from '@/types/database'

type SessionWithClass = SessionsRow & { class: ClassesRow }
type BookingWithSession = BookingsRow & { session: SessionWithClass }

// ---------------------------------------------------------------------------
// GET /api/bookings — list bookings (student: own, teacher: all)
// ---------------------------------------------------------------------------

export async function GET(request: NextRequest) {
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

    // Parse query params
    const { searchParams } = request.nextUrl
    const status = searchParams.get('status')
    const fromDate = searchParams.get('from_date')
    const toDate = searchParams.get('to_date')

    // Build query with joins
    let query = supabase
      .from('bookings')
      .select('*, session:sessions!inner(*, class:classes!inner(*))')
      .order('created_at', { ascending: false })

    // Student can only see own bookings
    if (profile.role === 'student') {
      query = query.eq('student_id', user.id)
    }

    // Filters
    if (status) {
      query = query.eq('status', status)
    }
    if (fromDate) {
      query = query.gte('session.starts_at', fromDate)
    }
    if (toDate) {
      query = query.lte('session.starts_at', toDate)
    }

    const { data: bookings, error } = await query

    if (error) {
      console.error('[bookings/GET]', error.message)
      return NextResponse.json(
        { success: false, error: 'Không thể tải danh sách đặt chỗ' },
        { status: 500 },
      )
    }

    return NextResponse.json({
      success: true,
      data: bookings as unknown as BookingWithSession[],
    })
  } catch (err) {
    console.error('[bookings/GET] Unexpected:', err)
    return NextResponse.json(
      { success: false, error: 'Lỗi hệ thống' },
      { status: 500 },
    )
  }
}

// ---------------------------------------------------------------------------
// POST /api/bookings — create booking (student auth required)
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

    // Ensure student role
    const { data: profileData } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()

    const profile = profileData as Pick<UsersRow, 'role'> | null

    if (!profile || profile.role !== 'student') {
      return NextResponse.json(
        { success: false, error: 'Chỉ học viên mới có thể đặt chỗ' },
        { status: 403 },
      )
    }

    // Validate body
    const body = await request.json()
    const parsed = bookingSchema.safeParse(body)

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

    const { session_id, payment_method } = parsed.data

    // 1. Check session exists, status='scheduled', not in the past
    const { data: sessionData, error: sessionErr } = await supabase
      .from('sessions')
      .select('*, class:classes!inner(*)')
      .eq('id', session_id)
      .single()

    const session = sessionData as unknown as SessionWithClass | null

    if (sessionErr || !session) {
      return NextResponse.json(
        { success: false, error: 'Buổi học không tồn tại' },
        { status: 404 },
      )
    }

    if (session.status !== 'scheduled') {
      return NextResponse.json(
        { success: false, error: 'Buổi học đã bị hủy hoặc đã hoàn thành' },
        { status: 400 },
      )
    }

    if (new Date(session.starts_at) <= new Date()) {
      return NextResponse.json(
        { success: false, error: 'Buổi học đã bắt đầu hoặc đã qua' },
        { status: 400 },
      )
    }

    // 2. Check no duplicate booking (same student + session, non-cancelled)
    const { data: existingBooking } = await supabase
      .from('bookings')
      .select('id, status')
      .eq('student_id', user.id)
      .eq('session_id', session_id)
      .neq('status', 'cancelled')
      .maybeSingle()

    if (existingBooking) {
      return NextResponse.json(
        { success: false, error: 'Bạn đã đặt chỗ cho buổi học này rồi' },
        { status: 409 },
      )
    }

    // 3. Count confirmed bookings vs class max_slots
    const classData = session.class

    const { count: confirmedCount } = await supabase
      .from('bookings')
      .select('id', { count: 'exact', head: true })
      .eq('session_id', session_id)
      .eq('status', 'confirmed')

    const slotsUsed = confirmedCount ?? 0
    const slotsAvailable = classData.max_slots - slotsUsed

    // --- Case: slots available ---
    if (slotsAvailable > 0) {
      // 4a. Credit payment
      if (payment_method === 'credit') {
        // Check student has enough credits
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

        // Create booking (confirmed) + credit deduction
        const { data: bookingData, error: bookingErr } = await supabase
          .from('bookings')
          .insert({
            student_id: user.id,
            session_id,
            status: 'confirmed',
            payment_method: 'credit',
            credit_used: 1,
            amount_paid: 0,
          } as never)
          .select()
          .single()

        const booking = bookingData as unknown as BookingsRow | null

        if (bookingErr || !booking) {
          console.error('[bookings/POST] Insert booking:', bookingErr?.message)
          return NextResponse.json(
            { success: false, error: 'Không thể tạo đặt chỗ' },
            { status: 500 },
          )
        }

        // Insert credit deduction
        const { error: creditErr } = await supabase.from('credits').insert({
          student_id: user.id,
          amount: -1,
          source: 'purchase',
          reference_id: booking.id,
          note: `Đặt chỗ lớp "${classData.title}"`,
        } as never)

        if (creditErr) {
          console.error('[bookings/POST] Credit deduction:', creditErr.message)
        }

        // 5. Notify
        await notifyBookingConfirmed(user.id, session, classData)

        // 6. Return booking + new credit balance
        const newBalance = creditBalance - 1
        return NextResponse.json(
          {
            success: true,
            data: { booking, credit_balance: newBalance },
          },
          { status: 201 },
        )
      }

      // 4b. Direct payment
      const { data: bookingData, error: bookingErr } = await supabase
        .from('bookings')
        .insert({
          student_id: user.id,
          session_id,
          status: 'confirmed',
          payment_method: 'direct',
          credit_used: 0,
          amount_paid: 0,
        } as never)
        .select()
        .single()

      const booking = bookingData as unknown as BookingsRow | null

      if (bookingErr || !booking) {
        console.error('[bookings/POST] Insert booking:', bookingErr?.message)
        return NextResponse.json(
          { success: false, error: 'Không thể tạo đặt chỗ' },
          { status: 500 },
        )
      }

      await notifyBookingConfirmed(user.id, session, classData)

      return NextResponse.json(
        { success: true, data: { booking } },
        { status: 201 },
      )
    }

    // --- Case 4c: no slots, waitlist ---
    // Determine waitlist position
    const { count: waitlistCount } = await supabase
      .from('bookings')
      .select('id', { count: 'exact', head: true })
      .eq('session_id', session_id)
      .eq('status', 'waitlist')

    const waitlistPosition = (waitlistCount ?? 0) + 1

    const { data: bookingData, error: bookingErr } = await supabase
      .from('bookings')
      .insert({
        student_id: user.id,
        session_id,
        status: 'waitlist',
        payment_method,
        credit_used: 0,
        amount_paid: 0,
        waitlist_position: waitlistPosition,
      } as never)
      .select()
      .single()

    const booking = bookingData as unknown as BookingsRow | null

    if (bookingErr || !booking) {
      console.error('[bookings/POST] Insert waitlist:', bookingErr?.message)
      return NextResponse.json(
        { success: false, error: 'Không thể thêm vào danh sách chờ' },
        { status: 500 },
      )
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          booking,
          waitlist_position: waitlistPosition,
          message: `Lớp đã hết chỗ. Bạn đang ở vị trí ${waitlistPosition} trong danh sách chờ.`,
        },
      },
      { status: 201 },
    )
  } catch (err) {
    console.error('[bookings/POST] Unexpected:', err)
    return NextResponse.json(
      { success: false, error: 'Lỗi hệ thống' },
      { status: 500 },
    )
  }
}
