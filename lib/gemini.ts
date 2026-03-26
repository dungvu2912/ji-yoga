const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent'

function getGeminiApiKey(): string {
  const key = process.env.GEMINI_API_KEY
  if (!key) {
    throw new Error('Missing GEMINI_API_KEY environment variable')
  }
  return key
}

export type GeminiStyle = 'formal' | 'casual' | 'inspirational'

export type GeminiWritePostParams = {
  prompt: string
  style?: GeminiStyle
  tone?: string
  referenceContent?: string
}

export type GeminiWritePostResult = {
  content_html: string
  word_count: number
  suggestions: string[]
}

export async function generatePostContent(params: GeminiWritePostParams): Promise<GeminiWritePostResult> {
  const apiKey = getGeminiApiKey()

  const styleInstructions: Record<GeminiStyle, string> = {
    formal: 'Viết trang trọng, chuyên nghiệp, sử dụng ngôn ngữ học thuật.',
    casual: 'Viết tự nhiên, gần gũi, như đang trò chuyện với học viên.',
    inspirational: 'Viết truyền cảm hứng, sâu sắc, chạm đến cảm xúc người đọc.',
  }

  const style = params.style ?? 'casual'

  let systemPrompt = `Bạn là trợ lý viết bài cho cô My Trầm – giáo viên yoga tại Việt Nam.
Phong cách viết: nhẹ nhàng, tiếp đất (grounding), khích lệ.
${styleInstructions[style]}
${params.tone ? `Giọng văn đặc biệt: ${params.tone}` : ''}
Viết bằng tiếng Việt. Trả về HTML (h2, h3, p, ul, li, strong, em).
Không dùng h1 (sẽ là tiêu đề bài viết riêng).
Cuối cùng, đề xuất 2-3 gợi ý cải thiện bài viết.`

  if (params.referenceContent) {
    systemPrompt += `\n\nDưới đây là một bài viết mẫu để tham khảo phong cách:\n${params.referenceContent}`
  }

  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_instruction: {
        parts: [{ text: systemPrompt }],
      },
      contents: [
        {
          parts: [
            {
              text: `Viết bài với yêu cầu sau:\n${params.prompt}\n\nTrả về JSON với format:\n{"content_html": "...", "suggestions": ["...", "..."]}`,
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 4096,
        responseMimeType: 'application/json',
      },
    }),
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(`Gemini API error: ${response.status} ${text}`)
  }

  const result = await response.json()
  const text = result?.candidates?.[0]?.content?.parts?.[0]?.text

  if (!text) {
    throw new Error('Gemini returned empty response')
  }

  const parsed = JSON.parse(text) as {
    content_html: string
    suggestions: string[]
  }

  const wordCount = parsed.content_html
    .replace(/<[^>]*>/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length

  return {
    content_html: parsed.content_html,
    word_count: wordCount,
    suggestions: parsed.suggestions ?? [],
  }
}
