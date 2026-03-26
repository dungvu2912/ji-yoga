'use client'

import { useState } from 'react'
import { Link, usePathname, useRouter } from '@/i18n/routing'
import { cn } from '@/lib/utils'
import { useTranslations, useLocale } from 'next-intl'

export default function PublicNav() {
  const pathname = usePathname()
  const router = useRouter()
  const t = useTranslations('Nav')
  const locale = useLocale()
  const [mobileOpen, setMobileOpen] = useState(false)

  const switchLocale = (nextLocale: 'vi' | 'en') => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('NEXT_LOCALE', nextLocale)
      document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; samesite=lax`
    }
    router.replace(pathname, { locale: nextLocale })
    setMobileOpen(false)
  }

  const navLinks = [
    { href: '/classes', label: t('classes') },
    { href: '/blog', label: t('blog') },
    { href: '/ytt', label: t('ytt') },
    { href: '/about', label: t('about') },
    { href: '/contact', label: t('contact') },
  ]

  return (
    <nav className="fixed top-0 z-50 w-full bg-[#fef9f2]/90 backdrop-blur-md shadow-sm shadow-emerald-900/5">
      <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-6 py-4 md:px-8 md:py-6">
        <div className="flex items-center gap-12">
          <Link
            href="/"
            className="font-serif text-2xl font-bold tracking-tight text-emerald-900"
          >
            My Trầm Yoga
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'font-headline text-lg italic transition-colors duration-300',
                  pathname === item.href
                    ? 'text-secondary border-b border-secondary/40'
                    : 'text-stone-600 hover:text-secondary'
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <button
            type="button"
            onClick={() => switchLocale('vi')}
            className={cn('text-xs font-bold transition-colors', locale === 'vi' ? 'text-secondary underline' : 'text-on-surface-variant hover:text-secondary')}
          >
            VI
          </button>
          <span className="h-3 w-px bg-outline-variant" />
          <button
            type="button"
            onClick={() => switchLocale('en')}
            className={cn('text-xs font-bold transition-colors', locale === 'en' ? 'text-secondary underline' : 'text-on-surface-variant hover:text-secondary')}
          >
            EN
          </button>
          <Link href="/login" className="font-medium text-on-surface hover:text-secondary transition-colors">
            {t('login')}
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-primary px-6 py-2.5 text-on-primary shadow-lg shadow-primary/10 transition-all hover:bg-primary-container font-bold"
          >
            {t('register')}
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 text-primary md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation"
        >
          <span className="material-symbols-outlined">{mobileOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 mt-[72px] bg-[#fef9f2] px-6 pb-6 pt-6 md:hidden">
          <div className="space-y-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-xl px-3 py-2 text-lg font-medium text-primary hover:bg-primary/5"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-4">
            <button type="button" onClick={() => switchLocale('vi')} className={cn('text-sm font-bold', locale === 'vi' ? 'text-secondary underline' : 'text-on-surface-variant')}>
              VI
            </button>
            <button type="button" onClick={() => switchLocale('en')} className={cn('text-sm font-bold', locale === 'en' ? 'text-secondary underline' : 'text-on-surface-variant')}>
              EN
            </button>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Link href="/login" className="rounded-full border border-primary/20 px-4 py-2 text-center text-primary" onClick={() => setMobileOpen(false)}>
              {t('login')}
            </Link>
            <Link href="/register" className="rounded-full bg-primary px-4 py-2 text-center text-on-primary" onClick={() => setMobileOpen(false)}>
              {t('register')}
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
