'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'

const primaryNav = [
  { href: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { href: '/dashboard/schedule', label: 'Teaching Schedule', icon: 'calendar_month' },
  { href: '/dashboard/analytics', label: 'Analytics', icon: 'analytics' },
  { href: '/dashboard/students', label: 'List', icon: 'group' },
  { href: '/dashboard/bookings', label: 'Bookings', icon: 'event_available' },
  { href: '/dashboard/ytt', label: 'YTT 200h', icon: 'school' },
  { href: '/dashboard/content', label: 'Posts', icon: 'article' },
  { href: '/dashboard/curriculum', label: 'Curriculum', icon: 'menu_book' },
]

const growthNav = [
  { href: '/dashboard/content/videos', label: 'Video', icon: 'videocam' },
  { href: '/dashboard/content', label: 'Social', icon: 'share' },
  { href: '/dashboard/settings', label: 'Email', icon: 'mail' },
]

function NavItem({ href, label, icon, active = false }: { href: string; label: string; icon: string; active?: boolean }) {
  return (
    <Link
      href={href}
      className={[
        'flex items-center gap-3 px-4 py-3 text-sm transition-all',
        active
          ? 'rounded-l-lg border-r-4 border-primary bg-primary/5 font-bold text-primary'
          : 'text-stone-500 hover:bg-primary/5 hover:text-primary',
      ].join(' ')}
    >
      <span className="material-symbols-outlined text-[18px]">{icon}</span>
      <span>{label}</span>
    </Link>
  )
}

export default function TeacherDashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const isYttShell = pathname === '/dashboard/ytt' || pathname.startsWith('/dashboard/ytt/')
  const isYttCohortDetail = /^\/dashboard\/ytt\/cohorts\/[^/]+$/.test(pathname)
  const isYttCertificateBuilder = /^\/dashboard\/ytt\/cohorts\/[^/]+\/certificates$/.test(pathname)

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard'
    if (href === '/dashboard/content') return pathname === '/dashboard/content' || pathname.startsWith('/dashboard/content/')
    if (href === '/dashboard/ytt') return pathname === '/dashboard/ytt' || pathname.startsWith('/dashboard/ytt/')
    if (href === '/dashboard/curriculum') return pathname === '/dashboard/curriculum' || pathname.startsWith('/dashboard/curriculum/')
    if (href === '/dashboard/students') return pathname === '/dashboard/students' || pathname.startsWith('/dashboard/students/')
    if (href === '/dashboard/classes') return pathname === '/dashboard/classes' || pathname.startsWith('/dashboard/classes/')
    return pathname === href
  }

  if (isYttShell) {
    const yttNav = [
      { href: '/dashboard/ytt', label: 'Dashboard', icon: 'dashboard' },
      { href: '/dashboard/ytt/analytics', label: 'Tiến độ của tôi', icon: 'bar_chart' },
      { href: '/dashboard/ytt/cohorts/new', label: 'Cohorts', icon: 'group' },
      { href: '/dashboard/ytt/hours/pending', label: 'Hour Tracking', icon: 'schedule' },
      { href: '/dashboard/ytt/alumni', label: 'Certificates', icon: 'workspace_premium' },
    ]

    if (isYttCertificateBuilder) {
      return (
        <div className="min-h-screen bg-background text-on-surface">
          <header className="fixed top-0 z-50 flex w-full items-center justify-between bg-[#fef9f2]/80 px-8 py-4 text-[#446143] shadow-sm shadow-stone-200/50 backdrop-blur-md">
            <div className="flex items-center gap-4">
              <span className="font-headline text-5xl italic">Sandalwood Spirit</span>
              <div className="hidden h-6 w-px bg-outline-variant/30 md:block" />
              <h1 className="hidden font-headline text-4xl text-on-surface md:block">Tạo chứng chỉ</h1>
            </div>
            <div className="flex items-center gap-6">
              <div className="hidden items-center gap-8 md:flex">
                <Link href="/dashboard/ytt" className="text-sm uppercase tracking-widest text-stone-600 transition-all hover:text-[#446143]">
                  Dashboard
                </Link>
                <Link
                  href={pathname}
                  className="border-b-2 border-[#8d4e2a] text-sm font-medium uppercase tracking-widest text-[#8d4e2a]"
                >
                  Certificates
                </Link>
              </div>
              <div className="flex items-center gap-4">
                <button className="rounded-full p-2 transition-all duration-300 hover:bg-stone-100/50">
                  <span className="material-symbols-outlined">notifications</span>
                </button>
                <img
                  alt="Trainer"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhAAp9WcATif5wkDWE94FsR53IkdCgCQsYaG9Su4Ehb8M5m58oNDKoFAv77Sf639PQBzSuIg_HvH0a5Z-iTZPKj741yOi9V78Uv_1DAg_3DllYJv2sDn1M3IMojaDMCwqeUuKd6F4yeuFTM-cFXqlKB2VilBhVpGU8DFneGLPB_dFcoSBTRE1PN_2axMMGB-PMP4gvd-3CNG3MTglKbWBnkUjqswI6JKszQ6BiT_8rmBdBuMpgwpn5lkiehpmCkKFOOeQOKBULck24"
                  className="h-10 w-10 rounded-full border border-outline-variant/20 object-cover"
                />
              </div>
            </div>
          </header>

          <main className="pt-24">{children}</main>

          <nav className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around bg-[#fef9f2]/90 px-6 pb-8 pt-4 shadow-[0_-4px_20px_rgba(68,97,67,0.06)] backdrop-blur-xl lg:hidden">
            <Link href="/dashboard/ytt" className="flex flex-col items-center justify-center text-stone-400">
              <span className="material-symbols-outlined">bar_chart</span>
              <span className="text-[10px] font-bold uppercase tracking-widest">Progress</span>
            </Link>
            <Link href="/dashboard/ytt/hours/pending" className="flex flex-col items-center justify-center text-stone-400">
              <span className="material-symbols-outlined">edit_note</span>
              <span className="text-[10px] font-bold uppercase tracking-widest">Logs</span>
            </Link>
            <Link href={pathname} className="flex scale-110 flex-col items-center justify-center text-secondary">
              <span className="material-symbols-outlined">card_membership</span>
              <span className="text-[10px] font-bold uppercase tracking-widest">Certificate</span>
            </Link>
          </nav>
        </div>
      )
    }

    return (
      <div className="min-h-screen bg-background text-on-surface lg:flex">
        <aside className="sticky top-0 hidden h-screen w-64 flex-col overflow-y-auto bg-[#fef9f2] py-6 lg:flex">
          <div className="mb-10 px-6">
            <span className="font-headline text-4xl text-primary">Sandalwood Spirit</span>
          </div>

          <div className="mb-8 px-4">
            <div className="flex items-center gap-3 rounded-2xl bg-surface-container px-3 py-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
                <span className="material-symbols-outlined">person</span>
              </div>
              <div>
                <p className="text-sm font-bold text-primary">Yoga Faculty</p>
                <p className="text-xs text-on-surface-variant">Lead Trainer</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 space-y-1">
            {yttNav.map((item) => {
              const active = item.href === '/dashboard/ytt' ? pathname === '/dashboard/ytt' : pathname.startsWith(item.href)
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={[
                    'mx-2 my-1 flex items-center gap-3 rounded-full px-4 py-3 text-sm transition-all duration-300',
                    active
                      ? 'bg-primary text-white'
                      : 'text-stone-500 hover:translate-x-1 hover:bg-stone-100',
                  ].join(' ')}
                >
                  <span className="material-symbols-outlined">{item.icon}</span>
                  <span className="tracking-wide">{item.label}</span>
                </Link>
              )
            })}
          </nav>

          <div className="mt-auto px-4 pb-6 space-y-1">
            <Link
              href="/dashboard/ytt/cohorts/new"
              className="mb-6 flex w-full items-center justify-center rounded-full bg-secondary py-3 font-medium text-on-secondary shadow-sm transition-opacity hover:opacity-90"
            >
              New Cohort
            </Link>
            <Link href="/dashboard/settings" className="flex items-center gap-3 rounded-full px-4 py-3 text-stone-500 hover:bg-stone-100">
              <span className="material-symbols-outlined">settings</span>
              <span className="text-sm tracking-wide">Settings</span>
            </Link>
            <Link href="/dashboard/settings" className="flex items-center gap-3 rounded-full px-4 py-3 text-stone-500 hover:bg-stone-100">
              <span className="material-symbols-outlined">help_outline</span>
              <span className="text-sm tracking-wide">Support</span>
            </Link>
          </div>
        </aside>

        <main className="relative w-full flex-1 pb-24 lg:pb-0">
          <header className="fixed top-0 z-50 flex w-full items-center justify-between bg-[#fef9f2]/80 px-8 py-4 backdrop-blur-md lg:left-64 lg:w-[calc(100%-16rem)]">
            {isYttCohortDetail ? (
              <>
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined cursor-pointer text-primary lg:hidden">menu</span>
                  <h2 className="font-headline text-5xl italic text-stone-800">Học viên - Cohort Tháng 6/2026</h2>
                </div>
                <div className="flex items-center gap-6">
                  <div className="hidden items-center rounded-full bg-surface-container px-4 py-1.5 ring-secondary/30 transition-all focus-within:ring-1 md:flex">
                    <span className="material-symbols-outlined text-sm text-outline">search</span>
                    <input
                      type="text"
                      placeholder="Tìm kiếm học viên..."
                      className="w-48 border-none bg-transparent text-sm outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="material-symbols-outlined rounded-full p-2 text-primary transition-all hover:bg-stone-100/50">
                      notifications
                    </button>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-container text-xs font-bold text-on-primary-container">
                      YS
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="w-10 lg:hidden" />
                <div className="font-headline text-5xl italic tracking-tight text-primary">Sandalwood Spirit</div>
                <div className="flex items-center gap-4">
                  <button className="rounded-full p-2 text-stone-600 transition-all duration-300 hover:bg-stone-100/50">
                    <span className="material-symbols-outlined">notifications</span>
                  </button>
                  <button className="rounded-full p-2 text-stone-600 transition-all duration-300 hover:bg-stone-100/50">
                    <span className="material-symbols-outlined">account_circle</span>
                  </button>
                </div>
              </>
            )}
          </header>

          <div className="pt-24">{children}</div>

          <nav className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around rounded-t-[3rem] bg-[#fef9f2]/90 px-6 pb-8 pt-4 shadow-[0_-4px_20px_rgba(68,97,67,0.06)] backdrop-blur-xl lg:hidden">
            <Link href="/dashboard/ytt/analytics" className="flex scale-110 flex-col items-center justify-center text-secondary">
              <span className="material-symbols-outlined">bar_chart</span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-widest">Progress</span>
            </Link>
            <Link href="/dashboard/ytt/hours/pending" className="flex flex-col items-center justify-center text-stone-400">
              <span className="material-symbols-outlined">edit_note</span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-widest">Logs</span>
            </Link>
            <Link href="/dashboard/ytt/cohorts/new" className="flex flex-col items-center justify-center text-stone-400">
              <span className="material-symbols-outlined">self_improvement</span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-widest">Practicum</span>
            </Link>
            <Link href="/dashboard/ytt/alumni" className="flex flex-col items-center justify-center text-stone-400">
              <span className="material-symbols-outlined">card_membership</span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-widest">Certificate</span>
            </Link>
          </nav>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col overflow-y-auto border-r border-stone-200/70 bg-[#fef9f2] px-4 py-8 lg:flex">
        <div className="mb-10 px-2">
          <h1 className="font-headline text-4xl leading-none text-primary">My Trầm Yoga</h1>
          <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-stone-500">Teacher Dashboard</p>
        </div>

        <nav className="space-y-1">
          {primaryNav.map((item) => (
            <NavItem key={item.href} href={item.href} icon={item.icon} label={item.label} active={isActive(item.href)} />
          ))}
        </nav>

        <div className="px-4 pb-2 pt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400">Growth</div>
        <nav className="space-y-1">
          {growthNav.map((item) => (
            <NavItem key={`${item.href}-${item.label}`} href={item.href} icon={item.icon} label={item.label} active={isActive(item.href)} />
          ))}
        </nav>

        <div className="mt-auto border-t border-stone-200/70 px-2 pt-6">
          <button className="mb-4 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-semibold text-on-primary shadow-lg shadow-primary/20 transition-all hover:bg-primary/90">
            <span className="material-symbols-outlined text-[16px]">add</span>
            Quick Create
          </button>
          <NavItem href="/dashboard/settings" icon="settings" label="Settings" active={isActive('/dashboard/settings')} />
        </div>
      </aside>

      <main className="min-h-screen lg:ml-64">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-stone-200/70 bg-[#fef9f2]/85 px-4 backdrop-blur-md sm:px-6 lg:px-10">
          <div className="hidden w-full max-w-md items-center rounded-full bg-surface-container px-5 py-2 md:flex">
            <span className="material-symbols-outlined mr-2 text-xl text-stone-400">search</span>
            <input
              type="text"
              placeholder="Tìm kiếm học viên, lịch học..."
              className="w-full border-none bg-transparent text-sm outline-none placeholder:text-stone-400"
            />
          </div>

          <div className="ml-auto flex items-center gap-4 sm:gap-5">
            <button className="relative p-2 text-stone-500 transition-colors hover:text-primary">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute right-[9px] top-[8px] h-2 w-2 rounded-full bg-secondary ring-2 ring-[#fef9f2]" />
            </button>
            <div className="hidden h-8 w-px bg-stone-200 sm:block" />
            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-bold text-on-surface">cô My Trầm</p>
                <p className="text-[10px] uppercase tracking-[0.12em] text-stone-500">Lead Instructor</p>
              </div>
              <img
                alt="Teacher Avatar"
                className="h-10 w-10 rounded-full border-2 border-primary/20 object-cover p-0.5"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbsSg3GpECvPV1V9G97cGdOP7lRTB6e_WS7m-c62OVUXxw0o8IFPekoPPGKLgxdBxc8IOQDo-kgTFjysRjyPOX1Xyx4vK1Iz0Ym59pYI8-V1YUoLpBvdTxOce0VOZsipQnC8PBxAqcAt0QCLfCckhFvX2RuSHQFw4ZOmmXOimrGvN_u_Z8fjnrthTLcqFVAapGYwVW0ilKRgseVe92L3T5WpTDogbmvxXZG6FQhjWCBDzf7bFy0UuK9Lm2rRMfFLlo_mHgpAxBesoU"
              />
            </div>
          </div>
        </header>
        {children}
      </main>
    </div>
  )
}
