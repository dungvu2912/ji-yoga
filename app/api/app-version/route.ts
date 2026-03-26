import { NextResponse, type NextRequest } from 'next/server'

import { createClient } from '@/lib/supabase-server'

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
// GET /api/app-version — return current app version info (NO auth required)
//   Query: platform (ios|android|web)
//   Return: { latest, min_required, changelog_vi }
// ---------------------------------------------------------------------------

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

    const { searchParams } = request.nextUrl
    const platform = searchParams.get('platform')

    if (!platform || !['ios', 'android', 'web'].includes(platform)) {
      return error('Vui lòng cung cấp platform hợp lệ (ios, android, web)')
    }

    // Find latest active version for that platform
    const { data: version, error: dbErr } = await supabase
      .from('app_versions')
      .select('*')
      .eq('platform', platform)
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    if (dbErr) {
      console.error('[app-version/GET]', dbErr.message)
      return error('Không thể tải thông tin phiên bản', 500)
    }

    if (!version) {
      return error('Không tìm thấy phiên bản cho platform này', 404)
    }

    return json({
      success: true,
      data: {
        latest: (version as any).version,
        min_required: (version as any).min_required,
        changelog_vi: (version as any).changelog_vi,
      },
    })
  } catch (err) {
    console.error('[app-version/GET] Unexpected:', err)
    return error('Lỗi hệ thống', 500)
  }
}
