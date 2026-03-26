import { Resend } from 'resend'

let resendInstance: Resend | null = null

function getResend(): Resend {
  if (resendInstance) return resendInstance

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    throw new Error('Missing RESEND_API_KEY environment variable')
  }

  resendInstance = new Resend(apiKey)
  return resendInstance
}

const DEFAULT_FROM = 'My Trầm Yoga <hello@mytramyoga.com>'

export type SendEmailParams = {
  to: string | string[]
  subject: string
  react: React.ReactElement
  from?: string
  replyTo?: string
}

export async function sendEmail(params: SendEmailParams): Promise<{ id: string }> {
  const resend = getResend()

  const { data, error } = await resend.emails.send({
    from: params.from ?? DEFAULT_FROM,
    to: Array.isArray(params.to) ? params.to : [params.to],
    subject: params.subject,
    react: params.react,
    replyTo: params.replyTo,
  })

  if (error) {
    throw new Error(`Resend error: ${error.message}`)
  }

  return { id: data?.id ?? '' }
}

export type EmailType =
  | 'booking_confirmed'
  | 'booking_cancelled'
  | 'session_cancelled'
  | 'waitlist_available'
  | 'assignment_graded'
  | 'certificate_issued'
  | 'credit_added'
