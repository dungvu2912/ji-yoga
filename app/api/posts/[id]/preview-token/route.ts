import { NextRequest, NextResponse } from 'next/server'

import { createPreviewToken } from '@/lib/preview-token'
import { createClient } from '@/lib/supabase-server'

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

  const { data: post, error: dbError } = await supabase
    .from('posts')
    .select('id')
    .eq('id', id)
    .single()

  if (dbError || !post) {
    return error('Post not found', 404)
  }

  const token = createPreviewToken(id, 60 * 60)
  const previewUrl = `/preview/${id}?token=${encodeURIComponent(token)}`

  return NextResponse.json({
    success: true,
    data: { token, preview_url: previewUrl, expires_in: 3600 },
  })
}
