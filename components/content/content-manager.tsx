'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'

type PostStatus = 'draft' | 'scheduled' | 'published'

type PostItem = {
  id: string
  title: string
  category: string | null
  status: PostStatus
  tags: string[] | null
  view_count?: number
  scheduled_at: string | null
  published_at: string | null
  created_at: string
  deleted_at: string | null
}

type ApiResult = {
  items: PostItem[]
  total: number
  page: number
  per_page: number
  has_more: boolean
}

const STATUS_LABEL: Record<PostStatus, string> = {
  draft: 'Bản nháp',
  scheduled: 'Lên lịch',
  published: 'Đã đăng',
}

export default function ContentManager() {
  const router = useRouter()
  const [posts, setPosts] = useState<PostItem[]>([])
  const [trash, setTrash] = useState<PostItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<'all' | PostStatus>('all')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<'newest' | 'oldest' | 'title'>('newest')
  const [showTrash, setShowTrash] = useState(false)

  const loadData = async () => {
    setLoading(true)
    setError(null)
    try {
      const [postsRes, trashRes] = await Promise.all([
        fetch('/api/posts?limit=100', { cache: 'no-store' }),
        fetch('/api/posts?include_deleted=true&limit=100', { cache: 'no-store' }),
      ])
      const postsJson = (await postsRes.json()) as ApiResult
      const trashJson = (await trashRes.json()) as ApiResult

      if (!postsRes.ok) throw new Error((postsJson as any).error || 'Không tải được danh sách bài viết')
      if (!trashRes.ok) throw new Error((trashJson as any).error || 'Không tải được thùng rác')

      setPosts(postsJson.items ?? [])
      setTrash(trashJson.items ?? [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không tải được dữ liệu')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadData()
  }, [])

  const visiblePosts = useMemo(() => {
    const source = showTrash ? trash : posts
    let data = source

    if (!showTrash && statusFilter !== 'all') {
      data = data.filter((p) => p.status === statusFilter)
    }

    if (search.trim()) {
      const q = search.toLowerCase()
      data = data.filter((p) => p.title.toLowerCase().includes(q))
    }

    if (sort === 'title') {
      data = [...data].sort((a, b) => a.title.localeCompare(b.title))
    } else if (sort === 'oldest') {
      data = [...data].sort((a, b) => +new Date(a.created_at) - +new Date(b.created_at))
    } else {
      data = [...data].sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at))
    }

    return data
  }, [posts, trash, showTrash, statusFilter, search, sort])

  const stats = useMemo(() => {
    const published = posts.filter((p) => p.status === 'published').length
    const draft = posts.filter((p) => p.status === 'draft').length
    const scheduled = posts.filter((p) => p.status === 'scheduled').length
    return { published, draft, scheduled, trash: trash.length }
  }, [posts, trash])

  const handleSoftDelete = async (id: string) => {
    if (!confirm('Chuyển bài viết vào thùng rác?')) return
    const res = await fetch(`/api/posts/${id}`, { method: 'DELETE' })
    if (!res.ok) {
      const result = await res.json()
      alert(result.error || 'Xóa thất bại')
      return
    }
    await loadData()
    router.refresh()
  }

  const handleRestore = async (id: string) => {
    const res = await fetch(`/api/posts/${id}/restore`, { method: 'POST' })
    if (!res.ok) {
      const result = await res.json()
      alert(result.error || 'Khôi phục thất bại')
      return
    }
    await loadData()
    router.refresh()
  }

  return (
    <div className="px-4 pb-12 pt-8 sm:px-6 lg:px-10">
      <section className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-primary">Content Manager</h1>
          <p className="mt-1 text-sm text-stone-500">Quản lý bài viết, bản nháp, lịch đăng và thùng rác</p>
        </div>
        <Link href="/dashboard/content/new" className="inline-flex items-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-on-primary">
          Viết bài mới
        </Link>
      </section>

      <section className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-stone-200 bg-white p-4">
          <p className="text-xs uppercase tracking-wide text-stone-500">Đã đăng</p>
          <p className="mt-1 text-2xl font-bold text-primary">{stats.published}</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-4">
          <p className="text-xs uppercase tracking-wide text-stone-500">Draft</p>
          <p className="mt-1 text-2xl font-bold text-primary">{stats.draft}</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-4">
          <p className="text-xs uppercase tracking-wide text-stone-500">Scheduled</p>
          <p className="mt-1 text-2xl font-bold text-primary">{stats.scheduled}</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-4">
          <p className="text-xs uppercase tracking-wide text-stone-500">Thùng rác</p>
          <p className="mt-1 text-2xl font-bold text-primary">{stats.trash}</p>
        </div>
      </section>

      <section className="mb-6 flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              setShowTrash(false)
              setStatusFilter('all')
            }}
            className={`rounded-full px-4 py-1.5 text-sm ${!showTrash && statusFilter === 'all' ? 'bg-primary text-on-primary' : 'bg-stone-100 text-stone-600'}`}
          >
            Tất cả
          </button>
          <button
            onClick={() => {
              setShowTrash(false)
              setStatusFilter('draft')
            }}
            className={`rounded-full px-4 py-1.5 text-sm ${!showTrash && statusFilter === 'draft' ? 'bg-primary text-on-primary' : 'bg-stone-100 text-stone-600'}`}
          >
            Draft
          </button>
          <button
            onClick={() => {
              setShowTrash(false)
              setStatusFilter('published')
            }}
            className={`rounded-full px-4 py-1.5 text-sm ${!showTrash && statusFilter === 'published' ? 'bg-primary text-on-primary' : 'bg-stone-100 text-stone-600'}`}
          >
            Đã đăng
          </button>
          <button
            onClick={() => {
              setShowTrash(false)
              setStatusFilter('scheduled')
            }}
            className={`rounded-full px-4 py-1.5 text-sm ${!showTrash && statusFilter === 'scheduled' ? 'bg-primary text-on-primary' : 'bg-stone-100 text-stone-600'}`}
          >
            Lên lịch
          </button>
          <button
            onClick={() => setShowTrash(true)}
            className={`rounded-full px-4 py-1.5 text-sm ${showTrash ? 'bg-red-600 text-white' : 'bg-stone-100 text-stone-600'}`}
          >
            Thùng rác
          </button>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm theo tiêu đề"
            className="rounded-xl border border-stone-300 px-3 py-2 text-sm"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as 'newest' | 'oldest' | 'title')}
            className="rounded-xl border border-stone-300 px-3 py-2 text-sm"
          >
            <option value="newest">Mới nhất</option>
            <option value="oldest">Cũ nhất</option>
            <option value="title">Tên A-Z</option>
          </select>
        </div>
      </section>

      {error ? <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}

      <section className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
        {loading ? (
          <div className="p-6 text-sm text-stone-500">Đang tải dữ liệu...</div>
        ) : visiblePosts.length === 0 ? (
          <div className="p-6 text-sm text-stone-500">Chưa có bài viết phù hợp bộ lọc.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-stone-50 text-xs uppercase tracking-wide text-stone-500">
                <tr>
                  <th className="px-4 py-3">Tiêu đề</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Trạng thái</th>
                  <th className="px-4 py-3">Ngày tạo</th>
                  <th className="px-4 py-3 text-right">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {visiblePosts.map((post) => (
                  <tr key={post.id} className="border-t border-stone-100">
                    <td className="px-4 py-3">
                      <p className="font-medium text-stone-900">{post.title}</p>
                      {post.tags?.length ? (
                        <p className="mt-1 text-xs text-stone-500">#{post.tags.join(' #')}</p>
                      ) : null}
                    </td>
                    <td className="px-4 py-3 text-sm text-stone-600">{post.category || '-'}</td>
                    <td className="px-4 py-3 text-sm text-stone-600">{STATUS_LABEL[post.status]}</td>
                    <td className="px-4 py-3 text-sm text-stone-600">
                      {new Date(post.created_at).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/dashboard/content/${post.id}/edit`}
                          className="rounded-full border border-stone-300 px-3 py-1 text-xs font-semibold text-stone-700"
                        >
                          Sửa
                        </Link>
                        {showTrash ? (
                          <button
                            onClick={() => handleRestore(post.id)}
                            className="rounded-full border border-emerald-600 px-3 py-1 text-xs font-semibold text-emerald-700"
                          >
                            Khôi phục
                          </button>
                        ) : (
                          <button
                            onClick={() => handleSoftDelete(post.id)}
                            className="rounded-full border border-red-300 px-3 py-1 text-xs font-semibold text-red-600"
                          >
                            Xóa
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}
