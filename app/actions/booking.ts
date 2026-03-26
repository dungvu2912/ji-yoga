'use server'

import { createClient } from '@/lib/supabase-server'
import { createBooking, addToWaitlist } from '@/lib/db/queries'
import { revalidatePath } from 'next/cache'

export async function createBookingAction(sessionId: string) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      throw new Error('Bạn cần đăng nhập để đặt chỗ.')
    }

    // 1. Check if session exists and get current capacity
    const { data: session, error: sessError } = await supabase
      .from('class_sessions')
      .select('*, class_type:class_types(max_capacity)')
      .eq('id', sessionId)
      .single()

    if (sessError || !session) {
      throw new Error('Không tìm thấy buổi tập.')
    }
    const sessionAny = session as any

    // 2. Check if user already booked
    const { data: existingBooking } = await supabase
      .from('bookings')
      .select('id')
      .eq('session_id', sessionId)
      .eq('student_id', user.id)
      .maybeSingle()

    if (existingBooking) {
      throw new Error('Bạn đã đặt chỗ cho buổi tập này rồi.')
    }

    // 3. Check capacity
    const maxCapacity = (session as any).max_capacity || (session as any).class_type?.max_capacity || 0
    const currentBooking = (session as any).current_booking || 0

    if (currentBooking < maxCapacity) {
      // Create booking
      await createBooking({
        session_id: sessionId,
        student_id: user.id,
        status: 'confirmed',
        payment_status: 'pending' // Default
      } as any)
      
      // Update session count (usually handled by DB trigger, but let's be safe if trigger not there)
      // Actually, assume trigger handles it or we do it manually if needed.
      // For this demo, we assume the trigger increments current_booking.
      
      revalidatePath(`/classes/${sessionAny.class_type?.slug ?? ''}`)
      return { success: true, message: 'Đặt chỗ thành công!' }
    } else {
      // Add to waitlist
      // Get current max position
      const { data: waitlistCount } = await supabase
        .from('waitlist')
        .select('position', { count: 'exact' })
        .eq('session_id', sessionId)
      
      const position = (waitlistCount?.length || 0) + 1
      
      await addToWaitlist({
        session_id: sessionId,
        student_id: user.id,
        position
      } as any)

      revalidatePath(`/classes/${sessionAny.class_type?.slug ?? ''}`)
      return { success: true, message: 'Buổi tập đã đầy. Bạn đã được thêm vào danh sách chờ.', onWaitlist: true }
    }
  } catch (error: any) {
    console.error('Error in createBookingAction:', error)
    return { success: false, error: error.message }
  }
}

export async function cancelBookingAction(bookingId: string) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      throw new Error('Unauthorized')
    }

    // 1. Get booking details
    const { data: booking, error: bError } = await supabase
      .from('bookings')
      .select('*, session:class_sessions(*)')
      .eq('id', bookingId)
      .single()

    if (bError || !booking) {
      throw new Error('Không tìm thấy thông tin đặt chỗ.')
    }

    // 2. Verify ownership
    if ((booking as any).student_id !== user.id) {
      throw new Error('Forbidden')
    }

    // 3. Update booking status to cancelled
    await (supabase
      .from('bookings') as any)
      .update({ status: 'cancelled' })
      .eq('id', bookingId)

    // 4. Check waitlist for this session
    const { data: waitlistEntry } = await supabase
      .from('waitlist')
      .select('*')
      .eq('session_id', (booking as any).session_id)
      .order('position', { ascending: true })
      .limit(1)
      .maybeSingle()

    if (waitlistEntry) {
      // 5. Promote first person from waitlist
      await createBooking({
        session_id: (booking as any).session_id,
        student_id: (waitlistEntry as any).student_id,
        status: 'confirmed',
        payment_status: 'pending'
      } as any)
 
      // 6. Remove from waitlist
      await supabase
        .from('waitlist')
        .delete()
        .eq('id', (waitlistEntry as any).id)
 
      // 7. Re-index waitlist (optional if trigger handles it, but let's be safe)
      // For simplicity in this demo, we assume position is enough or we shift later.
    }

    revalidatePath('/learn/schedule')
    return { success: true, message: 'Đã hủy đặt chỗ thành công.' }
  } catch (error: any) {
    console.error('Error in cancelBookingAction:', error)
    return { success: false, error: error.message }
  }
}
