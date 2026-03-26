import Link from 'next/link'

type Stat = {
  icon: string
  value: string
  label: string
  tone: 'primary' | 'secondary' | 'tertiary' | 'neutral'
}

type ClassCard = {
  id: string
  status: string
  date: string
  title: string
  time: string
  instructor: string
  avatar: string
  booked: boolean
}

type Curriculum = {
  id: string
  title: string
  nextLesson: string
  progress: number
  color: 'primary' | 'secondary'
}

const stats: Stat[] = [
  { icon: 'check_circle', value: '23', label: 'Buổi học hoàn thành', tone: 'primary' },
  { icon: 'menu_book', value: '47', label: 'Bài học đã học', tone: 'secondary' },
  { icon: 'history_toggle_off', value: '31.5h', label: 'Giờ học tích lũy', tone: 'tertiary' },
  { icon: 'payments', value: '5 buổi', label: 'Credit còn lại', tone: 'neutral' },
]

const upcomingClasses: ClassCard[] = [
  {
    id: 'hatha',
    status: 'Đã đặt chỗ',
    date: '12 Tháng 10',
    title: 'Hatha Yoga: Đánh thức Năng lượng',
    time: '18:30 - 19:45',
    instructor: 'Minh Trí',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuATagNP10gP4OpyQxJP4yB8UmDyu8RxPvzeS_H4EcMdKmvd5zZKhT6ycsR1kKaZVUwUtmjOSFkQqKO0_BgOJdMbTy-G5sno-8Frz7xDAubcySdoRvnA3e9THApeA83iD7iBIrplgVyafPQwCXnfyggbuQ3tk5MHR7Ri1CdjoPDH08BS-sPxtuBlZ0Nhm1RZ_GQjlqsZ1nkqrZrbz8I3Gpmo4yDLfjW1QxvoXFYlRzBoCmfxksVA7LpIyuOqkpc4v2T3tdfAHgh0nHor',
    booked: true,
  },
  {
    id: 'vinyasa',
    status: 'Đã đặt chỗ',
    date: '14 Tháng 10',
    title: 'Vinyasa Flow: Uyển chuyển như Nước',
    time: '06:00 - 07:15',
    instructor: 'Thuỳ Linh',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDkGHF_6EcVe5L0kZ7DawSHvXfUa0muq15hBMKtQCJYNGNheOSZM1lLs_JsLerCwYzGH_s-inx_te-zjL50fq6haerLAXJZRmcMgRgvWFWKXy9CKJBnM_bYQXyD6e9HmZTh_5N29_T2Yv27x-fk7i7P2uGAYv5aLF5fITcKA7mE3fqEmbKommmIjlbIrrmDW2_o1OBrzAjUot618El7qJSkJkyeiTG8WnbcAS1lBI60jIqtB4gj5wkPRBzyatj9foj94YjifPjfjKn1',
    booked: true,
  },
  {
    id: 'yin',
    status: 'Chưa đăng ký',
    date: '15 Tháng 10',
    title: 'Yin Yoga: Tĩnh lặng Tâm hồn',
    time: '20:00 - 21:15',
    instructor: 'Tâm An',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDxeJ7DhLJ7dMgsCFH3TJwRDGizp-IDR797tSVguDPKrmPWrHxgpmThjKpwxEUrvH2diFkk_DtA_ptaT-SBif8GW06mIXmN-v_o85gdWN_rtErS6mOKn8JRmRN-C6Jht_r_a0yvMiwRL-b74qNnetI3yzKHhJD331c3jok97PeSj5mZcjEj8UVv-ZSyoIOJy-lU5rEYxgLwTDtyL_C4ilrW1jGQD2NIGaWj5OHi3ZBal9OMUVhGW1QUDROo3ZCIM3ocDBrC75kki-1K',
    booked: false,
  },
]

const curriculums: Curriculum[] = [
  {
    id: 'basic',
    title: 'Cơ bản cho Người mới',
    nextLesson: 'Bài 12: Kỹ thuật Thở Pranayama',
    progress: 75,
    color: 'primary',
  },
  {
    id: 'meditation',
    title: 'Yoga & Thiền Định',
    nextLesson: 'Bài 5: Thiền Quan sát Hơi thở',
    progress: 40,
    color: 'secondary',
  },
]

