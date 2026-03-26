import { Link } from '@/i18n/routing'
import { 
  Share2, 
  Bookmark, 
  ChevronRight, 
  CheckCircle2, 
  Lightbulb, 
  Lock, 
  Forward, 
  Link as LinkIcon, 
  Mail,
  List,
  Heart
} from 'lucide-react'

export default function BlogFeaturePage() {
  return (
    <div className="bg-background text-on-surface font-body selection:bg-secondary/20 min-h-screen">
      {/* Reading Progress Bar (Simulated) */}
      <div className="fixed top-0 left-0 w-full z-[60] h-1 bg-surface-container-highest">
        <div className="h-full bg-secondary w-[45%]" />
      </div>

      <main className="pt-32 pb-20 px-6 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-16">
          {/* Article Content Column */}
          <article className="max-w-[720px] mx-auto lg:mx-0">
            {/* Header Section */}
            <header className="mb-12">
              <nav className="flex items-center gap-2 text-on-surface-variant text-sm mb-8 font-label">
                <Link className="hover:text-secondary transition-colors" href="/">Trang chủ</Link>
                <ChevronRight size={14} className="opacity-40" />
                <Link className="hover:text-secondary transition-colors" href="/blog">Blog</Link>
                <ChevronRight size={14} className="opacity-40" />
                <span className="text-secondary opacity-60">Triết lý Yoga</span>
              </nav>
              
              <h1 className="text-5xl md:text-6xl font-headline text-primary leading-tight mb-6 font-bold">
                Nghệ thuật của hơi thở: Tìm lại sự tĩnh tại giữa đời thường
              </h1>
              <p className="font-accent text-2xl text-on-surface-variant italic mb-8">
                Một hành trình khám phá Pranayama và cách nó biến đổi tâm trí chúng ta trong từng khoảnh khắc bận rộn.
              </p>
              
              <div className="flex flex-wrap items-center justify-between gap-6 pt-8 border-t border-surface-container-highest">
                <div className="flex items-center gap-4">
                  <img 
                    alt="Author" 
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-surface-container-high" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtyFZfOjysIdNmZb0qDinBUnt7VHMQEiwbTPeYp8oA8Nv8nQwiIuIN0rwreeD8xfnpf8HXR5Kwy25YMOhq41EOFrTKBkBxAZkeXFACNIJg51E3GBvxoqBWG5YwqTVlXtJqvLm4eACvThkjvW4R3Rtll6_vus-Ekg7J5JZ0loz7wzS0dZS-9J9jIc_R-IK7F5Cc9exZvr4e75vyymnPwlIWzchrLTC9eFkTpuuBKQINgZbm_btW0SaeMizC5Iangx9F1KAE0qxT2TGb"
                  />
                  <div>
                    <div className="font-medium text-lg">Mỹ Trầm</div>
                    <div className="text-sm text-on-surface-variant">Ngày 12 tháng 10, 2023 • 8 phút đọc</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="w-11 h-11 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-secondary hover:text-on-secondary transition-all">
                    <Share2 size={20} />
                  </button>
                  <button className="w-11 h-11 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-secondary hover:text-on-secondary transition-all">
                    <Bookmark size={20} />
                  </button>
                </div>
              </div>
            </header>

            {/* Hero Image */}
            <figure className="mb-16 -mx-6 md:mx-0">
              <div className="overflow-hidden rounded-none md:rounded-3xl shadow-2xl shadow-primary/5">
                <img 
                  alt="Hero" 
                  className="w-full aspect-[16/9] object-cover hover:scale-105 transition-transform duration-1000" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHIaISrWOhADbZNSQsVcKbCfiDrjqS2WhaMfURy97YeD-4IFEg4RpKAgFLepAFlD8QpmVImZpUqOYBQWPmxEjef4C0B0_pvEbJLjD0SfbdUs6ONL2tTu9w7kXI62RMKjY-Nn3ojYgD3WCzmiJ7QSloMidvDviFnJREudSxBVBZDfVZr0o6pt04WFexFQMjsNnfCGuifDae27ly_4z2wf_5akfvwjJC5QdA-SzUJNXkRbZOfm8HA6z-eqLTX8CDoHSQJx_FUzEXYwIG"
                />
              </div>
              <figcaption className="mt-6 text-center text-sm text-on-surface-variant font-accent italic">
                &quot;Hơi thở là cầu nối giữa cơ thể và tâm trí.&quot; — Pranayama Essentials
              </figcaption>
            </figure>

            {/* Article Body */}
            <div className="text-on-surface leading-relaxed text-lg lg:text-xl font-body">
              <p className="mb-8 first-letter:text-7xl first-letter:font-headline first-letter:mr-3 first-letter:float-left first-letter:text-primary first-letter:font-bold first-letter:leading-[0.8] pt-1">
                Trong sự náo nhiệt của cuộc sống hiện đại, chúng ta thường quên mất một điều cơ bản nhất để duy trì sự sống: hơi thở. Pranayama, nghệ thuật kiểm soát hơi thở trong Yoga, không chỉ là những bài tập kỹ thuật, mà là một lời mời gọi quay trở về với chính mình.
              </p>
              <p className="mb-12">
                Nhiều người tìm đến Yoga để rèn luyện sự dẻo dai của cơ bắp, nhưng chính khả năng làm chủ hơi thở mới là chìa khóa mở ra cánh cửa của sự bình an nội tại. Khi chúng ta thở chậm lại, hệ thần kinh cũng dần lắng xuống, nhường chỗ cho sự hiện diện đích thực.
              </p>
              
              <h2 className="text-3xl md:text-4xl font-headline text-primary border-l-4 border-secondary pl-6 my-12 font-bold leading-tight">
                Lợi ích của việc thở trong chánh niệm
              </h2>
              <p className="mb-8">
                Hơi thở không chỉ cung cấp oxy; nó là dòng năng lượng (Prana) nuôi dưỡng từng tế bào. Dưới đây là những chuyển biến tích cực mà bạn có thể cảm nhận:
              </p>
              
              <ul className="space-y-5 mb-12">
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="text-secondary mt-1 flex-shrink-0" size={24} />
                  <span>Giảm đáng kể nồng độ cortisol (hormone gây căng thẳng) trong máu.</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="text-secondary mt-1 flex-shrink-0" size={24} />
                  <span>Cải thiện khả năng tập trung và sự sáng suốt của trí tuệ.</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="text-secondary mt-1 flex-shrink-0" size={24} />
                  <span>Cân bằng cảm xúc và tăng cường hệ miễn dịch tự nhiên.</span>
                </li>
              </ul>
              
              <blockquote className="bg-surface-container-low border-r-4 border-secondary p-10 md:p-14 my-16 rounded-3xl italic font-accent text-3xl text-on-surface-variant leading-relaxed shadow-sm">
                &quot;Khi hơi thở bất ổn, tâm trí cũng bất ổn. Khi hơi thở được điều hòa, tâm trí sẽ tìm thấy sự tĩnh lặng.&quot;
                <cite className="block mt-6 text-sm font-label font-bold not-italic uppercase tracking-widest text-secondary">— Hatha Yoga Pradipika</cite>
              </blockquote>
              
              <h3 className="text-2xl md:text-3xl font-headline text-primary mb-8 font-bold">Bắt đầu từ những bước nhỏ nhất</h3>
              
              {/* Tip Box */}
              <div className="bg-primary/5 p-8 md:p-10 rounded-3xl border border-primary/10 mb-12 group transition-colors hover:bg-primary/[0.08]">
                <div className="flex items-center gap-3 text-primary mb-6">
                  <Lightbulb size={24} className="fill-primary" />
                  <span className="font-bold uppercase tracking-widest text-sm">Lời khuyên của Mỹ Trầm</span>
                </div>
                <p className="text-lg text-on-surface-variant italic leading-relaxed mb-0">
                  Hãy dành 5 phút mỗi sáng ngay sau khi thức dậy để quan sát hơi thở mà không phán xét. Đừng cố gắng thay đổi nó ngay lập tức, chỉ cần nhận biết nó đang đi vào và đi ra.
                </p>
              </div>

              {/* Blurred Content (Gated State) */}
              <div className="relative mt-16">
                <div className="blur-xl pointer-events-none select-none opacity-40 space-y-8">
                  <p className="mb-6">
                    Bây giờ chúng ta sẽ đi sâu vào kỹ thuật Nadi Shodhana, hay còn gọi là thở luân phiên qua từng lỗ mũi. Đây là bài tập quan trọng giúp cân bằng hai bán cầu não và thanh lọc các dòng năng lượng trong cơ thể...
                  </p>
                  <p>
                    Kỹ thuật này yêu cầu một tư thế ngồi thẳng, vai thư giãn và sự tập trung cao độ vào điểm giữa hai chân mày. Bạn sẽ sử dụng ngón cái và ngón nhẫn của bàn tay phải để điều khiển...
                  </p>
                </div>
                
                {/* Members Only Gate */}
                <div className="absolute inset-0 flex items-center justify-center -mt-20">
                  <div className="bg-surface-container-highest/90 p-10 md:p-14 rounded-3xl shadow-2xl w-full max-w-lg text-center border border-white/50 backdrop-blur-md">
                    <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-8">
                      <Lock className="text-secondary" size={32} />
                    </div>
                    <h3 className="text-3xl font-headline text-primary mb-5 font-bold">Nội dung dành cho thành viên</h3>
                    <p className="text-on-surface-variant mb-10 leading-relaxed">Hãy đăng ký để đọc tiếp bài viết chuyên sâu này và nhận được những đặc quyền riêng biệt:</p>
                    <ul className="text-left space-y-4 mb-10 text-sm md:text-base">
                      <li className="flex items-center gap-3">
                        <CheckCircle2 className="text-primary" size={20} /> 
                        <span>Toàn quyền truy cập hơn 500+ bài viết chuyên sâu.</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <CheckCircle2 className="text-primary" size={20} /> 
                        <span>Thư viện video hướng dẫn thiền và Pranayama.</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <CheckCircle2 className="text-primary" size={20} /> 
                        <span>Bản tin cuối tuần với các triết lý thực hành độc quyền.</span>
                      </li>
                    </ul>
                    <div className="flex flex-col gap-4">
                      <button className="bg-primary text-on-primary py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:scale-[1.02] transition-transform shadow-lg shadow-primary/20">
                        Đăng ký thành viên
                      </button>
                      <button className="text-primary font-semibold hover:underline underline-offset-4 decoration-primary/30 py-3">
                        Đăng nhập để xem tiếp
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tags/Footer of Article */}
            <footer className="mt-32 pt-12 border-t border-surface-container-highest">
              <div className="flex flex-wrap gap-3 mb-16">
                {['Pranayama', 'Wellness', 'Triết lý Yoga', 'Thiền'].map(tag => (
                  <Link 
                    key={tag}
                    href={`/blog/tag/${tag.toLowerCase()}`}
                    className="px-6 py-2 bg-surface-container-low rounded-full text-sm text-on-surface-variant hover:bg-secondary/10 hover:text-secondary transition-all"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
              
              {/* Author Bio Card */}
              <div className="bg-surface-container-low p-10 md:p-12 rounded-3xl flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left transition-transform hover:scale-[1.01] duration-500">
                <img 
                  alt="Author Large" 
                  className="w-32 h-32 rounded-full object-cover shadow-xl grayscale hover:grayscale-0 transition-all duration-700" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8c4Jx7kICmIN7S0k2T_yonppv8jVUafWA9FtanJr-fLgPJAdSTcnSoi--ha3xFNkQPZQ5mfUkaWuTAdqvsfzu4OQFBi6OkwoqTLcji35QHxTRO7PASTtdtxqKH1nYqdH8t7TJjxuvYMxvYAsgC2Dzf7LKaTlBTPSjfQZyDU4hUbjbcJHN07nQQjzQc76tMTIX47jkXKlfqNvha0VTK3CnEYXe-hNEH1cX4VxuE10Y1HuQn6JqXN4l3S7eQW3sFx8LVQux-eRyW_-i"
                />
                <div className="flex-1">
                  <h4 className="text-3xl font-headline text-primary mb-3 font-bold">Về Mỹ Trầm</h4>
                  <p className="text-on-surface-variant mb-6 leading-relaxed">
                    Người thực hành và chia sẻ về lối sống tỉnh thức qua Yoga và thiền định. Với hơn 10 năm kinh nghiệm, Trầm tin rằng hạnh phúc thật sự nằm ở khả năng quay về với chính mình trong từng khoảnh khắc hiện tại.
                  </p>
                  <div className="flex justify-center md:justify-start gap-4">
                    <button className="text-primary hover:text-secondary transition-colors"><LinkIcon size={20} /></button>
                    <button className="text-primary hover:text-secondary transition-colors"><Mail size={20} /></button>
                  </div>
                </div>
              </div>
            </footer>
          </article>

          {/* Sidebar Column */}
          <aside className="hidden lg:block">
            <div className="sticky top-40 space-y-16">
              {/* Table of Contents */}
              <section className="bg-surface-container-low p-8 rounded-3xl border border-surface-variant/20">
                <h4 className="font-headline text-xl text-primary mb-8 flex items-center gap-3 font-bold">
                  <List size={20} className="text-secondary" />
                  Mục lục bài viết
                </h4>
                <ul className="space-y-5 text-sm md:text-base text-on-surface-variant border-l border-surface-container-highest">
                  {[
                    { label: 'Nghệ thuật hơi thở', active: true },
                    { label: 'Lợi ích trong chánh niệm' },
                    { label: 'Kỹ thuật Nadi Shodhana' },
                    { label: 'Lời kết & Thực hành' }
                  ].map((item, idx) => (
                    <li 
                      key={idx} 
                      className={`pl-5 border-l-2 transition-all hover:text-secondary hover:border-secondary cursor-pointer ${item.active ? 'border-secondary font-bold text-secondary' : 'border-transparent'}`}
                    >
                      {item.label}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Share Section */}
              <section className="px-4">
                <h4 className="font-headline text-xl text-primary mb-8 font-bold">Chia sẻ tri thức</h4>
                <div className="flex gap-4">
                  {[Share2, LinkIcon, Mail].map((Icon, i) => (
                    <button key={i} className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary hover:bg-secondary hover:text-on-secondary transition-all shadow-sm hover:shadow-md active:scale-95">
                      <Icon size={20} />
                    </button>
                  ))}
                </div>
              </section>

              {/* Newsletter */}
              <section className="bg-secondary p-10 rounded-3xl text-on-secondary shadow-xl shadow-secondary/20 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-700" />
                <h4 className="font-headline text-3xl mb-4 font-bold relative z-10 italic">Gói ghém an yên</h4>
                <p className="text-sm opacity-90 mb-8 leading-relaxed relative z-10">
                  Nhận bài viết về Yoga và lối sống chánh niệm vào mỗi tối Chủ nhật hàng tuần.
                </p>
                <form className="space-y-4 relative z-10">
                  <input 
                    className="w-full bg-white/20 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-white/50 text-sm placeholder:text-white/40 focus:bg-white/30 transition-all outline-none" 
                    placeholder="Email của bạn..." 
                    type="email" 
                  />
                  <button className="w-full bg-white text-secondary py-4 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-surface-bright transition-colors shadow-lg active:scale-95">
                    Đăng ký ngay
                  </button>
                </form>
              </section>
            </div>
          </aside>
        </div>

        {/* Related Posts Grid */}
        <section className="mt-40 border-t border-surface-container-highest pt-24">
          <div className="flex items-center justify-between mb-16">
            <h2 className="text-4xl md:text-5xl font-headline text-primary font-bold">
              Có thể bạn <span className="italic font-normal">quan tâm</span>
            </h2>
            <Link 
              href="/blog" 
              className="group text-secondary font-bold flex items-center gap-2 hover:gap-4 transition-all uppercase tracking-widest text-xs"
            >
              Xem tất cả blog 
              <Forward size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { 
                tag: 'Thực hành', 
                title: '5 tư thế yoga giúp ngủ ngon và sâu hơn', 
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDISc_bP2bzX0NK12Odr8oLvh5zTvOcvmYUPkhNhVTscZhKx-xJS80g23U0RV053DfLMxT6BWqEKwx6upPF5jmDKMQC6j8HP_AgtdETosDqnM6kayueCyz6rsBLc56qWSlGnClTj1ktoXSFwAVGU-qCTt0woz0IPsiRbn4Kk0_j0mDTyaFbDVfliqTZDE5n0R3XaYHfoNvDtMYmPTlPgk2edoqB9HU4DqxCez9fkRTDF31OjmlxzFvBCqDUOHCx5bGpiE9-XD-sSbSb' 
              },
              { 
                tag: 'Lối sống', 
                title: 'Cách tạo dựng không gian thiền tại nhà', 
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9JrUVlvc_cBQGHi5eK0bWEQQrhnEM9teAWP1ayqcKsbOXNCOZ_RqdEIXdV5Q_cGlVXX91zB1IixDTCEYQIJ0pwJ0eyRkrk-sid8LWuEAXD3jVi8VICiF0j1XBiD43uYkei3JIj245FMH7_h13iSGFIVnDmUIpQvMYlXRcmyuZI_BfvUbNMUBJvzloT8FY_kqSLA8tgnpAtzeiCS5JeTq5LhxZJQvmPGzOENk8w0e4-rvIYkWMS4Xny2n9Go0PXFWHZvh6uIgM4nJq' 
              },
              { 
                tag: 'Triết lý', 
                title: 'Yama và Niyama: Đạo đức trong Yoga', 
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3vGtnbbnnSFBe6Iqd_O5pxywLo8Z1ghry5hwEq2PxcIKIub4h9v4ROhFST3ZBQrAYGqWoJuJjHuBxhDws5rP2IKu46exToNtC_RVxbQyxsbuBE21IG7YMiwck_ed926NcQJbHKR1erH8D3KTLTatjWdGH2NwcdTOgBvdhyruyjq6ajzGhFb7rrpPE0loHMUQvPKvfW6lxnggjEUHoTSwJhTXzbU19j8gyXbHyA1WzwnuY7Lf0mOOctNeyt4tRj6SqiiaYs0lUrQJL' 
              }
            ].map((post, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="overflow-hidden rounded-3xl mb-8 shadow-lg shadow-primary/5 aspect-[4/3]">
                  <img 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-95 group-hover:brightness-105" 
                    src={post.img} 
                  />
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-secondary font-bold bg-secondary/10 px-3 py-1 rounded-full">{post.tag}</span>
                <h3 className="text-2xl font-headline text-primary mt-6 group-hover:text-secondary transition-colors font-bold leading-snug">
                  {post.title}
                </h3>
              </div>
            ))}
          </div>
        </section>

        {/* Instagram Grid Section */}
        <section className="mt-40 -mx-6 md:-mx-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-y border-surface-container-highest">
            {[
              'https://lh3.googleusercontent.com/aida-public/AB6AXuAStZv-UXW9O_8iLlcKuYSgMK5cdhHTklL7_lXcd7vOp4xFNNSnOtYucrS21zPb5sFEW-aYo97hWKybMLGcjrktoMtDeRdFZahoW_Qmt4CVHc6aDTDs-kE2UKJjwBcPk2OpiGvQow4WD7XZblXzQgfe-uOIWawvnTZ_9cRP7GwsrSEngLRYlO6FfIHmd6n2g4R7oAIm1n50mLHP-QTChgIUc3IxBnHNWm7b8xLPnTocMd5Gup2vALRru7ZFHCyu9N-2iq477IPU8aVx',
              'https://lh3.googleusercontent.com/aida-public/AB6AXuCFbltO7eFT9zjOH0RLJowhsxN3wPUm2z8TIBOp4vsnz2rSWlgPaGs0dHTK6KYJZaTLbd-ASCoO57ze2MWOl3wMSiW-LojI79KmpC-853mpd3gLGzUnkgHig_PhCBhcjXFf3T-HGD7RW4TcdtugLSMSj6V6D5vW3WjORn3NxWL6xpdkW0zwv_J6YSC5fKx_WSGPdbm_WPRhSIyjL0uqKc-XSLXyiGpXxWPOBEUU-tWC_mIu2JgR1XxP37Dnf3LF4UtxuX5EG7hU2S2D',
              'https://lh3.googleusercontent.com/aida-public/AB6AXuDJcY8ZaOhM7IFBDT_IpWmeInov6-xx52U6smLdv-p5jPQGm6xO_KmgOASEcFzlo1UqCyv4QwBpZ9-6wYBVayBwAt1xUSC5YFeHfG510xXzaZ6ybIDfdKLZzrOjVX6LVofk_CwyWfHqec0NpuRmGD0amkdA7xgCfjoOKqeBgm0GLXoI4C0otIpBCq9uN-A4Cj97gKRP_Ok-kRQ5oLwfetfbGcHlDnVIsOb42PopL5NdOfsaTeDzvioThUvXiN4McN1k5tH-rlxBpYW4',
              'https://lh3.googleusercontent.com/aida-public/AB6AXuCXFPjj8H5gH-ZMaf7duY2Na_1O_HygEafpgYPxRqTMI-Xhsvb5q24lEeYOqngjAF7W7FZMQd86B0wIGbrC6G7uYqm_8rW03nJTMV23uoiATpiYnb69YnTPDgwIUVGxSE7EL9iCteLWK34_gN3ATeuV8ZaZPFsAPj4J8x8puY7NJdvihpfRR4Vmle59K6gnMU1ndq0ONZDPWwhF9_bu6EIyz6FkSgFSgaB0lv5hY2c8KR4v2FPqlswlHnQI1Fepynx9aI8Kzh9Iumky',
              'https://lh3.googleusercontent.com/aida-public/AB6AXuDqgsOn6v3qRfn-Piw-yKff5m2FiwQQ-aSzfxIJHv9cBTnhklFMqjI7SBHs4hWPdxGZiUj_fpPIzCqGxqrtYUtLTaj_mxn_1jlAC3IbD0qZJXFKRSRg_9_mVWFHHlo7F24yRWzl9UD1tJEwtYKIJp30unFgsf4akSrxmOAp5FKSXVjpmZ9v8eWIkZfMdultgx1jX-ZrS7pvyEc5Nwo6OMV9eBKx2tnPSQCaHNAAdWVo4RmAAjvx2OWumplWvpwaJQonHnvID8jXc-1z',
              'https://lh3.googleusercontent.com/aida-public/AB6AXuDImPxbnhaDJ555dINV4vI_t6ayEhhoOQy1kLke_doDlEgIJSFBESyMmMBJv35BgnUJ4Z_ovWIEgVpFobY16GHBwQqnkOsd1AufBb2o5pIs9Oky1G35_48-sOWU_xYW2tNi7IvAm88rXgPfUakGbk5aiF98EdxJWqGb0uZlLqlzIm9izyC9XOLQR2_YbSdlk_Lnv1n_XhyNWmsvCR1IqfsRRDXic7UmnCcRg0cIwN4mDaaWje7JgonK2v1oXkpbjuUJ_t3q970bBlDa'
            ].map((src, i) => (
              <div key={i} className="group relative aspect-square overflow-hidden cursor-pointer">
                <img 
                  alt={`Instagram ${i + 1}`} 
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110" 
                  src={src} 
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition group-hover:opacity-100">
                  <Heart size={32} className="text-white fill-white" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
