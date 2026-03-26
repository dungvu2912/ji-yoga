import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

import { verifyPreviewToken } from '@/lib/preview-token'
import { createClient } from '@/lib/supabase-server'

interface PreviewPageProps {
  params: Promise<{ id: string }>
  searchParams: Promise<{ token?: string }>
}

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
}

export default async function PreviewPage({ params, searchParams }: PreviewPageProps) {
  const { id } = await params
  const { token } = await searchParams

  if (!token || !verifyPreviewToken(token, id)) {
    notFound()
  }

  const supabase = await createClient()
  const { data: post, error } = await supabase
    .from('posts')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !post) {
    notFound()
  }

  const title = (post as any).title || 'Preview'
  const excerpt = (post as any).excerpt || ''
  const content = (post as any).content

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-4 py-10">
      <div className="mb-8 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        Preview mode: chỉ người có link token mới xem được.
      </div>
      <h1 className="mb-4 text-4xl font-bold text-primary">{title}</h1>
      {excerpt ? <p className="mb-8 text-lg text-stone-600">{excerpt}</p> : null}
      <article className="prose prose-stone max-w-none">
        {typeof content === 'string' ? (
          <div dangerouslySetInnerHTML={{ __html: content }} />
        ) : (
          <pre className="overflow-auto rounded-xl border border-stone-200 bg-stone-50 p-4 text-xs">
            {JSON.stringify(content ?? {}, null, 2)}
          </pre>
        )}
      </article>
    </main>
  )
}
