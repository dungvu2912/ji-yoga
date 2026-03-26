import { Metadata } from 'next'
import { getClassSessions, getClassTypes } from '@/lib/db/queries'
import ClassesBrowser from './classes-browser'

const DAY = 24 * 60 * 60 * 1000

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const isVi = locale === 'vi'

  return {
    title: isVi ? 'Lớp học | My Trầm Yoga' : 'Classes | My Trầm Yoga',
    description: isVi ? 'Danh sách lớp học, bộ lọc theo loại và chi tiết từng lớp.' : 'Class list with filters and class detail pages.',
  }
}

export default async function ClassesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const isVi = locale === 'vi'

  const classTypes = await getClassTypes()
  const now = new Date()
  const in30d = new Date(now.getTime() + 30 * DAY)
  const sessions = await getClassSessions(now.toISOString(), in30d.toISOString())

  const formatMap = sessions.reduce<Record<string, string[]>>((acc, session) => {
    const typeId = session.class_type?.id
    if (!typeId) return acc
    const next = new Set(acc[typeId] || [])
    next.add(session.format)
    acc[typeId] = Array.from(next)
    return acc
  }, {})

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: classTypes.map((item, index) => ({
      '@type': 'Course',
      position: index + 1,
      name: isVi ? item.name_vi : (item.name_en || item.name_vi),
      description: isVi ? item.description_vi : (item.description_en || item.description_vi),
    })),
  }

  return (
    <main className="bg-surface min-h-screen pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-primary/5 py-16">
        <div className="container-custom">
          <h1 className="font-headline text-5xl text-primary font-bold mb-4">
            {isVi ? 'Danh sách lớp học' : 'Class List'}
          </h1>
          <p className="text-on-surface-variant max-w-2xl leading-relaxed">
            {isVi
              ? 'Lọc theo loại lớp, hình thức học và tìm nhanh theo tên.'
              : 'Filter by class type, learning mode, and search by class name.'}
          </p>
        </div>
      </section>

      <section className="container-custom mt-12">
        <ClassesBrowser locale={locale} classTypes={classTypes} formatMap={formatMap} />
      </section>
    </main>
  )
}
