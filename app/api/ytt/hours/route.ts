import { NextResponse, type NextRequest } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import { addHoursSchema } from '@/lib/validations'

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
// GET /api/ytt/hours — list hours log
//   Student: own hours, filterable by category, status
//   Teacher: all hours, filterable by student_id, category, status
// ---------------------------------------------------------------------------

export async function GET(request: NextRequest) {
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

    if (!profile) {
      return error('Không tìm thấy tài khoản', 404)
    }

    const { searchParams } = request.nextUrl
    const category = searchParams.get('category')
    const status = searchParams.get('status')
    const studentId = searchParams.get('student_id')

    let query = supabase
      .from('ytt_hours_log')
      .select('*')
      .order('logged_at', { ascending: false })

    // Student can only see own hours
    if ((profile as any).role === 'student') {
      query = query.eq('student_id', user.id)
    } else if (studentId) {
      // Teacher filtering by specific student
      query = query.eq('student_id', studentId)
    }

    if (category) {
      query = query.eq('category', category)
    }

    if (status) {
      query = query.eq('status', status)
    }

    const { data: hours, error: dbErr } = await query

    if (dbErr) {
      console.error('[ytt/hours/GET]', dbErr.message)
      return error('Không thể tải danh sách giờ', 500)
    }

    return json({ success: true, data: hours })
  } catch (err) {
    console.error('[ytt/hours/GET] Unexpected:', err)
    return error('Lỗi hệ thống', 500)
  }
}

// ---------------------------------------------------------------------------
// POST /api/ytt/hours — add hours log entry
//   Student: always status='pending'
//   Teacher: can set status='approved' directly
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

    if (!profile) {
      return error('Không tìm thấy tài khoản', 404)
    }

    const body = await request.json()
    const parsed = addHoursSchema.safeParse(body)

    if (!parsed.success) {
      return error(parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ')
    }

    const {
      enrollment_id,
      category,
      hours,
      session_id,
      description,
      source,
      logged_at,
    } = parsed.data

    // Verify enrollment exists
    const { data: enrollment } = await supabase
      .from('ytt_enrollments')
      .select('id, student_id, status')
      .eq('id', enrollment_id)
      .single()

    if (!enrollment) {
      return error('Không tìm thấy enrollment', 404)
    }

    // Students can only log their own hours
    if ((profile as any).role === 'student' && (enrollment as any).student_id !== user.id) {
      return error('Bạn không có quyền ghi giờ cho enrollment này', 403)
    }

    // Determine student_id and status based on role
    const studentId = (profile as any).role === 'student' ? user.id : (enrollment as any).student_id
    const logStatus = (profile as any).role === 'teacher' ? 'approved' : 'pending'
    const approvedBy = (profile as any).role === 'teacher' ? user.id : null
    const approvedAt = (profile as any).role === 'teacher' ? new Date().toISOString() : null

    const { data: hoursEntry, error: insertErr } = await supabase
      .from('ytt_hours_log')
      .insert({
        enrollment_id,
        student_id: studentId,
        category,
        hours,
        session_id: session_id ?? null,
        description: description ?? null,
        source,
        status: logStatus,
        approved_by: approvedBy,
        approved_at: approvedAt,
        logged_at,
      } as any)
      .select()
      .single()

    if (insertErr || !hoursEntry) {
      console.error('[ytt/hours/POST]', insertErr?.message)
      return error('Không thể ghi nhận giờ', 500)
    }

    return json({ success: true, data: hoursEntry }, 201)
  } catch (err) {
    console.error('[ytt/hours/POST] Unexpected:', err)
    return error('Lỗi hệ thống', 500)
  }
}
