import { NextRequest, NextResponse } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import { slugify } from '@/lib/utils'
import { updatePostSchema } from '@/lib/validations'

function json<T>(data: T, status = 200) {
  return NextResponse.json(data, { status })
}
function error(msg: string, status = 400) {
  return NextResponse.json({ success: false, error: msg }, { status })
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

async function generateUniqueSlug(
  supabase: Awaited<ReturnType<typeof createClient>>,
  textForSlug: string,
  excludeId: string,
) {
  const baseSlug = slugify(textForSlug) || `post-${Date.now()}`
  let slug = baseSlug
  let suffix = 1

  // eslint-disable-next-line no-constant-condition
  while (true) {
    const { data: existing } = await supabase
      .from('posts')
      .select('id')
      .eq('slug', slug)
      .neq('id', excludeId)
      .maybeSingle()

    if (!existing) return slug
    suffix += 1
    slug = `${baseSlug}-${suffix}`
  }
}

// ---------------------------------------------------------------------------
// GET /api/posts/[id] - Get single post by ID or slug
// ---------------------------------------------------------------------------
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  let role: string | null = null
  if (user) {
    const { data: profile } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()
    role = (profile as any)?.role ?? null
  }

  const isTeacher = role === 'teacher'

  // Try UUID first, then slug lookup
  const isUuid = UUID_REGEX.test(id)

  let query = supabase
    .from('posts')
    .select('*, author:users!posts_author_id_fkey(id, full_name, avatar_url)')

  if (isUuid) {
    query = query.eq('id', id)
  } else {
    query = query.eq('slug', id)
  }

  const { data: post, error: dbError } = await query.maybeSingle()

  if (dbError) {
    return error(dbError.message, 500)
  }

  if (!post) {
    return error('Post not found', 404)
  }

  if ((post as any).deleted_at && !isTeacher) {
    return error('Post not found', 404)
  }

  // Public users can only see published posts
  if (!isTeacher && (post as any).status !== 'published') {
    return error('Post not found', 404)
  }

  return json({ success: true, data: post })
}

// ---------------------------------------------------------------------------
// PATCH /api/posts/[id] - Update post (teacher only)
// ---------------------------------------------------------------------------
export async function PATCH(
  request: NextRequest,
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

  const body = await request.json()
  const parsed = updatePostSchema.safeParse(body)
  if (!parsed.success) {
    return error(parsed.error.issues[0]?.message ?? 'Validation failed', 422)
  }

  const data = parsed.data

  // Fetch current post to check status transition
  const { data: currentPost, error: fetchError } = await supabase
    .from('posts')
    .select('*')
    .eq('id', id)
    .single()

  if (fetchError || !currentPost) {
    return error('Post not found', 404)
  }

  const updateData: Record<string, unknown> = { ...data }

  if (data.slug) {
    updateData.slug = await generateUniqueSlug(supabase, data.slug, id)
  } else if (data.title) {
    updateData.slug = await generateUniqueSlug(supabase, data.title, id)
  }

  // If changing to 'published' and wasn't published before: set published_at
  if (data.status === 'published' && (currentPost as any).status !== 'published') {
    updateData.published_at = new Date().toISOString()
  }

  // Validate scheduled_at for scheduled posts
  if (data.status === 'scheduled') {
    const scheduledAt = data.scheduled_at ?? (currentPost as any).scheduled_at
    if (!scheduledAt) {
      return error('scheduled_at is required for scheduled posts', 422)
    }
    if (new Date(scheduledAt) <= new Date()) {
      return error('scheduled_at must be in the future', 422)
    }
  }

  // Normalize empty string URLs to null
  if ('cover_url' in updateData && !updateData.cover_url) {
    updateData.cover_url = null
  }
  if ('source_url' in updateData && !updateData.source_url) {
    updateData.source_url = null
  }

  const { data: updated, error: updateError } = await supabase
    .from('posts')
    .update(updateData as never)
    .eq('id', id)
    .is('deleted_at', null)
    .select('*, author:users!posts_author_id_fkey(id, full_name, avatar_url)')
    .single()

  if (updateError) {
    return error(updateError.message, 500)
  }

  return json({ success: true, data: updated })
}

// ---------------------------------------------------------------------------
// DELETE /api/posts/[id] - Delete post (teacher only)
// ---------------------------------------------------------------------------
export async function DELETE(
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

  const { error: deleteError } = await supabase
    .from('posts')
    .update({ deleted_at: new Date().toISOString() } as never)
    .eq('id', id)
    .is('deleted_at', null)

  if (deleteError) {
    return error(deleteError.message, 500)
  }

  return json({ success: true })
}
