export default function Testimonials() {
  const reviews = [
    {
      name: 'Chị Lan Anh',
      role: 'Học viên Yoga Trị Liệu',
      quote: 'Sau 3 tháng tập luyện cùng cô My Trầm, tình trạng đau mỏi vai gáy của mình đã cải thiện rõ rệt. Không gian tập luyện thực sự mang lại cảm giác bình yên.',
      avatar: 'https://i.pravatar.cc/150?u=la'
    },
    {
      name: 'Anh Tuấn',
      role: 'Học viên YTT 200H',
      quote: 'Khóa đào tạo giáo viên tại My Trầm Yoga không chỉ dạy về kỹ thuật mà còn dạy về cái tâm với nghề. Mình đã thay đổi tư duy rất nhiều sau khóa học.',
      avatar: 'https://i.pravatar.cc/150?u=at'
    },
    {
      name: 'Chị Mai',
      role: 'Học viên Yoga Phục Hồi',
      quote: 'Mình rất ấn tượng với sự tận tâm của giáo viên ở đây. Từng động tác đều được chỉnh sửa tỉ mỉ để phù hợp với cơ địa của mỗi người.',
      avatar: 'https://i.pravatar.cc/150?u=cm'
    }
  ]

  return (
    <section className="section-padding bg-surface-container-low overflow-hidden relative">
      <div className="absolute top-20 left-10 opacity-5 pointer-events-none rotate-12">
        <span className="material-symbols-outlined text-[300px] text-primary">format_quote</span>
      </div>
      
      <div className="container-custom relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-secondary font-medium tracking-widest uppercase text-xs mb-4 block underline underline-offset-8">Phản hồi</span>
          <h2 className="font-headline text-4xl text-primary font-bold">Chia sẻ từ cộng đồng My Trầm Yoga</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <div key={i} className="bg-white p-10 rounded-[2rem] border border-primary/5 shadow-lg shadow-primary/5 hover:-translate-y-2 transition-transform duration-500">
              <div className="flex gap-1 text-secondary mb-6">
                {[1, 2, 3, 4, 5].map(s => <span key={s} className="material-symbols-outlined text-sm fill-current">star</span>)}
              </div>
              <p className="text-on-surface-variant font-medium leading-relaxed italic mb-8 relative">
                &quot;{rev.quote}&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <img src={rev.avatar} alt={rev.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-primary">{rev.name}</h4>
                  <p className="text-xs text-on-surface-variant">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
