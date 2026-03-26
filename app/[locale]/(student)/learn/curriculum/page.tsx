import Link from 'next/link'

const tabs = ['Đang học', 'Đã hoàn thành', 'Tất cả']

const resources = [
  { icon: 'picture_as_pdf', label: 'Hướng dẫn thở Pranayama (.pdf)' },
  { icon: 'music_note', label: 'Nhạc thiền bình an (Spotify)' },
]

export default function StudentCurriculumPage() {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <header className="mb-10">
        <h1 className="mb-3 font-headline text-6xl font-bold text-primary">Giáo án của tôi</h1>
        <div className="flex flex-wrap items-center gap-3 text-on-surface-variant">
          <span className="rounded-full bg-surface-container px-4 py-1.5 text-sm font-medium">2 đang học</span>
          <span className="rounded-full bg-surface-container px-4 py-1.5 text-sm font-medium">1 hoàn thành</span>
        </div>
      </header>

      <div className="mb-10 flex gap-8 border-b border-surface-container-high">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={
              tab === 'Đang học'
                ? 'border-b-2 border-secondary pb-4 text-sm font-semibold tracking-wide text-secondary'
                : 'pb-4 text-sm font-medium tracking-wide text-on-surface-variant/60 transition-colors hover:text-on-surface'
            }
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <section className="lg:col-span-8">
          <article className="group overflow-hidden rounded-[2rem] border border-transparent bg-surface-container-low shadow-sm transition-all duration-500 hover:border-outline/30">
            <div className="relative h-80 w-full overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1W0OEjl_rA0J3JB74XGfgIk3JjvmN61XZWtEP5R_7jUVTIYNe4sGOYpAdws6Q4t7-GgREnD48sxhWezPj8cBdiWf2wtlUqolj73FgmjS309V-QCxX29fqk-mFPHxwLknMuuCfgqAla8CddloqKHOTSpj52ioiwezDObT2Qup-kpJiKJJx-XZWjPrHNqpX-4kSNcDoeYCDJH00PLh5T3XBhJqCE_2vKqMvI7VBXFc1Rj8KRha2mPcNOKHDB3DCYuID7EBWXvhXf5Cy"
                alt="Yoga studio"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
              <div className="absolute left-6 top-6">
                <span className="rounded-full bg-secondary px-5 py-1.5 text-xs font-bold uppercase tracking-widest text-white shadow-lg">
                  Đang học
                </span>
              </div>
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <h2 className="mb-2 font-headline text-5xl font-bold tracking-tight">Yoga Phục Hồi - 8 tuần</h2>
                <p className="font-accent text-3xl italic text-white/80">Chữa lành cơ thể và tâm trí qua từng nhịp thở</p>
              </div>
            </div>

            <div className="space-y-10 p-10">
              <div>
                <div className="mb-4 flex items-end justify-between">
                  <span className="text-sm font-semibold tracking-wide text-primary">TIẾN ĐỘ TỔNG THỂ</span>
                  <span className="font-headline text-5xl font-bold text-primary">60%</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-surface-container-highest">
                  <div className="h-full w-[60%] rounded-full bg-primary" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="rounded-2xl border-l-4 border-primary bg-surface-container-high/50 p-6">
                  <div className="mb-2 flex items-center justify-between">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-primary">Module 1</h4>
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                      check_circle
                    </span>
                  </div>
                  <p className="text-sm text-on-surface-variant">Căn bản về hơi thở & Thư giãn sâu</p>
                </div>

                <div className="rounded-2xl border-l-4 border-secondary/40 bg-surface-container-lowest p-6 shadow-sm">
                  <div className="mb-2 flex items-center justify-between">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-secondary">Module 2</h4>
                    <span className="text-xs font-semibold text-secondary">ĐANG HỌC</span>
                  </div>
                  <p className="text-sm font-medium text-on-surface">Xây dựng sức bền & Sự dẻo dai</p>
                </div>
              </div>

              <div className="flex flex-col items-center justify-between rounded-2xl border border-outline/20 bg-surface-container-highest/30 p-8 md:flex-row">
                <div className="mb-6 md:mb-0">
                  <p className="mb-1 text-xs font-bold uppercase tracking-widest text-on-surface-variant">BÀI HỌC TIẾP THEO</p>
                  <h3 className="font-headline text-4xl font-semibold italic text-on-surface">Bài 7: Tư thế Cây</h3>
                </div>
                <Link
                  href="/learn/curriculum/1/lessons/7"
                  className="group/btn flex w-full items-center justify-center gap-3 rounded-full bg-primary px-10 py-4 font-semibold text-white shadow-xl shadow-primary/20 transition-all hover:bg-on-primary-fixed-variant md:w-auto"
                >
                  Tiếp tục học
                  <span className="material-symbols-outlined transition-transform group-hover/btn:translate-x-1">arrow_forward</span>
                </Link>
              </div>
            </div>
          </article>
        </section>

        <aside className="space-y-10 lg:col-span-4">
          <section>
            <h3 className="mb-6 font-headline text-5xl font-bold text-on-surface">Đã hoàn thành</h3>
            <article className="rounded-[2rem] bg-surface-container-low p-6 transition-all duration-300 hover:shadow-md">
              <div className="mb-5 aspect-video w-full overflow-hidden rounded-xl">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhl4Bq8jteBMuollg4b568zSdo2-y__FWb0sjhDQ7FcWcYuH7PgJGlG3u4DbtF0ysXhWW956CcgucCQXruLmvJBNJihTEhLhe1qoThrBBmenJmcYCZ7ZPtWDLrHvJB9xTdUJYIKBJocKTioh-3qU1uipsJN0IVHMRorfGLq2r5G2eqoBziaNdJ0qehcNaREv4cRU2QPCPlf0i77G0395D3tDUlKr2EpqEkCPZK8agLSSAtZn_HRqTrKTIABlVlGWodryrNbJp1YvkD"
                  alt="Completed curriculum"
                  className="h-full w-full object-cover"
                />
              </div>
              <h4 className="mb-2 text-3xl font-bold leading-tight text-on-surface">Khởi đầu bình an: Yoga cho người mới</h4>
              <div className="mb-6 flex items-center gap-2">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-container-highest">
                  <div className="h-full w-full rounded-full bg-secondary" />
                </div>
                <span className="text-[10px] font-bold text-secondary">100%</span>
              </div>
              <button className="flex w-full items-center justify-center gap-2 rounded-full bg-surface-container-highest py-3 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-white">
                <span className="material-symbols-outlined text-sm">workspace_premium</span>
                Xem chứng chỉ
              </button>
            </article>
          </section>

          <section className="relative overflow-hidden rounded-[2rem] bg-[#f4d698] p-8 text-[#2b2313]">
            <span className="material-symbols-outlined absolute -bottom-4 -right-4 rotate-12 text-9xl opacity-10">spa</span>
            <p className="mb-4 font-accent text-4xl italic leading-relaxed">
              "Mỗi nhịp thở là một sự khởi đầu mới. Hãy kiên trì với hành trình của mình, Namaste."
            </p>
            <p className="text-xs font-bold uppercase tracking-widest opacity-60">- Giáo viên Trầm</p>
          </section>

          <section className="rounded-[2rem] border border-outline/10 bg-surface-container p-8">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-on-surface">Tài liệu học tập</h4>
            <ul className="space-y-4">
              {resources.map((resource) => (
                <li key={resource.label}>
                  <button className="flex items-center gap-3 text-left text-sm text-on-surface-variant transition-colors hover:text-primary">
                    <span className="material-symbols-outlined text-primary">{resource.icon}</span>
                    <span>{resource.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  )
}
