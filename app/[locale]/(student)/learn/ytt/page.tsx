import Link from 'next/link'

const tabs = ['Tổng quan', 'Lịch trình', 'Bài tập', 'Thực hành', 'Tài liệu']

const weeklyItems = [
  {
    title: 'Hệ cơ xương và các nhóm tư thế Asana',
    meta: 'Bài giảng video • 45 phút • Hoàn thành 15/06',
    icon: 'play_circle',
    iconTone: 'bg-primary/10 text-primary',
    statusIcon: 'check_circle',
    statusTone: 'text-primary',
  },
  {
    title: 'Phân tích lực nén và căng trong khớp hông',
    meta: 'Đọc tài liệu • 20 trang • Chưa hoàn thành',
    icon: 'description',
    iconTone: 'bg-secondary/10 text-secondary',
    statusIcon: 'radio_button_unchecked',
    statusTone: 'text-zinc-300',
  },
  {
    title: 'Kiểm tra kiến thức Giải phẫu học phần 2',
    meta: 'Trắc nghiệm • 15 câu • Hạn nộp: Ngày mai',
    icon: 'quiz',
    iconTone: 'bg-[#eec068]/20 text-[#755400]',
    statusIcon: 'schedule',
    statusTone: 'text-zinc-300',
  },
]

const mentors = [
  {
    name: 'Cô Trâm Nguyễn',
    role: 'Lead Trainer',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuATagNP10gP4OpyQxJP4yB8UmDyu8RxPvzeS_H4EcMdKmvd5zZKhT6ycsR1kKaZVUwUtmjOSFkQqKO0_BgOJdMbTy-G5sno-8Frz7xDAubcySdoRvnA3e9THApeA83iD7iBIrplgVyafPQwCXnfyggbuQ3tk5MHR7Ri1CdjoPDH08BS-sPxtuBlZ0Nhm1RZ_GQjlqsZ1nkqrZrbz8I3Gpmo4yDLfjW1QxvoXFYlRzBoCmfxksVA7LpIyuOqkpc4v2T3tdfAHgh0nHor',
  },
  {
    name: 'Thầy Minh Hoàng',
    role: 'Anatomy Specialist',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDkGHF_6EcVe5L0kZ7DawSHvXfUa0muq15hBMKtQCJYNGNheOSZM1lLs_JsLerCwYzGH_s-inx_te-zjL50fq6haerLAXJZRmcMgRgvWFWKXy9CKJBnM_bYQXyD6e9HmZTh_5N29_T2Yv27x-fk7i7P2uGAYv5aLF5fITcKA7mE3fqEmbKommmIjlbIrrmDW2_o1OBrzAjUot618El7qJSkJkyeiTG8WnbcAS1lBI60jIqtB4gj5wkPRBzyatj9foj94YjifPjfjKn1',
  },
]

const quickDocs = [
  { icon: 'menu_book', label: 'Sổ tay YTT 200h (.pdf)' },
  { icon: 'library_music', label: 'Playlist Nhạc Yoga' },
  { icon: 'groups', label: 'Nhóm Thảo luận Cohort' },
]

function ringOffset(progress: number) {
  const radius = 70
  const circumference = 2 * Math.PI * radius
  return circumference - (progress / 100) * circumference
}

