const recentLogs = [
  {
    title: 'Vinyasa Flow Practice',
    meta: '20 Tháng 5, 2024 • 90 phút',
    note: 'Tập trung vào hơi thở Ujjayi và các tư thế thăng bằng tay. Cảm thấy sự kết nối cơ lõi tốt hơn.',
    tags: ['Kỹ thuật Asana', 'Tự học'],
    icon: 'self_improvement',
    tone: 'bg-primary-fixed text-primary',
  },
  {
    title: 'The Yoga Sutras Study',
    meta: '18 Tháng 5, 2024 • 120 phút',
    note: 'Phân tích Chương 2: Sadhana Pada. Hiểu sâu hơn về Kriya Yoga và các chướng ngại (Kleshas).',
    tags: ['Triết lý', 'Lý thuyết'],
    icon: 'menu_book',
    tone: 'bg-tertiary-fixed text-tertiary',
  },
]

const categories = [
  {
    title: 'Giải phẫu học (Anatomy)',
    hint: 'Đã hoàn thành tất cả các buổi học',
    progress: '28/28 giờ',
    width: '100%',
    done: true,
  },
  {
    title: 'Triết lý Yoga (Philosophy)',
    hint: 'Còn 16 giờ học lý thuyết',
    progress: '8/24 giờ',
    width: '33%',
  },
  {
    title: 'Kỹ thuật Asana (Clinic)',
    hint: 'Thực hành tư thế & căn chỉnh',
    progress: '42/80 giờ',
    width: '52%',
  },
  {
    title: 'Phương pháp giảng dạy',
    hint: 'Thực hành đứng lớp & truyền đạt',
    progress: '9/40 giờ',
    width: '22%',
  },
]

export default function YttProgressPage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-10 pb-24 lg:pb-0">
      <header className="mb-12">
        <h1 className="mb-4 font-headline text-7xl italic text-primary">Tiến độ YTT của tôi</h1>
        <p className="max-w-2xl font-accent text-4xl italic text-on-surface-variant">
          "Hành trình vạn dặm bắt đầu từ một bước chân. Hãy hít thở sâu và ghi nhận sự nỗ lực của chính mình ngày hôm nay."
        </p>
      </header>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <section className="relative flex flex-col items-center justify-between gap-10 overflow-hidden rounded-[2rem] bg-surface-container-low p-8 md:flex-row md:p-12 lg:col-span-7">
          <div className="z-10 text-center md:text-left">
            <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-secondary">Tổng cộng</span>
            <h2 className="mb-4 font-headline text-7xl text-primary">Chứng chỉ 200 Giờ</h2>
            <p className="mb-8 max-w-xs text-2xl leading-relaxed text-on-surface-variant">
              Bạn đã hoàn thành gần một nửa chặng đường. Sự kiên trì là chìa khóa của sự chuyển hóa.
            </p>
            <button className="flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-on-primary shadow-xl shadow-primary/10 transition-colors hover:bg-primary-container">
              <span className="material-symbols-outlined">edit_note</span>
              <span>Ghi nhật ký luyện tập</span>
            </button>
          </div>

          <div className="relative z-10 flex items-center justify-center">
            <svg className="h-64 w-64 md:h-72 md:w-72">
              <circle cx="128" cy="128" r="110" fill="transparent" strokeWidth="12" className="stroke-current text-surface-container-high" />
              <circle
                cx="128"
                cy="128"
                r="110"
                fill="transparent"
                strokeWidth="12"
                strokeLinecap="round"
                className="stroke-current text-secondary"
                style={{ strokeDasharray: 691.15, strokeDashoffset: 390.5, transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-headline text-8xl text-primary">87</span>
              <span className="text-sm uppercase tracking-widest text-on-surface-variant">/ 200 giờ</span>
            </div>
          </div>

          <div className="pointer-events-none absolute -bottom-10 -right-10 opacity-10">
            <span className="material-symbols-outlined text-[20rem]" style={{ fontVariationSettings: "'FILL' 1" }}>
              spa
            </span>
          </div>
        </section>

        <section className="flex flex-col gap-6 lg:col-span-5">
          <div className="rounded-[2rem] bg-surface-container p-8">
            <h3 className="mb-8 font-headline text-5xl text-primary">Chi tiết các hạng mục</h3>
            <div className="space-y-8">
              {categories.map((category) => (
                <div key={category.title} className="space-y-3">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-sm font-bold text-on-surface">{category.title}</p>
                      <p className="text-xs text-on-surface-variant">{category.hint}</p>
                    </div>
                    <span className="text-sm font-bold text-on-surface-variant">{category.progress}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-surface-container-high">
                    <div className="h-full rounded-full bg-secondary" style={{ width: category.width }} />
                  </div>
                  {category.done ? (
                    <div className="flex items-center gap-1 text-xs font-medium text-primary">
                      <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                        check_circle
                      </span>
                      <span>Đã hoàn thành</span>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex items-center justify-between overflow-hidden rounded-[2rem] bg-tertiary-container p-6 text-on-tertiary-container">
            <div className="z-10">
              <p className="mb-1 font-headline text-4xl italic">Cần hỗ trợ?</p>
              <p className="text-xs opacity-80">Đặt lịch hướng dẫn 1-1 với giảng viên</p>
            </div>
            <button className="z-10 rounded-full bg-on-tertiary-container px-4 py-2 text-xs font-bold uppercase tracking-wider text-tertiary-container transition-transform hover:scale-105">
              Liên hệ
            </button>
            <div className="absolute -right-5 -top-3 opacity-10">
              <span className="material-symbols-outlined text-6xl">psychology</span>
            </div>
          </div>
        </section>
      </div>

      <section className="mt-16">
        <div className="mb-8 flex items-center justify-between">
          <h3 className="font-headline text-6xl text-primary">Nhật ký gần đây</h3>
          <button className="text-sm font-bold uppercase tracking-widest text-secondary hover:underline">Xem tất cả</button>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recentLogs.map((log) => (
            <article key={log.title} className="rounded-[2rem] bg-surface-container-low p-6 transition-colors hover:bg-surface-container-high">
              <div className="mb-4 flex items-center gap-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-full ${log.tone}`}>
                  <span className="material-symbols-outlined">{log.icon}</span>
                </div>
                <div>
                  <h4 className="font-bold text-on-surface">{log.title}</h4>
                  <p className="text-xs text-on-surface-variant">{log.meta}</p>
                </div>
              </div>
              <p className="mb-4 text-sm italic leading-relaxed text-on-surface-variant">"{log.note}"</p>
              <div className="flex gap-2">
                {log.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-surface-container-highest px-3 py-1 text-[10px] font-bold uppercase text-on-surface-variant">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}

          <button className="group flex flex-col items-center justify-center gap-3 rounded-[2rem] border-2 border-dashed border-outline-variant p-6 text-on-surface-variant transition-all hover:border-secondary hover:bg-secondary-fixed/10 hover:text-secondary">
            <span className="material-symbols-outlined text-4xl transition-transform group-hover:scale-110">add_circle</span>
            <span className="text-sm font-bold uppercase tracking-widest">Thêm phiên luyện tập</span>
          </button>
        </div>
      </section>

      <button className="fixed bottom-28 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-on-secondary shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 lg:bottom-10 lg:right-10">
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>
    </main>
  )
}
