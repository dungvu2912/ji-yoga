import Link from 'next/link'

export default function SchedulePreview() {
  const today = [
    { time: '05:30 - 06:45', name: 'Yoga Chuyên Sâu', level: 'Nâng cao', type: 'Offline' },
    { time: '08:00 - 09:15', name: 'Yoga Trị Liệu', level: 'Cơ bản', type: 'Hybrid' },
    { time: '17:30 - 18:45', name: 'Hatha Yoga', level: 'Mọi cấp độ', type: 'Offline' },
    { time: '19:00 - 20:15', name: 'Yin Yoga & Thiền', level: 'Thư giãn', type: 'Online' },
  ]

  return (
    <section className="section-padding bg-surface-container-low">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="w-full lg:w-1/3">
            <span className="text-secondary font-medium tracking-widest uppercase text-xs mb-4 block">Lịch tập luyện</span>
            <h2 className="font-headline text-4xl text-primary font-bold mb-6">Bắt đầu ngày mới đầy năng lượng</h2>
            <p className="text-on-surface-variant mb-8 leading-relaxed">
              Chúng tôi cung cấp đa dạng các khung giờ tập luyện phù hợp với cả người bận rộn. Bạn có thể chọn học trực tiếp tại studio hoặc qua zoom tiện lợi.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-primary font-medium">
                <span className="material-symbols-outlined text-secondary">location_on</span>
                32 Đặng Tất, P. Tân Định, Quận 1
              </div>
              <div className="flex items-center gap-3 text-primary font-medium">
                <span className="material-symbols-outlined text-secondary">videocam</span>
                Học qua Zoom (Hybrid classes)
              </div>
            </div>
            <Link 
              href="/classes" 
              className="mt-10 inline-block bg-primary text-on-primary px-8 py-4 rounded-full font-medium hover:bg-primary-900 transition-colors"
            >
              Xem lịch chi tiết
            </Link>
          </div>

          <div className="w-full lg:w-2/3 bg-white rounded-3xl shadow-xl shadow-primary/5 overflow-hidden border border-primary/5">
            <div className="bg-primary p-6 text-on-primary flex justify-between items-center">
              <h3 className="font-bold text-lg">Lịch học hôm nay</h3>
              <span className="bg-white/20 px-3 py-1 rounded-lg text-sm font-medium">Thứ Năm, 28-03</span>
            </div>
            <div className="divide-y divide-primary/5">
              {today.map((item, i) => (
                <div key={i} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-surface-container-lowest transition-colors group">
                  <div className="flex items-center gap-6">
                    <span className="font-mono text-secondary font-bold text-lg min-w-[120px]">{item.time}</span>
                    <div>
                      <h4 className="font-bold text-primary text-xl group-hover:text-secondary transition-colors">{item.name}</h4>
                      <p className="text-on-surface-variant text-sm flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                        {item.level}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      item.type === 'Online' ? 'bg-blue-100 text-blue-700' : 
                      item.type === 'Offline' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {item.type}
                    </span>
                    <button className="material-symbols-outlined text-primary/30 hover:text-secondary transition-colors">
                      calendar_add_on
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
