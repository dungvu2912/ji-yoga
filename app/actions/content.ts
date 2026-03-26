'use server'

import { revalidatePath } from 'next/cache'

import { createClient } from '@/lib/supabase-server'
import { createPostSchema, updatePostSchema } from '@/lib/validations'
import { slugify } from '@/lib/utils'

// ---------------------------------------------------------------------------
// Shared result type
// ---------------------------------------------------------------------------

type ActionResult<T = unknown> =
  | { success: true; data?: T }
  | { success: false; error: string }

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function requireTeacher(supabase: Awaited<ReturnType<typeof createClient>>) {
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { user: null, error: 'Vui lòng đăng nhập' }
  }

  const { data: profile } = await supabase
    .from('users')
    .select('role')
    .eq('id', user.id)
    .single()

  if (!profile || (profile as any).role !== 'teacher') {
    return { user: null, error: 'Chỉ giáo viên mới có thể thực hiện thao tác này' }
  }

  return { user, error: null }
}

function parsePostFormData(formData: FormData) {
  const tagsRaw = formData.get('tags')
  let tags: string[] = []
  if (typeof tagsRaw === 'string' && tagsRaw.length > 0) {
    try {
      tags = JSON.parse(tagsRaw)
    } catch {
      tags = tagsRaw.split(',').map((t) => t.trim()).filter(Boolean)
    }
  }

  const contentRaw = formData.get('content')
  let content: unknown = null
  if (typeof contentRaw === 'string' && contentRaw.length > 0) {
    try {
      content = JSON.parse(contentRaw)
    } catch {
      content = contentRaw
    }
  }

  return {
    title: formData.get('title') as string | null,
    content,
    excerpt: (formData.get('excerpt') as string) || null,
    cover_url: (formData.get('cover_url') as string) || null,
    status: (formData.get('status') as string) || 'draft',
    category: (formData.get('category') as string) || null,
    tags,
    source_url: (formData.get('source_url') as string) || null,
    source_type: (formData.get('source_type') as string) || 'original',
    scheduled_at: (formData.get('scheduled_at') as string) || null,
  }
}

async function generateUniqueSlug(
  supabase: Awaited<ReturnType<typeof createClient>>,
  title: string,
  excludeId?: string,
): Promise<string> {
  const baseSlug = slugify(title)
  let slug = baseSlug
  let counter = 0

  // eslint-disable-next-line no-constant-condition
  while (true) {
    let query = supabase
      .from('posts')
      .select('id')
      .eq('slug', slug)
      .limit(1)
      .maybeSingle()

    if (excludeId) {
      query = (query as any).not('id', 'eq', excludeId)
    }

    const { data } = await query
    if (!data) break

    counter++
    slug = `${baseSlug}-${counter}`
  }

  return slug
}

// ---------------------------------------------------------------------------
// 1. Create Post
// ---------------------------------------------------------------------------

export async function createPostAction(
  formData: FormData,
): Promise<ActionResult> {
  try {
    const supabase = await createClient()
    const { user, error: authError } = await requireTeacher(supabase)
    if (!user) return { success: false, error: authError ?? 'Không có quyền' }

    const raw = parsePostFormData(formData)
    const parsed = createPostSchema.safeParse(raw)

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ',
      }
    }

    const slug = await generateUniqueSlug(supabase, parsed.data.title)

    const { data: post, error: insertErr } = await supabase
      .from('posts')
      .insert({
        author_id: user.id,
        title: parsed.data.title,
        slug,
        content: parsed.data.content ?? null,
        excerpt: parsed.data.excerpt ?? null,
        cover_url: parsed.data.cover_url ?? null,
        status: parsed.data.status,
        category: parsed.data.category ?? null,
        tags: parsed.data.tags,
        source_url: parsed.data.source_url ?? null,
        source_type: parsed.data.source_type,
        scheduled_at: parsed.data.scheduled_at ?? null,
        published_at: parsed.data.status === 'published' ? new Date().toISOString() : null,
      } as any)
      .select()
      .single()

    if (insertErr || !post) {
      console.error('[content/create]', insertErr?.message)
      return { success: false, error: 'Không thể tạo bài viết' }
    }

    revalidatePath('/dashboard/content')
    revalidatePath('/blog')

    return { success: true, data: post }
  } catch (err) {
    console.error('[content/create] Unexpected:', err)
    return { success: false, error: 'Lỗi hệ thống' }
  }
}

// ---------------------------------------------------------------------------
// 2. Update Post
// ---------------------------------------------------------------------------

