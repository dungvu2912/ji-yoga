'use client'

import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { useRouter } from 'next/navigation'

type PostStatus = 'draft' | 'scheduled' | 'published'
type PostSourceType = 'original' | 'youtube' | 'facebook' | 'instagram'

type PostRecord = {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: unknown
  cover_url: string | null
  status: PostStatus
  category: string | null
  tags: string[] | null
  source_url: string | null
  source_type: PostSourceType
  meta_title: string | null
  meta_description: string | null
  og_image_url: string | null
  scheduled_at: string | null
  deleted_at: string | null
}

type PostEditorFormProps = {
  mode: 'create' | 'edit'
  postId?: string
}

type FormState = {
  title: string
  slug: string
  excerpt: string
  content: string
  cover_url: string
  status: PostStatus
  category: string
  tags: string
  source_url: string
  source_type: PostSourceType
  meta_title: string
  meta_description: string
  og_image_url: string
  scheduled_at: string
}

const EMPTY_FORM: FormState = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  cover_url: '',
  status: 'draft',
  category: '',
  tags: '',
  source_url: '',
  source_type: 'original',
  meta_title: '',
  meta_description: '',
  og_image_url: '',
  scheduled_at: '',
}

function toInputDateTime(iso: string | null) {
  if (!iso) return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  const tzOffset = date.getTimezoneOffset() * 60000
  return new Date(date.getTime() - tzOffset).toISOString().slice(0, 16)
}

