import Link from 'next/link'

export default function Hero() {
  return (
    <section className="min-h-[800px] flex flex-col md:flex-row overflow-hidden">
      <div className="w-full md:w-[55%] bg-gradient-to-br from-primary/10 to-surface-container-low flex items-center px-8 md:px-20 py-20 relative">
        {/* Decorative botanical pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <span className="material-symbols-outlined absolute top-20 right-20 text-9xl">spa</span>
          <span className="material-symbols-outlined absolute bottom-40 left-10 text-9xl">eco</span>
        </div>
        <div className="max-w-xl relative z-10">
          <span className="text-secondary font-medium tracking-[0.2em] uppercase text-xs mb-6 block">Hơi thở là sự sống</span>
          <h1 className="font-headline text-5xl md:text-7xl text-primary leading-[1.1] mb-8 font-bold">
            Tìm lại sự cân bằng <span className="italic font-normal">trong từng hơi thở</span>
          </h1>
          <p className="text-lg text-on-surface-variant mb-12 leading-relaxed">
            Khám phá hành trình kết nối thân - tâm qua những buổi tập Yoga trị liệu và khóa đào tạo giáo viên chuyên sâu cùng My Trầm.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              href="/classes" 
              className="bg-secondary text-on-secondary px-8 py-4 rounded-full font-medium hover:scale-105 transition-transform flex items-center gap-2 group shadow-lg shadow-secondary/20"
            >
              Xem lịch lớp học
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </Link>
            <Link 
              href="/ytt" 
              className="bg-surface-container-high text-primary px-8 py-4 rounded-full font-medium hover:bg-surface-container-highest transition-colors"
            >
              Tìm hiểu YTT 200h
            </Link>
          </div>
        </div>
      </div>
      <div className="w-full md:w-[45%] h-[512px] md:h-auto relative">
        <img 
          alt="Yoga instructor practicing by a window" 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3LNidrs4Yb70g4zwOj_pE7XIg0yUflO-8R1MfrepmkmTmHxDZJS_s1yvxvYA1uAgr6ENWV0ttf9T_4dSIwYHTcNyR3nfyvwDPpaTssatPxj04ivnw0k9X9_B-1IEtvyErnyP35Lxp32ADLlyZZ8TwZFc-drTgc2eGUG8_skC8riqhsRmaM39vSVMxbrRy-VdBz_9SgJbZN3rrWNDGjHwfH0qM5YJ1B-2Kaw-A2QVT34b8r6gs74N82GUL731t8aojnXePelUHx_WQ"
        />
        <div className="absolute bottom-10 left-10 bg-white/20 backdrop-blur-md p-6 rounded-xl border border-white/30 hidden lg:block max-w-xs">
          <p className="font-quote text-2xl italic text-on-primary">
            &quot;Yoga không phải là chạm vào ngón chân, mà là những gì bạn học được trên đường đi xuống.&quot;
          </p>
        </div>
      </div>
    </section>
  )
}
