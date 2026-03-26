'use client'

import { useMemo, useState } from 'react'
import { Link } from '@/i18n/routing'
import type { SupabaseClassType } from '@/lib/db/types'

type Props = {
  locale: string
  classTypes: SupabaseClassType[]
  formatMap: Record<string, string[]>
}

type FilterKey = 'all' | 'restorative' | 'balance' | 'one-on-one' | 'online' | 'offline'

const FILTERS: FilterKey[] = ['all', 'restorative', 'balance', 'one-on-one', 'online', 'offline']

const filterLabel = (key: FilterKey, isVi: boolean) => {
  const labels: Record<FilterKey, [string, string]> = {
    all: ['Tất cả', 'All'],
    restorative: ['Phục hồi', 'Restorative'],
    balance: ['Cân bằng', 'Balance'],
    'one-on-one': ['1-1', '1-1'],
    online: ['Online', 'Online'],
    offline: ['Offline', 'Offline'],
  }
  return isVi ? labels[key][0] : labels[key][1]
}

const matchesNamedFilter = (item: SupabaseClassType, key: FilterKey, formats: string[]) => {
  const hay = `${item.slug} ${item.name_vi} ${item.name_en || ''}`.toLowerCase()
  if (key === 'all') return true
  if (key === 'restorative') return hay.includes('phuc-hoi') || hay.includes('phục hồi') || hay.includes('restorative')
  if (key === 'balance') return hay.includes('can-bang') || hay.includes('cân bằng') || hay.includes('balance')
  if (key === 'one-on-one') return hay.includes('1-1') || hay.includes('1on1') || hay.includes('private') || hay.includes('ca-nhan')
  if (key === 'online') return formats.includes('online')
  if (key === 'offline') return formats.includes('offline')
  return true
}

export default function ClassesBrowser({ locale, classTypes, formatMap }: Props) {
  const isVi = locale === 'vi'
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<FilterKey>('all')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return classTypes.filter((item) => {
      const text = `${item.name_vi} ${item.name_en || ''} ${item.description_vi || ''} ${item.description_en || ''}`.toLowerCase()
      const bySearch = q.length === 0 || text.includes(q)
      const formats = formatMap[item.id] || []
      const byFilter = matchesNamedFilter(item, filter, formats)
      return bySearch && byFilter
    })
  }, [search, classTypes, filter, formatMap])

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${filter === key ? 'bg-primary text-white' : 'bg-surface-container text-on-surface-variant'}`}
          >
            {filterLabel(key, isVi)}
          </button>
        ))}
      </div>

      <div className="mb-8">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={isVi ? 'Tìm tên lớp...' : 'Search class name...'}
          className="w-full rounded-xl border border-outline-variant/30 bg-white px-4 py-3 md:max-w-md"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const title = isVi ? item.name_vi : (item.name_en || item.name_vi)
          const desc = isVi ? item.description_vi : (item.description_en || item.description_vi)
          const formats = formatMap[item.id] || []

          return (
            <article key={item.id} className="rounded-3xl bg-white shadow-sm border border-primary/5 overflow-hidden">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-primary">{title}</h2>
                <p className="mt-3 line-clamp-3 text-sm text-on-surface-variant">{desc}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full bg-surface-container px-3 py-1">{item.duration_min} {isVi ? 'phút' : 'mins'}</span>
                  {formats.map((f) => (
                    <span key={f} className="rounded-full bg-surface-container px-3 py-1 uppercase">{f}</span>
                  ))}
                </div>
                <div className="mt-4 text-secondary font-semibold">
                  {item.default_price ? Number(item.default_price).toLocaleString(isVi ? 'vi-VN' : 'en-US') : (isVi ? 'Liên hệ' : 'Contact')}
                </div>
                <Link href={`/classes/${item.slug}`} className="mt-5 inline-flex rounded-full bg-primary px-5 py-2.5 text-white">
                  {isVi ? 'Xem chi tiết' : 'View details'}
                </Link>
              </div>
            </article>
          )
        })}
      </div>
    </>
  )
}
