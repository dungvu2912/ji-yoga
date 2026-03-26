import Link from 'next/link'

export default function FeaturedClasses() {
  const classes = [
    {
      title: 'Yoga Phục Hồi & Trị Liệu',
      description: 'Lớp học thiết kế chuyên sâu cho những người đang gặp các vấn đề về cơ xương khớp, cột sống, vai gáy.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtX_Oq6GZ-_U-P-g_qK4K-Xf4vN_XW-S9J_V_X-X-g-X-g-X-g-X-g-X-g', // Placeholder
      tags: ['Trị liệu', 'Cơ bản'],
      icon: 'spa'
    },
    {
      title: 'Hơi Thở & Thiền Định',
      description: 'Học cách kiểm soát hơi thở Pranayama và thực hành thiền định để giải tỏa căng thẳng, tìm lại sự an nhiên.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtX_Oq6GZ-_U-P-g_qK4K-Xf4vN_XW-S9J_V_X-X-g-X-g-X-g-X-g-X-g', // Placeholder
      tags: ['Thiền', 'Hơi thở'],
      icon: 'self_improvement'
    },
    {
      title: 'Yoga Năng Lượng (Vinyasa)',
      description: 'Sự kết hợp nhịp nhàng giữa chuyển động và hơi thở giúp tăng cường sức mạnh và độ linh hoạt cho cơ thể.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtX_Oq6GZ-_U-P-g_qK4K-Xf4vN_XW-S9J_V_X-X-g-X-g-X-g-X-g-X-g', // Placeholder
      tags: ['Năng động', 'Nâng cao'],
      icon: 'bolt'
    }
  ]

  return (
    <section className="section-padding bg-surface">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-secondary font-medium tracking-widest uppercase text-xs mb-4 block">Chương trình tập luyện</span>
            <h2 className="font-headline text-4xl md:text-5xl text-primary font-bold">Lựa chọn lớp học phù hợp với bạn</h2>
          </div>
          <Link href="/classes" className="text-secondary font-medium flex items-center gap-2 hover:gap-3 transition-all">
            Xem tất cả lớp học <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {classes.map((cls, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6 shadow-sm group-hover:shadow-xl transition-all duration-500">
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={cls.image} 
                  alt={cls.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute top-4 left-4 z-20 flex gap-2">
                  {cls.tags.map(tag => (
                    <span key={tag} className="bg-white/90 backdrop-blur-sm text-primary text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined">{cls.icon}</span>
                </div>
                <div>
                  <h3 className="font-headline text-2xl text-primary font-bold mb-3 group-hover:text-secondary transition-colors italic">
                    {cls.title}
                  </h3>
                  <p className="text-on-surface-variant leading-relaxed text-sm">
                    {cls.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
