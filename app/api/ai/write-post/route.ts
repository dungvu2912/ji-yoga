import { NextResponse, type NextRequest } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import { generatePostContent } from '@/lib/gemini'
import type { GeminiStyle } from '@/lib/gemini'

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
// POST /api/ai/write-post — AI content assistant (teacher only)
//   Body: { prompt, style?, tone?, reference_post_id? }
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
      return error('Chỉ giáo viên mới sử dụng được tính năng AI', 403)
    }

    const body = await request.json()

    const prompt = body.prompt
    if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
      return error('Vui lòng nhập prompt')
    }

    const style = body.style as GeminiStyle | undefined
    const tone = body.tone as string | undefined
    const referencePostId = body.reference_post_id as string | undefined

    // If reference_post_id provided, fetch reference content
    let referenceContent: string | undefined
    if (referencePostId) {
      const { data: refPost } = await supabase
        .from('posts')
        .select('content')
        .eq('id', referencePostId)
        .single()

      if ((refPost as any)?.content) {
        // Content might be JSON (Tiptap/ProseMirror), convert to string
        referenceContent =
          typeof (refPost as any).content === 'string'
            ? (refPost as any).content
            : JSON.stringify((refPost as any).content)
      }
    }

    const result = await generatePostContent({
      prompt: prompt.trim(),
      style,
      tone,
      referenceContent,
    })

    return json({
      success: true,
      data: {
        content_html: result.content_html,
        word_count: result.word_count,
        suggestions: result.suggestions,
      },
    })
  } catch (err) {
    console.error('[ai/write-post/POST] Unexpected:', err)

    // Surface Gemini-specific errors more clearly
    const message =
      err instanceof Error && err.message.includes('Gemini')
        ? err.message
        : 'Lỗi hệ thống khi tạo nội dung'

    return error(message, 500)
  }
}
