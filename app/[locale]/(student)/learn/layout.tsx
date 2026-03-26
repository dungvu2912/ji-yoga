'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

const navItems = [
  { href: '/learn', label: 'Trang chủ', icon: 'home' },
  { href: '/learn/curriculum', label: 'Giáo án của tôi', icon: 'menu_book' },
  { href: '/learn/schedule', label: 'Lịch học', icon: 'calendar_month' },
  { href: '/learn/progress', label: 'Tiến độ', icon: 'leaderboard' },
  { href: '/learn/ytt', label: 'Portal', icon: 'school' },
  { href: '/learn/schedule/bookings', label: 'Giờ học', icon: 'schedule' },
  { href: '/learn/ytt/assignments', label: 'Bài tập', icon: 'edit_note' },
  { href: '/learn/billing', label: 'Thanh toán', icon: 'payments' },
  { href: '/learn/profile', label: 'Hồ sơ', icon: 'person' },
]

const mobileItems = [
  { href: '/learn', label: 'Trang chủ', icon: 'home' },
  { href: '/learn/curriculum', label: 'Giáo án', icon: 'menu_book' },
  { href: '/learn/schedule', label: 'Lịch học', icon: 'calendar_month' },
  { href: '/learn/profile', label: 'Hồ sơ', icon: 'person' },
]

function NavLink({ href, label, icon, pathname }: { href: string; label: string; icon: string; pathname: string }) {
  const active = pathname === href

  return (
    <Link
      href={href}
      className={
        active
          ? 'mx-4 my-1 flex items-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-on-primary'
          : 'mx-4 my-1 flex items-center rounded-full px-6 py-3 text-sm font-medium text-primary/80 transition-all hover:bg-surface-container'
      }
    >
      <span className="material-symbols-outlined mr-3 text-[20px]">{icon}</span>
      <span>{label}</span>
    </Link>
  )
}

export default function StudentLearnLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen overflow-x-hidden bg-background text-on-surface">
      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col rounded-r-[3rem] bg-background py-8 md:flex">
        <div className="mb-8 px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-on-secondary">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                spa
              </span>
            </div>
            <span className="font-headline text-4xl italic text-primary">My Trầm Yoga</span>
          </div>
        </div>

        <div className="border-outline/10 px-8 pb-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-surface-container-high text-xl">
              🧘🏻‍♀️
            </div>
            <div>
              <h4 className="text-sm font-medium text-primary">Namaste</h4>
              <p className="text-xs text-primary/60">Học viên Yoga</p>
            </div>
          </div>
        </div>

        <nav className="mt-6 flex-1 space-y-1">
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href} label={item.label} icon={item.icon} pathname={pathname} />
          ))}
        </nav>

        <div className="mt-auto px-8">
          <div className="rounded-full border border-outline/10 bg-surface-container-low p-4 text-center">
            <p className="text-xs font-medium text-primary">Bạn cần trợ giúp?</p>
            <button className="mt-2 text-xs font-bold uppercase tracking-tight text-secondary">Liên hệ hỗ trợ</button>
          </div>
        </div>
      </aside>

      <main className="relative flex min-h-screen w-full flex-1 flex-col">
        <header className="sticky top-0 z-50 flex items-center justify-between bg-background/80 px-6 py-4 backdrop-blur md:px-8">
          <div className="flex items-center gap-2 md:hidden">
            <span className="material-symbols-outlined text-primary">menu</span>
            <span className="font-headline text-3xl italic text-primary">My Trầm Yoga</span>
          </div>

          <h2 className="hidden font-headline text-4xl italic text-primary md:block">Bảng điều khiển</h2>

          <div className="flex items-center gap-4 md:gap-6">
            <div className="hidden items-center rounded-full bg-surface-container px-4 py-2 text-sm text-on-surface-variant sm:flex">
              <span className="material-symbols-outlined mr-2 text-sm">search</span>
              <input
                type="text"
                placeholder="Tìm kiếm bài tập..."
                className="w-48 border-none bg-transparent p-0 text-sm outline-none"
              />
            </div>

            <div className="flex items-center gap-3 text-primary md:gap-4">
              <button className="relative">
                <span className="material-symbols-outlined">local_fire_department</span>
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-white">
                  7
                </span>
              </button>
              <button>
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <button>
                <span className="material-symbols-outlined">account_circle</span>
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-6 pb-24 pt-8 md:px-8 md:pb-12">{children}</div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between border-t border-outline/10 bg-background/90 px-6 py-4 backdrop-blur md:hidden">
        {mobileItems.map((item) => {
          const active = pathname === item.href
          return (
            <Link key={item.href} href={item.href} className={active ? 'text-primary' : 'text-on-surface-variant'}>
              <span className="flex flex-col items-center">
                <span
                  className="material-symbols-outlined"
                  style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  {item.icon}
                </span>
                <span className="mt-1 text-[10px] font-medium">{item.label}</span>
              </span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
