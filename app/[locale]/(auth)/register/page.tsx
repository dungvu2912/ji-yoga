import RegisterForm from './register-form'

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-6xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[850px]">
        {/* Left Pane - Brand & Stats */}
        <div className="hidden md:flex md:w-[45%] bg-primary p-16 flex-col justify-between relative text-on-primary">
          <div className="absolute inset-0 opacity-10 pointer-events-none botanical-mask"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-16">
              <span className="material-symbols-outlined text-4xl">spa</span>
              <span className="text-2xl font-serif tracking-tight">My Trầm Yoga</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-headline leading-tight mb-8">
              Tìm lại bản thể <br /> qua từng hơi thở.
            </h1>
            
            <p className="font-accent text-2xl italic opacity-80 border-l-2 border-on-primary/30 pl-6 py-2">
              &quot;Bước đầu tiên của hành trình ngàn dặm 🌱&quot;
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-8 pt-12 border-t border-on-primary/10">
            <div>
              <p className="text-4xl font-headline font-bold">500+</p>
              <p className="text-xs font-label uppercase tracking-widest opacity-60 mt-1">Học viên</p>
            </div>
            <div>
              <p className="text-4xl font-headline font-bold">24/7</p>
              <p className="text-xs font-label uppercase tracking-widest opacity-60 mt-1">Hỗ trợ tận tâm</p>
            </div>
          </div>
        </div>

        {/* Right Pane - Form */}
        <div className="flex-1 p-8 md:p-16 lg:p-20 bg-[#fef9f2]/30 flex flex-col items-center">
          <div className="w-full max-w-md">
            <RegisterForm />
          </div>
        </div>
      </div>
    </main>
  )
}