const badges = [
  { icon: 'workspace_premium', label: '7 Ngày Liên Tiếp', tone: 'bg-[#f5e9cf] text-[#755400]', locked: false },
  { icon: 'energy_savings_leaf', label: 'Kẻ Khởi Đầu', tone: 'bg-primary/10 text-primary', locked: false },
  { icon: 'self_improvement', label: '10 Giờ Thiền', tone: 'bg-secondary/10 text-secondary', locked: false },
  { icon: 'military_tech', label: 'Chiến Binh Yoga', tone: 'bg-surface-container-high text-zinc-400', locked: true },
]

function ringDashOffset(progress: number) {
  const circumference = 2 * Math.PI * 40
  return circumference - (progress / 100) * circumference
}

export default function StudentDashboardPage() {
  return (
    <>
      <section className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="font-headline text-6xl italic leading-tight text-primary">Chào buổi sáng, Lan ☀️</h1>
          <p className="mt-2 max-w-2xl text-lg text-on-surface-variant">
            Hôm nay là một ngày tuyệt vời để tìm lại sự bình yên trong tâm trí. Sẵn sàng cho buổi tập chưa?
          </p>
        </div>
        <div className="flex items-center gap-3 self-start rounded-full bg-secondary/10 px-6 py-3">
          <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
            local_fire_department
          </span>
          <span className="text-sm font-medium text-secondary">Bạn đang có chuỗi 7 ngày học liên tiếp! 🔥</span>
        </div>
      </section>

      <section className="mb-12">
        <div className="group relative flex flex-col items-center justify-between gap-8 overflow-hidden rounded-[2.4rem] bg-primary p-8 text-on-primary md:flex-row md:p-12">
          <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-10">
            <span className="material-symbols-outlined absolute -right-10 -top-10 text-[20rem]">spa</span>
          </div>

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center rounded-full bg-white/20 px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em]">
              Tiếp tục học
            </div>
            <p className="text-sm font-medium text-white/85">Yoga Phục Hồi 8 tuần › Tuần 3 › Bài 4</p>
            <h2 className="font-headline text-5xl italic leading-tight">Bài 4: Tư thế Cây - Cân bằng từ Bên trong</h2>

            <div className="space-y-2 pt-4">
              <div className="flex items-center justify-between text-xs text-white/80">
                <span>Tiến độ bài học</span>
                <span>60%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/25">
                <div className="h-full w-[60%] rounded-full bg-[#eec068]" />
              </div>
            </div>

            <div className="pt-6">
              <button className="inline-flex items-center gap-2 rounded-full bg-background px-8 py-3 text-lg font-semibold text-primary transition-colors hover:bg-secondary hover:text-white">
                Tiếp tục học
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>

          <div className="relative z-10 h-56 w-full overflow-hidden rounded-[2rem] shadow-2xl transition-transform duration-500 group-hover:scale-105 md:h-64 md:w-80">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgGoj45uJinr6tr9XuJj0GdyzBfb01OBLNeLfbyucEIDOIYTqEWKCE7HzFPm042Ryqk0X6FHQWdcsKeYNQg7fBJUS2jylcuY6R43yS71Sh6ZI3rRRFFPWm1KmqikywDNC90vxF6NGmt9_JL3cWeeulYD9vOH09QtnJ4oimsubGMVRaDdAD3AwuyegU5ZMlZXG-itfQTW0qA1oZbIdLrPwIXRYERJxOl15kqjA0MNt76A5iq5_SYalbq6Omf2hb4Dkaab8dAf-m0u8f"
              alt="Yoga Tree Pose"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-white/30 backdrop-blur-md">
                <span className="material-symbols-outlined text-4xl text-white" style={{ fontVariationSettings: "'FILL' 1" }}>
                  play_arrow
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
        {stats.map((stat) => {
          const toneClass =
            stat.tone === 'primary'
              ? 'bg-primary/10 text-primary'
              : stat.tone === 'secondary'
                ? 'bg-secondary/10 text-secondary'
                : stat.tone === 'tertiary'
                  ? 'bg-[#eec068]/20 text-[#755400]'
                  : 'bg-zinc-500/10 text-zinc-600'

          return (
            <article
              key={stat.label}
              className="flex flex-col items-center rounded-[2.2rem] border border-outline/10 bg-surface-container-low p-6 text-center transition-all hover:bg-white hover:shadow-xl hover:shadow-primary/5"
            >
              <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${toneClass}`}>
                <span className="material-symbols-outlined">{stat.icon}</span>
              </div>
              <span className="font-headline text-5xl font-bold italic text-primary">{stat.value}</span>
              <span className="mt-1 text-xs font-medium text-on-surface-variant">{stat.label}</span>
            </article>
          )
        })}
      </section>

      <section className="mb-12 overflow-hidden">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-headline text-5xl italic text-primary">Lớp học sắp tới</h3>
          <Link href="/learn/schedule" className="flex items-center gap-1 text-sm font-semibold text-secondary transition-all hover:gap-2">
            Xem lịch học đầy đủ
            <span className="material-symbols-outlined text-sm">chevron_right</span>
          </Link>
        </div>

        <div className="-mx-4 flex snap-x gap-6 overflow-x-auto px-4 pb-4">
          {upcomingClasses.map((item) => (
            <article
              key={item.id}
              className={`min-w-[300px] snap-start rounded-[2rem] border border-outline/5 bg-white p-6 shadow-sm ${item.booked ? '' : 'opacity-70'}`}
            >
              <div className="mb-4 flex items-start justify-between">
                <div
                  className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                    item.booked ? 'bg-primary/10 text-primary' : 'bg-surface-container text-on-surface-variant'
                  }`}
                >
                  {item.status}
                </div>
                <span className="text-xs font-medium text-on-surface-variant">{item.date}</span>
              </div>

              <h4 className="font-headline text-4xl leading-snug text-on-surface">{item.title}</h4>

              <div className="mt-4 flex items-center gap-2 text-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-sm">schedule</span>
                <span>{item.time}</span>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-outline/10 pt-4">
                <div className="h-6 w-6 overflow-hidden rounded-full">
                  <img src={item.avatar} alt={item.instructor} className="h-full w-full object-cover" />
                </div>
                <span className="text-xs text-on-surface-variant">Giảng viên: {item.instructor}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h3 className="mb-6 font-headline text-5xl italic text-primary">Giáo án đang học</h3>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {curriculums.map((curriculum) => {
            const ringColor = curriculum.color === 'primary' ? 'text-primary' : 'text-secondary'
            return (
              <article
                key={curriculum.id}
                className="group relative flex items-center gap-8 overflow-hidden rounded-[2rem] border border-outline/10 bg-surface-container-low p-8 transition-all hover:bg-white"
              >
                <div className="relative h-24 w-24 shrink-0">
                  <svg className="h-full w-full -rotate-90">
                    <circle cx="48" cy="48" r="40" fill="transparent" stroke="currentColor" strokeWidth="8" className="text-outline/20" />
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      fill="transparent"
                      stroke="currentColor"
                      strokeWidth="8"
                      className={ringColor}
                      strokeDasharray={251.2}
                      strokeDashoffset={ringDashOffset(curriculum.progress)}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center font-bold text-primary">
                    {curriculum.progress}%
                  </div>
                </div>

                <div className="flex-1">
                  <h4 className="mb-1 font-headline text-4xl text-primary">{curriculum.title}</h4>
                  <p className="mb-4 text-sm text-on-surface-variant">
                    Tiếp theo: <span className="font-semibold text-on-surface">{curriculum.nextLesson}</span>
                  </p>
                  <button className="flex items-center gap-1 text-xs font-bold uppercase tracking-[0.14em] text-secondary transition-all group-hover:gap-2">
                    Học tiếp
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="mb-8">
        <h3 className="mb-6 font-headline text-5xl italic text-primary">Thành tích gần đây 🏆</h3>
        <div className="flex flex-wrap gap-6">
          {badges.map((badge) => (
            <div key={badge.label} className={`flex w-32 flex-col items-center gap-3 ${badge.locked ? 'opacity-40 grayscale' : ''}`}>
              <div className={`flex h-20 w-20 items-center justify-center rounded-full ${badge.tone}`}>
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {badge.icon}
                </span>
              </div>
              <span className="text-center text-[10px] font-bold uppercase tracking-tight text-on-surface">{badge.label}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
