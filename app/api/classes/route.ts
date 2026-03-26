import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase-server'
import { createClassSchema } from '@/lib/validations'
import { ZodError } from 'zod'
import type { ApiResponse } from '@/types'
import type { ClassesRow } from '@/types/database'

// ── Helpers ──────────────────────────────────────────────────────────────────

function json<T>(data: T, status = 200) {
  return NextResponse.json(data, { status })
}

function error(message: string, status = 400) {
  return NextResponse.json({ success: false, error: message } satisfies ApiResponse<never>, { status })
}

// ── GET: list published classes (public) ─────────────────────────────────────

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { searchParams } = request.nextUrl

    const type = searchParams.get('type')
    const format = searchParams.get('format')
    const level = searchParams.get('level')

    let query = supabase
      .from('classes')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: false })

    if (type) {
      query = query.eq('type', type)
    }
    if (format) {
      query = query.eq('format', format)
    }
    if (level) {
      query = query.eq('level', level)
    }

    const { data, error: dbError } = await query

    if (dbError) {
      console.error('[classes/GET] DB error:', dbError.message)
      return error('Không thể tải danh sách lớp học', 500)
    }

    return json<ApiResponse<ClassesRow[]>>({
      success: true,
      data: data ?? [],
    })
  } catch (err) {
    console.error('[classes/GET] Unexpected error:', err)
    return error('Lỗi hệ thống', 500)
  }
}

// ── POST: create class (teacher only) ────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    // ── Auth check ──
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return error('Vui lòng đăng nhập', 401)
    }

    // ── Role check ──
    const { data: dbUser } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()

    if (!dbUser || (dbUser as any).role !== 'teacher') {
      return error('Chỉ giáo viên mới có thể tạo lớp học', 403)
    }

    // ── Validate body ──
    const body: unknown = await request.json()
    const parsed = createClassSchema.safeParse(body)

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ'
      return error(firstError, 422)
    }

    // ── Insert ──
    const { data: newClass, error: insertError } = await supabase
      .from('classes')
      .insert({
        title: parsed.data.title,
        type: parsed.data.type,
        format: parsed.data.format,
        level: parsed.data.level ?? null,
        duration_min: parsed.data.duration_min,
        max_slots: parsed.data.max_slots,
        zoom_link: parsed.data.zoom_link ?? null,
        location: parsed.data.location ?? null,
        description: parsed.data.description ?? null,
        cover_url: parsed.data.cover_url ?? null,
        is_published: parsed.data.is_published,
      } as any)
      .select()
      .single()

    if (insertError) {
      console.error('[classes/POST] Insert error:', insertError.message)
      return error('Không thể tạo lớp học', 500)
    }

    return json<ApiResponse<ClassesRow>>(
      { success: true, data: newClass },
      201
    )
  } catch (err) {
    if (err instanceof ZodError) {
      return error(err.issues[0]?.message ?? 'Dữ liệu không hợp lệ', 422)
    }
    console.error('[classes/POST] Unexpected error:', err)
    return error('Lỗi hệ thống', 500)
  }
}
