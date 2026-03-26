import { Link } from '@/i18n/routing'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Lock,
  PlayCircle,
} from 'lucide-react'
import { getPublishedPosts } from '@/lib/db/queries'
import { getTranslations } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import NewsletterForm from '@/components/public/newsletter-form'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Blog' });

  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  }
}

export default async function BlogPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ tag?: string; page?: string }>;
}) {
  const { locale } = await params;
  const { tag, page } = await searchParams;
  
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const posts = await getPublishedPosts();
  const t = await getTranslations({ locale, namespace: 'Blog' });

  const categories = [
    { key: 'all', label: t('categories.all') },
    { key: 'restorative', label: t('categories.restorative') },
    { key: 'balance', label: t('categories.balance') },
    { key: 'breath', label: t('categories.breath') },
    { key: 'ytt', label: t('categories.ytt') },
    { key: 'nutrition', label: t('categories.nutrition') },
    { key: 'lifestyle', label: t('categories.lifestyle') },
  ]

  const selectedTag = (tag || 'all').toLowerCase()
  const filteredPosts = selectedTag === 'all'
    ? posts
    : posts.filter((post) => {
      const hay = `${post.title_vi} ${post.title_en || ''} ${post.excerpt_vi || ''} ${post.excerpt_en || ''}`.toLowerCase()
      return hay.includes(selectedTag)
    })
  const pageNum = Math.max(1, Number(page || 1))
  const pageSize = 8
  const start = (pageNum - 1) * pageSize
  const pagePosts = filteredPosts.slice(start, start + pageSize)
  const featuredPost = pagePosts.length > 0 ? pagePosts[0] : null;
  const remainingPosts = pagePosts.length > 1 ? pagePosts.slice(1) : [];
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / pageSize))

  return (
    <main className="bg-surface min-h-screen pb-24">
      <div className="container-custom">
        {/* Header */}
        <section className="py-16 md:py-24 border-b border-primary/5 mb-16">
          <span className="text-secondary font-medium tracking-[0.3em] uppercase text-xs mb-4 block underline underline-offset-8">
            {t('subtitle')}
          </span>
          <h1 className="font-headline text-5xl md:text-7xl text-primary font-bold italic mb-6">
            Inspiration & Knowledge
          </h1>
          <p className="text-xl text-on-surface-variant max-w-3xl leading-relaxed">
            {t('description')}
          </p>
        </section>

        <section className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {/* Featured Post */}
            {featuredPost && (
              <article className="mb-16 group cursor-pointer">
                <div className="aspect-[21/9] rounded-[2.5rem] overflow-hidden mb-8 relative">
                  {featuredPost.cover_image_url && (
                    <Image 
                      src={featuredPost.cover_image_url}
                      alt={locale === 'vi' ? featuredPost.title_vi : (featuredPost.title_en || featuredPost.title_vi)}
                      fill
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  )}
                  <div className="absolute top-6 left-6 z-20">
                    <span className="bg-secondary text-on-secondary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
                      {t('featured')}
                    </span>
                  </div>
                </div>
                <div>
                  <span className="text-secondary font-bold text-xs uppercase tracking-widest block mb-4">
                    {featuredPost.type}
                  </span>
                  <Link href={`/blog/${featuredPost.slug}`}>
                    <h2 className="font-headline text-4xl text-primary font-bold mb-6 group-hover:text-secondary transition-colors italic leading-tight">
                      {locale === 'vi' ? featuredPost.title_vi : (featuredPost.title_en || featuredPost.title_vi)}
                    </h2>
                  </Link>
                  <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
                    {locale === 'vi' ? featuredPost.excerpt_vi : (featuredPost.excerpt_en || featuredPost.excerpt_vi)}
                  </p>
                  <Link href={`/blog/${featuredPost.slug}`} className="flex items-center gap-3 text-primary font-bold group-hover:gap-4 transition-all">
                    {t('readMore')} <span className="material-symbols-outlined">trending_flat</span>
                  </Link>
                </div>
              </article>
            )}

            {/* Category Filter - Mock for now as mentioned in plan */}
            <nav className="mb-12 flex flex-wrap gap-3 overflow-x-auto pb-4 scrollbar-hide">
              {categories.map((cat, i) => (
                <Link
                  key={cat.key}
                  href={`/blog?tag=${cat.key}`}
                  className={`px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                    cat.key === selectedTag ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface-variant hover:bg-primary/10'
                  }`}
                >
                  {cat.label}
                </Link>
              ))}
            </nav>

            {/* Post Grid */}
            <div className="grid gap-10 md:grid-cols-2">
              {remainingPosts.map((post) => (
                <article key={post.id} className="group flex flex-col">
                  <div className="relative mb-6 aspect-video rounded-3xl overflow-hidden shadow-sm group-hover:shadow-xl transition-all">
                    {post.cover_image_url && (
                      <Image 
                        src={post.cover_image_url} 
                        alt={locale === 'vi' ? post.title_vi : (post.title_en || post.title_vi)} 
                        fill
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                    )}
                    {post.visibility === 'members' && (
                      <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest z-10">
                        <Lock className="w-3 h-3" />
                        MEMBERS ONLY
                      </span>
                    )}
                  </div>
                  <span className="text-secondary font-bold text-[10px] uppercase tracking-widest mb-3">{post.type}</span>
                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="font-headline text-2xl text-primary font-bold mb-4 group-hover:text-secondary transition-colors italic line-clamp-2">
                      {locale === 'vi' ? post.title_vi : (post.title_en || post.title_vi)}
                    </h3>
                  </Link>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-6 line-clamp-3">
                    {locale === 'vi' ? post.excerpt_vi : (post.excerpt_en || post.excerpt_vi)}
                  </p>
                  <div className="mt-auto text-xs text-on-surface-variant font-medium flex items-center justify-between border-t border-primary/5 pt-4">
                    <span>{post.author?.display_name || post.author?.full_name || 'Cô My Trầm'}</span>
                    <span>{post.published_at ? new Date(post.published_at).toLocaleDateString(locale === 'vi' ? 'vi-VN' : 'en-US') : ''}</span>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination - Simplified for now */}
            {totalPages > 1 && (
              <nav className="mt-20 flex items-center justify-center gap-4">
                <Link href={pageNum > 1 ? `/blog?tag=${selectedTag}&page=${pageNum - 1}` : `/blog?tag=${selectedTag}&page=1`} className="w-12 h-12 rounded-full border border-primary/10 flex items-center justify-center hover:bg-primary/5 transition-colors">
                    <ChevronLeft className="w-5 h-5" />
                </Link>
                <button className="w-12 h-12 rounded-full bg-primary text-on-primary font-bold flex items-center justify-center">{pageNum}</button>
                <Link href={pageNum < totalPages ? `/blog?tag=${selectedTag}&page=${pageNum + 1}` : `/blog?tag=${selectedTag}&page=${totalPages}`} className="w-12 h-12 rounded-full border border-primary/10 flex items-center justify-center hover:bg-primary/5 transition-colors">
                    <ChevronRight className="w-5 h-5" />
                </Link>
              </nav>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-12">
            <div className="bg-surface-container-high p-8 rounded-[2rem] text-center border border-primary/5 shadow-sm">
                <div className="relative w-20 h-20 mx-auto mb-6">
                  <Image 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2WP5ksmp6PLeLltoI9gJU5IT_r4fJmMSXpmTvKdzjktzu0YO4MVckMRWt-9Tm1sT_1NkXXbFh3FuLxiq2n438dxTsepydbQfqaMNUyE69XtTubl7SmrrCrVuAndDK7HL3ilUPgWbT2mI4MxFbtd76ZJhCwwYEoGq_B0cwPQ_FTfkTTaz4peAqGMQo2RL_dA5Lt84T2eZkLVw0cXs5Pw86IDNSEcEKX8byBvTnVyFLECKGqFGNdf0efuOz0XvxaKBw88ycfEjsEXLL" 
                    fill
                    className="rounded-full object-cover ring-4 ring-white shadow-xl"
                    alt="My Tram"
                  />
                </div>
                <h4 className="font-headline text-3xl text-primary font-bold mb-3 italic">Cô My Trầm</h4>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                  {t('authorBio')}
                </p>
                <Link href="/about" className="text-secondary font-bold text-xs uppercase tracking-widest border-b-2 border-secondary/20 hover:border-secondary transition-all">
                  {t('learnMore')}
                </Link>
            </div>

            <div className="bg-primary p-8 rounded-[2rem] text-on-primary">
                <h4 className="font-headline text-2xl font-bold mb-4 italic">{t('newsletterTitle')}</h4>
                <p className="text-on-primary/70 text-sm mb-8">{t('newsletterDesc')}</p>
                <NewsletterForm locale={locale} compact />
            </div>

            <div>
                <h4 className="font-headline text-2xl text-primary font-bold mb-8 italic">{t('popularPosts')}</h4>
                <div className="space-y-6">
                  {posts.slice(0, 3).map((post) => (
                    <article key={post.id} className="flex gap-4 group cursor-pointer">
                      <div className="w-20 h-20 shrink-0 rounded-2xl overflow-hidden bg-primary/5 transition-transform group-hover:scale-105 relative">
                        {post.cover_image_url && (
                          <Image src={post.cover_image_url} alt={post.title_vi} fill className="object-cover" />
                        )}
                      </div>
                      <div>
                        <Link href={`/blog/${post.slug}`}>
                          <h5 className="font-bold text-primary mb-1 group-hover:text-secondary transition-colors line-clamp-2 leading-tight">
                            {locale === 'vi' ? post.title_vi : (post.title_en || post.title_vi)}
                          </h5>
                        </Link>
                        <p className="text-[10px] text-on-surface-variant font-medium uppercase tracking-widest">
                          {post.published_at ? new Date(post.published_at).toLocaleDateString(locale === 'vi' ? 'vi-VN' : 'en-US', { day: 'numeric', month: 'long' }) : ''}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  )
}
