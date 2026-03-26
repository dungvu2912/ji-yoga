export default function InstagramFeed() {
  const images = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDtX_Oq6GZ-_U-P-g_qK4K-Xf4vN_XW-S9J_V_X-X-g-X-g-X-g-X-g-X-g',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDtX_Oq6GZ-_U-P-g_qK4K-Xf4vN_XW-S9J_V_X-X-g-X-g-X-g-X-g-X-g',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDtX_Oq6GZ-_U-P-g_qK4K-Xf4vN_XW-S9J_V_X-X-g-X-g-X-g-X-g-X-g',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDtX_Oq6GZ-_U-P-g_qK4K-Xf4vN_XW-S9J_V_X-X-g-X-g-X-g-X-g-X-g',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDtX_Oq6GZ-_U-P-g_qK4K-Xf4vN_XW-S9J_V_X-X-g-X-g-X-g-X-g-X-g',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDtX_Oq6GZ-_U-P-g_qK4K-Xf4vN_XW-S9J_V_X-X-g-X-g-X-g-X-g-X-g',
  ]

  return (
    <section className="section-padding bg-surface">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="text-secondary font-medium tracking-[0.2em] uppercase text-xs mb-4 block">Follow us on Social</span>
          <h2 className="font-headline text-4xl text-primary font-bold flex items-center justify-center gap-3 italic">
            @mytram.yoga
          </h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {images.map((img, i) => (
            <div key={i} className="aspect-square relative group overflow-hidden bg-primary/5">
              <img src={img} alt={`IG post ${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                <span className="material-symbols-outlined text-white text-3xl">favorite</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
