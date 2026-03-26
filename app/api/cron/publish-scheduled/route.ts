import { NextRequest, NextResponse } from 'next/server'

import { createClient } from '@/lib/supabase-server'

function unauthorized() {
  return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
}

function isAuthorized(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET
  if (!cronSecret) return false

  const authHeader = request.headers.get('authorization')
  if (authHeader === `Bearer ${cronSecret}`) return true

  const headerSecret = request.headers.get('x-cron-secret')
  if (headerSecret === cronSecret) return true

  const querySecret = request.nextUrl.searchParams.get('secret')
  if (querySecret === cronSecret) return true

  return false
}

async function run(request: NextRequest) {
  if (!isAuthorized(request)) {
    return unauthorized()
  }

  const supabase = await createClient()
  const nowIso = new Date().toISOString()

  const { data: duePosts, error: queryError } = await supabase
    .from('posts')
    .select('id')
    .eq('status', 'scheduled')
    .is('deleted_at', null)
    .lte('scheduled_at', nowIso)

  if (queryError) {
    return NextResponse.json({ success: false, error: queryError.message }, { status: 500 })
  }

  const ids = (duePosts ?? []).map((p: any) => p.id).filter(Boolean)
  if (ids.length === 0) {
    return NextResponse.json({ success: true, data: { published: 0, ids: [] } })
  }

  const { error: updateError } = await supabase
    .from('posts')
    .update({
      status: 'published',
      published_at: nowIso,
      scheduled_at: null,
    } as never)
    .in('id', ids)
    .eq('status', 'scheduled')
    .is('deleted_at', null)

  if (updateError) {
    return NextResponse.json({ success: false, error: updateError.message }, { status: 500 })
  }

  return NextResponse.json({
    success: true,
    data: {
      published: ids.length,
      ids,
      at: nowIso,
    },
  })
}

export async function POST(request: NextRequest) {
  return run(request)
}

export async function GET(request: NextRequest) {
  return run(request)
}
