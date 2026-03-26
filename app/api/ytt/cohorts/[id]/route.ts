import { NextResponse, type NextRequest } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import { calcTotalHours, calcHoursByCategory } from '@/lib/utils'
import type { YttHoursCategory } from '@/types/database'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function json<T>(data: T, status = 200) {
  return NextResponse.json(data, { status })
}
function error(msg: string, status = 400) {
  return NextResponse.json({ success: false, error: msg }, { status })
}

// ---------------------------------------------------------------------------
// GET /api/ytt/cohorts/[id] — cohort detail
//   Teacher: full student table with enrollment list + hours summary per student
//   Student: own enrollment + own hours
// ---------------------------------------------------------------------------

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return error('Vui lòng đăng nhập', 401)
    }

    const { data: profile } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()

    if (!profile) {
      return error('Không tìm thấy tài khoản', 404)
    }

    // Fetch cohort
    const { data: cohort, error: cohortErr } = await supabase
      .from('ytt_cohorts')
      .select('*')
      .eq('id', id)
      .single()

    if (cohortErr || !cohort) {
      return error('Không tìm thấy khóa YTT', 404)
    }

    const requiredHours = (cohort as any).required_hours as unknown as Record<YttHoursCategory, number>

    if ((profile as any).role === 'teacher') {
      // Teacher: get all enrollments with student info + hours
      const { data: enrollments, error: enrollErr } = await supabase
        .from('ytt_enrollments')
        .select('*, student:users!inner(*)')
        .eq('cohort_id', id)
        .order('created_at', { ascending: true })

      if (enrollErr) {
        console.error('[ytt/cohorts/[id]/GET] enrollments:', enrollErr.message)
        return error('Không thể tải danh sách học viên', 500)
      }

      // Fetch all hours for this cohort's enrollments
      const enrollmentIds = (enrollments ?? []).map((e: any) => e.id)

      let hoursLog: any[] = []
      if (enrollmentIds.length > 0) {
        const { data: hours } = await supabase
          .from('ytt_hours_log')
          .select('*')
          .in('enrollment_id', enrollmentIds)

        hoursLog = hours ?? []
      }

      // Build per-student summary
      const studentsWithHours = (enrollments ?? []).map((enrollment: any) => {
        const studentHours = (hoursLog ?? []).filter(
          (h: any) => h.enrollment_id === enrollment.id,
        )
        const totalHours = calcTotalHours(studentHours)
        const hoursByCategory = calcHoursByCategory(studentHours, requiredHours)

        return {
          ...enrollment,
          total_hours: totalHours,
          hours_by_category: hoursByCategory,
        }
      })

      return json({
        success: true,
        data: {
          cohort,
          enrollments: studentsWithHours,
        },
      })
    }

    // Student: own enrollment + own hours
    const { data: enrollment } = await supabase
      .from('ytt_enrollments')
      .select('*')
      .eq('cohort_id', id)
      .eq('student_id', user.id)
      .maybeSingle()

    if (!enrollment) {
      return error('Bạn chưa đăng ký khóa này', 404)
    }

    const { data: hoursLog } = await supabase
      .from('ytt_hours_log')
      .select('*')
      .eq('enrollment_id', (enrollment as any).id)

    const studentHours = hoursLog ?? []
    const totalHours = calcTotalHours(studentHours)
    const hoursByCategory = calcHoursByCategory(studentHours, requiredHours)

    return json({
      success: true,
      data: {
        cohort,
        enrollment: {
          ...(enrollment as any),
          total_hours: totalHours,
          hours_by_category: hoursByCategory,
        },
        hours_log: studentHours,
      },
    })
  } catch (err) {
    console.error('[ytt/cohorts/[id]/GET] Unexpected:', err)
    return error('Lỗi hệ thống', 500)
  }
}

// ---------------------------------------------------------------------------
// PATCH /api/ytt/cohorts/[id] — update cohort (teacher only)
// ---------------------------------------------------------------------------

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return error('Vui lòng đăng nhập', 401)
    }

    const { data: profile } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()

    if (!profile || (profile as any).role !== 'teacher') {
      return error('Chỉ giáo viên mới có thể cập nhật khóa YTT', 403)
    }

    // Check cohort exists
    const { data: existing } = await supabase
      .from('ytt_cohorts')
      .select('id')
      .eq('id', id)
      .single()

    if (!existing) {
      return error('Không tìm thấy khóa YTT', 404)
    }

    const body = await request.json()

    // Allow partial update — filter allowed fields
    const allowedFields = [
      'name',
      'starts_at',
      'ends_at',
      'max_students',
      'format',
      'status',
      'required_hours',
      'passing_score',
      'deposit_amount',
      'installment_plan',
      'description',
    ] as const

    const updateData: Record<string, unknown> = {}
    for (const field of allowedFields) {
      if (field in body) {
        updateData[field] = body[field]
      }
    }

    if (Object.keys(updateData).length === 0) {
      return error('Không có dữ liệu cần cập nhật')
    }

    const { data: cohort, error: updateErr } = await supabase
      .from('ytt_cohorts')
      .update(updateData as never)
      .eq('id', id)
      .select()
      .single()

    if (updateErr || !cohort) {
      console.error('[ytt/cohorts/[id]/PATCH]', updateErr?.message)
      return error('Không thể cập nhật khóa YTT', 500)
    }

    return json({ success: true, data: cohort })
  } catch (err) {
    console.error('[ytt/cohorts/[id]/PATCH] Unexpected:', err)
    return error('Lỗi hệ thống', 500)
  }
}
