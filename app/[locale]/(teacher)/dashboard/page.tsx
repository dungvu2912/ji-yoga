const kpis = [
  { label: 'Doanh thu (30d)', value: '125M', delta: '+12%', trend: 'up' as const },
  { label: 'Số lớp dạy', value: '42', delta: 'Stable', trend: 'stable' as const },
  { label: 'Tổng học viên', value: '840', delta: '+4%', trend: 'up' as const },
  { label: 'Tỷ lệ lấp đầy', value: '92%', delta: '-2%', trend: 'down' as const },
  { label: 'Hoàn thành bài', value: '98%', delta: '+1%', trend: 'up' as const },
  { label: 'Đánh giá TB', value: '4.9', delta: '★', trend: 'star' as const },
  { label: 'Học viên YTT', value: '24', delta: 'New batch', trend: 'stable' as const },
  { label: 'Tỷ lệ mở Email', value: '68%', delta: '+15%', trend: 'up' as const },
]

const activities = [
  {
    icon: 'payments',
    tone: 'bg-primary/10 text-primary',
    text: (
      <>
        <span className="font-bold">Lê Anh Tuyết</span> vừa thanh toán khóa học{' '}
        <span className="font-accent italic text-primary">YTT 200h Foundation</span>
      </>
    ),
    time: '15 phút trước',
  },
  {
    icon: 'star',
    tone: 'bg-secondary/10 text-secondary',
    text: (
      <>
        <span className="font-bold">Nguyễn Minh Hoà</span> đã đánh giá 5 sao cho lớp Vinyasa Sáng
      </>
    ),
    quote: '"Cô My dạy rất có tâm, giọng truyền cảm hứng lắm ạ."',
    time: '1 giờ trước',
  },
  {
    icon: 'mail',
    tone: 'bg-[#b38f51]/10 text-[#8d6b2f]',
    text: <>Email Newsletter &quot;Năng lượng mùa Thu&quot; đã được gửi tới 1,200 người nhận</>,
    time: '3 giờ trước',
  },
  {
    icon: 'group_add',
    tone: 'bg-primary/10 text-primary',
    text: <>Có 5 học viên mới vừa đăng ký tài khoản</>,
    time: '6 giờ trước',
  },
]

const students = [
  { name: 'Đặng Thu Thảo', sessions: 24, progress: 95, rank: '#1' },
  { name: 'Trần Minh Khuê', sessions: 22, progress: 88, rank: '#2' },
  { name: 'Nguyễn Quốc Huy', sessions: 20, progress: 80, rank: '#3' },
]

const upcoming = [
  { day: 'Th4', date: '25', title: 'Ashtanga Yoga Advance', time: '06:00 - 07:30 • Zoom', badge: 'FULL', hot: false },
  { day: 'Th5', date: '26', title: 'Trị Liệu Cột Sống', time: '18:00 - 19:30 • Studio A', badge: '12/15', hot: false },
  { day: 'Th6', date: '27', title: 'Breathwork Masterclass', time: '09:00 - 10:30 • Online', badge: 'HOT', hot: true },
]

function KpiTrend({ trend, delta }: { trend: 'up' | 'down' | 'stable' | 'star'; delta: string }) {
  if (trend === 'up') {
    return (
      <span className="flex items-center text-[10px] font-bold text-primary">
        {delta}
        <span className="material-symbols-outlined text-[12px]">trending_up</span>
      </span>
    )
  }

  if (trend === 'down') {
    return (
      <span className="flex items-center text-[10px] font-bold text-secondary">
        {delta}
        <span className="material-symbols-outlined text-[12px]">trending_down</span>
      </span>
    )
  }

  if (trend === 'star') {
    return <span className="text-sm font-bold text-[#8d6b2f]">{delta}</span>
  }

  return <span className="text-[10px] font-bold text-stone-400">{delta}</span>
}

