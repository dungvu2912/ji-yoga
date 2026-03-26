import { NextResponse } from 'next/server'
import { z } from 'zod'
import NewsletterWelcomeEmail from '@/emails/newsletter-welcome'
import { sendEmail } from '@/lib/resend'

const schema = z.object({
  email: z.string().email(),
  name: z.string().optional().nullable(),
})

export async function POST(request: Request) {
  try {
    const payload = schema.parse(await request.json())

    await sendEmail({
      to: payload.email,
      subject: 'Chào mừng bạn đến với My Trầm Yoga',
      react: NewsletterWelcomeEmail({ name: payload.name || undefined }),
    })

    return NextResponse.json({ ok: true })
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Bad request' }, { status: 400 })
  }
}
