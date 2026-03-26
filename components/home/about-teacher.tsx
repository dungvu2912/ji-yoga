export default function AboutTeacher() {
  return (
    <section className="section-padding bg-surface-container-high relative overflow-hidden">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="w-full lg:w-1/2 relative">
            <div className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl z-10">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtX_Oq6GZ-_U-P-g_qK4K-Xf4vN_XW-S9J_V_X-X-g-X-g-X-g-X-g-X-g" // Placeholder for My Tram
                alt="Cô My Trầm" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative background shape */}
            <div className="absolute -top-10 -left-10 w-full h-full border-2 border-secondary/30 rounded-[2.5rem] -z-10 bg-secondary/5 rotate-3"></div>
            <div className="absolute -bottom-10 -right-10 w-2/3 h-2/3 bg-primary/10 rounded-full blur-[100px] -z-10"></div>
            
            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl z-20 flex gap-4 max-w-xs border border-primary/5">
              <div className="w-12 h-12 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined">workspace_premium</span>
              </div>
              <div>
                <p className="font-bold text-primary">Chứng nhận quốc tế</p>
                <p className="text-xs text-on-surface-variant font-medium">E-RYT 500h Yoga Alliance (USA)</p>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <span className="text-secondary font-medium tracking-widest uppercase text-xs mb-4 block underline underline-offset-8">Người truyền cảm hứng</span>
            <h2 className="font-headline text-4xl md:text-5xl text-primary font-bold mb-8">Cô My Trầm</h2>
            <div className="space-y-6 text-on-surface-variant leading-relaxed mb-10">
              <p className="text-lg italic font-quote border-l-4 border-secondary pl-6 mb-8">
                &quot;Với tôi, Yoga không chỉ là những tư thế đẹp trên thảm, mà là cách chúng ta đối diện với cuộc sống bằng tâm thế bao dung và bình thản.&quot;
              </p>
              <p>
                Hơn 10 năm theo đuổi và giảng dạy Yoga, cô My Trầm đã đồng hành cùng hàng nghìn học viên trong hành trình phục hồi sức khỏe và cân bằng tâm trí. Cô tin rằng mỗi người đều có một &quot;linh hồn trầm hương&quot; (Sandalwood Spirit) - kiên cường nhưng thanh tao.
              </p>
              <p>
                Chuyên môn sâu về Yoga Trị liệu và Phục hồi, cô tập trung vào việc lắng nghe cơ thể, điều chỉnh từng hơi thở để giải phóng những bế tắc về cả thể chất lẫn tinh thần.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mb-10">
              <div>
                <p className="text-3xl font-bold text-primary mb-1">10+</p>
                <p className="text-sm text-on-surface-variant uppercase tracking-widest font-medium">Năm kinh nghiệm</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary mb-1">2000+</p>
                <p className="text-sm text-on-surface-variant uppercase tracking-widest font-medium">Học viên tin tưởng</p>
              </div>
            </div>

            <button className="flex items-center gap-3 text-secondary font-bold group">
              Xem chi tiết tiểu sử 
              <span className="w-10 h-10 rounded-full border border-secondary flex items-center justify-center group-hover:bg-secondary group-hover:text-on-secondary transition-all">
                <span className="material-symbols-outlined">arrow_outward</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
