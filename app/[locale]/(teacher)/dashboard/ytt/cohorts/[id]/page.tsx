import Link from 'next/link'

type StudentRow = {
  initials: string
  name: string
  email: string
  totalHours: string
  totalPct: number
  technique: string
  techniquePct: number
  methodology: string
  methodologyPct: number
  anatomy: string
  anatomyPct: number
  philosophy: string
  philosophyPct: number
  status: string
  statusTone: string
  ringTone: 'primary' | 'secondary'
  avatarTone: string
}

const students: StudentRow[] = [
  {
    initials: 'LM',
    name: 'Linh Mai',
    email: 'linh.mai@yoga.vn',
    totalHours: '146h',
    totalPct: 73,
    technique: '64/75h',
    techniquePct: 85,
    methodology: '18/30h',
    methodologyPct: 60,
    anatomy: '18/20h',
    anatomyPct: 90,
    philosophy: '12/30h',
    philosophyPct: 40,
    status: 'Đúng tiến độ',
    statusTone: 'bg-primary-fixed text-on-primary-fixed-variant',
    ringTone: 'primary',
    avatarTone: 'bg-tertiary-fixed text-tertiary-container',
  },
  {
    initials: 'HT',
    name: 'Hoàng Trần',
    email: 'hoang.t@mail.com',
    totalHours: '67h',
    totalPct: 33,
    technique: '22/75h',
    techniquePct: 30,
    methodology: '4/30h',
    methodologyPct: 15,
    anatomy: '9/20h',
    anatomyPct: 45,
    philosophy: '6/30h',
    philosophyPct: 20,
    status: 'Chậm tiến độ',
    statusTone: 'bg-error-container text-on-error-container',
    ringTone: 'secondary',
    avatarTone: 'bg-secondary-fixed text-on-secondary-fixed-variant',
  },
  {
    initials: 'AN',
    name: 'An Nguyễn',
    email: 'an.nguyen@yoga.org',
    totalHours: '182h',
    totalPct: 91,
    technique: '72/75h',
    techniquePct: 95,
    methodology: '27/30h',
    methodologyPct: 90,
    anatomy: '20/20h',
    anatomyPct: 100,
    philosophy: '25/30h',
    philosophyPct: 85,
    status: 'Xuất sắc',
    statusTone: 'bg-primary-fixed text-on-primary-fixed-variant',
    ringTone: 'primary',
    avatarTone: 'bg-primary-fixed text-on-primary-fixed-variant',
  },
]

