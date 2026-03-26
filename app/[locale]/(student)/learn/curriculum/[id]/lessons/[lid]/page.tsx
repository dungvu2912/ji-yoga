import Link from 'next/link'

const moduleLessons = [
  { title: 'Bài 1: Khởi động khớp', meta: '08:24 • Đã hoàn thành', state: 'done' },
  { title: 'Bài 2: Tư thế Trái núi', meta: '12:15 • Đã hoàn thành', state: 'done' },
  { title: 'Bài 4: Tư thế Cây', meta: '15:00 • Đang học', state: 'active' },
  { title: 'Bài 5: Tư thế Chiến binh I', meta: '18:30', state: 'locked' },
] as const

const keyBenefits = [
  'Cải thiện sự thăng bằng',
  'Tăng cường sức mạnh đôi chân',
  'Mở rộng khớp hông',
]

export default function LessonViewerPage() {
  return (
    <div className="mx-auto w-full max-w-[1600px]">
      <header className="sticky top-0 z-30 mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-outline/10 bg-background/90 px-6 py-4 backdrop-blur">
        <div className="flex min-w-0 items-center gap-4">
          <Link href="/learn/curriculum" className="group flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary">arrow_back</span>
            <span className="text-sm font-medium text-on-surface-variant transition-colors group-hover:text-primary">Trở về</span>
          </Link>
          <div className="hidden h-6 w-px bg-outline/30 md:block" />
          <nav className="hidden items-center gap-2 text-sm text-on-surface-variant/70 md:flex">
            <span>Giáo án</span>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span>Module 2</span>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className="font-medium text-primary">Bài 4: Tư thế Cây</span>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <h1 className="hidden font-headline text-4xl italic text-primary md:block">My Trầm Yoga</h1>
          <button className="flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-on-primary shadow-lg shadow-primary/10 transition-all hover:bg-primary-container hover:text-on-primary-container">
            <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
              check_circle
            </span>
            Đánh giá hoàn thành
          </button>
        </div>
      </header>

      <main className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <section className="space-y-8 lg:col-span-8">
          <div className="group relative aspect-video overflow-hidden rounded-[2rem] bg-surface-container-highest shadow-2xl">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkSuZI0H2SPLDQ5NHzVgluHRCyUJObz-XdG3Mtb_0BNiDBr4-DLUFSLDVF_pZEbPovFZ2TfPOtlBPzHiHM2rbKBeHUNzdKVwWnK17gM3_nSU77c7sNvehUmTwVFnH0ZXHf_qPNpNPnItUAoraxJII1nzNpi7BQwsK87OgUI63II_ERPT9lRhcfkfLYtDP-LKoYIJT33QcTr4lZPCEFTS4QdKLSAWJYCActyWNnsI5BCJXR_h0iekMjnr4TLUOOM6LIGt8_lBLJVca7"
              alt="Yoga tree pose lesson"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <button className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 text-primary shadow-xl transition-transform hover:scale-110">
                <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  play_arrow
                </span>
              </button>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/20">
              <div className="relative h-full w-1/3 bg-secondary">
                <div className="absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 border-white bg-secondary shadow-md" />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-headline text-6xl italic tracking-tight text-primary">Tư thế Cây - Cân bằng từ Bên trong</h2>
              <div className="flex gap-2">
                <button className="rounded-full p-3 text-on-surface-variant transition-colors hover:bg-surface-container">
                  <span className="material-symbols-outlined">favorite</span>
                </button>
                <button className="rounded-full p-3 text-on-surface-variant transition-colors hover:bg-surface-container">
                  <span className="material-symbols-outlined">share</span>
                </button>
              </div>
            </div>

            <div className="flex gap-8 border-b border-outline/20">
              <button className="border-b-2 border-secondary pb-4 font-semibold text-secondary">Mô tả</button>
              <button className="pb-4 font-medium text-on-surface-variant/70 transition-colors hover:text-primary">Ghi chú</button>
              <button className="pb-4 font-medium text-on-surface-variant/70 transition-colors hover:text-primary">Tài nguyên</button>
            </div>

            <div className="space-y-4 leading-relaxed text-on-surface-variant">
              <p className="text-lg">
                Tư thế Cây (Vrikshasana) không chỉ là một bài tập về thể chất, mà còn là một bài thực hành về sự tập trung và
                tĩnh lặng trong tâm hồn. Trong bài học này, chúng ta sẽ khám phá cách xây dựng nền tảng vững chãi từ bàn chân và
                vươn cao như một thực thể sống động.
              </p>

              <div className="rounded-2xl border-l-4 border-secondary/30 bg-surface-container-low p-8 font-headline text-4xl italic text-on-secondary-container/80">
                "Hãy để tâm trí bạn tĩnh lặng như mặt hồ, và cơ thể bạn vững chãi như rễ cây cổ thụ."
              </div>

              <div className="grid grid-cols-1 gap-8 pt-4 md:grid-cols-2">
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Lợi ích chính</h4>
                  <ul className="space-y-2">
                    {keyBenefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-tertiary" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Thời lượng thực hành</h4>
                  <p className="font-headline text-5xl italic text-on-surface">15 Phút</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
          <div className="rounded-[2rem] border border-surface-variant/50 bg-surface-container-low p-8 shadow-sm">
            <div className="mb-6">
              <div className="mb-3 flex items-end justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">Đang tham gia</span>
                  <h3 className="mt-1 font-headline text-4xl italic text-primary">Module 2: Tư thế đứng</h3>
                </div>
                <span className="text-sm font-medium text-on-surface-variant">3/5 bài học</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-outline/20">
                <div className="h-full w-3/5 rounded-full bg-primary" />
              </div>
            </div>

            <div className="space-y-2">
              {moduleLessons.map((lesson) => {
                if (lesson.state === 'done') {
                  return (
                    <button
                      key={lesson.title}
                      className="group flex w-full items-center gap-4 rounded-xl p-4 text-left transition-all hover:bg-surface"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                          check_circle
                        </span>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-on-surface-variant/80">{lesson.title}</h4>
                        <span className="text-xs text-on-surface-variant/50">{lesson.meta}</span>
                      </div>
                    </button>
                  )
                }

                if (lesson.state === 'active') {
                  return (
                    <div
                      key={lesson.title}
                      className="flex items-center gap-4 rounded-xl bg-primary p-4 text-on-primary shadow-lg shadow-primary/20 ring-1 ring-primary-container"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                        <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                          play_circle
                        </span>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold">{lesson.title}</h4>
                        <span className="text-xs opacity-80">{lesson.meta}</span>
                      </div>
                    </div>
                  )
                }

                return (
                  <div key={lesson.title} className="flex items-center gap-4 rounded-xl p-4 opacity-60">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-variant text-on-surface-variant/40">
                      <span className="material-symbols-outlined text-xl">lock</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-on-surface-variant">{lesson.title}</h4>
                      <span className="text-xs text-on-surface-variant/50">{lesson.meta}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-[2rem] bg-primary/5 p-6">
            <div className="absolute -bottom-6 -right-6 opacity-10 transition-transform duration-700 group-hover:scale-110">
              <span className="material-symbols-outlined text-8xl">spa</span>
            </div>
            <div className="mb-4 flex items-center gap-3">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcIzLkNzcn-dGogORhsSKFHZ3VJfRk-g0PneIh7kKrRqwm1fyXZDfRbrZPo6UD0ziATf0iB6kSSYNsd8eH-TqnVIOnUPZ-CAvGVqZXNX7n0b3BjjUR5lS7KKtXWMCgHKkZBeiA1icjPYped6XOkYR5zozdfS8xVUVaNIIPT6rl2D_0fU4dkGLMaPw1fvjzcpt6kyY_cKkhIsZSJiaFVBmZy5m6yr-CmHRWODwQZp1FonS0t-qcbW02OVpUSQ2gI4jjH03-2XprKLOl"
                alt="Instructor"
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <h5 className="text-sm font-semibold text-primary">Cô Mai Trầm</h5>
                <span className="text-[10px] uppercase tracking-[0.16em] text-on-surface-variant/60">Giáo viên hướng dẫn</span>
              </div>
            </div>
            <p className="font-accent text-lg italic leading-relaxed text-on-surface-variant">
              "Nếu bạn cảm thấy chao đảo, hãy hạ chân xuống một chút và tập trung vào hơi thở. Cân bằng là một hành trình, không
              phải đích đến."
            </p>
          </div>
        </aside>
      </main>

      <div className="fixed bottom-8 left-8 hidden items-center gap-5 rounded-full border border-outline/20 bg-surface-container-highest/90 px-6 py-4 shadow-2xl backdrop-blur md:flex">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-on-surface-variant/60">Tiến độ khóa học</span>
          <span className="font-headline text-2xl italic text-primary">64% Hoàn tất</span>
        </div>
        <div className="h-1.5 w-32 overflow-hidden rounded-full bg-outline/30">
          <div className="h-full w-2/3 bg-tertiary" />
        </div>
        <div className="h-8 w-px bg-outline/30" />
        <div className="-space-x-2 flex">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-surface bg-primary/20">
            <span className="material-symbols-outlined text-xs text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
              star
            </span>
          </div>
          <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-surface bg-secondary/20">
            <span className="material-symbols-outlined text-xs text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
              eco
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
