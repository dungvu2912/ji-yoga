import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase-server'
import type { ApiResponse } from '@/types'
import type { ClassesRow } from '@/types/database'

// ── Helpers ──────────────────────────────────────────────────────────────────

function json<T>(data: T, status = 200) {
  return NextResponse.json(data, { status })
}

function error(message: string, status = 400) {
  return NextResponse.json({ success: false, error: message } satisfies ApiResponse<never>, { status })
}

type RouteContext = { params: Promise<{ id: string }> }

// ── GET: single class by ID ──────────────────────────────────────────────────

export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { id } = await params
    const supabase = await createClient()

    // Check if current user is a teacher (optional auth)
    const {
      data: { user },
    } = await supabase.auth.getUser()

    let isTeacher = false
    if (user) {
      const { data: dbUser } = await supabase
        .from('users')
        .select('role')
        .eq('id', user.id)
        .single()
      isTeacher = (dbUser as any)?.role === 'teacher'
    }

    let query = supabase.from('classes').select('*').eq('id', id)

    // Non-teacher users can only see published classes
    if (!isTeacher) {
      query = query.eq('is_published', true)
    }

    const { data: classData, error: dbError } = await query.maybeSingle()

    if (dbError) {
      console.error('[classes/[id]/GET] DB error:', dbError.message)
      return error('Không thể tải lớp học', 500)
    }

    if (!classData) {
      return error('Không tìm thấy lớp học', 404)
    }

    return json<ApiResponse<ClassesRow>>({ success: true, data: classData })
  } catch (err) {
    console.error('[classes/[id]/GET] Unexpected error:', err)
    return error('Lỗi hệ thống', 500)
  }
}

// ── PATCH: update class (teacher only) ───────────────────────────────────────

export async function PATCH(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { id } = await params
    const supabase = await createClient()

    // ── Auth check ──
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return error('Vui lòng đăng nhập', 401)
    }

    const { data: dbUser } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()

    if (!dbUser || (dbUser as any).role !== 'teacher') {
      return error('Chỉ giáo viên mới có thể cập nhật lớp học', 403)
    }

    // ── Validate the class exists ──
    const { data: existing } = await supabase
      .from('classes')
      .select('id')
      .eq('id', id)
      .maybeSingle()

    if (!existing) {
      return error('Không tìm thấy lớp học', 404)
    }

    // ── Parse body and update ──
    const body = (await request.json()) as Record<string, unknown>

    // Build safe update payload - only allow known fields
    const allowedFields = [
      'title',
      'type',
      'format',
      'level',
      'duration_min',
      'max_slots',
      'zoom_link',
      'location',
      'description',
      'cover_url',
      'is_published',
    ] as const

    const updateData: Record<string, unknown> = {}
    for (const field of allowedFields) {
      if (field in body) {
        updateData[field] = body[field]
      }
    }

    if (Object.keys(updateData).length === 0) {
      return error('Không có dữ liệu cần cập nhật', 422)
    }

    const { data: updated, error: updateError } = await supabase
      .from('classes')
      .update(updateData as never)
      .eq('id', id)
      .select()
      .single()

    if (updateError) {
      console.error('[classes/[id]/PATCH] Update error:', updateError.message)
      return error('Không thể cập nhật lớp học', 500)
    }

    return json<ApiResponse<ClassesRow>>({ success: true, data: updated })
  } catch (err) {
    console.error('[classes/[id]/PATCH] Unexpected error:', err)
    return error('Lỗi hệ thống', 500)
  }
}

// ── DELETE: soft delete (set is_published=false) ─────────────────────────────

export async function DELETE(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { id } = await params
    const supabase = await createClient()

    // ── Auth check ──
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return error('Vui lòng đăng nhập', 401)
    }

    const { data: dbUser } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()

    if (!dbUser || (dbUser as any).role !== 'teacher') {
      return error('Chỉ giáo viên mới có thể xóa lớp học', 403)
    }

    // ── Validate the class exists ──
    const { data: existing } = await supabase
      .from('classes')
      .select('id')
      .eq('id', id)
      .maybeSingle()

    if (!existing) {
      return error('Không tìm thấy lớp học', 404)
    }

    // ── Check for upcoming sessions ──
    const now = new Date().toISOString()
    const { data: upcomingSessions, error: sessionsError } = await supabase
      .from('sessions')
      .select('id')
      .eq('class_id', id)
      .eq('status', 'scheduled')
      .gte('starts_at', now)
      .limit(1)

    if (sessionsError) {
      console.error('[classes/[id]/DELETE] Sessions query error:', sessionsError.message)
      return error('Không thể kiểm tra buổi học', 500)
    }

    if (upcomingSessions && upcomingSessions.length > 0) {
      return error(
        'Không thể xóa lớp học khi còn buổi học sắp tới. Vui lòng hủy các buổi học trước.',
        409
      )
    }

    // ── Soft delete: set is_published = false ──
    const { data: updated, error: updateError } = await supabase
      .from('classes')
      .update({ is_published: false } as never)
      .eq('id', id)
      .select()
      .single()

    if (updateError) {
      console.error('[classes/[id]/DELETE] Update error:', updateError.message)
      return error('Không thể xóa lớp học', 500)
    }

    return json<ApiResponse<ClassesRow>>({ success: true, data: updated })
  } catch (err) {
    console.error('[classes/[id]/DELETE] Unexpected error:', err)
    return error('Lỗi hệ thống', 500)
  }
}
