export default function Newsletter() {
  return (
    <section className="pb-24 pt-12 bg-surface">
      <div className="container-custom">
        <div className="bg-surface-container-highest rounded-[3rem] p-12 md:p-20 relative overflow-hidden text-center">
          {/* Decorative icons */}
          <div className="absolute top-0 left-0 w-24 h-24 text-primary/10 -translate-x-1/2 -translate-y-1/2">
            <span className="material-symbols-outlined text-9xl">spa</span>
          </div>
          <div className="absolute bottom-0 right-0 w-24 h-24 text-primary/10 translate-x-1/2 translate-y-1/2">
            <span className="material-symbols-outlined text-9xl">self_improvement</span>
          </div>

          <div className="max-w-2xl mx-auto relative z-10">
            <h2 className="font-headline text-3xl md:text-4xl text-primary font-bold mb-6">Nhận bản tin từ My Trầm Yoga</h2>
            <p className="text-on-surface-variant mb-10 leading-relaxed">
              Cập nhật những kiến thức về Yoga, Thiền định và thông tin về các khóa học, sự kiện mới nhất trực tiếp vào email của bạn.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Địa chỉ email của bạn" 
                className="flex-1 bg-white border-primary/10 rounded-full px-6 py-4 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all font-medium"
                required
              />
              <button 
                type="submit" 
                className="bg-primary text-on-primary px-8 py-4 rounded-full font-bold hover:bg-primary-900 transition-colors shadow-lg shadow-primary/20"
              >
                Đăng ký ngay
              </button>
            </form>
            <p className="mt-6 text-xs text-on-surface-variant/70 italic">
              * Chúng tôi tôn trọng quyền riêng tư và cam kết không gửi spam.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
