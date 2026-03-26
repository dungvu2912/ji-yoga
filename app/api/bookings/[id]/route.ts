import { NextResponse, type NextRequest } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import type { BookingsRow, ClassesRow, SessionsRow, UsersRow } from '@/types/database'

type RouteContext = { params: Promise<{ id: string }> }
type BookingWithSession = BookingsRow & { session: SessionsRow & { class: ClassesRow } }

// ---------------------------------------------------------------------------
// GET /api/bookings/[id] — single booking (own or teacher)
// ---------------------------------------------------------------------------

export async function GET(
  _request: NextRequest,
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

    // Fetch booking with session + class data
    const { data: bookingData, error } = await supabase
      .from('bookings')
      .select('*, session:sessions!inner(*, class:classes!inner(*))')
      .eq('id', id)
      .single()

    const booking = bookingData as unknown as BookingWithSession | null

    if (error || !booking) {
      return NextResponse.json(
        { success: false, error: 'Không tìm thấy đặt chỗ' },
        { status: 404 },
      )
    }

    // Student can only view own booking
    if (profile.role === 'student' && booking.student_id !== user.id) {
      return NextResponse.json(
        { success: false, error: 'Bạn không có quyền xem đặt chỗ này' },
        { status: 403 },
      )
    }

    return NextResponse.json({ success: true, data: booking })
  } catch (err) {
    console.error('[bookings/[id]/GET] Unexpected:', err)
    return NextResponse.json(
      { success: false, error: 'Lỗi hệ thống' },
      { status: 500 },
    )
  }
}

// ---------------------------------------------------------------------------
// PATCH /api/bookings/[id] — update booking
//   teacher: any field
//   student: notes only (via cancellation_reason field)
// ---------------------------------------------------------------------------

export async function PATCH(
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

    // Fetch existing booking
    const { data: existingData, error: fetchErr } = await supabase
      .from('bookings')
      .select('*')
      .eq('id', id)
      .single()

    const existing = existingData as unknown as BookingsRow | null

    if (fetchErr || !existing) {
      return NextResponse.json(
        { success: false, error: 'Không tìm thấy đặt chỗ' },
        { status: 404 },
      )
    }

    const body = await request.json()

    // Student can only update own booking, and only notes
    if (profile.role === 'student') {
      if (existing.student_id !== user.id) {
        return NextResponse.json(
          { success: false, error: 'Bạn không có quyền sửa đặt chỗ này' },
          { status: 403 },
        )
      }

      // Student can only update cancellation_reason (used as notes)
      const allowedUpdate: Record<string, unknown> = {}
      if (typeof body.cancellation_reason === 'string') {
        allowedUpdate.cancellation_reason = body.cancellation_reason
      }

      if (Object.keys(allowedUpdate).length === 0) {
        return NextResponse.json(
          { success: false, error: 'Không có trường nào được phép cập nhật' },
          { status: 400 },
        )
      }

      const { data: updated, error: updateErr } = await supabase
        .from('bookings')
        .update(allowedUpdate as never)
        .eq('id', id)
        .select()
        .single()

      if (updateErr || !updated) {
        console.error('[bookings/[id]/PATCH]', updateErr?.message)
        return NextResponse.json(
          { success: false, error: 'Không thể cập nhật đặt chỗ' },
          { status: 500 },
        )
      }

      return NextResponse.json({ success: true, data: updated })
    }

    // Teacher: can update any field
    const {
      status,
      payment_method,
      credit_used,
      amount_paid,
      waitlist_position,
      cancellation_reason,
    } = body as Record<string, unknown>

    const updatePayload: Record<string, unknown> = {}
    if (status !== undefined) updatePayload.status = status
    if (payment_method !== undefined) updatePayload.payment_method = payment_method
    if (credit_used !== undefined) updatePayload.credit_used = credit_used
    if (amount_paid !== undefined) updatePayload.amount_paid = amount_paid
    if (waitlist_position !== undefined) updatePayload.waitlist_position = waitlist_position
    if (cancellation_reason !== undefined) updatePayload.cancellation_reason = cancellation_reason

    if (Object.keys(updatePayload).length === 0) {
      return NextResponse.json(
        { success: false, error: 'Không có dữ liệu cần cập nhật' },
        { status: 400 },
      )
    }

    const { data: updated, error: updateErr } = await supabase
      .from('bookings')
      .update(updatePayload as never)
      .eq('id', id)
      .select()
      .single()

    if (updateErr || !updated) {
      console.error('[bookings/[id]/PATCH]', updateErr?.message)
      return NextResponse.json(
        { success: false, error: 'Không thể cập nhật đặt chỗ' },
        { status: 500 },
      )
    }

    return NextResponse.json({ success: true, data: updated })
  } catch (err) {
    console.error('[bookings/[id]/PATCH] Unexpected:', err)
    return NextResponse.json(
      { success: false, error: 'Lỗi hệ thống' },
      { status: 500 },
    )
  }
}
