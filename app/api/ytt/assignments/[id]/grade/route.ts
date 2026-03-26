import { NextResponse, type NextRequest } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import { gradeAssignmentSchema } from '@/lib/validations'
import { notifyAssignmentGraded } from '@/lib/notifications'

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
// POST /api/ytt/assignments/[id]/grade — grade assignment (teacher only)
// ---------------------------------------------------------------------------

export async function POST(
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
      return error('Chỉ giáo viên mới có thể chấm điểm', 403)
    }

    const body = await request.json()
    const parsed = gradeAssignmentSchema.safeParse(body)

    if (!parsed.success) {
      return error(parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ')
    }

    const { score, feedback, rubric, status: assignmentStatus } = parsed.data

    // Fetch the assignment with lesson info
    const { data: assignment } = await supabase
      .from('ytt_assignments')
      .select('*, lesson:lessons!inner(id, title)')
      .eq('id', id)
      .single()

    if (!assignment) {
      return error('Không tìm thấy bài tập', 404)
    }

    // Update the assignment
    const { data: updated, error: updateErr } = await supabase
      .from('ytt_assignments')
      .update({
        score,
        feedback,
        rubric: rubric ?? null,
        graded_by: user.id,
        graded_at: new Date().toISOString(),
        status: assignmentStatus,
      } as never)
      .eq('id', id)
      .select()
      .single()

    if (updateErr || !updated) {
      console.error('[ytt/assignments/[id]/grade/POST]', updateErr?.message)
      return error('Không thể chấm điểm bài tập', 500)
    }

    // Notify student
    const lesson = (assignment as any).lesson as unknown as { id: string; title: string }
    await notifyAssignmentGraded(
      (assignment as any).student_id,
      (assignment as any).id,
      lesson.title,
      score,
    )

    return json({ success: true, data: updated })
  } catch (err) {
    console.error('[ytt/assignments/[id]/grade/POST] Unexpected:', err)
    return error('Lỗi hệ thống', 500)
  }
}
