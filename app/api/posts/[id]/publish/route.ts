import { NextRequest, NextResponse } from 'next/server'

import { createClient } from '@/lib/supabase-server'

function json<T>(data: T, status = 200) {
  return NextResponse.json(data, { status })
}
function error(msg: string, status = 400) {
  return NextResponse.json({ success: false, error: msg }, { status })
}

// ---------------------------------------------------------------------------
// POST /api/posts/[id]/publish - Immediately publish a draft/scheduled post
// ---------------------------------------------------------------------------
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

  // Verify post exists and is not already published
  const { data: currentPost, error: fetchError } = await supabase
    .from('posts')
    .select('id, status, deleted_at')
    .eq('id', id)
    .single()

  if (fetchError || !currentPost) {
    return error('Post not found', 404)
  }

  if ((currentPost as any).status === 'published') {
    return error('Post is already published', 409)
  }
  if ((currentPost as any).deleted_at) {
    return error('Cannot publish a deleted post', 409)
  }

  const { data: updated, error: updateError } = await supabase
    .from('posts')
    .update({
      status: 'published' as const,
      published_at: new Date().toISOString(),
    } as never)
    .eq('id', id)
    .select('*, author:users!posts_author_id_fkey(id, full_name, avatar_url)')
    .single()

  if (updateError) {
    return error(updateError.message, 500)
  }

  return json({ success: true, data: updated })
}
