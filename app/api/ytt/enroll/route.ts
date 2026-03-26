import { NextResponse, type NextRequest } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import { enrollYTTSchema } from '@/lib/validations'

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
// POST /api/ytt/enroll — enroll student in cohort (teacher only)
// ---------------------------------------------------------------------------

export async function POST(request: NextRequest) {
  try {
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
      return error('Chỉ giáo viên mới có thể đăng ký học viên', 403)
    }

    const body = await request.json()
    const parsed = enrollYTTSchema.safeParse(body)

    if (!parsed.success) {
      return error(parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ')
    }

    const { cohort_id, student_id } = parsed.data

    // Check cohort exists
    const { data: cohort } = await supabase
      .from('ytt_cohorts')
      .select('id, max_students')
      .eq('id', cohort_id)
      .single()

    if (!cohort) {
      return error('Không tìm thấy khóa YTT', 404)
    }

    // Check student exists and is a student
    const { data: student } = await supabase
      .from('users')
      .select('id, role')
      .eq('id', student_id)
      .single()

    if (!student) {
      return error('Không tìm thấy học viên', 404)
    }

    if ((student as any).role !== 'student') {
      return error('Người dùng này không phải là học viên', 400)
    }

    // Check duplicate enrollment
    const { data: existingEnrollment } = await supabase
      .from('ytt_enrollments')
      .select('id')
      .eq('cohort_id', cohort_id)
      .eq('student_id', student_id)
      .maybeSingle()

    if (existingEnrollment) {
      return error('Học viên đã đăng ký khóa này rồi', 409)
    }

    // Check max students
    const { count: enrolledCount } = await supabase
      .from('ytt_enrollments')
      .select('id', { count: 'exact', head: true })
      .eq('cohort_id', cohort_id)
      .neq('status', 'withdrawn')

    if ((enrolledCount ?? 0) >= (cohort as any).max_students) {
      return error('Khóa đã đủ số lượng học viên', 400)
    }

    // Create enrollment
    const { data: enrollment, error: insertErr } = await supabase
      .from('ytt_enrollments')
      .insert({
        cohort_id,
        student_id,
        status: 'pending',
        payment_status: 'pending',
      } as any)
      .select()
      .single()

    if (insertErr || !enrollment) {
      console.error('[ytt/enroll/POST]', insertErr?.message)
      return error('Không thể đăng ký học viên', 500)
    }

    return json({ success: true, data: enrollment }, 201)
  } catch (err) {
    console.error('[ytt/enroll/POST] Unexpected:', err)
    return error('Lỗi hệ thống', 500)
  }
}
