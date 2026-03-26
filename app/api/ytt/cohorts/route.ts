import { NextResponse, type NextRequest } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import { createCohortSchema } from '@/lib/validations'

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
// GET /api/ytt/cohorts — list cohorts (all authenticated users)
// ---------------------------------------------------------------------------

export async function GET() {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return error('Vui lòng đăng nhập', 401)
    }

    const { data: cohorts, error: dbErr } = await supabase
      .from('ytt_cohorts')
      .select('*')
      .order('starts_at', { ascending: false })

    if (dbErr) {
      console.error('[ytt/cohorts/GET]', dbErr.message)
      return error('Không thể tải danh sách khóa YTT', 500)
    }

    return json({ success: true, data: cohorts })
  } catch (err) {
    console.error('[ytt/cohorts/GET] Unexpected:', err)
    return error('Lỗi hệ thống', 500)
  }
}

// ---------------------------------------------------------------------------
// POST /api/ytt/cohorts — create cohort (teacher only)
// ---------------------------------------------------------------------------

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return error('Vui lòng đăng nhập', 401)
    }

    const { data: profile } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()

    if (!profile || (profile as any).role !== 'teacher') {
      return error('Chỉ giáo viên mới có thể tạo khóa YTT', 403)
    }

    const body = await request.json()
    const parsed = createCohortSchema.safeParse(body)

    if (!parsed.success) {
      return error(parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ')
    }

    const {
      name,
      starts_at,
      ends_at,
      max_students,
      format,
      required_hours,
      passing_score,
      deposit_amount,
      installment_plan,
      description,
    } = parsed.data

    const { data: cohort, error: insertErr } = await supabase
      .from('ytt_cohorts')
      .insert({
        name,
        starts_at,
        ends_at,
        max_students,
        format,
        required_hours: required_hours as unknown as Record<string, unknown>,
        passing_score,
        deposit_amount: deposit_amount ?? null,
        installment_plan: installment_plan ?? null,
        description: description ?? null,
      } as any)
      .select()
      .single()

    if (insertErr || !cohort) {
      console.error('[ytt/cohorts/POST]', insertErr?.message)
      return error('Không thể tạo khóa YTT', 500)
    }

    return json({ success: true, data: cohort }, 201)
  } catch (err) {
    console.error('[ytt/cohorts/POST] Unexpected:', err)
    return error('Lỗi hệ thống', 500)
  }
}
