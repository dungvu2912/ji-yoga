export default function SocialProofTicker() {
  const features = [
    { icon: 'spa', label: 'Yoga Phục Hồi' },
    { icon: 'self_improvement', label: 'Yoga Cân Bằng' },
    { icon: 'workspace_premium', label: 'YTT 200h' },
    { icon: 'stars', label: '120+ học viên' },
  ]

  return (
    <section className="bg-secondary py-6 overflow-hidden border-y border-white/10">
      <div className="flex animate-marquee gap-16 items-center whitespace-nowrap">
        <div className="flex gap-16 items-center shrink-0">
          {features.map((feature, i) => (
            <span key={i} className="text-on-secondary flex items-center gap-3 font-medium tracking-wide">
              <span className="material-symbols-outlined fill-current">{feature.icon}</span>
              {feature.label}
            </span>
          ))}
        </div>
        {/* Duplicate for seamless loop */}
        <div className="flex gap-16 items-center shrink-0">
          {features.map((feature, i) => (
            <span key={`dup-${i}`} className="text-on-secondary flex items-center gap-3 font-medium tracking-wide">
              <span className="material-symbols-outlined fill-current">{feature.icon}</span>
              {feature.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
