import Link from 'next/link'

const students = [
  {
    name: 'Nguyễn Thị Lan',
    email: 'lan@email.com',
    type: 'Học viên',
    typeTone: 'bg-primary/10 text-primary',
    status: 'Active',
    statusTone: 'text-primary',
    statusDot: 'bg-primary',
    credit: '8 credit',
    sessions: '23',
    lastSeen: '2h ago',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAMW-5coXXAhPW2uVNL1gQs7ljKBEZ1RZRKi09zm5U4qBlgAR9lAZuUtIqWkDJLsvg2dLn1IZ92GdVZbKFb7ofJ3dWKyJK1EPffuw0BNrsdWHcs59G-gFZZDDyOdUO1DpvKQGaD53l9ZXtiAGgxiuYFNPdGOq-IMBbnpEK_kU1IP6X0gxBplaqgBHkT1529C42K7zTh9e8HZ3JuE04OKuQJGdMqne8FGNLP3Z7hLgUTpFTw1R98kCI4v5EwKPmMkBE_BIoqYqYwmGvB',
  },
  {
    name: 'Trần Minh Hiếu',
    email: 'hieu.tm@gmail.com',
    type: 'YTT',
    typeTone: 'bg-secondary/10 text-secondary',
    status: 'Active',
    statusTone: 'text-primary',
    statusDot: 'bg-primary',
    credit: '12 credit',
    sessions: '45',
    lastSeen: '10m ago',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAJ8NZxqAq1XoYI0cJY9jvUIZDv5ZV_7VXtgCzpYlWLPFJrsR1IACdF82RI3gwXuJrtBQboCUsgL2BvsBU4llHw-0GuGW0X0VX1PNb-RjDhNV9SbAjRsvJd258OtAUAAd06CZg4wwpVPM7SrSrR0J_6o_b_pvIejovy5S9rAKF9ciWKqJ0jo8Tii0sPWJ8ohMGXZkKQM5qF5SZCr2KKVmm1NNtkIyxMpKs1YkASGzOdUq3saFKhKvOOinXuOpq8SlkyI6e07b6U0-e_',
  },
  {
    name: 'Lê Kim Oanh',
    email: 'kimoanh.yoga@vnn.vn',
    type: 'Học viên',
    typeTone: 'bg-primary/10 text-primary',
    status: 'Inactive',
    statusTone: 'text-stone-400',
    statusDot: 'bg-stone-300',
    credit: '0 credit',
    sessions: '102',
    lastSeen: '3 weeks ago',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBIVUTLc5Hs0vg5hnDk80RgV41mW1VhfQBuTtxuqKQJP53JGkuxW1QgQPEITJ9zvhuY24w4UCcp6Lf1fhS2FB70W6VzX8MVjTUXncBK2bq8nKzPvjQj5ZonU_saNIX2CJG7-mA1JOK84e45oSubeqqnoFayjVYrhgo6EVJzaJTZqg6BkdplRN0RGzuE914H4ln9ZFOo5jXlZCxnyVUr75Gny0YbpU4QQJrB1b54QXGkjaurHEr8tSHh1Hb-xxprK-wJWsMRvTmNi5YA',
  },
  {
    name: 'Phạm Văn Hưng',
    email: 'hung.pham@outlook.com',
    type: 'YTT',
    typeTone: 'bg-secondary/10 text-secondary',
    status: 'Active',
    statusTone: 'text-primary',
    statusDot: 'bg-primary',
    credit: '20 credit',
    sessions: '15',
    lastSeen: 'Just now',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBpI1Q-VAeVFazLaRxCrHw-rJHKewbybX_d0DCWLgkx1t3mB1R6VXtB6NrkY-KYyPu12aDBJAV0spKjR6LZyh_UJQxEynNSXUkXYZjGxjUEau74vyW2Pw5ZekMYoiN8pjM5IjWO0qWV5dtWwQ1AoG3-bP2OBtVHfP2IpJLvrc1EVa0drysHYVB_6pl-XKEenOZoNkX9Nb7mIvbh8KxoVnDTfBcrU6aqQq3t9biJPBEr5jqiMWsbS5x1dKGKXPDcEbvEW9WTkNCN1oWq',
  },
  {
    name: 'Đặng Phương Thảo',
    email: 'thao.dp92@gmail.com',
    type: 'Học viên',
    typeTone: 'bg-primary/10 text-primary',
    status: 'Active',
    statusTone: 'text-primary',
    statusDot: 'bg-primary',
    credit: '5 credit',
    sessions: '31',
    lastSeen: '1d ago',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDVJx4UCVmiqGxUuqrDThy_MKo4xsRN9m7kVtZfotI0JAjnrlonCKxYyWg3wLXBSKciHS4vU09nKa6R5DtpVYc1T1KzKztewW2DMUvOQ3HVVx_C7ht-xr9KGj2BxGKkfGr0vnsttvpkunFXTO52LjyIn8RFVPfgrnpTu9EUeEo4AYcUxGrq3YmU1rwST_tH-KphiMg4IQtxEZDcOu-29G4umfY11gt0_9_7rmvh-kVMSGxZHBFc9V0DC9Ng6RaUgCIsdNpnnkk0k7CE',
  },
]

