export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const isVi = locale === 'vi'

  const faqs = isVi
    ? [
        ['Lớp online học qua đâu?', 'Qua Zoom và cổng học tập học viên.'],
        ['Có lớp cho người mới không?', 'Có, bạn có thể bắt đầu từ lớp phục hồi/cơ bản.'],
        ['Có hoàn tiền không?', 'Có, theo chính sách cụ thể của từng chương trình.'],
      ]
    : [
        ['Where are online classes hosted?', 'Via Zoom and the student portal.'],
        ['Do you have beginner classes?', 'Yes, you can start with restorative/basic classes.'],
        ['Do you offer refunds?', 'Yes, based on each program policy.'],
      ]

  return (
    <main className="mx-auto max-w-screen-lg px-6 py-16 md:px-8">
      <h1 className="font-headline text-4xl font-bold text-primary">FAQ</h1>
      <div className="mt-8 space-y-4">
        {faqs.map(([q, a]) => (
          <article key={q} className="rounded-2xl bg-surface-container-low p-5">
            <h2 className="font-semibold text-primary">{q}</h2>
            <p className="mt-2 text-on-surface-variant">{a}</p>
          </article>
        ))}
      </div>
    </main>
  )
}
