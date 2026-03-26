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
// GET /api/notifications — list notifications (own, paginated)
//   Query: limit (default 20), offset (default 0), unread_only (boolean)
//   Return: { items, unread_count, total }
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

    const { searchParams } = request.nextUrl
    const limit = Math.min(Math.max(parseInt(searchParams.get('limit') ?? '20', 10) || 20, 1), 100)
    const offset = Math.max(parseInt(searchParams.get('offset') ?? '0', 10) || 0, 0)
    const unreadOnly = searchParams.get('unread_only') === 'true'

    // Build items query
    let query = supabase
      .from('notifications')
      .select('*', { count: 'exact' })
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (unreadOnly) {
      query = query.is('read_at', null)
    }

    const { data: items, count: total, error: dbErr } = await query

    if (dbErr) {
      console.error('[notifications/GET]', dbErr.message)
      return error('Không thể tải thông báo', 500)
    }

    // Get unread count separately
    const { count: unreadCount, error: unreadErr } = await supabase
      .from('notifications')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .is('read_at', null)

    if (unreadErr) {
      console.error('[notifications/GET] unread count:', unreadErr.message)
    }

    return json({
      success: true,
      data: {
        items: items ?? [],
        unread_count: unreadCount ?? 0,
        total: total ?? 0,
      },
    })
  } catch (err) {
    console.error('[notifications/GET] Unexpected:', err)
    return error('Lỗi hệ thống', 500)
  }
}

// ---------------------------------------------------------------------------
// POST /api/notifications — mark all as read
// ---------------------------------------------------------------------------

export async function POST() {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return error('Vui lòng đăng nhập', 401)
    }

    const { error: updateErr } = await supabase
      .from('notifications')
      .update({ read_at: new Date().toISOString() } as never)
      .eq('user_id', user.id)
      .is('read_at', null)

    if (updateErr) {
      console.error('[notifications/POST]', updateErr.message)
      return error('Không thể đánh dấu đã đọc', 500)
    }

    return json({ success: true, data: { message: 'Tất cả thông báo đã được đánh dấu là đã đọc' } })
  } catch (err) {
    console.error('[notifications/POST] Unexpected:', err)
    return error('Lỗi hệ thống', 500)
  }
}