function ProgressCell({ pct, value, tone }: { pct: number; value: string; tone: 'primary' | 'secondary' }) {
  const barTone = tone === 'primary' ? 'bg-primary' : 'bg-secondary'

  return (
    <div>
      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-surface-container-highest">
        <div className={`h-full ${barTone}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="mt-1 block text-[10px] text-on-surface-variant">{value}</span>
    </div>
  )
}

function Ring({ pct, label, tone }: { pct: number; label: string; tone: 'primary' | 'secondary' }) {
  const radius = 24
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (pct / 100) * circumference
  const ringTone = tone === 'primary' ? 'text-primary' : 'text-secondary'

  return (
    <div className="relative flex h-14 w-14 items-center justify-center">
      <svg className="h-full w-full -rotate-90">
        <circle cx="28" cy="28" r={radius} fill="transparent" stroke="currentColor" strokeWidth="4" className="text-surface-container-highest" />
        <circle
          cx="28"
          cy="28"
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className={ringTone}
        />
      </svg>
      <span className="absolute text-[10px] font-bold">{label}</span>
    </div>
  )
}

export default function CohortStudentsPage() {
  return (
    <section className="mx-auto mt-24 max-w-7xl px-4 md:px-8">
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="mb-1 font-accent text-3xl italic text-secondary">Dòng chảy học thuật</p>
          <h3 className="font-headline text-6xl tracking-tight text-on-surface">Danh sách Đào tạo 200 Giờ</h3>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-full bg-surface-container-high px-6 py-2.5 text-sm font-medium text-primary transition-all hover:bg-surface-container-highest">
            <span className="material-symbols-outlined text-sm">download</span>
            Export Excel
          </button>
          <button className="flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-primary/20">
            <span className="material-symbols-outlined text-sm">person_add</span>
            Thêm học viên
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-outline-variant/10 bg-surface-container-low shadow-sm">
        <div className="hide-scrollbar overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-surface-container text-[11px] font-bold uppercase tracking-[0.16em] text-outline">
                <th className="px-6 py-5">Học viên</th>
                <th className="px-4 py-5">Tổng giờ</th>
                <th className="px-4 py-5">Kỹ thuật (75h)</th>
                <th className="px-4 py-5">PP giảng dạy (30h)</th>
                <th className="px-4 py-5">Giải phẫu (20h)</th>
                <th className="px-4 py-5">Triết học (30h)</th>
                <th className="px-4 py-5 text-center">Trạng thái</th>
                <th className="px-6 py-5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {students.map((student) => (
                <tr key={student.email} className="group transition-colors hover:bg-surface-container/50">
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${student.avatarTone}`}>
                        {student.initials}
                      </div>
                      <div>
                        <div className="font-bold text-on-surface">{student.name}</div>
                        <div className="text-xs text-on-surface-variant">{student.email}</div>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-6">
                    <Ring pct={student.totalPct} label={student.totalHours} tone={student.ringTone} />
                  </td>

                  <td className="px-4 py-6">
                    <ProgressCell pct={student.techniquePct} value={student.technique} tone={student.ringTone} />
                  </td>
                  <td className="px-4 py-6">
                    <ProgressCell pct={student.methodologyPct} value={student.methodology} tone={student.ringTone} />
                  </td>
                  <td className="px-4 py-6">
                    <ProgressCell pct={student.anatomyPct} value={student.anatomy} tone={student.ringTone} />
                  </td>
                  <td className="px-4 py-6">
                    <ProgressCell pct={student.philosophyPct} value={student.philosophy} tone={student.ringTone} />
                  </td>

                  <td className="px-4 py-6 text-center">
                    <span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-tight ${student.statusTone}`}>
                      {student.status}
                    </span>
                  </td>

                  <td className="px-6 py-6 text-right">
                    <button className="material-symbols-outlined text-outline opacity-0 transition-opacity group-hover:opacity-100">
                      more_vert
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-outline-variant/10 px-8 py-5 md:flex-row">
          <p className="text-sm text-on-surface-variant">
            Hiển thị <span className="font-bold text-on-surface">3</span> trên <span className="font-bold text-on-surface">24</span> học viên
          </p>
          <div className="flex gap-2">
            <button className="flex h-10 w-10 items-center justify-center rounded-full transition-all hover:bg-surface-container">
              <span className="material-symbols-outlined text-xl">chevron_left</span>
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">1</button>
            <button className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium transition-all hover:bg-surface-container">2</button>
            <button className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium transition-all hover:bg-surface-container">3</button>
            <button className="flex h-10 w-10 items-center justify-center rounded-full transition-all hover:bg-surface-container">
              <span className="material-symbols-outlined text-xl">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="flex flex-col justify-between rounded-[2rem] bg-surface-container p-8">
          <h4 className="font-headline text-5xl text-primary">Tỉ lệ hoàn thành</h4>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-7xl font-bold tracking-tighter">72%</span>
            <span className="text-sm font-medium text-on-surface-variant">+5% so với tháng trước</span>
          </div>
          <div className="mt-6 h-2 overflow-hidden rounded-full bg-surface-container-highest">
            <div className="h-full w-[72%] bg-primary" />
          </div>
        </div>

        <div className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-primary p-8 text-white">
          <div className="relative z-10">
            <h4 className="font-headline text-5xl">Trạng thái Cohort</h4>
            <p className="mt-4 font-accent text-2xl italic leading-relaxed opacity-80">
              Hầu hết các học viên đang tập trung vào phần Triết học & Lịch sử Yoga trong tuần này.
            </p>
          </div>
          <span className="material-symbols-outlined absolute -bottom-4 -right-4 rotate-12 text-9xl opacity-10 transition-transform group-hover:scale-110">
            self_improvement
          </span>
          <button className="z-10 mt-6 w-fit border-b-2 border-white/30 pb-1 text-sm font-bold uppercase tracking-widest">
            Xem báo cáo chi tiết
          </button>
        </div>

        <div className="flex flex-col justify-between rounded-[2rem] border border-primary/5 bg-surface-container-highest p-8">
          <h4 className="font-headline text-5xl text-secondary">Cảnh báo đào tạo</h4>
          <div className="mt-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-error-container text-on-error-container">
              <span className="material-symbols-outlined">warning</span>
            </div>
            <div>
              <p className="font-bold text-on-surface">4 học viên</p>
              <p className="text-xs text-on-surface-variant">Chậm tiến độ {'>'} 20%</p>
            </div>
          </div>
          <button className="mt-6 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-primary shadow-sm transition-all hover:shadow-md">
            Gửi nhắc nhở
          </button>
        </div>
      </div>

      <Link
        href="/dashboard/ytt/cohorts/new"
        className="fixed bottom-10 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-xl shadow-primary/20 transition-transform active:scale-95 lg:bottom-12"
      >
        <span className="material-symbols-outlined">add</span>
      </Link>
    </section>
  )
}
