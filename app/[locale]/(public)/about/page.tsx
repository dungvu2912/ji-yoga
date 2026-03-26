import { getTranslations } from 'next-intl/server'
import { getTeacherProfile } from '@/lib/db/queries'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'AboutPage' })
  
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    openGraph: {
      title: t('metaTitle'),
      description: t('metaDescription'),
      images: [
        {
          url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClbBHdqj4Q-MTzDupnz8w0gSo8L-aaB8sfHU1eYhtECm5zgQuXA9CaKupsDRY_BvGDikdc6ULA0s6Hf6HC3HlCuTpyZ4d1m7WNQxk7NrURPlxwtVayYbpaN_lxFSWEv_OJO3gnIKOPVS-pIJRV0DJX5HZml2JWt062Ju77gR8CycUoeF0ie_yHJL2khv2oz7iaZbv3C9eSa9wubYauuoibuH73QiAemCLMztVnfB4Ac1RgX-YR__VRh2Yb8qbNu3KbPsc-GCFhe-G-',
          width: 1200,
          height: 630,
          alt: 'My Trầm Yoga',
        },
      ],
    },
  }
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'AboutPage' })
  const teacher = await getTeacherProfile('My Trầm')

  const timelineItems = [
    { icon: 'workspace_premium', color: 'bg-secondary' },
    { icon: 'menu_book', color: 'bg-primary' },
    { icon: 'history_edu', color: 'bg-tertiary' }
  ]

  // Use dynamic data with fallbacks
  const displayName = teacher?.display_name || 'My Trầm'
  const bio = teacher?.bio || t('story.p1')
  const avatarUrl = teacher?.avatar_url || "https://lh3.googleusercontent.com/aida-public/AB6AXuClbBHdqj4Q-MTzDupnz8w0gSo8L-aaB8sfHU1eYhtECm5zgQuXA9CaKupsDRY_BvGDikdc6ULA0s6Hf6HC3HlCuTpyZ4d1m7WNQxk7NrURPlxwtVayYbpaN_lxFSWEv_OJO3gnIKOPVS-pIJRV0DJX5HZml2JWt062Ju77gR8CycUoeF0ie_yHJL2khv2oz7iaZbv3C9eSa9wubYauuoibuH73QiAemCLMztVnfB4Ac1RgX-YR__VRh2Yb8qbNu3KbPsc-GCFhe-G-"
  
  const philosophy = (teacher?.metadata as any)?.philosophy || {
    pillar1: { title: t('philosophy.pillar1.title'), desc: t('philosophy.pillar1.desc') },
    pillar2: { title: t('philosophy.pillar2.title'), desc: t('philosophy.pillar2.desc') },
    pillar3: { title: t('philosophy.pillar3.title'), desc: t('philosophy.pillar3.desc') }
  }

  const timeline = (teacher?.metadata as any)?.timeline || [
    { year: t('timeline.items.0.year'), title: t('timeline.items.0.title'), org: t('timeline.items.0.org') },
    { year: t('timeline.items.1.year'), title: t('timeline.items.1.title'), org: t('timeline.items.1.org') },
    { year: t('timeline.items.2.year'), title: t('timeline.items.2.title'), org: t('timeline.items.2.org') }
  ]

  return (
    <main className="bg-background text-on-surface font-body selection:bg-secondary/20">
      {/* Hero Section */}
      <section className="max-w-screen-2xl mx-auto px-8 mb-32 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-5 relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/5 rounded-full blur-3xl"></div>
            <img 
              alt={`Teacher ${displayName}`} 
              className="w-full aspect-[3/4] object-cover rounded-xl shadow-2xl shadow-primary/10 relative z-10" 
              src={avatarUrl}
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-tertiary/10 rounded-full z-0"></div>
          </div>
          <div className="md:col-span-7">
            <h1 className="text-5xl md:text-7xl font-headline leading-tight text-primary mb-8 font-bold">
              {t.rich('hero.title', {
                italic: (chunks) => <span className="italic text-secondary font-normal">{chunks}</span>
              })}
            </h1>
            <div className="flex items-center gap-4">
              <div className="h-px w-12 bg-outline-variant"></div>
              <p className="font-quote text-2xl text-on-surface-variant italic">— {displayName}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Narrative Section */}
      <section className="max-w-4xl mx-auto px-8 mb-40">
        <div className="space-y-12 text-lg leading-relaxed text-on-surface-variant font-light">
          <p className="first-letter:text-7xl first-letter:font-headline first-letter:text-primary first-letter:float-left first-letter:mr-4 first-letter:mt-2">
            {bio}
          </p>
          <blockquote className="my-16 py-12 px-8 bg-surface-container-low rounded-xl border-l-4 border-secondary italic text-3xl font-headline text-primary">
            &quot;{t('story.quote')}&quot;
          </blockquote>
          <div className="grid grid-cols-2 gap-8 my-16">
            <img 
              className="rounded-lg shadow-lg aspect-square object-cover" 
              alt="Hands during yoga practice"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7rOjCZn2cQgSomEOTiTg_PKh5uuvvtnBgSTRpOdt3z_T5fcQILY5yttxIaxCrWHOeP2FhoruIclTeRasKrqb2QPvC8R_cUKwQOhzwR0PeJuZRqdyGsOYE36Nhjdagh-wEzYfZFXp6doEalcfDspRKWd6kt84F6N3hZAAr4nov-wqZoVP4pi0-Wo3jw6MWIUZzVecGajOnJwyU2HEF8QntAhn3ks8U3WlCVpAKLEQSUfYVpgBL3VOOT_NkYIf7V9HRTO0s4cxOxpKp" 
            />
            <img 
              className="rounded-lg shadow-lg mt-12 aspect-square object-cover" 
              alt="Nature landscape"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQhhOJiIORWNvvQbeaH-FaCYQIYCcH-gpskwTHrm2AJwaEBCMYbGwhxtK6cGYGMAI9OFrQL6bbYKD1LWRZbDEEOLeoLb-0LGZ0g6xasOQhM5H2pe28b4u5XZSclGvr-Et4JG6rcUKrRK0-R0u0jHCGB4-D8HawFWCUbsIyWP10TBtJNU5XFc2cll4Q9JOb5pVM90zbBvYEJSqMUzmMnwXsmw9Tc_a_5yRXS3CLcD3Lh9T8RUu96BM2JV-TAipiDJJ4jTu5uXNZ34_P" 
            />
          </div>
          <p>
            {t('story.p2')}
          </p>
          <p>
            {t('story.p3')}
          </p>
        </div>
      </section>

      {/* Philosophy Pillars */}
      <section className="bg-surface-container-low py-32 mb-40">
        <div className="max-w-screen-2xl mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-headline font-bold text-primary mb-4">{t('philosophy.title')}</h2>
            <div className="w-24 h-1 bg-secondary mx-auto rounded-full opacity-30"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Pillar 1 */}
            <div className="bg-surface p-12 rounded-xl shadow-sm hover:shadow-xl transition-shadow duration-500 group">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-on-primary transition-colors">
                <span className="material-symbols-outlined text-3xl">spa</span>
              </div>
              <h3 className="text-2xl font-headline font-bold text-primary mb-4">{philosophy.pillar1.title}</h3>
              <p className="text-on-surface-variant font-light leading-relaxed">
                {philosophy.pillar1.desc}
              </p>
            </div>
            {/* Pillar 2 */}
            <div className="bg-surface p-12 rounded-xl shadow-sm hover:shadow-xl transition-shadow duration-500 group">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-8 group-hover:bg-secondary group-hover:text-on-secondary transition-colors">
                <span className="material-symbols-outlined text-3xl">energy_savings_leaf</span>
              </div>
              <h3 className="text-2xl font-headline font-bold text-primary mb-4">{philosophy.pillar2.title}</h3>
              <p className="text-on-surface-variant font-light leading-relaxed">
                {philosophy.pillar2.desc}
              </p>
            </div>
            {/* Pillar 3 */}
            <div className="bg-surface p-12 rounded-xl shadow-sm hover:shadow-xl transition-shadow duration-500 group">
              <div className="w-16 h-16 bg-tertiary/10 rounded-full flex items-center justify-center mb-8 group-hover:bg-tertiary group-hover:text-on-tertiary transition-colors">
                <span className="material-symbols-outlined text-3xl">self_improvement</span>
              </div>
              <h3 className="text-2xl font-headline font-bold text-primary mb-4">{philosophy.pillar3.title}</h3>
              <p className="text-on-surface-variant font-light leading-relaxed">
                {philosophy.pillar3.desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials Timeline */}
      <section className="max-w-4xl mx-auto px-8 mb-40">
        <h2 className="text-4xl font-headline font-bold text-primary text-center mb-20">{t('timeline.title')}</h2>
        <div className="relative space-y-16">
          {/* Vertical Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-outline-variant hidden md:block"></div>
          
          {/* Timeline Items */}
          {timeline.map((item: any, i: number) => (
            <div key={i} className="relative flex flex-col md:flex-row gap-8 items-start">
              <div className={`hidden md:flex absolute left-8 -translate-x-1/2 w-4 h-4 rounded-full ${timelineItems[i % 3].color} border-4 border-background z-10`}></div>
              <div className="md:pl-20">
                <span className={`inline-block px-4 py-1 ${timelineItems[i % 3].color}/10 text-on-surface rounded-full text-sm font-semibold mb-3`}>
                  {item.year}
                </span>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary mt-1">{timelineItems[i % 3].icon}</span>
                  <div>
                    <h4 className="text-xl font-headline font-bold text-primary">{item.title}</h4>
                    <p className="text-on-surface-variant text-sm">{item.org}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-screen-xl mx-auto px-8 mb-20">
        <div className="bg-primary rounded-[2rem] p-16 md:p-24 text-center text-on-primary relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 scale-150 -translate-y-1/2 translate-x-1/4">
            <span className="material-symbols-outlined text-[20rem]">spa</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold mb-8 relative z-10">{t('contact.title', { name: displayName })}</h2>
          <p className="text-xl font-light opacity-90 mb-12 max-w-2xl mx-auto relative z-10">
            {t('contact.description')}
          </p>
          <div className="flex flex-wrap justify-center gap-6 relative z-10">
            <a 
              href="mailto:namaste@mytramyoga.vn" 
              className="bg-secondary text-on-secondary px-10 py-4 rounded-full hover:scale-105 transition-transform flex items-center gap-2 font-bold shadow-lg shadow-black/10"
            >
              <span className="material-symbols-outlined">mail</span>
              {t('contact.button')}
            </a>
            <div className="flex items-center gap-4 px-8 py-4 bg-white/10 backdrop-blur-sm rounded-full">
              {teacher?.instagram_url && (
                <a href={teacher.instagram_url} className="hover:text-secondary transition-colors" target="_blank" rel="noopener noreferrer">
                  <span className="material-symbols-outlined">social_leaderboard</span>
                </a>
              )}
              {teacher?.facebook_url && (
                <a href={teacher.facebook_url} className="hover:text-secondary transition-colors" target="_blank" rel="noopener noreferrer">
                  <span className="material-symbols-outlined">send</span>
                </a>
              )}
              <a href="#" className="hover:text-secondary transition-colors"><span className="material-symbols-outlined">camera</span></a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
