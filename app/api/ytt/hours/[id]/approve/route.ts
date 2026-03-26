import { NextResponse, type NextRequest } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import { approveHoursSchema } from '@/lib/validations'
import { notifyHoursApproved, notifyHoursRejected } from '@/lib/notifications'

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
// POST /api/ytt/hours/[id]/approve — approve or reject hours (teacher only)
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
      return error('Chỉ giáo viên mới có thể duyệt giờ', 403)
    }

    const body = await request.json()
    const parsed = approveHoursSchema.safeParse(body)

    if (!parsed.success) {
      return error(parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ')
    }

    const { status: newStatus, teacher_note } = parsed.data

    // Fetch the hours entry
    const { data: hoursEntry } = await supabase
      .from('ytt_hours_log')
      .select('*')
      .eq('id', id)
      .single()

    if (!hoursEntry) {
      return error('Không tìm thấy bản ghi giờ', 404)
    }

    if ((hoursEntry as any).status !== 'pending') {
      return error('Bản ghi giờ này đã được xử lý', 400)
    }

    // Update the hours entry
    const { data: updated, error: updateErr } = await supabase
      .from('ytt_hours_log')
      .update({
        status: newStatus,
        approved_by: user.id,
        approved_at: new Date().toISOString(),
        teacher_note: teacher_note ?? null,
      } as never)
      .eq('id', id)
      .select()
      .single()

    if (updateErr || !updated) {
      console.error('[ytt/hours/[id]/approve/POST]', updateErr?.message)
      return error('Không thể cập nhật trạng thái', 500)
    }

    // Send notification to student
    if (newStatus === 'approved') {
      await notifyHoursApproved(
        (hoursEntry as any).student_id,
        (hoursEntry as any).id,
        (hoursEntry as any).category,
        (hoursEntry as any).hours,
      )
    } else {
      await notifyHoursRejected(
        (hoursEntry as any).student_id,
        (hoursEntry as any).id,
        (hoursEntry as any).category,
        teacher_note ?? undefined,
      )
    }

    return json({ success: true, data: updated })
  } catch (err) {
    console.error('[ytt/hours/[id]/approve/POST] Unexpected:', err)
    return error('Lỗi hệ thống', 500)
  }
}