export default function PostEditorForm({ mode, postId }: PostEditorFormProps) {
  const router = useRouter()
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [loading, setLoading] = useState(mode === 'edit')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [post, setPost] = useState<PostRecord | null>(null)

  useEffect(() => {
    if (mode !== 'edit' || !postId) return

    let active = true
    const loadPost = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(`/api/posts/${postId}`, { cache: 'no-store' })
        const result = await res.json()
        if (!res.ok || !result.success) {
          throw new Error(result.error || 'Không tải được bài viết')
        }

        const data = result.data as PostRecord
        if (!active) return

        setPost(data)
        setForm({
          title: data.title ?? '',
          slug: data.slug ?? '',
          excerpt: data.excerpt ?? '',
          content: typeof data.content === 'string' ? data.content : JSON.stringify(data.content ?? '', null, 2),
          cover_url: data.cover_url ?? '',
          status: data.status ?? 'draft',
          category: data.category ?? '',
          tags: (data.tags ?? []).join(', '),
          source_url: data.source_url ?? '',
          source_type: data.source_type ?? 'original',
          meta_title: data.meta_title ?? '',
          meta_description: data.meta_description ?? '',
          og_image_url: data.og_image_url ?? '',
          scheduled_at: toInputDateTime(data.scheduled_at),
        })
      } catch (err) {
        if (!active) return
        setError(err instanceof Error ? err.message : 'Không tải được bài viết')
      } finally {
        if (active) setLoading(false)
      }
    }

    void loadPost()

    return () => {
      active = false
    }
  }, [mode, postId])

  const payload = useMemo(() => {
    const normalizedStatus = form.status
    const scheduledAtIso =
      normalizedStatus === 'scheduled' && form.scheduled_at
        ? new Date(form.scheduled_at).toISOString()
        : null

    return {
      title: form.title.trim(),
      slug: form.slug.trim() || null,
      excerpt: form.excerpt.trim() || null,
      content: form.content.trim() || null,
      cover_url: form.cover_url.trim() || null,
      status: normalizedStatus,
      category: form.category.trim() || null,
      tags: form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      source_url: form.source_url.trim() || null,
      source_type: form.source_type,
      meta_title: form.meta_title.trim() || null,
      meta_description: form.meta_description.trim() || null,
      og_image_url: form.og_image_url.trim() || null,
      scheduled_at: scheduledAtIso,
    }
  }, [form])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      if (!payload.title) {
        throw new Error('Tiêu đề là bắt buộc')
      }

      const endpoint = mode === 'create' ? '/api/posts' : `/api/posts/${postId}`
      const method = mode === 'create' ? 'POST' : 'PATCH'
      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await res.json()
      if (!res.ok || !result.success) {
        throw new Error(result.error || 'Lưu thất bại')
      }

      const saved = result.data as PostRecord
      setPost(saved)

      if (mode === 'create') {
        router.push(`/dashboard/content/${saved.id}/edit`)
      } else {
        router.refresh()
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lưu thất bại')
    } finally {
      setSubmitting(false)
    }
  }

  const handleSoftDelete = async () => {
    if (!post?.id) return
    if (!confirm('Bài viết sẽ được chuyển vào thùng rác. Tiếp tục?')) return

    setSubmitting(true)
    setError(null)
    try {
      const res = await fetch(`/api/posts/${post.id}`, { method: 'DELETE' })
      const result = await res.json()
      if (!res.ok || !result.success) {
        throw new Error(result.error || 'Xóa thất bại')
      }
      router.push('/dashboard/content')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Xóa thất bại')
    } finally {
      setSubmitting(false)
    }
  }

  const handleRestore = async () => {
    if (!post?.id) return

    setSubmitting(true)
    setError(null)
    try {
      const res = await fetch(`/api/posts/${post.id}/restore`, { method: 'POST' })
      const result = await res.json()
      if (!res.ok || !result.success) {
        throw new Error(result.error || 'Khôi phục thất bại')
      }
      router.push(`/dashboard/content/${post.id}/edit`)
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Khôi phục thất bại')
    } finally {
      setSubmitting(false)
    }
  }

  const openPreview = async () => {
    if (!post?.id) return
    try {
      const res = await fetch(`/api/posts/${post.id}/preview-token`, { method: 'POST' })
      const result = await res.json()
      if (!res.ok || !result.success) {
        throw new Error(result.error || 'Không thể tạo link preview')
      }
      const url = result.data?.preview_url
      if (!url) throw new Error('Preview URL không hợp lệ')
      window.open(url, '_blank', 'noopener,noreferrer')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể mở preview')
    }
  }

  if (loading) {
    return <div className="p-8 text-sm text-stone-500">Đang tải bài viết...</div>
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-primary">
          {mode === 'create' ? 'Viết bài mới' : 'Chỉnh sửa bài viết'}
        </h1>
        <div className="flex items-center gap-2">
          {post?.deleted_at ? (
            <button
              type="button"
              onClick={handleRestore}
              disabled={submitting}
              className="rounded-full border border-emerald-600 px-4 py-2 text-sm font-semibold text-emerald-700 disabled:opacity-50"
            >
              Khôi phục
            </button>
          ) : null}
          {mode === 'edit' && !post?.deleted_at ? (
            <button
              type="button"
              onClick={handleSoftDelete}
              disabled={submitting}
              className="rounded-full border border-red-300 px-4 py-2 text-sm font-semibold text-red-600 disabled:opacity-50"
            >
              Xóa (Thùng rác)
            </button>
          ) : null}
        </div>
      </div>

      {error ? <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}

      <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-stone-700">Tiêu đề</span>
          <input
            value={form.title}
            onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
            className="w-full rounded-xl border border-stone-300 px-3 py-2"
            placeholder="Nhập tiêu đề bài viết"
            required
          />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-stone-700">Slug URL</span>
          <input
            value={form.slug}
            onChange={(e) => setForm((prev) => ({ ...prev, slug: e.target.value }))}
            className="w-full rounded-xl border border-stone-300 px-3 py-2"
            placeholder="vi-du-bai-viet"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-semibold text-stone-700">Mô tả ngắn</span>
          <textarea
            value={form.excerpt}
            onChange={(e) => setForm((prev) => ({ ...prev, excerpt: e.target.value }))}
            className="w-full rounded-xl border border-stone-300 px-3 py-2"
            rows={3}
            placeholder="Đoạn mô tả ngắn cho bài viết"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-semibold text-stone-700">Nội dung (HTML hoặc text)</span>
          <textarea
            value={form.content}
            onChange={(e) => setForm((prev) => ({ ...prev, content: e.target.value }))}
            className="w-full rounded-xl border border-stone-300 px-3 py-2 font-mono text-sm"
            rows={12}
            placeholder="<p>Nội dung bài viết...</p>"
          />
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-stone-700">Ảnh đại diện (URL)</span>
            <input
              value={form.cover_url}
              onChange={(e) => setForm((prev) => ({ ...prev, cover_url: e.target.value }))}
              className="w-full rounded-xl border border-stone-300 px-3 py-2"
              placeholder="https://..."
            />
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-stone-700">Category</span>
            <input
              value={form.category}
              onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
              className="w-full rounded-xl border border-stone-300 px-3 py-2"
              placeholder="Ví dụ: Yoga trị liệu"
            />
          </label>
        </div>

        <section className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4">
          <h2 className="text-lg font-semibold text-stone-900">SEO</h2>
          <label className="block space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-stone-700">Meta title</span>
              <span className="text-xs text-stone-500">{form.meta_title.length}/60</span>
            </div>
            <input
              value={form.meta_title}
              onChange={(e) => setForm((prev) => ({ ...prev, meta_title: e.target.value }))}
              className="w-full rounded-xl border border-stone-300 px-3 py-2"
              placeholder="Meta title cho Google"
              maxLength={60}
            />
          </label>
          <label className="block space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-stone-700">Meta description</span>
              <span className="text-xs text-stone-500">{form.meta_description.length}/160</span>
            </div>
            <textarea
              value={form.meta_description}
              onChange={(e) => setForm((prev) => ({ ...prev, meta_description: e.target.value }))}
              className="w-full rounded-xl border border-stone-300 px-3 py-2"
              rows={3}
              placeholder="Mô tả hiển thị trên Google"
              maxLength={160}
            />
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-stone-700">OG image URL (tùy chọn)</span>
            <input
              value={form.og_image_url}
              onChange={(e) => setForm((prev) => ({ ...prev, og_image_url: e.target.value }))}
              className="w-full rounded-xl border border-stone-300 px-3 py-2"
              placeholder="https://..."
            />
          </label>
          <div className="rounded-xl border border-stone-200 bg-white p-3 text-sm">
            <p className="font-semibold text-blue-700">
              {form.meta_title.trim() || form.title.trim() || 'Tiêu đề bài viết'}
            </p>
            <p className="text-xs text-green-700">
              {`https://mytramyoga.vn/blog/${form.slug.trim() || 'slug'}`}
            </p>
            <p className="mt-1 text-stone-600">
              {form.meta_description.trim() || form.excerpt.trim() || 'Mô tả preview trên Google'}
            </p>
          </div>
        </section>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-stone-700">Tags (phân tách dấu phẩy)</span>
            <input
              value={form.tags}
              onChange={(e) => setForm((prev) => ({ ...prev, tags: e.target.value }))}
              className="w-full rounded-xl border border-stone-300 px-3 py-2"
              placeholder="breath, mindfulness, restorative"
            />
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-stone-700">Nguồn</span>
            <select
              value={form.source_type}
              onChange={(e) => setForm((prev) => ({ ...prev, source_type: e.target.value as PostSourceType }))}
              className="w-full rounded-xl border border-stone-300 px-3 py-2"
            >
              <option value="original">Original</option>
              <option value="youtube">YouTube</option>
              <option value="facebook">Facebook</option>
              <option value="instagram">Instagram</option>
            </select>
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-stone-700">Link nguồn (nếu có)</span>
            <input
              value={form.source_url}
              onChange={(e) => setForm((prev) => ({ ...prev, source_url: e.target.value }))}
              className="w-full rounded-xl border border-stone-300 px-3 py-2"
              placeholder="https://..."
            />
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-stone-700">Trạng thái</span>
            <select
              value={form.status}
              onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as PostStatus }))}
              className="w-full rounded-xl border border-stone-300 px-3 py-2"
            >
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
              <option value="published">Published</option>
            </select>
          </label>
        </div>

        {form.status === 'scheduled' ? (
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-stone-700">Thời gian lên lịch</span>
            <input
              type="datetime-local"
              value={form.scheduled_at}
              onChange={(e) => setForm((prev) => ({ ...prev, scheduled_at: e.target.value }))}
              className="w-full rounded-xl border border-stone-300 px-3 py-2"
              required
            />
          </label>
        ) : null}

        <div className="flex flex-wrap items-center gap-3">
          {mode === 'edit' && !post?.deleted_at ? (
            <button
              type="button"
              onClick={openPreview}
              className="rounded-full border border-primary px-5 py-2 text-sm font-semibold text-primary"
            >
              Preview
            </button>
          ) : null}
          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-on-primary disabled:opacity-50"
          >
            {submitting ? 'Đang lưu...' : mode === 'create' ? 'Tạo bài viết' : 'Lưu thay đổi'}
          </button>
        </div>
      </form>
    </div>
  )
}
