const templates = [
  { name: 'The Sage', tone: 'bg-[#fdfaf5] border-tertiary-fixed/30 text-tertiary', active: true },
  { name: 'Moss Green', tone: 'bg-[#f2f4f2] border-primary/20 text-primary', active: false },
  { name: 'Noir Ritual', tone: 'bg-stone-800 border-stone-700 text-stone-300', active: false },
]

export default function CohortCertificateBuilderPage() {
  return (
    <main className="flex min-h-screen flex-col overflow-hidden lg:flex-row">
      <section className="h-[calc(100vh-6rem)] w-full overflow-y-auto bg-surface-container-low p-8 lg:w-1/3">
        <div className="mx-auto max-w-md space-y-8">
          <div>
            <h2 className="mb-2 font-headline text-6xl text-primary">Thông số thiết kế</h2>
            <p className="font-accent text-3xl italic text-on-surface-variant">
              Hoàn thiện chi tiết để tôn vinh hành trình của học viên.
            </p>
          </div>

          <div className="space-y-4">
            <label className="block text-xs font-bold uppercase tracking-[0.16em] text-on-surface-variant">Chọn mẫu chứng chỉ</label>
            <div className="grid grid-cols-3 gap-3">
              {templates.map((template) => (
                <button
                  key={template.name}
                  className={`aspect-[4/3] rounded-lg bg-surface p-1 ${
                    template.active ? 'border-2 border-secondary shadow-sm' : 'border border-outline-variant opacity-60 hover:opacity-100'
                  }`}
                >
                  <div className={`flex h-full w-full items-center justify-center rounded-md border ${template.tone}`}>
                    <span className="font-headline text-[8px] italic">{template.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-xs font-bold uppercase tracking-[0.16em] text-on-surface-variant">Học viên / Student</label>
            <div className="relative">
              <select className="w-full appearance-none rounded-t-lg border-none border-b-2 border-outline-variant bg-surface px-4 py-4 text-on-surface focus:border-secondary focus:ring-0">
                <option>Lê Minh Anh</option>
                <option>Trần Thị Thu Thảo</option>
                <option>Nguyen Van Binh</option>
              </select>
              <span className="material-symbols-outlined absolute right-4 top-4 text-outline">unfold_more</span>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-[0.16em] text-on-surface-variant">Tên chương trình / Program</label>
              <input
                type="text"
                defaultValue="Hatha Yoga Teacher Training 200h"
                className="w-full rounded-t-lg border-none border-b-2 border-outline-variant bg-surface px-4 py-3 focus:border-secondary focus:ring-0"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-[0.16em] text-on-surface-variant">Ngày cấp / Date</label>
                <input
                  type="date"
                  defaultValue="2024-05-24"
                  className="w-full rounded-t-lg border-none border-b-2 border-outline-variant bg-surface px-4 py-3 focus:border-secondary focus:ring-0"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-[0.16em] text-on-surface-variant">Vị trí / Location</label>
                <input
                  type="text"
                  defaultValue="Hanoi, Vietnam"
                  className="w-full rounded-t-lg border-none border-b-2 border-outline-variant bg-surface px-4 py-3 focus:border-secondary focus:ring-0"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-xs font-bold uppercase tracking-[0.16em] text-on-surface-variant">Chữ ký / Signature</label>
            <button className="group flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-outline-variant bg-surface/50 p-6 transition-colors hover:bg-surface-container-high">
              <span className="material-symbols-outlined mb-2 text-4xl text-outline transition-colors group-hover:text-primary">signature</span>
              <p className="text-xs text-on-surface-variant">Tải lên file PNG trong suốt</p>
            </button>
          </div>

          <div className="flex flex-col gap-4 pt-8">
            <button className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-4 text-sm font-bold uppercase tracking-widest text-on-primary transition-all hover:opacity-90">
              <span className="material-symbols-outlined">verified</span>
              Xuất chứng chỉ (PDF)
            </button>
            <button className="w-full rounded-full bg-surface-container-high py-4 text-sm font-bold uppercase tracking-widest text-primary transition-all hover:bg-surface-container-highest">
              Lưu bản nháp
            </button>
          </div>
        </div>
      </section>

      <section className="flex w-full items-center justify-center overflow-y-auto bg-surface p-4 lg:w-2/3 lg:p-12">
        <div className="relative aspect-[1.414/1] w-full max-w-[842px] rounded-sm border-[16px] border-[#f8f3ec] bg-[#fef9f2] p-12 shadow-2xl shadow-stone-400/20">
          <div className="pointer-events-none absolute left-0 top-0 h-48 w-48 opacity-20">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOp90k1XnrR23i47Agj2ROkEM9VoNCD2v2yKA04H7nNBZB1qN0uRAUxMX_OJPgioUPis66KEzxsyEjlXBNYtUNzzb4nRIXotfLn5vLvzhrAzwABkb79OCqjmJOXmWyGOYMEF95sGjPwrrrs0wgY8NUzyZQTTuL5eYrsThd5bpDxRu4rLYXVe1rOqOx98aAovbkyP7LUy5VrtWu6ZyN4SclHgOrn3rcm674M37oFtKg4y05KqXkukyIaXFsNaV9W96KbB0rAfCsLhcp"
              alt="Leaf motif"
              className="h-full w-full -scale-x-100 rotate-180 object-contain"
            />
          </div>
          <div className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 opacity-20">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC64I_uXg3oxRqHfKxKdLhx1SLOXRhWbbRZz1AdXKxOm5IwCdixowV2v9esffx6SLnsidNl-k80Ee3MQed8wjpXaF_gskdjBFchOGM2fq6CoR6GCq8HomwZjkzUqZ5gI7bCiqBLSI3OkDrwzxCV09eDjEPcNGXzAT-fV4F7qoCTdQnhYRgZh1F7l3BD6iov5w8Ch3HcX3EdXrtnhZk1UocBV4jKkdjtoPIIGb1KnCE9Hk5CqYT8Sc-kpE1QAHU7TyPx5AQ_ES_R_wt9"
              alt="Leaf motif"
              className="h-full w-full object-contain"
            />
          </div>

          <div className="relative z-10 flex h-full flex-col items-center justify-between">
            <div className="space-y-4 text-center">
              <div className="mb-2 flex items-center justify-center gap-4">
                <div className="h-px w-12 bg-tertiary-container/30" />
                <span className="font-headline text-5xl italic tracking-widest text-tertiary-container">Sandalwood Spirit</span>
                <div className="h-px w-12 bg-tertiary-container/30" />
              </div>
              <h3 className="font-headline text-7xl font-bold tracking-tight text-stone-800 lg:text-8xl">Chứng Nhận Hoàn Thành</h3>
              <p className="font-accent text-5xl italic text-secondary-container">Certificate of Completion</p>
            </div>

            <div className="space-y-8 px-12 text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-on-surface-variant/80">Trân trọng trao tặng cho / Proudly presented to</p>
              <div className="space-y-1">
                <h4 className="font-headline text-7xl text-primary lg:text-8xl">Lê Minh Anh</h4>
                <div className="mx-auto h-px w-full max-w-lg bg-gradient-to-r from-transparent via-tertiary-fixed-dim to-transparent" />
              </div>

              <div className="mx-auto max-w-xl space-y-4">
                <p className="font-accent text-4xl italic leading-relaxed text-stone-700">
                  Đã hoàn thành xuất sắc chương trình đào tạo chuyên sâu về triết lý và thực hành Yoga, đáp ứng đầy đủ các tiêu chuẩn
                  khắt khe nhất của học viện.
                </p>
                <p className="text-xs uppercase tracking-widest leading-loose text-on-surface-variant">
                  Has successfully completed the intensive training program in Yoga philosophy and practice, meeting the highest
                  standards of the academy.
                </p>
              </div>
            </div>

            <div className="z-10 flex w-full items-end justify-between px-12">
              <div className="space-y-1 text-left">
                <p className="font-headline text-4xl font-bold text-stone-800">Hanoi, Vietnam</p>
                <p className="text-xs uppercase tracking-widest text-on-surface-variant">24 / 05 / 2024</p>
              </div>

              <div className="relative flex flex-col items-center">
                <div className="absolute -top-16 h-32 w-32 opacity-80 mix-blend-multiply">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBucfc7KHmKPtzdRy158-LtEt9a667qEj1TRmIAq0t06LXuC8idGbx9NCbMapJr5f4c7XuLS6T_sPZTpLfido5AHIfHkm1WuWIDlUfwlxpNKrYh9QNWpp8Oukvc6AcbSSw6V8VM8nFwcUjYzJcqWbK15f7YRwbM6mk-i8M0-i8303P0NkSJnyHtt-nQm7hPsJO8LDosMcB_c6EKrChFxbl5Qwm8n6odGhWCx0k9bk428e9eUneIwzUgwP9RV9d40F02tw8eH_xCzXp-"
                    alt="Signature"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="mb-2 h-px w-48 bg-stone-800" />
                <p className="font-headline text-4xl font-bold text-stone-800">Maya Nguyen</p>
                <p className="text-[10px] uppercase tracking-widest italic text-on-surface-variant">Lead Trainer & Founder</p>
              </div>
            </div>

            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-20">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-tertiary p-2">
                <div className="flex h-full w-full items-center justify-center rounded-full border border-tertiary">
                  <span className="material-symbols-outlined text-4xl text-tertiary">self_improvement</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
