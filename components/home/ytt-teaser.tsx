import Link from 'next/link'

export default function YTTTeaser() {
  return (
    <section className="section-padding bg-primary relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
        <span className="material-symbols-outlined text-[400px] text-white">architecture</span>
      </div>
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 opacity-5 pointer-events-none">
        <span className="material-symbols-outlined text-[300px] text-white">auto_awesome</span>
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-secondary font-medium tracking-[0.3em] uppercase text-sm mb-6 block">Hành trình chuyển hóa</span>
          <h2 className="font-headline text-4xl md:text-6xl text-on-primary font-bold mb-8 leading-tight">
            Khóa Đào Tạo Giáo Viên <br /> <span className="italic font-normal">Sandalwood Spirit 200H</span>
          </h2>
          <p className="text-lg text-on-primary/80 mb-12 leading-relaxed max-w-2xl mx-auto">
            Không chỉ là một khóa học để trở thành giáo viên, đây là hành trình để bạn thấu hiểu chính mình, làm chủ hơi thở và chia sẻ đam mê Yoga đến cộng đồng.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 px-4">
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
              <span className="material-symbols-outlined text-4xl text-secondary mb-4">menu_book</span>
              <h4 className="font-bold text-xl text-on-primary mb-2">Triết lý & Giải phẫu</h4>
              <p className="text-on-primary/70 text-sm">Nắm vững kiến thức nền tảng và cách áp dụng vào thực tế giảng dạy.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
              <span className="material-symbols-outlined text-4xl text-secondary mb-4">psychology</span>
              <h4 className="font-bold text-xl text-on-primary mb-2">Kỹ năng đứng lớp</h4>
              <p className="text-on-primary/70 text-sm">Xây dựng sự tự tin, giọng nói và cách điều chỉnh tư thế chuẩn xác.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
              <span className="material-symbols-outlined text-4xl text-secondary mb-4">volunteer_activism</span>
              <h4 className="font-bold text-xl text-on-primary mb-2">Đạo đức nghề nghiệp</h4>
              <p className="text-on-primary/70 text-sm">Khám phá tâm thế của một người dẫn đường trong hành trình Yoga.</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            <Link 
              href="/ytt" 
              className="bg-secondary text-on-secondary px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-black/20"
            >
              Xem chi tiết khóa học
            </Link>
            <button className="bg-white/10 text-on-primary px-10 py-5 rounded-full font-bold text-lg hover:bg-white/20 transition-colors border border-white/20">
              Tải Brochure (PDF)
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
