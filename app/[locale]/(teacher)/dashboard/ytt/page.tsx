import Link from 'next/link'

const quickStats = [
  { label: 'Bài nộp mới', value: '12 Chờ chấm', icon: 'edit_note' },
  { label: 'Giờ thực hành', value: '45 Cần duyệt', icon: 'schedule' },
]

const cohorts = [
  {
    status: 'Sắp Khai Giảng',
    title: 'Khóa Xuân 2024',
    desc: 'Dự kiến bắt đầu: 15/03/2024',
    footer: '0/15 Đã đăng ký',
    icon: 'arrow_forward',
    statusTone: 'text-secondary',
  },
  {
    status: 'Đã Hoàn Thành',
    title: 'Khóa Hè 2023',
    desc: 'Đã cấp 14 chứng chỉ',
    footer: '',
    icon: 'visibility',
    statusTone: 'text-primary',
  },
]

const studentAvatars = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAOqMsD72-wVSMY8OWqgBT_VZyLbL9kzvv3k_9jo98iSEXAYNNBTz8zgzUJ0FzpHSiTKGRLI3PeM_iKuYtcfatNK8YJhReq40hOWV4OlU79LfT_t05cQXVG-OwN5d41dLbcAFEaET0mobKaDrxduBn4umP6ZPpKlFeb62rp4AvXjcM6u5bD5DJozLG9Hq5ZB-mN5O1zZ_IonRwvQsdBkxrwsfxgdwYGzRq4OVvmGvctxLYrBWdQRF_iPb7zekij7yOuHU9hJ6ECJAhy',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDfeQUC1raE37Qw0JZdgUO3-7SPZNzJjM15FE_PI2gk1-4NLu2dwBr4X6Jq2PiMWdyxapRKaRnn2674vEA2_V-H-SdFyx5z037Q9DCNDxoklcLYoUB7HMwgYHGG4y_B3pd7_6TdHq4HJDGjrdhlvQ0-M36q1kduJJnxgVC5xSl6tHZ3kcn9_T-5ExCovH_sVW1s6ObyjVDY66oHXbfQWSrrQnWSoT4fFM8BVXuojKalRBXXwhts2nRYW5Zc9wuXLTr8MCRGXw_mJ6x0',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD76KngBHmW05FMsHizDGJgBBRVmO5uJMT9Vc5o1wJ3bHexLcvfC7j_Eyi-wE_qrHjqND0uU3e2QhMxNQDE15nUp6vkrCY3RjF2qTtOLsWZgIDDFTTICrlK9n9fAEieRuUUvfDqZVLUs-JIi42olWopUj2mnFljSFKYnJjpC08CdNXw5GqXVrSX1HodR5WetTCMZ6QRbNQTqp3NCkolX1k7tddeF-adNZKE71x1069oWAjehr0g3S6qXAc0hGLwvNH29G0z7iRwDhAh',
]

