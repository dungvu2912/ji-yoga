import crypto from 'node:crypto'

type PreviewPayload = {
  postId: string
  exp: number
}

function getSecret() {
  return (
    process.env.PREVIEW_TOKEN_SECRET ||
    process.env.NEXTAUTH_SECRET ||
    process.env.CRON_SECRET ||
    ''
  )
}

function base64url(input: string) {
  return Buffer.from(input, 'utf8').toString('base64url')
}

function sign(content: string, secret: string) {
  return crypto.createHmac('sha256', secret).update(content).digest('base64url')
}

export function createPreviewToken(postId: string, ttlSeconds = 3600) {
  const secret = getSecret()
  if (!secret) {
    throw new Error('Missing PREVIEW_TOKEN_SECRET/NEXTAUTH_SECRET/CRON_SECRET')
  }

  const payload: PreviewPayload = {
    postId,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  }
  const encodedPayload = base64url(JSON.stringify(payload))
  const signature = sign(encodedPayload, secret)
  return `${encodedPayload}.${signature}`
}

export function verifyPreviewToken(token: string, expectedPostId: string) {
  const secret = getSecret()
  if (!secret || !token) return false

  const [encodedPayload, signature] = token.split('.')
  if (!encodedPayload || !signature) return false

  const expectedSig = sign(encodedPayload, secret)
  const a = Buffer.from(signature)
  const b = Buffer.from(expectedSig)
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false

  try {
    const payload = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8')) as PreviewPayload
    const now = Math.floor(Date.now() / 1000)
    if (payload.exp < now) return false
    if (payload.postId !== expectedPostId) return false
    return true
  } catch {
    return false
  }
}