export async function updatePostAction(
  id: string,
  formData: FormData,
): Promise<ActionResult> {
  try {
    const supabase = await createClient()
    const { user, error: authError } = await requireTeacher(supabase)
    if (!user) return { success: false, error: authError ?? 'Không có quyền' }

    const raw = parsePostFormData(formData)
    const parsed = updatePostSchema.safeParse(raw)

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ',
      }
    }

    // Build update payload — only include defined fields
    const updateData: Record<string, unknown> = {}

    if (parsed.data.title !== undefined) {
      updateData.title = parsed.data.title
      updateData.slug = await generateUniqueSlug(supabase, parsed.data.title, id)
    }
    if (parsed.data.content !== undefined) updateData.content = parsed.data.content
    if (parsed.data.excerpt !== undefined) updateData.excerpt = parsed.data.excerpt
    if (parsed.data.cover_url !== undefined) updateData.cover_url = parsed.data.cover_url
    if (parsed.data.status !== undefined) {
      updateData.status = parsed.data.status
      if (parsed.data.status === 'published') {
        updateData.published_at = new Date().toISOString()
      }
    }
    if (parsed.data.category !== undefined) updateData.category = parsed.data.category
    if (parsed.data.tags !== undefined) updateData.tags = parsed.data.tags
    if (parsed.data.source_url !== undefined) updateData.source_url = parsed.data.source_url
    if (parsed.data.source_type !== undefined) updateData.source_type = parsed.data.source_type
    if (parsed.data.scheduled_at !== undefined) updateData.scheduled_at = parsed.data.scheduled_at

    const { data: post, error: updateErr } = await (supabase
      .from('posts') as any)
      .update(updateData)
      .eq('id', id)
      .select()
      .single()

    const p = post as any
    if (updateErr || !p) {
      console.error('[content/update]', updateErr?.message)
      return { success: false, error: 'Không thể cập nhật bài viết' }
    }

    revalidatePath('/dashboard/content')
    revalidatePath(`/blog/${p.slug}`)
    revalidatePath('/blog')

    return { success: true, data: p }
  } catch (err) {
    console.error('[content/update] Unexpected:', err)
    return { success: false, error: 'Lỗi hệ thống' }
  }
}

// ---------------------------------------------------------------------------
// 3. Delete Post
// ---------------------------------------------------------------------------

export async function deletePostAction(id: string): Promise<ActionResult> {
  try {
    const supabase = await createClient()
    const { user, error: authError } = await requireTeacher(supabase)
    if (!user) return { success: false, error: authError ?? 'Không có quyền' }

    // Fetch post slug before delete for revalidation
    const { data: existing } = await supabase
      .from('posts')
      .select('slug')
      .eq('id', id)
      .single()

    const { error: deleteErr } = await supabase
      .from('posts')
      .delete()
      .eq('id', id)

    if (deleteErr) {
      console.error('[content/delete]', deleteErr.message)
      return { success: false, error: 'Không thể xóa bài viết' }
    }

    revalidatePath('/dashboard/content')
    revalidatePath('/blog')
    const ex = existing as any
    if (ex?.slug) {
      revalidatePath(`/blog/${ex.slug}`)
    }

    return { success: true }
  } catch (err) {
    console.error('[content/delete] Unexpected:', err)
    return { success: false, error: 'Lỗi hệ thống' }
  }
}

// ---------------------------------------------------------------------------
// 4. Publish Post
// ---------------------------------------------------------------------------

export async function publishPostAction(id: string): Promise<ActionResult> {
  try {
    const supabase = await createClient()
    const { user, error: authError } = await requireTeacher(supabase)
    if (!user) return { success: false, error: authError ?? 'Không có quyền' }

    const { data: post2, error: updateErr } = await (supabase
      .from('posts') as any)
      .update({
        status: 'published',
        published_at: new Date().toISOString(),
        scheduled_at: null,
      })
      .eq('id', id)
      .select()
      .single()

    const p2 = post2 as any
    if (updateErr || !p2) {
      console.error('[content/publish]', updateErr?.message)
      return { success: false, error: 'Không thể xuất bản bài viết' }
    }

    revalidatePath('/dashboard/content')
    revalidatePath(`/blog/${p2.slug}`)
    revalidatePath('/blog')

    return { success: true, data: p2 }
  } catch (err) {
    console.error('[content/publish] Unexpected:', err)
    return { success: false, error: 'Lỗi hệ thống' }
  }
}

// ---------------------------------------------------------------------------
// 5. Schedule Post
// ---------------------------------------------------------------------------

export async function schedulePostAction(
  id: string,
  publishAt: string,
): Promise<ActionResult> {
  try {
    const supabase = await createClient()
    const { user, error: authError } = await requireTeacher(supabase)
    if (!user) return { success: false, error: authError ?? 'Không có quyền' }

    // Validate the scheduled date is in the future
    const scheduledDate = new Date(publishAt)
    if (isNaN(scheduledDate.getTime())) {
      return { success: false, error: 'Thời gian lên lịch không hợp lệ' }
    }

    if (scheduledDate <= new Date()) {
      return {
        success: false,
        error: 'Thời gian lên lịch phải ở tương lai',
      }
    }

    const { data: post, error: updateErr } = await (supabase
      .from('posts') as any)
      .update({
        status: 'scheduled',
        scheduled_at: scheduledDate.toISOString(),
        published_at: null,
      })
      .eq('id', id)
      .select()
      .single()

    if (updateErr || !post) {
      console.error('[content/schedule]', updateErr?.message)
      return { success: false, error: 'Không thể lên lịch bài viết' }
    }

    revalidatePath('/dashboard/content')
    revalidatePath('/dashboard/content/schedule')

    return { success: true, data: post }
  } catch (err) {
    console.error('[content/schedule] Unexpected:', err)
    return { success: false, error: 'Lỗi hệ thống' }
  }
}