export default function TeacherYttDashboardPage() {
  return (
    <div className="relative mx-auto mb-12 max-w-7xl space-y-12 px-6 pb-24 pt-8 md:px-10 lg:px-14">
      <section className="space-y-4">
        <h1 className="font-headline text-5xl leading-tight text-on-surface md:text-6xl">YTT 200h - Đào tạo Giáo viên</h1>
        <p className="font-accent text-3xl italic text-primary">
          "Hành trình chuyển hóa từ người tập luyện trở thành người truyền cảm hứng."
        </p>
      </section>

      <section className="group relative overflow-hidden rounded-[2.6rem] bg-primary-container p-8 text-on-primary-container md:p-10 lg:p-12">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-overlay transition-transform duration-700 group-hover:scale-105"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAOGZA4XRo0BkwfCWDzm-tXNEMfcw0pe0xm5yoMEH4Zmz-KIAOYUXZCqf-OTMp6AsPwO5evc90MK_Yp0GuDyw43Zef_2o2H9MjBUtHfgQ_CIDMrEpQsU0D5IbKQQHvRgwb0XKopkUETGTwIKPI2g5UBHQZQm_4_C0EolThx58fQLDJKJs4JZwOnINpV-EiCq3BcqSiszkHiLDejJ4JUecwvLkcHyPqBMId4IyHekjMROcHbn9uYhkzcWQqFIr_ELYdMJYf58CmNzCKf')",
          }}
        />

        <div className="relative z-10 flex flex-col items-end justify-between gap-12 md:flex-row">
          <div className="flex-1 space-y-6">
            <div className="inline-flex rounded-full bg-tertiary-fixed px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-on-tertiary-fixed">
              Đang Diễn Ra
            </div>
            <h2 className="font-headline text-5xl md:text-6xl">Khóa Mùa Thu 2023 - Nhóm A</h2>

            <div className="space-y-3">
              <div className="flex justify-between text-sm font-medium">
                <span>Tiến độ chương trình</span>
                <span>Tuần 8 / 24</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/20">
                <div className="h-full w-1/3 rounded-full bg-tertiary-fixed-dim" />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <div className="flex -space-x-3">
                {studentAvatars.map((avatar) => (
                  <img
                    key={avatar}
                    src={avatar}
                    alt="Yoga student"
                    className="h-10 w-10 rounded-full border-2 border-primary-container object-cover"
                  />
                ))}
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary-container bg-surface-container text-[10px] font-bold text-primary">
                  +5
                </div>
              </div>
              <span className="text-lg font-medium">8/12 Học viên đăng ký</span>
            </div>
          </div>

          <div className="w-full space-y-4 md:w-72">
            {quickStats.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-[2rem] border border-white/20 bg-white/10 p-5 backdrop-blur-xl transition-all hover:bg-white/15"
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-white/70">{item.label}</p>
                  <p className="text-3xl font-bold text-white">{item.value}</p>
                </div>
                <span className="material-symbols-outlined text-3xl opacity-50">{item.icon}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h3 className="font-headline text-5xl italic">Danh sách các khóa đào tạo</h3>
          <div className="flex gap-2">
            <button className="rounded-full bg-primary px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white">Tất cả</button>
            <button className="rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-on-surface-variant transition-colors hover:bg-surface-container">
              Đã hoàn thành
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          <button className="group aspect-[4/3] rounded-[2rem] border-2 border-dashed border-outline-variant transition-colors hover:border-primary hover:bg-surface-container-low">
            <span className="flex h-full flex-col items-center justify-center gap-4">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-container text-outline transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                <span className="material-symbols-outlined text-4xl">add</span>
              </span>
              <span className="text-sm font-bold uppercase tracking-[0.16em] text-on-surface-variant transition-colors group-hover:text-primary">
                Tạo Khóa Mới
              </span>
            </span>
          </button>

          {cohorts.map((cohort) => (
            <article
              key={cohort.title}
              className="group flex aspect-[4/3] flex-col justify-between rounded-[2rem] bg-surface-container-low p-8 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="space-y-2">
                <span className={`text-[10px] font-bold uppercase tracking-[0.18em] ${cohort.statusTone}`}>{cohort.status}</span>
                <h4 className="font-headline text-5xl">{cohort.title}</h4>
                <p className="text-sm text-on-surface-variant">{cohort.desc}</p>
              </div>

              <div className="flex items-center justify-between">
                {cohort.footer ? (
                  <p className="text-3xl font-bold">{cohort.footer}</p>
                ) : (
                  <div className="flex -space-x-2">
                    <div className="h-8 w-8 rounded-full border-2 border-surface-container-low bg-surface-container" />
                    <div className="h-8 w-8 rounded-full border-2 border-surface-container-low bg-surface-container" />
                    <div className="h-8 w-8 rounded-full border-2 border-surface-container-low bg-surface-container" />
                  </div>
                )}
                <span className="material-symbols-outlined text-primary-container transition-transform group-hover:translate-x-1">
                  {cohort.icon}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Link
        href="/dashboard/ytt/cohorts/new"
        className="fixed bottom-10 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-xl shadow-primary/20 transition-transform active:scale-95 lg:bottom-12"
      >
        <span className="material-symbols-outlined">add</span>
      </Link>
    </div>
  )
}
