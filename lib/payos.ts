import { createHmac } from 'crypto'

const PAYOS_API_URL = 'https://api-merchant.payos.vn/v2/payment-requests'

function getPayOSConfig() {
  const clientId = process.env.PAYOS_CLIENT_ID
  const apiKey = process.env.PAYOS_API_KEY
  const checksumKey = process.env.PAYOS_CHECKSUM_KEY

  if (!clientId || !apiKey || !checksumKey) {
    throw new Error('Missing PayOS environment variables (PAYOS_CLIENT_ID, PAYOS_API_KEY, PAYOS_CHECKSUM_KEY)')
  }

  return { clientId, apiKey, checksumKey }
}

export function generatePayOSSignature(data: string, checksumKey: string): string {
  return createHmac('sha256', checksumKey).update(data).digest('hex')
}

export function generateOrderCode(): number {
  return Date.now() % 1_000_000_000
}

export type PayOSCreateOrderParams = {
  orderCode: number
  amount: number
  description: string
  returnUrl: string
  cancelUrl: string
  expiredAt?: number
}

export type PayOSCreateOrderResponse = {
  code: string
  desc: string
  data: {
    bin: string
    accountNumber: string
    accountName: string
    amount: number
    description: string
    orderCode: number
    currency: string
    paymentLinkId: string
    status: string
    checkoutUrl: string
    qrCode: string
  }
}

export async function createPayOSOrder(params: PayOSCreateOrderParams): Promise<PayOSCreateOrderResponse> {
  const { clientId, apiKey, checksumKey } = getPayOSConfig()

  const signatureData = `amount=${params.amount}&cancelUrl=${params.cancelUrl}&description=${params.description}&orderCode=${params.orderCode}&returnUrl=${params.returnUrl}`
  const signature = generatePayOSSignature(signatureData, checksumKey)

  const body = {
    orderCode: params.orderCode,
    amount: params.amount,
    description: params.description,
    returnUrl: params.returnUrl,
    cancelUrl: params.cancelUrl,
    expiredAt: params.expiredAt,
    signature,
  }

  const response = await fetch(PAYOS_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-client-id': clientId,
      'x-api-key': apiKey,
    },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(`PayOS API error: ${response.status} ${text}`)
  }

  return response.json() as Promise<PayOSCreateOrderResponse>
}

export function verifyPayOSWebhook(
  body: Record<string, unknown>,
  checksumKey: string
): boolean {
  const { signature, ...data } = body
  if (typeof signature !== 'string') return false

  const sortedKeys = Object.keys(data).sort()
  const signatureData = sortedKeys.map((key) => `${key}=${data[key]}`).join('&')
  const expectedSignature = generatePayOSSignature(signatureData, checksumKey)

  return signature === expectedSignature
}

export function getPayOSChecksumKey(): string {
  const { checksumKey } = getPayOSConfig()
  return checksumKey
}
