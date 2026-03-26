import { Link } from '@/i18n/routing'
import Image from 'next/image'
import { Metadata } from 'next'
import { getClassTypes, getPublishedPosts } from '@/lib/db/queries'
import { getTranslations } from 'next-intl/server'
import NewsletterForm from '@/components/public/newsletter-form'

export const revalidate = 3600

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'HomePage' })
  
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    openGraph: {
      title: t('metaTitle'),
      description: t('metaDescription'),
      images: ['/images/og-home.jpg'],
    },
  }
}

const instaImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAStZv-UXW9O_8iLlcKuYSgMK5cdhHTklL7_lXcd7vOp4xFNNSnOtYucrS21zPb5sFEW-aYo97hWKybMLGcjrktoMtDeRdFZahoW_Qmt4CVHc6aDTDs-kE2UKJjwBcPk2OpiGvQow4WD7XZblXzQgfe-uOIWawvnTZ_9cRP7GwsrSEngLRYlO6FfIHmd6n2g4R7oAIm1n50mLHP-QTChgIUc3IxBnHNWm7b8xLPnTocMd5Gup2vALRru7ZFHCyu9N-2iq477IPU8aVx',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCFbltO7eFT9zjOH0RLJowhsxN3wPUm2z8TIBOp4vsnz2rSWlgPaGs0dHTK6KYJZaTLbd-ASCoO57ze2MWOl3wMSiW-LojI79KmpC-853mpd3gLGzUnkgHig_PhCBhcjXFf3T-HGD7RW4TcdtugLSMSj6V6D5vW3WjORn3NxWL6xpdkW0zwv_J6YSC5fKx_WSGPdbm_WPRhSIyjL0uqKc-XSLXyiGpXxWPOBEUU-tWC_mIu2JgR1XxP37Dnf3LF4UtxuX5EG7hU2S2D',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDJcY8ZaOhM7IFBDT_IpWmeInov6-xx52U6smLdv-p5jPQGm6xO_KmgOASEcFzlo1UqCyv4QwBpZ9-6wYBVayBwAt1xUSC5YFeHfG510xXzaZ6ybIDfdKLZzrOjVX6LVofk_CwyWfHqec0NpuRmGD0amkdA7xgCfjoOKqeBgm0GLXoI4C0otIpBCq9uN-A4Cj97gKRP_Ok-kRQ5oLwfetfbGcHlDnVIsOb42PopL5NdOfsaTeDzvioThUvXiN4McN1k5tH-rlxBpYW4',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCXFPjj8H5gH-ZMaf7duY2Na_1O_HygEafpgYPxRqTMI-Xhsvb5q24lEeYOqngjAF7W7FZMQd86B0wIGbrC6G7uYqm_8rW03nJTMV23uoiATpiYnb69YnTPDgwIUVGxSE7EL9iCteLWK34_gN3ATeuV8ZaZPFsAPj4J8x8puY7NJdvihpfRR4Vmle59K6gnMU1ndq0ONZDPWwhF9_bu6EIyz6FkSgFSgaB0lv5hY2c8KR4v2FPqlswlHnQI1Fepynx9aI8Kzh9Iumky',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDqgsOn6v3qRfn-Piw-yKff5m2FiwQQ-aSzfxIJHv9cBTnhklFMqjI7SBHs4hWPdxGZiUj_fpPIzCqGxqrtYUtLTaj_mxn_1jlAC3IbD0qZJXFKRSRg_9_mVWFHHlo7F24yRWzl9UD1tJEwtYKIJp30unFgsf4akSrxmOAp5FKSXVjpmZ9v8eWIkZfMdultgx1jX-ZrS7pvyEc5Nwo6OMV9eBKx2tnPSQCaHNAAdWVo4RmAAjvx2OWumplWvpwaJQonHnvID8jXc-1z',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDImPxbnhaDJ555dINV4vI_t6ayEhhoOQy1kLke_doDlEgIJSFBESyMmMBJv35BgnUJ4Z_ovWIEgVpFobY16GHBwQqnkOsd1AufBb2o5pIs9Oky1G35_48-sOWU_xYW2tNi7IvAm88rXgPfUakGbk5aiF98EdxJWqGb0uZlLqlzIm9izyC9XOLQR2_YbSdlk_Lnv1n_XhyNWmsvCR1IqfsRRDXic7UmnCcRg0cIwN4mDaaWje7JgonK2v1oXkpbjuUJ_t3q970bBlDa',
]

