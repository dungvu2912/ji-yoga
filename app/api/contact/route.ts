import { NextResponse } from 'next/server'
import { z } from 'zod'
import ContactInquiryEmail from '@/emails/contact-inquiry'
import { sendEmail } from '@/lib/resend'

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional().nullable(),
  subject: z.string().min(1),
  message: z.string().min(1),
  recaptchaToken: z.string().optional().nullable(),
})

async function verifyRecaptcha(token: string | null | undefined) {
  const secret = process.env.RECAPTCHA_SECRET_KEY
  if (!secret) return true
  if (!token) return false

  const body = new URLSearchParams({ secret, response: token })
  const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  })

  if (!response.ok) return false
  const result = await response.json()
  return Boolean(result?.success)
}

export async function POST(request: Request) {
  try {
    const payload = schema.parse(await request.json())

    const captchaOk = await verifyRecaptcha(payload.recaptchaToken)
    if (!captchaOk) {
      return NextResponse.json({ error: 'reCAPTCHA verification failed' }, { status: 400 })
    }

    const to = process.env.CONTACT_RECEIVER_EMAIL || process.env.RESEND_TO_EMAIL
    if (!to) {
      return NextResponse.json({ error: 'Missing CONTACT_RECEIVER_EMAIL' }, { status: 500 })
    }

    await sendEmail({
      to,
      subject: `[Contact] ${payload.subject}`,
      react: ContactInquiryEmail({
        name: payload.name,
        email: payload.email,
        phone: payload.phone || undefined,
        subject: payload.subject,
        message: payload.message,
      }),
      replyTo: payload.email,
    })

    return NextResponse.json({ ok: true })
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Bad request' }, { status: 400 })
  }
}
