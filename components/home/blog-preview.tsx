import Link from 'next/link'

export default function BlogPreview() {
  const posts = [
    {
      title: 'Hơi thở - Chìa khóa vàng trong Yoga Trị liệu',
      excerpt: 'Khám phá cách thở đúng để giải tỏa căng thẳng và cải thiện sức khỏe toàn diện...',
      date: '24-03-2024',
      category: 'Kiến thức Yoga',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtX_Oq6GZ-_U-P-g_qK4K-Xf4vN_XW-S9J_V_X-X-g-X-g-X-g-X-g-X-g'
    },
    {
      title: '5 Tư thế Yoga giúp giảm đau mỏi vai gáy cho dân văn phòng',
      excerpt: 'Bài tập đơn giản chỉ mất 10 phút mỗi ngày để bảo vệ cột sống và vùng cổ vai gáy...',
      date: '20-03-2024',
      category: 'Bài tập tại nhà',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtX_Oq6GZ-_U-P-g_qK4K-Xf4vN_XW-S9J_V_X-X-g-X-g-X-g-X-g-X-g'
    },
    {
      title: 'Hành trình 21 ngày làm chủ tâm trí cùng My Trầm',
      excerpt: 'Chia sẻ từ những học viên đã tham gia thử thách thay đổi thói quen tích cực...',
      date: '15-03-2024',
      category: 'Cảm hứng sống',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtX_Oq6GZ-_U-P-g_qK4K-Xf4vN_XW-S9J_V_X-X-g-X-g-X-g-X-g-X-g'
    }
  ]

  return (
    <section className="section-padding bg-surface">
      <div className="container-custom">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-secondary font-medium tracking-widest uppercase text-xs mb-4 block underline">Góc chia sẻ</span>
            <h2 className="font-headline text-4xl text-primary font-bold">Inspiration & News</h2>
          </div>
          <Link href="/blog" className="hidden md:flex items-center gap-2 text-secondary font-bold hover:gap-3 transition-all">
            Xem tất cả bài viết <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <article key={i} className="group bg-white rounded-3xl overflow-hidden border border-primary/5 hover:border-secondary transition-all hover:shadow-2xl shadow-primary/5">
              <div className="aspect-video overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-secondary bg-secondary/5 px-2 py-1 rounded">{post.category}</span>
                  <span className="text-xs text-on-surface-variant font-medium">{post.date}</span>
                </div>
                <h3 className="font-headline text-xl text-primary font-bold mb-4 group-hover:text-secondary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-on-surface-variant text-sm line-clamp-3 mb-6 leading-relaxed">
                  {post.excerpt}
                </p>
                <Link href="/blog/post-id" className="text-primary font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                  Đọc tiếp <span className="material-symbols-outlined text-sm">trending_flat</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