export default function StudentPortalPage() {
  const progress = 44

  return (
    <div className="mx-auto w-full max-w-7xl">
      <header className="mb-8">
        <h1 className="font-headline text-6xl italic text-primary">Cổng học viên YTT</h1>
        <div className="mt-2 flex flex-wrap gap-3">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">Cohort Tháng 6/2026</span>
          <span className="rounded-full bg-secondary/10 px-3 py-1 text-sm font-medium text-secondary">Tuần 8/24</span>
        </div>
      </header>

      <section className="mb-10 grid grid-cols-1 gap-6 xl:grid-cols-12">
        <article className="relative overflow-hidden rounded-[2.5rem] bg-primary p-8 text-white xl:col-span-8">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[220px_1fr]">
            <div className="relative mx-auto h-[180px] w-[180px]">
              <svg className="h-full w-full -rotate-90">
                <circle cx="90" cy="90" r="70" fill="transparent" stroke="currentColor" strokeWidth="10" className="text-white/20" />
                <circle
                  cx="90"
                  cy="90"
                  r="70"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="10"
                  className="text-[#f4d9cf]"
                  strokeDasharray={439.82}
                  strokeDashoffset={ringOffset(progress)}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-headline text-6xl font-bold">87</span>
                <span className="text-lg text-white/80">/ 200h</span>
              </div>
            </div>

            <div>
              <h2 className="mb-3 font-headline text-6xl italic leading-tight">Hành trình Trở thành Huấn luyện viên</h2>
              <p className="max-w-xl text-lg text-white/85">
                "Yoga không chỉ là thực hành. Đó là cách bạn sống, cách bạn thở và cách bạn chia sẻ ánh sáng bên trong mình."
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="mb-1 flex justify-between"><span className="font-semibold tracking-wide">TECHNIQUES</span><span>45%</span></div>
                  <div className="h-2 rounded-full bg-white/20"><div className="h-full w-[45%] rounded-full bg-[#f4d9cf]" /></div>
                </div>
                <div>
                  <div className="mb-1 flex justify-between"><span className="font-semibold tracking-wide">METHODOLOGY</span><span>30%</span></div>
                  <div className="h-2 rounded-full bg-white/20"><div className="h-full w-[30%] rounded-full bg-[#f4d9cf]" /></div>
                </div>
                <div>
                  <div className="mb-1 flex justify-between"><span className="font-semibold tracking-wide">ANATOMY</span><span>100%</span></div>
                  <div className="h-2 rounded-full bg-white/20"><div className="h-full w-full rounded-full bg-[#eec068]" /></div>
                </div>
                <div>
                  <div className="mb-1 flex justify-between"><span className="font-semibold tracking-wide">PHILOSOPHY</span><span>60%</span></div>
                  <div className="h-2 rounded-full bg-white/20"><div className="h-full w-[60%] rounded-full bg-[#f4d9cf]" /></div>
                </div>
              </div>
            </div>
          </div>
        </article>

        <aside className="space-y-5 xl:col-span-4">
          <article className="rounded-[2rem] bg-surface-container-low p-6">
            <div className="mb-2 flex items-start justify-between">
              <span className="material-symbols-outlined text-secondary">menu_book</span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-on-surface">TIẾP TỤC</span>
            </div>
            <p className="text-sm text-on-surface-variant">Ethics & Lifestyle</p>
            <h3 className="mt-1 font-headline text-4xl font-semibold">Quy tắc Đạo đức (Yamas)</h3>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-2 flex-1 rounded-full bg-zinc-200"><div className="h-full w-1/4 rounded-full bg-secondary" /></div>
              <span className="text-sm font-semibold">12/48</span>
            </div>
          </article>

          <article className="rounded-[2rem] bg-[#7a5800] p-6 text-white">
            <div className="mb-2 flex items-start justify-between">
              <span className="material-symbols-outlined">fitness_center</span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">SẮP TỚI</span>
            </div>
            <p className="text-white/80">Practicum</p>
            <h3 className="mt-1 font-headline text-5xl font-semibold">Thực hành Giảng dạy #1</h3>
            <div className="mt-6 flex items-center justify-between">
              <p className="font-accent text-2xl italic">Thứ Bảy, 08:00 AM</p>
              <span className="material-symbols-outlined">arrow_forward</span>
            </div>
          </article>
        </aside>
      </section>

      <div className="mb-10 flex gap-8 border-b border-surface-container-high">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={
              tab === 'Tổng quan'
                ? 'border-b-2 border-secondary pb-4 text-sm font-semibold text-secondary'
                : 'pb-4 text-sm font-medium text-on-surface-variant/70 transition-colors hover:text-on-surface'
            }
          >
            {tab}
          </button>
        ))}
      </div>

      <section className="grid grid-cols-1 gap-8 xl:grid-cols-12">
        <div className="space-y-8 xl:col-span-8">
          <article className="rounded-[2.2rem] bg-surface-container-low p-8">
            <h3 className="font-headline text-5xl italic text-on-surface">
              Trọng tâm Tuần 8: Giải phẫu Ứng dụng <span className="text-3xl font-semibold not-italic text-primary">80% Hoàn thành</span>
            </h3>

            <div className="mt-6 space-y-4">
              {weeklyItems.map((item) => (
                <div key={item.title} className="flex items-center justify-between rounded-[1.6rem] bg-[#f4f1ea] px-5 py-4">
                  <div className="flex min-w-0 items-center gap-4">
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${item.iconTone}`}>
                      <span className="material-symbols-outlined">{item.icon}</span>
                    </div>
                    <div>
                      <p className="truncate text-2xl font-semibold text-on-surface">{item.title}</p>
                      <p className="text-sm text-on-surface-variant">{item.meta}</p>
                    </div>
                  </div>
                  <span className={`material-symbols-outlined ${item.statusTone}`}>{item.statusIcon}</span>
                </div>
              ))}
            </div>

            <button className="mt-6 w-full rounded-full border border-primary px-6 py-4 text-lg font-semibold text-primary transition-colors hover:bg-primary hover:text-white">
              Xem tất cả nội dung tuần này
            </button>
          </article>

          <article className="relative overflow-hidden rounded-[2.2rem]">
            <img
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1600&q=80"
              alt="Meditation reminder"
              className="h-[320px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />
            <div className="absolute inset-0 p-8 text-white">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#f4d9cf]">Lời nhắc nhỏ</p>
              <p className="max-w-3xl font-accent text-6xl italic leading-tight">
                "The success of Yoga does not lie in the ability to perform postures but in how it positively changes the way we live our lives and our relationships."
              </p>
              <p className="mt-4 font-accent text-2xl italic">- T.K.V. Desikachar</p>
            </div>
          </article>
        </div>

        <aside className="space-y-6 xl:col-span-4">
          <article className="rounded-[2rem] bg-surface-container p-6">
            <h4 className="mb-4 text-4xl font-bold text-on-surface">Người hướng dẫn của bạn</h4>
            <div className="space-y-4">
              {mentors.map((mentor) => (
                <div key={mentor.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={mentor.avatar} alt={mentor.name} className="h-12 w-12 rounded-full object-cover" />
                    <div>
                      <p className="text-lg font-semibold text-on-surface">{mentor.name}</p>
                      <p className="text-sm text-on-surface-variant">{mentor.role}</p>
                    </div>
                  </div>
                  <button className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-primary">
                    <span className="material-symbols-outlined text-sm">mail</span>
                  </button>
                </div>
              ))}
            </div>
          </article>

          <article>
            <h4 className="mb-4 text-4xl font-bold text-on-surface">Tài liệu nhanh</h4>
            <div className="space-y-3">
              {quickDocs.map((doc) => (
                <button
                  key={doc.label}
                  className="flex w-full items-center gap-3 rounded-full bg-white px-4 py-3 text-left text-on-surface transition-colors hover:bg-surface-container"
                >
                  <span className="material-symbols-outlined text-primary">{doc.icon}</span>
                  <span className="text-base">{doc.label}</span>
                </button>
              ))}
            </div>
          </article>

          <article className="rounded-[2rem] bg-[#f5d0d0] p-6 text-[#7f1616]">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em]">Hạn chót quan trọng</p>
            <h5 className="text-3xl font-bold">Bài luận Triết học Yoga</h5>
            <p className="mt-2 text-base">Phân tích 8 nhánh của Yoga trong bối cảnh hiện đại.</p>
            <div className="mt-5 flex items-center justify-between">
              <span className="text-4xl font-black">CÒN 2 NGÀY</span>
              <Link href="/learn/ytt/assignments" className="rounded-full bg-[#d81e1e] px-5 py-2 text-sm font-bold text-white">
                NỘP BÀI
              </Link>
            </div>
          </article>
        </aside>
      </section>
    </div>
  )
}
