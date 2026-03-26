import { NextRequest, NextResponse } from 'next/server'

import { createClient } from '@/lib/supabase-server'

function json<T>(data: T, status = 200) {
  return NextResponse.json(data, { status })
}
function error(msg: string, status = 400) {
  return NextResponse.json({ success: false, error: msg }, { status })
}

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return error('Unauthorized', 401)
  }

  const { data: profile } = await supabase
    .from('users')
    .select('role')
    .eq('id', user.id)
    .single()

  if ((profile as any)?.role !== 'teacher') {
    return error('Forbidden', 403)
  }

  const { data: restored, error: restoreError } = await supabase
    .from('posts')
    .update({ deleted_at: null } as never)
    .eq('id', id)
    .not('deleted_at', 'is', null)
    .select('*, author:users!posts_author_id_fkey(id, full_name, avatar_url)')
    .single()

  if (restoreError) {
    return error(restoreError.message, 500)
  }

  return json({ success: true, data: restored })
}
