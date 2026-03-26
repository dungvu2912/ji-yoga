const CF_API_BASE = 'https://api.cloudflare.com/client/v4'

function getConfig() {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID
  const apiToken = process.env.CLOUDFLARE_STREAM_TOKEN

  if (!accountId || !apiToken) {
    throw new Error('Missing CLOUDFLARE_ACCOUNT_ID or CLOUDFLARE_STREAM_TOKEN')
  }

  return { accountId, apiToken }
}

export type StreamUploadResponse = {
  uid: string
  thumbnail: string
  playback: {
    hls: string
    dash: string
  }
  status: {
    state: string
  }
}

export async function getStreamDirectUploadUrl(): Promise<{
  uploadUrl: string
  uid: string
}> {
  const { accountId, apiToken } = getConfig()

  const response = await fetch(
    `${CF_API_BASE}/accounts/${accountId}/stream/direct_upload`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        maxDurationSeconds: 3600,
        requireSignedURLs: false,
      }),
    }
  )

  if (!response.ok) {
    const text = await response.text()
    throw new Error(`Cloudflare Stream error: ${response.status} ${text}`)
  }

  const data = await response.json()
  return {
    uploadUrl: data.result.uploadURL,
    uid: data.result.uid,
  }
}

export async function getStreamVideo(uid: string): Promise<StreamUploadResponse | null> {
  const { accountId, apiToken } = getConfig()

  const response = await fetch(
    `${CF_API_BASE}/accounts/${accountId}/stream/${uid}`,
    {
      headers: { Authorization: `Bearer ${apiToken}` },
    }
  )

  if (!response.ok) {
    if (response.status === 404) return null
    const text = await response.text()
    throw new Error(`Cloudflare Stream error: ${response.status} ${text}`)
  }

  const data = await response.json()
  return data.result as StreamUploadResponse
}

export async function deleteStreamVideo(uid: string): Promise<void> {
  const { accountId, apiToken } = getConfig()

  const response = await fetch(
    `${CF_API_BASE}/accounts/${accountId}/stream/${uid}`,
    {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${apiToken}` },
    }
  )

  if (!response.ok && response.status !== 404) {
    const text = await response.text()
    throw new Error(`Cloudflare Stream delete error: ${response.status} ${text}`)
  }
}

export function getStreamEmbedUrl(uid: string): string {
  return `https://customer-${process.env.CLOUDFLARE_STREAM_SUBDOMAIN ?? 'stream'}.cloudflarestream.com/${uid}/iframe`
}

export function getStreamThumbnailUrl(uid: string): string {
  return `https://customer-${process.env.CLOUDFLARE_STREAM_SUBDOMAIN ?? 'stream'}.cloudflarestream.com/${uid}/thumbnails/thumbnail.jpg`
}
