import { Link } from '@/i18n/routing'
import LoginForm from './login-form'

interface LoginPageProps {
  searchParams: Promise<{ next?: string }>
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams
  const nextPath = params.next ?? ''

  return (
    <main className="min-h-screen flex flex-col md:flex-row bg-surface">
      {/* Left Panel: Botanical Sanctuary (45%) */}
      <section className="hidden md:flex w-[45%] relative flex-col justify-between p-16 overflow-hidden">
        {/* Botanical Background Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `linear-gradient(to bottom, rgba(68, 97, 67, 0.85), rgba(49, 77, 49, 0.95)), url(https://lh3.googleusercontent.com/aida-public/AB6AXuCfNR0E4ILlQiXsmDS3ABXICE7M4NneLHQEMci-dGkiwRQ9uhglCdb8FWu9qWuVMD0HZ-EIynrhy1Eb10Qp34hP7QvyqfXn5dU4uwaCbn3VTfAso5UJL8I7T16zJCY0mnjOzx6HpLs9ixWAaVYeZD4J9KhHNS6UQk3qtNxTp1qAobQZg1TKfp36aWx2zH7TRSRVkma9IOBnqGREJq3QWEInovnayUTL-Frx_JFM7BUv5mkvYm-4j89eOiIlsuX0f53kOoqa6Dm1ioWx)`,
          }}
        />
        
        <div className="relative z-10 space-y-8">
          <div className="inline-block px-4 py-1 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm">
            <span className="text-white/80 text-xs tracking-[0.2em] uppercase font-label">Tâm An Lạc</span>
          </div>
          <h1 className="text-white font-accent italic text-4xl lg:text-5xl leading-tight max-w-md">
            Mỗi hơi thở là một khởi đầu mới 🌿
          </h1>
        </div>

        <div className="relative z-10 flex items-center gap-4">
          <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
            <span className="material-symbols-outlined text-white text-2xl">spa</span>
          </div>
          <div className="flex flex-col text-white">
            <span className="font-serif text-2xl tracking-tight leading-none">My Trầm Yoga</span>
            <span className="text-white/60 text-[10px] uppercase tracking-widest font-label mt-1">Nơi tìm lại chính mình</span>
          </div>
        </div>

        {/* Soft Light Rays Effect */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_30%,rgba(255,222,166,0.15)_0%,transparent_50%)]"></div>
      </section>

      {/* Right Panel: The Entry Canvas (55%) */}
      <section className="flex-1 bg-surface-bright flex items-center justify-center p-8 md:p-16 lg:p-24 relative overflow-y-auto">
        {/* Navigation Back Link */}
        <Link 
          href="/" 
          className="absolute top-8 left-8 md:top-12 md:left-12 flex items-center gap-2 text-primary/70 hover:text-primary transition-colors group z-20"
        >
          <span className="material-symbols-outlined text-sm transition-transform group-hover:-translate-x-1">arrow_back</span>
          <span className="font-label text-sm uppercase tracking-wider">Trang chủ</span>
        </Link>
        
        <div className="w-full max-w-md space-y-10 relative z-10 py-10">
          {/* Branding Context */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center text-primary mb-2 shadow-sm">
              <span className="material-symbols-outlined text-4xl">energy_savings_leaf</span>
            </div>
            <div className="space-y-1">
              <h2 className="text-4xl md:text-5xl font-serif text-on-surface tracking-tight">Chào mừng trở lại</h2>
              <p className="text-on-surface-variant font-body text-base">Tiếp tục hành trình yoga của bạn</p>
            </div>
          </div>

          <LoginForm nextPath={nextPath} />
          
          {/* Footer Link at bottom of form area */}
          <p className="text-center text-on-surface-variant font-body">
            Chưa có tài khoản? 
            <Link className="text-secondary font-semibold hover:underline underline-offset-4 ml-1" href="/register">
              Đăng ký ngay →
            </Link>
          </p>
        </div>

        {/* Background Texture Overlay */}
        <div className="absolute inset-0 -z-10 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/felt.png')]"></div>
      </section>
    </main>
  )
}