export default function StudentsPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-8 sm:px-6 lg:px-10">
      <section className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <nav className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-stone-400">
            <span>Hệ thống</span>
            <span className="material-symbols-outlined text-[10px]">chevron_right</span>
            <span className="text-primary/70">Danh sách học viên</span>
          </nav>
          <h1 className="font-headline text-7xl leading-none text-primary">Học viên</h1>
          <div className="mt-5 flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span className="text-sm font-medium text-on-surface">38 đang hoạt động</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-secondary" />
              <span className="text-sm font-medium text-on-surface">8 YTT</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-stone-300" />
              <span className="text-sm font-medium text-on-surface-variant">5 không hoạt động</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-full bg-surface-container-high px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-surface-container-highest">
            <span className="material-symbols-outlined text-lg">file_download</span>
            Xuất CSV
          </button>
          <button className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-on-primary shadow-lg shadow-primary/10 transition-all hover:shadow-primary/20">
            <span className="material-symbols-outlined text-lg">person_add</span>
            Thêm học viên
          </button>
        </div>
      </section>

      <section className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-[1.25rem] bg-surface-container-low p-4">
        <div className="flex flex-wrap items-center gap-3">
          {['Trạng thái', 'Nhãn (Tags)', 'Lộ trình học'].map((filter, idx) => (
            <div
              key={filter}
              className="flex cursor-pointer items-center gap-2 rounded-full border border-outline-variant/20 bg-surface-container-lowest px-4 py-2 text-sm font-medium text-on-surface-variant transition-colors hover:bg-white"
            >
              <span className="material-symbols-outlined text-lg">
                {idx === 0 ? 'tune' : idx === 1 ? 'sell' : 'menu_book'}
              </span>
              {filter}
              <span className="material-symbols-outlined text-lg">expand_more</span>
            </div>
          ))}
          <div className="mx-1 h-6 w-px bg-stone-300" />
          <button className="text-xs font-bold uppercase tracking-[0.14em] text-secondary transition-opacity hover:opacity-80">
            Xóa tất cả lọc
          </button>
        </div>
        <div className="flex items-center gap-2">
          <span className="mr-2 text-sm text-stone-500">
            Đã chọn: <strong className="text-primary">0</strong>
          </span>
          <button disabled className="rounded-full p-2 text-stone-400 transition-colors disabled:opacity-30">
            <span className="material-symbols-outlined">delete</span>
          </button>
          <button disabled className="rounded-full p-2 text-stone-400 transition-colors disabled:opacity-30">
            <span className="material-symbols-outlined">mail</span>
          </button>
        </div>
      </section>

      <section className="overflow-hidden rounded-[2rem] bg-surface-container-lowest shadow-sm shadow-stone-200/50">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-stone-100 bg-surface-container/30">
                <th className="w-12 px-6 py-5">
                  <input type="checkbox" className="h-4 w-4 rounded border-outline bg-transparent text-primary focus:ring-primary/20" />
                </th>
                <th className="px-4 py-5 text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">Học viên</th>
                <th className="px-4 py-5 text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">Email</th>
                <th className="px-4 py-5 text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">Loại</th>
                <th className="px-4 py-5 text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">Trạng thái</th>
                <th className="px-4 py-5 text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">Credit</th>
                <th className="px-4 py-5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">Buổi học</th>
                <th className="px-4 py-5 text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">Lần cuối</th>
                <th className="px-6 py-5 text-right" />
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {students.map((student) => (
                <tr key={student.email} className="group transition-colors duration-200 hover:bg-surface-container-low">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="h-4 w-4 rounded border-outline bg-transparent text-primary focus:ring-primary/20" />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <img alt={student.name} src={student.avatar} className="h-10 w-10 rounded-full object-cover ring-2 ring-primary/5" />
                      <Link
                        href={`/dashboard/students/${encodeURIComponent(student.email)}`}
                        className="text-sm font-semibold text-on-surface hover:text-primary hover:underline"
                      >
                        {student.name}
                      </Link>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm font-medium text-on-surface-variant">{student.email}</td>
                  <td className="px-4 py-4">
                    <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase ${student.typeTone}`}>{student.type}</span>
                  </td>
                  <td className="px-4 py-4">
                    <div className={`flex items-center gap-1.5 text-xs font-semibold ${student.statusTone}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${student.statusDot}`} />
                      {student.status}
                    </div>
                  </td>
                  <td className="px-4 py-4 font-headline text-3xl italic text-on-surface">{student.credit}</td>
                  <td className="px-4 py-4 text-center text-sm font-medium text-on-surface-variant">{student.sessions}</td>
                  <td className="px-4 py-4 text-xs font-medium text-stone-400">{student.lastSeen}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-stone-300 transition-colors hover:text-primary">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-stone-100 bg-surface-container/20 p-6 md:flex-row">
          <p className="text-xs font-medium text-stone-500">Hiển thị 1 - 5 trong số 51 học viên</p>
          <div className="flex items-center gap-2">
            <div className="mr-4 flex items-center gap-1">
              <span className="text-xs text-stone-400">Số hàng mỗi trang:</span>
              <select className="cursor-pointer border-none bg-transparent text-xs font-bold text-primary focus:ring-0">
                <option>10</option>
                <option>20</option>
                <option>50</option>
              </select>
            </div>
            <button disabled className="flex h-9 w-9 items-center justify-center rounded-full text-stone-400 disabled:opacity-30">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-on-primary shadow-md">1</button>
            <button className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-medium text-on-surface-variant transition-colors hover:bg-surface-container-high">
              2
            </button>
            <button className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-medium text-on-surface-variant transition-colors hover:bg-surface-container-high">
              3
            </button>
            <span className="px-1 text-stone-400">...</span>
            <button className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-medium text-on-surface-variant transition-colors hover:bg-surface-container-high">
              6
            </button>
            <button className="flex h-9 w-9 items-center justify-center rounded-full text-stone-400 transition-colors hover:bg-surface-container-high">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </section>

      <section className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="group relative overflow-hidden rounded-[2rem] bg-surface-container/40 p-10 md:col-span-2">
          <div className="absolute right-0 top-0 p-8 opacity-10 transition-opacity group-hover:opacity-20">
            <span className="material-symbols-outlined text-[120px] text-primary">psychology</span>
          </div>
          <h3 className="mb-4 font-headline text-5xl text-primary">Trợ lý AI - Gợi ý chăm sóc</h3>
          <p className="mb-8 max-w-3xl font-accent text-3xl italic leading-relaxed text-on-surface-variant">
            &quot;Phân tích dữ liệu cho thấy 5 học viên mới có dấu hiệu giảm tần suất tập luyện trong 2 tuần qua. Hãy cân nhắc gửi một thông điệp khích lệ hoặc ưu đãi khóa thiền đặc biệt.&quot;
          </p>
          <button className="group/btn flex items-center gap-2 text-sm font-bold text-secondary">
            Xem danh sách gợi ý
            <span className="material-symbols-outlined transition-transform group-hover/btn:translate-x-1">arrow_forward</span>
          </button>
        </div>

        <div className="flex flex-col items-center justify-center rounded-[2rem] border border-outline-variant/30 bg-white/40 p-8 text-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-tertiary/10">
            <span className="material-symbols-outlined text-3xl text-tertiary">lightbulb</span>
          </div>
          <h4 className="mb-2 font-headline text-4xl font-bold text-on-surface">Mẹo Dashboard</h4>
          <p className="mb-6 text-sm leading-relaxed text-stone-500">
            Sử dụng nhãn (Tags) để phân loại học viên theo nhu cầu: &quot;Trị liệu lưng&quot;, &quot;Giảm stress&quot; hoặc
            &quot;Mục tiêu YTT&quot;.
          </p>
          <a href="#" className="text-xs font-bold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
            Tìm hiểu thêm
          </a>
        </div>
      </section>
    </div>
  )
}