export default function TeacherDashboardPage() {
  return (
    <section className="px-4 pb-16 pt-8 sm:px-6 lg:px-10 lg:pt-10">
      <div className="mb-10">
        <h2 className="font-headline text-5xl leading-tight text-primary md:text-6xl">Chào buổi sáng, cô My Trầm ☀️</h2>
        <p className="mt-2 font-accent text-2xl italic text-stone-500">
          Hôm nay là một ngày tuyệt vời để lan tỏa năng lượng tích cực.
        </p>
      </div>

      <div className="mb-12 grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="rounded-full bg-surface-container-low p-5">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-stone-400">{kpi.label}</p>
            <div className="flex items-end justify-between gap-2">
              <p className="text-3xl font-bold text-on-surface">{kpi.value}</p>
              <KpiTrend trend={kpi.trend} delta={kpi.delta} />
            </div>
          </div>
        ))}
      </div>

      <div className="mb-12">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-headline text-5xl text-on-surface">Lịch dạy hôm nay</h3>
          <span className="rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary">
            Thứ Ba, 24/10
          </span>
        </div>

        <div className="relative flex flex-col gap-5">
          <div className="absolute bottom-6 left-8 top-2 hidden w-px bg-stone-200 md:block" />

          <div className="relative rounded-[2rem] bg-surface-container-low p-6 opacity-60 md:pl-24">
            <div className="absolute left-6 top-1/2 hidden h-5 w-5 -translate-y-1/2 rounded-full border-4 border-background bg-stone-300 md:block" />
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <span className="font-headline text-5xl text-stone-400">06:00</span>
                <div>
                  <h4 className="text-2xl font-bold text-stone-500">Hatha Yoga Chào Ngày Mới</h4>
                  <p className="text-sm text-stone-400">Studio A • 28 Học viên</p>
                </div>
              </div>
              <span className="rounded-full border border-stone-300 px-4 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400">
                Đã kết thúc
              </span>
            </div>
          </div>

          <div className="relative rounded-[2rem] border-l-4 border-secondary bg-secondary-fixed/30 p-8 md:pl-24">
            <div className="absolute left-6 top-1/2 hidden h-5 w-5 -translate-y-1/2 animate-pulse rounded-full border-4 border-background bg-secondary md:block" />
            <div className="flex flex-wrap items-center justify-between gap-5">
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <span className="block font-headline text-6xl text-secondary">08:30</span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary/70">Đang diễn ra</span>
                </div>
                <div>
                  <h4 className="font-headline text-5xl text-on-secondary-fixed">Vinyasa Flow Cơ Bản</h4>
                  <p className="mt-1 flex items-center gap-2 text-sm text-on-secondary-fixed-variant">
                    <span className="material-symbols-outlined text-sm">videocam</span>
                    Online Zoom • 15/20 Học viên
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button className="rounded-full bg-secondary px-6 py-3 text-sm font-bold text-white shadow-md shadow-secondary/20 transition-all hover:scale-105">
                  Tham gia Zoom
                </button>
                <button className="rounded-full border border-secondary/20 bg-white/60 px-6 py-3 text-sm font-bold text-secondary transition-colors hover:bg-white">
                  Điểm danh
                </button>
              </div>
            </div>
          </div>

          <div className="relative rounded-[2rem] bg-surface-container-high p-6 md:pl-24">
            <div className="absolute left-6 top-1/2 hidden h-5 w-5 -translate-y-1/2 rounded-full border-4 border-background bg-primary md:block" />
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <span className="font-headline text-5xl text-primary">17:30</span>
                <div>
                  <h4 className="text-2xl font-bold text-on-surface">Yin Yoga &amp; Meditation</h4>
                  <p className="text-sm text-stone-500">Studio B • 12 Học viên đăng ký</p>
                </div>
              </div>
              <button className="text-xs font-bold uppercase tracking-[0.2em] text-primary hover:underline">Chi tiết</button>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-12 grid grid-cols-1 gap-8 xl:grid-cols-10">
        <div className="rounded-[2rem] bg-surface-container-lowest p-8 shadow-sm xl:col-span-6">
          <div className="mb-8 flex items-center justify-between">
            <h3 className="font-headline text-4xl text-on-surface">Hoạt động gần đây</h3>
            <button className="text-stone-400 transition-colors hover:text-primary">
              <span className="material-symbols-outlined">more_horiz</span>
            </button>
          </div>
          <div className="space-y-5">
            {activities.map((item, index) => (
              <div
                key={`${item.time}-${index}`}
                className={[
                  'flex items-start gap-4 pb-5',
                  index !== activities.length - 1 ? 'border-b border-stone-100' : '',
                ].join(' ')}
              >
                <div className={`h-10 w-10 shrink-0 rounded-full ${item.tone} flex items-center justify-center`}>
                  <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                </div>
                <div>
                  <p className="text-base text-on-surface">{item.text}</p>
                  {item.quote ? <p className="mt-2 font-accent text-lg italic text-stone-500">{item.quote}</p> : null}
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6 xl:col-span-4">
          <div className="relative rounded-[2rem] border-l-4 border-secondary bg-secondary/5 p-6">
            <h4 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-secondary">
              <span className="material-symbols-outlined text-sm">warning</span>
              Cần xử lý ngay
            </h4>
            <div className="space-y-3 pr-16">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-on-surface">3 Yêu cầu hoàn tiền chưa duyệt</p>
                <button className="text-[10px] font-bold uppercase tracking-[0.18em] text-secondary hover:underline">Xử lý</button>
              </div>
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-on-surface">Bài viết &quot;Thở và Sống&quot; cần review</p>
                <button className="text-[10px] font-bold uppercase tracking-[0.18em] text-secondary hover:underline">Xem</button>
              </div>
            </div>
            <button className="absolute right-5 top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-secondary text-white shadow-lg shadow-secondary/20 transition-transform hover:scale-105">
              <span className="material-symbols-outlined">add</span>
            </button>
          </div>

          <div className="rounded-[2rem] bg-surface-container-high p-8">
            <h3 className="mb-6 font-headline text-4xl text-on-surface">Thống kê tuần này</h3>
            <div className="space-y-5">
              <div>
                <div className="mb-2 flex justify-between text-xs">
                  <span className="text-stone-500">Giờ dạy thực tế / Mục tiêu</span>
                  <span className="font-bold">18h / 24h</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200">
                  <div className="h-full w-[75%] rounded-full bg-primary" />
                </div>
              </div>
              <div>
                <div className="mb-2 flex justify-between text-xs">
                  <span className="text-stone-500">Doanh thu dự kiến</span>
                  <span className="font-bold text-primary">34.5M VNĐ</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200">
                  <div className="h-full w-[45%] rounded-full bg-secondary" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-1">
                <div className="rounded-2xl bg-background p-4 text-center">
                  <p className="text-3xl font-bold text-primary">12</p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-400">Học viên mới</p>
                </div>
                <div className="rounded-2xl bg-background p-4 text-center">
                  <p className="text-3xl font-bold text-secondary">03</p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-400">Event đăng ký</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-12 rounded-[2rem] bg-surface-container-lowest p-8 shadow-sm">
        <div className="mb-10 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-headline text-4xl text-on-surface">Biểu đồ Doanh thu (30 ngày)</h3>
            <p className="font-accent text-lg italic text-stone-400">Dữ liệu cập nhật lúc 08:00 hôm nay</p>
          </div>
          <button className="rounded-full bg-stone-100 px-4 py-2 text-xs text-stone-500 transition-colors hover:bg-stone-200">
            Tải báo cáo PDF
          </button>
        </div>
        <div className="relative h-64">
          <div className="absolute inset-0 flex items-end justify-between gap-3 px-2">
            {['40', '55', '35', '65', '80', '95', '60', '45', '50', '70', '85', '75', '40', '55', '65'].map((h, idx) => (
              <div
                key={`${h}-${idx}`}
                className={[
                  'w-4 rounded-t-sm',
                  idx === 5 || idx === 12 ? 'bg-secondary/25' : 'bg-primary/20',
                ].join(' ')}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="absolute left-0 right-0 top-1/2 border-t border-dashed border-stone-200" />
        </div>
        <div className="mt-4 flex justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400">
          <span>Tuần 1</span>
          <span>Tuần 2</span>
          <span>Tuần 3</span>
          <span>Tuần 4</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
        <div className="rounded-[2rem] bg-surface-container-low p-8">
          <h3 className="mb-6 font-headline text-4xl text-on-surface">Học viên tiêu biểu tháng</h3>
          <table className="w-full">
            <thead>
              <tr className="border-b border-stone-200 text-left text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-400">
                <th className="pb-3">Học viên</th>
                <th className="pb-3">Buổi học</th>
                <th className="pb-3">Tiến độ</th>
                <th className="pb-3 text-right">Hạng</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student.name} className={index < students.length - 1 ? 'border-b border-stone-100/70' : ''}>
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <img
                        alt={student.name}
                        className="h-8 w-8 rounded-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBAByARGEv0ZnDG8GcQJ4ilZ4xseQTw7a6rC2Bgn3gws1n6-4gVC8b9NtgZdelMtOrQfs-jc07Fq5uKHIg2oNHNmdZRp6pMWj89TfYhBSN7LzJO3ZloWkKEox44qdt7VeGwpG9w6GqJeWDN2MLwZJ_J0p95I1bPzwauTsOr3zsmbFg74bGUqxGr4KebA9D1t5MKcXGNr6f3XDolUxgsLIUoMqWsI3HFGYQbbwyxp1yMUkv7QAUf-Li3ZPwdVuGzmfpp2-gaA4xDVSn"
                      />
                      <span className="font-bold text-on-surface">{student.name}</span>
                    </div>
                  </td>
                  <td className="py-4 text-on-surface">{student.sessions}</td>
                  <td className="py-4">
                    <div className="h-1.5 w-20 overflow-hidden rounded-full bg-stone-200">
                      <div className="h-full bg-primary" style={{ width: `${student.progress}%` }} />
                    </div>
                  </td>
                  <td className="py-4 text-right font-headline text-2xl italic text-[#8d6b2f]">{student.rank}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-[2rem] bg-surface-container-low p-8">
          <h3 className="mb-6 font-headline text-4xl text-on-surface">Lịch dạy sắp tới tuần này</h3>
          <div className="space-y-4">
            {upcoming.map((item) => (
              <div key={`${item.day}-${item.date}`} className="flex items-center justify-between rounded-2xl border border-white bg-white/60 p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 flex-col items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <span className="text-[10px] font-bold uppercase">{item.day}</span>
                    <span className="text-xl font-bold">{item.date}</span>
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-on-surface">{item.title}</h4>
                    <p className="text-[10px] font-semibold tracking-[0.05em] text-stone-400">{item.time}</p>
                  </div>
                </div>
                <span
                  className={[
                    'rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em]',
                    item.hot ? 'bg-primary text-white' : 'bg-stone-100 text-stone-500',
                  ].join(' ')}
                >
                  {item.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
