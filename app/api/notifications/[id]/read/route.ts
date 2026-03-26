import { NextResponse, type NextRequest } from 'next/server'

import { createClient } from '@/lib/supabase-server'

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
// POST /api/notifications/[id]/read — mark single notification as read
// ---------------------------------------------------------------------------

export async function POST(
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

    // Fetch notification to ensure ownership
    const { data: notification } = await supabase
      .from('notifications')
      .select('id, user_id, read_at')
      .eq('id', id)
      .single()

    if (!notification) {
      return error('Không tìm thấy thông báo', 404)
    }

    if ((notification as any).user_id !== user.id) {
      return error('Bạn không có quyền đánh dấu thông báo này', 403)
    }

    if ((notification as any).read_at) {
      return json({ success: true, data: { message: 'Thông báo đã được đọc trước đó' } })
    }

    const { error: updateErr } = await supabase
      .from('notifications')
      .update({ read_at: new Date().toISOString() } as never)
      .eq('id', id)

    if (updateErr) {
      console.error('[notifications/[id]/read/POST]', updateErr.message)
      return error('Không thể đánh dấu đã đọc', 500)
    }

    return json({ success: true, data: { message: 'Đã đánh dấu là đã đọc' } })
  } catch (err) {
    console.error('[notifications/[id]/read/POST] Unexpected:', err)
    return error('Lỗi hệ thống', 500)
  }
}