const formatCurrency = (amount: number | null, locale: string) => {
  if (!amount) return locale === 'vi' ? 'Liên hệ' : 'Contact'
  return new Intl.NumberFormat(locale === 'vi' ? 'vi-VN' : 'en-US', { 
    style: 'currency', 
    currency: locale === 'vi' ? 'VND' : 'USD' 
  }).format(amount)
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'HomePage' })
  const classTypes = await getClassTypes()
  const posts = await getPublishedPosts()
  
  // Get featured post and recent posts
  const featuredPost = posts[0]
  const recentPosts = posts.slice(1, 4)

  const isVi = locale === 'vi'
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'My Trầm Yoga',
    url: `https://mytramyoga.vn/${locale}`,
    sameAs: ['https://www.youtube.com', 'https://www.facebook.com', 'https://www.instagram.com'],
  }

  return (
    <main className="bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="min-h-[900px] md:min-h-[900px]">
        <div className="flex min-h-[900px] flex-col md:min-h-[900px] md:flex-row">
          <div className="relative flex w-full items-center bg-gradient-to-br from-primary/10 to-surface-container-low px-6 py-16 md:w-[55%] md:px-20">
            <div className="pointer-events-none absolute inset-0 opacity-5">
              <span className="material-symbols-outlined absolute right-10 top-20 text-8xl">spa</span>
              <span className="material-symbols-outlined absolute bottom-20 left-8 text-8xl">eco</span>
            </div>
            <div className="relative z-10 max-w-2xl">
              <span className="mb-5 block text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                {t('hero.subtitle')}
              </span>
              <h1 className="font-headline text-5xl font-bold leading-[1.08] text-primary md:text-7xl">
                {t('hero.titlePart1')} <span className="italic font-normal">{t('hero.titlePart2')}</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-on-surface-variant md:text-lg">
                {t('hero.description')}
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="/classes"
                  className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-3.5 font-medium text-on-secondary transition hover:scale-[1.02]"
                >
                  {t('hero.ctaSchedule')}
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
                <Link
                  href="/ytt"
                  className="rounded-full bg-surface-container-high px-7 py-3.5 font-medium text-primary transition hover:bg-surface-container-highest"
                >
                  {t('hero.ctaYtt')}
                </Link>
              </div>
            </div>
          </div>
          <div className="relative h-[460px] w-full md:h-auto md:w-[45%]">
            <Image
              alt="Yoga instructor practicing by a window"
              className="h-full w-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3LNidrs4Yb70g4zwOj_pE7XIg0yUflO-8R1MfrepmkmTmHxDZJS_s1yvxvYA1uAgr6ENWV0ttf9T_4dSIwYHTcNyR3nfyvwDPpaTssatPxj04ivnw0k9X9_B-1IEtvyErnyP35Lxp32ADLlyZZ8TwZFc-drTgc2eGUG8_skC8riqhsRmaM39vSVMxbrRy-VdBz_9SgJbZN3rrWNDGjHwfH0qM5YJ1B-2Kaw-A2QVT34b8r6gs74N82GUL731t8aojnXePelUHx_WQ"
              fill
              priority
            />
            <div className="absolute bottom-8 left-8 hidden max-w-xs rounded-xl border border-white/30 bg-white/20 p-5 backdrop-blur-md lg:block">
              <p className="font-quote text-2xl italic text-on-primary">
                &quot;{t('hero.quote')}&quot;
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-y border-white/10 bg-secondary py-5">
        <div className="animate-marquee whitespace-nowrap">
          <span className="mx-8 text-on-secondary">🌿 {t('marquee.restorative')}</span>
          <span className="mx-8 text-on-secondary">🧘 {t('marquee.balance')}</span>
          <span className="mx-8 text-on-secondary">🎓 {t('marquee.ytt')}</span>
          <span className="mx-8 text-on-secondary">⭐ {t('marquee.students')}</span>
          <span className="mx-8 text-on-secondary">🌿 {t('marquee.restorative')}</span>
          <span className="mx-8 text-on-secondary">🧘 {t('marquee.balance')}</span>
          <span className="mx-8 text-on-secondary">🎓 {t('marquee.ytt')}</span>
          <span className="mx-8 text-on-secondary">⭐ {t('marquee.students')}</span>
        </div>
      </section>

      <section className="mx-auto w-full max-w-screen-2xl px-6 py-20 md:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
              {t('classes.subtitle')}
            </span>
            <h2 className="font-headline text-4xl font-bold text-primary md:text-5xl">
              {t('classes.titlePart1')} <span className="italic font-normal">{t('classes.titlePart2')}</span>
            </h2>
          </div>
          <Link href="/classes" className="flex items-center gap-2 font-medium text-primary">
            {t('classes.viewAll')} <span className="material-symbols-outlined text-base">arrow_right_alt</span>
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {classTypes.map((item) => (
            <article key={item.id} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-surface-container-low">
              <div className="relative aspect-[4/5] overflow-hidden">
                {item.image_url && (
                  <Image 
                    alt={isVi ? item.name_vi : (item.name_en || item.name_vi)} 
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105" 
                    src={item.image_url}
                    fill
                  />
                )}
                <span className="absolute left-4 top-4 rounded-full bg-primary/90 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-white">
                  {item.level || t('classes.allLevels')}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-headline text-2xl font-bold text-primary">
                  {isVi ? item.name_vi : (item.name_en || item.name_vi)}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-on-surface-variant line-clamp-3">
                  {isVi ? item.description_vi : (item.description_en || item.description_vi)}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-outline-variant/30 py-4">
                  <span className="text-xs uppercase tracking-[0.15em] text-on-surface-variant">{item.duration_min} {t('classes.minutes')}</span>
                  <span className="font-semibold text-secondary">
                    {formatCurrency(Number(isVi ? item.default_price : (item.default_price_usd || item.default_price)), locale)}
                  </span>
                </div>
                <button type="button" className="rounded-full bg-surface-container-high py-3 text-sm font-medium text-on-surface-variant transition hover:bg-primary hover:text-white">
                  {!item.default_price ? t('classes.consult') : t('classes.register')}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-surface-container-low py-20">
        <div className="mx-auto w-full max-w-screen-xl px-6 md:px-8">
          <div className="mb-10 text-center">
            <h2 className="font-headline text-4xl font-bold text-primary">{t('schedule.title')}</h2>
            <p className="mt-3 text-on-surface-variant">{t('schedule.description')}</p>
          </div>
          <div className="no-scrollbar mb-8 flex justify-center gap-2 overflow-x-auto pb-2">
            {[
              isVi ? 'Thứ Hai' : 'Monday', 
              isVi ? 'Thứ Ba' : 'Tuesday', 
              isVi ? 'Thứ Tư' : 'Wednesday', 
              isVi ? 'Thứ Năm' : 'Thursday', 
              isVi ? 'Thứ Sáu' : 'Friday', 
              isVi ? 'Thứ Bảy' : 'Saturday'
            ].map((d, idx) => (
              <button
                key={d}
                className={`whitespace-nowrap rounded-full px-5 py-2 text-sm ${idx === 0 ? 'bg-secondary text-white' : 'bg-white text-on-surface-variant'}`}
                type="button"
              >
                {d}
              </button>
            ))}
          </div>
          <div className="space-y-3">
            {[
              { 
                time: '06:00', 
                name: isVi ? 'Chào Mặt Trời & Phục Hồi' : 'Sun Salutation & Restorative', 
                type: isVi ? 'Tại Studio' : 'At Studio', 
                seats: '8/12', 
                fill: '66%' 
              },
              { 
                time: '17:30', 
                name: isVi ? 'Hatha Yoga Cơ Bản' : 'Basic Hatha Yoga', 
                type: isVi ? 'Trực tuyến' : 'Online', 
                seats: '10/20', 
                fill: '50%' 
              },
            ].map((s) => (
              <div key={s.time} className="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-white p-5">
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-xl text-primary">{s.time}</p>
                  <p className="mt-1 font-medium text-on-surface">{s.name}</p>
                  <p className="text-sm text-on-surface-variant">{s.type}</p>
                </div>
                <div className="w-full max-w-[220px]">
                  <div className="mb-1 flex justify-between text-[10px] uppercase tracking-[0.14em] text-on-surface-variant">
                    <span>{t('schedule.booked')}</span>
                    <span>{s.seats}</span>
                  </div>
                  <div className="h-1 rounded-full bg-surface-container">
                    <div className="h-full rounded-full bg-tertiary" style={{ width: s.fill }} />
                  </div>
                </div>
                <button type="button" className="flex items-center gap-1 font-semibold text-secondary">
                  {t('schedule.bookNow')} <span className="material-symbols-outlined text-base">chevron_right</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-primary px-6 py-24 text-on-primary md:px-8">
        <div className="absolute right-0 top-0 hidden h-full w-1/3 -translate-x-1/2 skew-x-[-18deg] bg-white/5 md:block" />
        <div className="mx-auto flex w-full max-w-screen-2xl flex-col gap-16 lg:flex-row">
          <div className="w-full lg:w-1/2">
            <span className="mb-4 block text-xs uppercase tracking-[0.2em] text-tertiary-fixed">{t('ytt.subtitle')}</span>
            <h2 className="font-headline text-5xl font-bold">
              {t('ytt.titlePart1')} <span className="italic font-normal">{t('ytt.titlePart2')}</span>
            </h2>
            <p className="mt-6 max-w-xl text-primary-fixed/80">
              {t('ytt.description')}
            </p>
            <ul className="mt-8 space-y-4">
              <li className="flex gap-3">
                <span className="material-symbols-outlined text-tertiary-fixed">done</span>
                <span>{t('ytt.benefit1')}</span>
              </li>
              <li className="flex gap-3">
                <span className="material-symbols-outlined text-tertiary-fixed">done</span>
                <span>{t('ytt.benefit2')}</span>
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/ytt" className="rounded-full bg-secondary px-7 py-3.5 font-medium text-white">{t('ytt.ctaBrochure')}</Link>
              <button type="button" className="rounded-full border border-white/30 px-7 py-3.5 font-medium">{t('ytt.ctaMentor')}</button>
            </div>
          </div>
          <div className="grid w-full gap-3 sm:grid-cols-2 lg:w-1/2">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg">
              <p className="text-xs uppercase tracking-[0.2em] opacity-70">{t('ytt.start')}</p>
              <p className="mt-2 text-2xl font-semibold">{isVi ? 'Tháng 05/2024' : 'May 2024'}</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg">
              <p className="text-xs uppercase tracking-[0.2em] opacity-70">{t('ytt.fee')}</p>
              <p className="mt-2 text-2xl font-semibold">{isVi ? '25.000.000đ' : '$1,000'}</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg">
              <p className="text-xs uppercase tracking-[0.2em] opacity-70">{t('ytt.limit')}</p>
              <p className="mt-2 text-2xl font-semibold">12 {t('ytt.students')}</p>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/20">
              <Image
                alt="YTT Graduation"
                className="h-full w-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgPmoYZ2Iaq5SrQnRrhYLZEZXGBZoKFguk4SMD_YmJeL8kQXSK3AGii1D6a7eN0DVWpovOjufT1SgYiZtruHcO293q9U1igKOA2CrtK0PiMavnVESx3rnaNMLT7eBDb22Ufz_LqcAvzRBfo4Esbcma2GsjDiaZCVXV4217LnjW1r6zmvrqAZ0KrFcdNiVILNNTS6QjALbmDoE9XOmRGZDeTA7Ms7e3y5et2BK2rdx_i7SCBOnmcDnd3Pt1EpHlWpEJUsxm7UPD9-UO"
                fill
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-screen-xl flex-col gap-14 px-6 pb-28 pt-24 md:flex-row md:px-8">
        <div className="relative w-full md:w-1/2">
          <div className="aspect-square overflow-hidden rounded-full border-8 border-surface-container relative">
            <Image
              alt={t('about.name')}
              className="h-full w-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkHWaNQQmXu6FyqGq8zGAVnStK37svooh9kaJZHAdfNeLXJwPv5TTT5OoHeSWFftkNVKtfDakjTX8ng6Xu2DbwGyQdeRKGkDJEYhyuJzNLJLyfKkcbMmxdSLeilnwIisP83o49gVwvcvVlr84gFAnq0aDvkQB13-qdRYKDgUfm11psxc3Ohdb-4iiFzQvTK99ovQzb8G-3loh6L3WvsrGWAaFzmm2F034_EYAsukQnaGBVvPdx1YGBoFhJcs8tbXnnH3fDWHUAneBG"
              fill
            />
          </div>
          <div className="mt-4 max-w-[240px] rounded-2xl bg-secondary p-5 text-white md:absolute md:-bottom-5 md:-right-4 md:mt-0">
            <p className="font-quote text-lg italic">&quot;{t('about.quote')}&quot;</p>
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <span className="mb-4 block text-xs uppercase tracking-[0.2em] text-secondary">{t('about.subtitle')}</span>
          <h2 className="font-headline text-5xl font-bold text-primary">{t('about.name')}</h2>
          <p className="mt-5 text-on-surface-variant">
            {t('about.description')}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {(t.raw('about.tags') as string[]).map((tag) => (
              <span key={tag} className="rounded-full border border-outline-variant/30 bg-surface-container px-4 py-2 text-sm">
                {tag}
              </span>
            ))}
          </div>
          <Link href="/about" className="mt-8 inline-flex items-center gap-3 font-semibold text-primary">
            {t('about.readMore')}
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </section>

      <section className="bg-surface-container-low px-6 py-20 md:px-8">
        <div className="mx-auto w-full max-w-screen-2xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="mb-3 block text-xs uppercase tracking-[0.2em] text-secondary">{t('blog.subtitle')}</span>
              <h2 className="font-headline text-4xl font-bold text-primary">
                {t('blog.titlePart1')} <span className="italic font-normal">{t('blog.titlePart2')}</span>
              </h2>
            </div>
            <Link href="/blog" className="rounded-full border border-outline-variant px-6 py-3 text-sm font-medium">
              {t('blog.viewAll')}
            </Link>
          </div>
          <div className="grid gap-8 lg:grid-cols-12">
            {featuredPost && (
              <article className="lg:col-span-8">
                <Link href={`/blog/${featuredPost.slug}`}>
                  <div className="aspect-[16/9] overflow-hidden rounded-3xl relative">
                    {featuredPost.cover_image_url && (
                      <Image
                        alt={isVi ? featuredPost.title_vi : (featuredPost.title_en || featuredPost.title_vi)}
                        className="h-full w-full object-cover"
                        src={featuredPost.cover_image_url}
                        fill
                      />
                    )}
                  </div>
                  <h3 className="font-headline mt-5 text-3xl font-bold text-primary hover:text-secondary transition">
                    {isVi ? featuredPost.title_vi : (featuredPost.title_en || featuredPost.title_vi)}
                  </h3>
                </Link>
                <p className="mt-3 text-on-surface-variant">
                  {isVi ? featuredPost.excerpt_vi : (featuredPost.excerpt_en || featuredPost.excerpt_vi)}
                </p>
              </article>
            )}
            <div className="space-y-7 lg:col-span-4">
              {recentPosts.map((post) => (
                <article key={post.id} className="flex gap-4">
                  <div className="h-20 w-20 relative flex-shrink-0 overflow-hidden rounded-xl">
                    {post.cover_image_url && (
                      <Image
                        alt={isVi ? post.title_vi : (post.title_en || post.title_vi)}
                        className="h-full w-full object-cover"
                        src={post.cover_image_url}
                        fill
                      />
                    )}
                  </div>
                  <div>
                    <Link href={`/blog/${post.slug}`}>
                      <h4 className="font-headline text-xl font-bold text-primary hover:text-secondary transition line-clamp-2">
                        {isVi ? post.title_vi : (post.title_en || post.title_vi)}
                      </h4>
                    </Link>
                    <p className="mt-1 text-xs text-on-surface-variant">
                      {post.published_at ? new Date(post.published_at).toLocaleDateString(isVi ? 'vi-VN' : 'en-US', { month: 'long', year: 'numeric' }) : t('blog.comingSoon')}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24 md:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <span className="material-symbols-outlined mb-5 text-5xl text-secondary">format_quote</span>
          <p className="font-headline text-3xl italic leading-relaxed text-primary">
            &quot;{t('testimonial.quote')}&quot;
          </p>
          <div className="mt-10 flex flex-col items-center">
            <img
              alt="Student"
              className="h-16 w-16 rounded-full object-cover ring-4 ring-surface-container"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPosoDmT9-0JDir7kelvLMx_5xrGxarP2Hc7hrJw1aaMbLIHftnScWF2vsFIzwpqonLWvE8PyQmuZI94_ZyPHpDcboIsuBHjbRbO-gpytTaSOyV6gfnpgz_oIITsr2yHTIoz3BjgUFVFcqw22WZkGqHnIAuXnok8v3Jv7tnc1uAi7QcTIh0UU31q5-a5RiHwNKy41xqdEfKSHnKd4QVcJ2EGKouTdodKsTnftcc4TMosbel5_M_BQnl8i3gKwPPwxlIbgiksHIYruQ"
            />
            <p className="mt-4 font-semibold">{t('testimonial.author')}</p>
            <p className="text-xs uppercase tracking-[0.16em] text-on-surface-variant">{t('testimonial.role')}</p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-1 md:grid-cols-3 lg:grid-cols-6">
        {instaImages.map((src, i) => (
          <div key={src} className="group relative aspect-square overflow-hidden">
            <Image 
              alt={`Instagram ${i + 1}`} 
              className="h-full w-full object-cover transition duration-500 group-hover:scale-110" 
              src={src} 
              fill
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition group-hover:opacity-100">
              <span className="material-symbols-outlined text-3xl text-white">favorite</span>
            </div>
          </div>
        ))}
      </section>

      <section className="relative bg-surface-container px-6 py-20 md:px-8">
        <div className="mx-auto max-w-screen-md text-center">
          <h2 className="font-headline text-4xl font-bold text-primary">{t('newsletter.title')}</h2>
          <p className="mt-4 text-on-surface-variant">
            {t('newsletter.description')}
          </p>
          <NewsletterForm locale={locale} />
        </div>
      </section>
    </main>
  )
}
