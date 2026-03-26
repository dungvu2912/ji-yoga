import { NextResponse, type NextRequest } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import { submitAssignmentSchema } from '@/lib/validations'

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
// GET /api/ytt/assignments — list assignments
//   Student: own assignments
//   Teacher: all assignments
//   Filterable by enrollment_id, status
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
    const enrollmentId = searchParams.get('enrollment_id')
    const status = searchParams.get('status')

    let query = supabase
      .from('ytt_assignments')
      .select('*, lesson:lessons!inner(id, title, type)')
      .order('created_at', { ascending: false })

    // Student can only see own assignments
    if ((profile as any).role === 'student') {
      query = query.eq('student_id', user.id)
    }

    if (enrollmentId) {
      query = query.eq('enrollment_id', enrollmentId)
    }

    if (status) {
      query = query.eq('status', status)
    }

    const { data: assignments, error: dbErr } = await query

    if (dbErr) {
      console.error('[ytt/assignments/GET]', dbErr.message)
      return error('Không thể tải danh sách bài tập', 500)
    }

    return json({ success: true, data: assignments })
  } catch (err) {
    console.error('[ytt/assignments/GET] Unexpected:', err)
    return error('Lỗi hệ thống', 500)
  }
}

// ---------------------------------------------------------------------------
// POST /api/ytt/assignments — submit assignment (student)
//   Body includes assignment id to update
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

    // We need assignment_id in the body alongside submission data
    const assignmentId = body.assignment_id
    if (!assignmentId || typeof assignmentId !== 'string') {
      return error('Vui lòng cung cấp assignment_id')
    }

    const parsed = submitAssignmentSchema.safeParse(body)

    if (!parsed.success) {
      return error(parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ')
    }

    const { submission_type, submission_content } = parsed.data

    // Fetch the assignment
    const { data: assignment } = await supabase
      .from('ytt_assignments')
      .select('*')
      .eq('id', assignmentId)
      .single()

    if (!assignment) {
      return error('Không tìm thấy bài tập', 404)
    }

    // Students can only submit their own assignments
    if ((assignment as any).student_id !== user.id) {
      return error('Bạn không có quyền nộp bài tập này', 403)
    }

    // Cannot resubmit if already graded (unless status is 'resubmit')
    if ((assignment as any).status === 'graded') {
      return error('Bài tập đã được chấm điểm', 400)
    }

    // Update the assignment with submission
    const { data: updated, error: updateErr } = await supabase
      .from('ytt_assignments')
      .update({
        submission_content,
        submission_type,
        submitted_at: new Date().toISOString(),
        status: 'submitted',
      } as never)
      .eq('id', assignmentId)
      .select()
      .single()

    if (updateErr || !updated) {
      console.error('[ytt/assignments/POST]', updateErr?.message)
      return error('Không thể nộp bài tập', 500)
    }

    return json({ success: true, data: updated })
  } catch (err) {
    console.error('[ytt/assignments/POST] Unexpected:', err)
    return error('Lỗi hệ thống', 500)
  }
}
