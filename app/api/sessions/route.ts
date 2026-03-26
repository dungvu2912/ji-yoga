import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase-server'
import { createSessionSchema } from '@/lib/validations'
import { ZodError } from 'zod'
import type { ApiResponse } from '@/types'
import type { SessionsRow, ClassesRow, BookingStatus } from '@/types/database'

// ── Helpers ──────────────────────────────────────────────────────────────────

function json<T>(data: T, status = 200) {
  return NextResponse.json(data, { status })
}

function error(message: string, status = 400) {
  return NextResponse.json({ success: false, error: message } satisfies ApiResponse<never>, { status })
}

type SessionListItem = SessionsRow & {
  class: ClassesRow
  booking_count: number
  available_slots: number
  user_booking_status: 'none' | 'confirmed' | 'waitlist'
}

// ── GET: list sessions ───────────────────────────────────────────────────────

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { searchParams } = request.nextUrl

    const fromDate = searchParams.get('from_date')
    const toDate = searchParams.get('to_date')
    const classId = searchParams.get('class_id')
    const includePast = searchParams.get('include_past') === 'true'

    // ── Optional auth to determine user booking status ──
    const {
      data: { user },
    } = await supabase.auth.getUser()

    let isTeacher = false
    if (user) {
      const { data: dbUser } = await supabase
        .from('users')
        .select('role')
        .eq('id', user.id)
        .single()
      isTeacher = (dbUser as any)?.role === 'teacher'
    }

    // ── Build sessions query ──
    // Join with classes table
    let query = supabase
      .from('sessions')
      .select('*, class:classes!inner(*)')
      .order('starts_at', { ascending: true })

    // Public users: only sessions for published classes
    if (!isTeacher) {
      query = query.eq('classes.is_published', true)
    }

    // Filter: only future sessions unless include_past is true
    if (!includePast) {
      const now = new Date().toISOString()
      query = query.gte('starts_at', now)
    }

    // Filter: exclude cancelled sessions for non-teachers
    if (!isTeacher) {
      query = query.neq('status', 'cancelled')
    }

    if (fromDate) {
      query = query.gte('starts_at', fromDate)
    }
    if (toDate) {
      query = query.lte('starts_at', toDate)
    }
    if (classId) {
      query = query.eq('class_id', classId)
    }

    const { data: sessions, error: sessionsError } = await query

    if (sessionsError) {
      console.error('[sessions/GET] DB error:', sessionsError.message)
      return error('Không thể tải danh sách buổi học', 500)
    }

    if (!sessions || sessions.length === 0) {
      return json<ApiResponse<SessionListItem[]>>({
        success: true,
        data: [],
      })
    }

    // ── Get booking counts per session ──
    const sessionIds = (sessions as any[]).map((s) => s.id)

    const { data: bookingCounts, error: bookingCountError } = await supabase
      .from('bookings')
      .select('session_id, status')
      .in('session_id', sessionIds)
      .in('status', ['confirmed', 'waitlist'] satisfies BookingStatus[])

    if (bookingCountError) {
      console.error('[sessions/GET] Booking count error:', bookingCountError.message)
      return error('Không thể tải thông tin đặt chỗ', 500)
    }

    // Build count maps
    const confirmedCountMap = new Map<string, number>()
    for (const b of bookingCounts ?? []) {
      if ((b as any).status === 'confirmed') {
        confirmedCountMap.set((b as any).session_id, (confirmedCountMap.get((b as any).session_id) ?? 0) + 1)
      }
    }

    // ── Get current user's booking status per session (if authenticated) ──
    const userBookingMap = new Map<string, 'confirmed' | 'waitlist'>()
    if (user) {
      const { data: userBookings } = await supabase
        .from('bookings')
        .select('session_id, status')
        .eq('student_id', user.id)
        .in('session_id', sessionIds)
        .in('status', ['confirmed', 'waitlist'] satisfies BookingStatus[])

      for (const b of (userBookings ?? []) as any[]) {
        userBookingMap.set(b.session_id, b.status as 'confirmed' | 'waitlist')
      }
    }

    // ── Build response ──
    const result: SessionListItem[] = (sessions as any[]).map((session: any) => {
      const classData = session.class as unknown as ClassesRow
      const confirmedCount = confirmedCountMap.get(session.id) ?? 0
      const availableSlots = Math.max(0, classData.max_slots - confirmedCount)
      const userStatus = userBookingMap.get(session.id) ?? 'none'

      return {
        id: session.id,
        class_id: session.class_id,
        starts_at: session.starts_at,
        ends_at: session.ends_at,
        status: session.status,
        notes: session.notes,
        created_at: session.created_at,
        class: classData,
        booking_count: confirmedCount,
        available_slots: availableSlots,
        user_booking_status: userStatus,
      }
    })

    return json<ApiResponse<SessionListItem[]>>({
      success: true,
      data: result,
    })
  } catch (err) {
    console.error('[sessions/GET] Unexpected error:', err)
    return error('Lỗi hệ thống', 500)
  }
}

