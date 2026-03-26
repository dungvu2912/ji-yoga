import { Link } from '@/i18n/routing'
import { getLocale, getTranslations } from 'next-intl/server'
import NewsletterForm from '@/components/public/newsletter-form'

export default async function PublicFooter() {
  const t = await getTranslations('Footer')
  const navT = await getTranslations('Nav')
  const locale = await getLocale()

  return (
    <footer className="w-full bg-surface-container-low pt-20 pb-10">
      <div className="max-w-screen-xl mx-auto px-8 border-t border-outline-variant/30">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20 pt-16">
          <div>
            <Link href="/" className="font-headline text-3xl text-primary block mb-6 font-bold italic">
              My Trầm Yoga
            </Link>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-8">
              {t('description')}
            </p>
            <div className="flex gap-3 text-sm">
              <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-secondary">YouTube</a>
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-secondary">Facebook</a>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-secondary">Instagram</a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-on-surface mb-6">{t('linksTitle')}</h4>
            <ul className="space-y-4 text-sm">
              <li><Link className="text-stone-500 hover:text-secondary transition-colors" href="/classes">{navT('classes')}</Link></li>
              <li><Link className="text-stone-500 hover:text-secondary transition-colors" href="/ytt">{navT('ytt')}</Link></li>
              <li><Link className="text-stone-500 hover:text-secondary transition-colors" href="/about">{navT('about')}</Link></li>
              <li><Link className="text-stone-500 hover:text-secondary transition-colors" href="/blog">{navT('blog')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-on-surface mb-6">{t('contactTitle')}</h4>
            <ul className="space-y-4 text-sm text-stone-500">
              <li>{t('address')}</li>
              <li>+84 90 123 4567</li>
              <li>namaste@mytramyoga.vn</li>
              <li><Link className="hover:text-secondary" href="/contact">{t('contact')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-on-surface mb-4">{t('newsletter')}</h4>
            <NewsletterForm locale={locale} compact />
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-outline-variant/30 text-[12px] tracking-wide text-stone-500">
          <p>© {new Date().getFullYear()} My Trầm Yoga. {t('tagline')}</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link className="hover:text-secondary" href="/privacy">{t('privacy')}</Link>
            <Link className="hover:text-secondary" href="/terms">{t('terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
