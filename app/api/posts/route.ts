import { NextRequest, NextResponse } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import { createPostSchema } from '@/lib/validations'
import { slugify } from '@/lib/utils'
import type { PostWithAuthor, PaginatedData } from '@/types'

function json<T>(data: T, status = 200) {
  return NextResponse.json(data, { status })
}
function error(msg: string, status = 400) {
  return NextResponse.json({ success: false, error: msg }, { status })
}

// ---------------------------------------------------------------------------
// GET /api/posts - List posts
// ---------------------------------------------------------------------------
export async function GET(request: NextRequest) {
  const supabase = await createClient()
  const { searchParams } = request.nextUrl

  const status = searchParams.get('status')
  const category = searchParams.get('category')
  const source_type = searchParams.get('source_type')
  const includeDeleted = searchParams.get('include_deleted') === 'true'
  const limit = Math.min(100, Math.max(1, Number(searchParams.get('limit')) || 20))
  const offset = Math.max(0, Number(searchParams.get('offset')) || 0)

  // Determine current user role (optional auth)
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

  // Build query
  let query = supabase
    .from('posts')
    .select('*, author:users!posts_author_id_fkey(id, full_name, avatar_url)', {
      count: 'exact',
    })

  // Public users can only see published posts
  if (!isTeacher) {
    query = query.eq('status', 'published')
    query = query.is('deleted_at', null)
  } else if (status) {
    // Teacher can filter by status
    query = query.eq('status', status)
  }

  if (isTeacher && !includeDeleted) {
    query = query.is('deleted_at', null)
  }
  if (isTeacher && includeDeleted) {
    query = query.not('deleted_at', 'is', null)
  }

  if (category) {
    query = query.eq('category', category)
  }

  if (source_type) {
    query = query.eq('source_type', source_type)
  }

  query = query.order('created_at', { ascending: false }).range(offset, offset + limit - 1)

  const { data: posts, count, error: dbError } = await query

  if (dbError) {
    return error(dbError.message, 500)
  }

  const total = count ?? 0
  const page = Math.floor(offset / limit) + 1

  const result: PaginatedData<PostWithAuthor> = {
    items: (posts ?? []) as unknown as PostWithAuthor[],
    total,
    page,
    per_page: limit,
    has_more: offset + limit < total,
  }

  return json(result)
}

// ---------------------------------------------------------------------------
// POST /api/posts - Create post (teacher only)
// ---------------------------------------------------------------------------
export async function POST(request: NextRequest) {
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
  const parsed = createPostSchema.safeParse(body)
  if (!parsed.success) {
    return error(parsed.error.issues[0]?.message ?? 'Validation failed', 422)
  }

  const data = parsed.data

  // Generate unique slug
  let baseSlug = data.slug ? slugify(data.slug) : ''
  if (!baseSlug) {
    baseSlug = data.title ? slugify(data.title) : ''
  }
  if (!baseSlug) {
    baseSlug = `post-${Date.now()}`
  }

  let slug = baseSlug
  let suffix = 1
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const { data: existing } = await supabase
      .from('posts')
      .select('id')
      .eq('slug', slug)
      .maybeSingle()

    if (!existing) break
    suffix++
    slug = `${baseSlug}-${suffix}`
  }

  // Validate scheduled_at for scheduled posts
  if (data.status === 'scheduled') {
    if (!data.scheduled_at) {
      return error('scheduled_at is required for scheduled posts', 422)
    }
    if (new Date(data.scheduled_at) <= new Date()) {
      return error('scheduled_at must be in the future', 422)
    }
  }

  const insertData: Record<string, unknown> = {
    author_id: user.id,
    title: data.title,
    slug,
    content: data.content ?? null,
    excerpt: data.excerpt ?? null,
    cover_url: data.cover_url || null,
    status: data.status,
    category: data.category ?? null,
    tags: data.tags ?? [],
    source_url: data.source_url || null,
    source_type: data.source_type,
    meta_title: data.meta_title ?? null,
    meta_description: data.meta_description ?? null,
    og_image_url: data.og_image_url ?? null,
    scheduled_at: data.scheduled_at ?? null,
    published_at: data.status === 'published' ? new Date().toISOString() : null,
    deleted_at: null,
  }

  const { data: post, error: insertError } = await supabase
    .from('posts')
    .insert(insertData as never)
    .select('*, author:users!posts_author_id_fkey(id, full_name, avatar_url)')
    .single()

  if (insertError) {
    return error(insertError.message, 500)
  }

  return json({ success: true, data: post }, 201)
}
