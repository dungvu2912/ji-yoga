import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase-server'

function escapeCsv(value: unknown) {
  const raw = value == null ? '' : String(value)
  if (raw.includes(',') || raw.includes('"') || raw.includes('\n')) {
    return `"${raw.replace(/"/g, '""')}"`
  }
  return raw
}

export async function GET(request: NextRequest) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data: me } = await (supabase.from('profiles') as any)
    .select('role')
    .eq('id', user.id)
    .maybeSingle()

  if ((me as any)?.role !== 'teacher') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const { searchParams } = request.nextUrl
  const q = (searchParams.get('q') ?? '').trim()
  const role = searchParams.get('role') ?? 'all'
  const status = searchParams.get('status') ?? 'all'

  let query = (supabase.from('profiles') as any)
    .select('id,full_name,email,phone,role,created_at,deleted_at')
    .order('created_at', { ascending: false })

  if (q) {
    query = query.or(`full_name.ilike.%${q}%,email.ilike.%${q}%`)
  }

  if (role !== 'all') {
    query = query.eq('role', role)
  }

  if (status === 'active') {
    query = query.is('deleted_at', null)
  }

  if (status === 'inactive') {
    query = query.not('deleted_at', 'is', null)
  }

  const { data, error } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const rows = (data ?? []) as Array<Record<string, unknown>>
  const headers = ['id', 'full_name', 'email', 'phone', 'role', 'created_at', 'status']
  const lines = [headers.join(',')]

  for (const row of rows) {
    const statusLabel = row.deleted_at ? 'inactive' : 'active'
    const values = [
      row.id,
      row.full_name,
      row.email,
      row.phone,
      row.role,
      row.created_at,
      statusLabel,
    ]
    lines.push(values.map(escapeCsv).join(','))
  }

  const csv = `${lines.join('\n')}\n`

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="students-export.csv"',
      'Cache-Control': 'no-store',
    },
  })
}
