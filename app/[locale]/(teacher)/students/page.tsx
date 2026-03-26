import { createClient } from '@/lib/supabase-server'
import { Link } from '@/i18n/routing'
import { User, Shield, ArrowRight, Search } from 'lucide-react'
import { ProfilesRow } from '@/types/database'

const roleOptions = [
  { value: 'all', label: 'Tất cả role' },
  { value: 'regular_student', label: 'Học viên thường' },
  { value: 'ytt_student', label: 'Học viên YTT' },
  { value: 'teacher', label: 'Giảng viên' },
]

const statusOptions = [
  { value: 'all', label: 'Tất cả trạng thái' },
  { value: 'active', label: 'Đang hoạt động' },
  { value: 'inactive', label: 'Đã vô hiệu hóa' },
]

export default async function StudentsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; role?: string; status?: string }>
}) {
  const supabase = await createClient()
  const params = await searchParams

  const q = (params.q ?? '').trim()
  const role = params.role ?? 'all'
  const status = params.status ?? 'all'

  let query = (supabase.from('profiles') as any)
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })

  if (q) {
    query = query.or(`full_name.ilike.%${q}%,email.ilike.%${q}%`)
  }

  if (role !== 'all') {
    query = query.eq('role', role)
  }

  if (status === 'active') {
    query = query.is('deleted_at', null)
  }

  if (status === 'inactive') {
    query = query.not('deleted_at', 'is', null)
  }

  const { data: students, error, count } = await query

  if (error) {
    return <div className="p-8 text-error">Lỗi khi tải danh sách học viên: {error.message}</div>
  }

  const studentList = (students as ProfilesRow[]) || []
  const csvHref = `/api/teacher/students/export?q=${encodeURIComponent(q)}&role=${encodeURIComponent(role)}&status=${encodeURIComponent(status)}`

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">Quản lý Học viên</h1>
          <p className="text-on-surface-variant">{count ?? studentList.length} kết quả</p>
        </div>

        <Link
          href={csvHref}
          className="inline-flex items-center justify-center rounded-full border border-outline-variant px-4 py-2 text-sm font-medium hover:bg-white"
        >
          Export CSV
        </Link>
      </div>

      <form className="grid grid-cols-1 md:grid-cols-4 gap-3" method="get">
        <div className="relative md:col-span-2">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-on-surface-variant/50">
            <Search size={18} />
          </div>
          <input
            name="q"
            defaultValue={q}
            type="text"
            placeholder="Tìm theo tên hoặc email"
            className="w-full pl-10 pr-4 py-2 bg-surface-container-low border border-outline-variant/30 rounded-full text-sm outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <select
          name="role"
          defaultValue={role}
          className="w-full px-4 py-2 bg-surface-container-low border border-outline-variant/30 rounded-full text-sm outline-none focus:ring-2 focus:ring-primary/20"
        >
          {roleOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <div className="flex gap-2">
          <select
            name="status"
            defaultValue={status}
            className="flex-1 px-4 py-2 bg-surface-container-low border border-outline-variant/30 rounded-full text-sm outline-none focus:ring-2 focus:ring-primary/20"
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="px-4 py-2 rounded-full bg-primary text-on-primary text-sm font-semibold"
          >
            Lọc
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {studentList.map((student) => {
          const isInactive = Boolean((student as any).deleted_at)
          const roleLabel =
            student.role === 'teacher'
              ? 'Giảng viên'
              : student.role === 'ytt_student'
                ? 'Học viên YTT'
                : 'Học viên thường'

          return (
            <Link
              key={student.id}
              href={`/teacher/students/${student.id}`}
              className="group block bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-primary/5 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 active:scale-[0.98]"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl uppercase">
                  {student.full_name?.charAt(0) || <User size={24} />}
                </div>
                <div className="flex flex-col gap-1 items-end">
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-label font-bold tracking-widest uppercase ${
                      student.role === 'teacher'
                        ? 'bg-secondary/10 text-secondary'
                        : student.role === 'ytt_student'
                          ? 'bg-primary/10 text-primary'
                          : 'bg-surface-container-high text-on-surface-variant'
                    }`}
                  >
                    {roleLabel}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-label font-bold tracking-widest uppercase ${
                      isInactive ? 'bg-error/10 text-error' : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    {isInactive ? 'Inactive' : 'Active'}
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="font-headline font-bold text-lg text-primary group-hover:text-secondary transition-colors line-clamp-1">
                  {student.full_name}
                </h3>
                <p className="text-sm text-on-surface-variant font-light line-clamp-1">{student.email}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-outline-variant/20 flex items-center justify-between text-xs text-on-surface-variant/60">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Shield size={12} />
                    {student.role}
                  </span>
                  {student.phone && (
                    <span className="flex items-center gap-1">
                      <User size={12} />
                      {student.phone}
                    </span>
                  )}
                </div>
                <ArrowRight size={16} className="text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
