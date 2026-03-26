import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase-server'
import { profileUpdateSchema } from '@/lib/validations'

function json<T>(data: T, status = 200) {
  return NextResponse.json({ success: true, data }, { status })
}

function error(message: string, status = 400) {
  return NextResponse.json({ success: false, error: message }, { status })
}

export async function GET() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return error('Vui lòng đăng nhập', 401)
  }

  const { data: profile, error: dbError } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single()

  if (dbError || !profile) {
    return error('Không tìm thấy thông tin người dùng', 404)
  }

  // Check if user has a YTT enrollment
  const { count } = await supabase
    .from('ytt_enrollments')
    .select('*', { count: 'exact', head: true })
    .eq('student_id', user.id)
    .in('status', ['pending', 'active'])

  return json({
    ...(profile as any),
    ytt_enrolled: (count ?? 0) > 0,
  })
}

export async function PATCH(request: NextRequest) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return error('Vui lòng đăng nhập', 401)
  }

  const body = await request.json()
  const parsed = profileUpdateSchema.safeParse(body)

  if (!parsed.success) {
    const firstError = parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ'
    return error(firstError)
  }

  const { data: profile, error: dbError } = await supabase
    .from('users')
    .update({
      full_name: parsed.data.full_name,
      phone: parsed.data.phone,
      avatar_url: parsed.data.avatar_url,
    } as never)
    .eq('id', user.id)
    .select()
    .single()

  if (dbError) {
    return error('Cập nhật thất bại: ' + dbError.message, 500)
  }

  return json(profile)
}