// ── POST: create session (teacher only) ──────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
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
      return error('Chỉ giáo viên mới có thể tạo buổi học', 403)
    }

    // ── Validate body ──
    const body: unknown = await request.json()
    const parsed = createSessionSchema.safeParse(body)

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ'
      return error(firstError, 422)
    }

    const { class_id, starts_at, ends_at, notes, recurring } = parsed.data

    // ── Verify class exists ──
    const { data: classData, error: classError } = await supabase
      .from('classes')
      .select('id')
      .eq('id', class_id)
      .maybeSingle()

    if (classError || !classData) {
      return error('Không tìm thấy lớp học', 404)
    }

    // ── Generate session rows ──
    const sessionsToInsert: Array<{
      class_id: string
      starts_at: string
      ends_at: string
      notes: string | null
      status: 'scheduled'
    }> = []

    if (!recurring) {
      // Single session
      sessionsToInsert.push({
        class_id,
        starts_at,
        ends_at,
        notes: notes ?? null,
        status: 'scheduled',
      })
    } else {
      // Recurring sessions
      const { frequency, count, days_of_week } = recurring
      const baseStart = new Date(starts_at)
      const baseEnd = new Date(ends_at)
      const durationMs = baseEnd.getTime() - baseStart.getTime()

      if (frequency === 'daily') {
        for (let i = 0; i < count; i++) {
          const sessionStart = new Date(baseStart.getTime() + i * 24 * 60 * 60 * 1000)
          const sessionEnd = new Date(sessionStart.getTime() + durationMs)

          sessionsToInsert.push({
            class_id,
            starts_at: sessionStart.toISOString(),
            ends_at: sessionEnd.toISOString(),
            notes: notes ?? null,
            status: 'scheduled',
          })
        }
      } else if (frequency === 'weekly') {
        // If days_of_week is provided, generate sessions on those specific days
        // Otherwise, repeat on the same day each week
        if (days_of_week && days_of_week.length > 0) {
          let generated = 0
          let weekOffset = 0
          const maxWeeks = count * 2 // Safety limit

          while (generated < count && weekOffset < maxWeeks) {
            for (const dayOfWeek of days_of_week) {
              if (generated >= count) break

              // Calculate the date for this day of the current week offset
              const currentWeekStart = new Date(baseStart)
              currentWeekStart.setDate(
                currentWeekStart.getDate() + weekOffset * 7
              )

              // Adjust to the target day of week
              const currentDay = currentWeekStart.getDay()
              const diff = dayOfWeek - currentDay
              const targetDate = new Date(currentWeekStart)
              targetDate.setDate(targetDate.getDate() + diff)

              // Skip dates in the past relative to the base start
              if (targetDate.getTime() < baseStart.getTime()) continue

              // Keep the same time as the base
              targetDate.setHours(
                baseStart.getHours(),
                baseStart.getMinutes(),
                baseStart.getSeconds(),
                baseStart.getMilliseconds()
              )

              const sessionEnd = new Date(targetDate.getTime() + durationMs)

              sessionsToInsert.push({
                class_id,
                starts_at: targetDate.toISOString(),
                ends_at: sessionEnd.toISOString(),
                notes: notes ?? null,
                status: 'scheduled',
              })
              generated++
            }
            weekOffset++
          }
        } else {
          for (let i = 0; i < count; i++) {
            const sessionStart = new Date(
              baseStart.getTime() + i * 7 * 24 * 60 * 60 * 1000
            )
            const sessionEnd = new Date(sessionStart.getTime() + durationMs)

            sessionsToInsert.push({
              class_id,
              starts_at: sessionStart.toISOString(),
              ends_at: sessionEnd.toISOString(),
              notes: notes ?? null,
              status: 'scheduled',
            })
          }
        }
      }
    }

    if (sessionsToInsert.length === 0) {
      return error('Không thể tạo buổi học với thông tin đã cung cấp', 422)
    }

    // ── Insert all sessions ──
    const { data: createdSessions, error: insertError } = await supabase
      .from('sessions')
      .insert(sessionsToInsert as any)
      .select()

    if (insertError) {
      console.error('[sessions/POST] Insert error:', insertError.message)
      return error('Không thể tạo buổi học', 500)
    }

    return json<ApiResponse<SessionsRow[]>>(
      { success: true, data: createdSessions ?? [] },
      201
    )
  } catch (err) {
    if (err instanceof ZodError) {
      return error(err.issues[0]?.message ?? 'Dữ liệu không hợp lệ', 422)
    }
    console.error('[sessions/POST] Unexpected error:', err)
    return error('Lỗi hệ thống', 500)
  }
}
