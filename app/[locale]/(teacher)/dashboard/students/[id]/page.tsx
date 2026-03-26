import Link from 'next/link'

type StudentProfilePageProps = {
  params: Promise<{ id: string }>
}

export default async function StudentProfilePage({ params }: StudentProfilePageProps) {
  const { id } = await params

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-10">
      <section className="relative mb-8 overflow-hidden rounded-[2rem] bg-surface-container-low p-6 md:p-8">
        <div className="pointer-events-none absolute right-0 top-0 opacity-5">
          <span className="material-symbols-outlined text-[16rem] text-primary">spa</span>
        </div>
        <div className="flex flex-col gap-6 md:flex-row">
          <div className="h-36 w-36 overflow-hidden rounded-2xl shadow-xl md:h-44 md:w-44">
            <img
              alt="Student Profile"
              className="h-full w-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBM82b9Y7QHa5e-5-APQkzPRsLfN_h13L75rVtE76_UyzKBMN0NR7F9d-PHAm8Ms1mjrDX__CstOHMCGUKrX30Tz2cM5y4PQFbEfOPv2y_LvDsp0oi0HNUhEGZSIYiVLIIbyI4TvxgFk_0j7Q7k2sWvaWtG7L03Jh0o_8Z0VBMvRFg0Y-wy0erpqvgzl-Oek5AjCQPZTRpeip915-cE_zfroC08YQVXDpewj6qqeHlmfhGSS_uIvNzcT38dMScplZjmlfZ2RibFAUcG"
            />
          </div>

          <div className="flex-1 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <h1 className="font-headline text-6xl font-bold leading-none text-on-surface">Minh Anh Nguyen</h1>
                  <span className="rounded-full bg-secondary-fixed px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-on-secondary-fixed">
                    YTT 200h Candidate
                  </span>
                  <span className="rounded-full bg-primary-fixed px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-on-primary-fixed">
                    Premium
                  </span>
                </div>
                <p className="font-accent text-3xl italic text-stone-500">&quot;Seeking balance through Hatha and Vinyasa flow.&quot;</p>
              </div>

              <div className="flex items-center gap-2">
                <button className="rounded-full bg-surface-container-highest p-3 text-primary transition-all hover:bg-primary hover:text-on-primary">
                  <span className="material-symbols-outlined">send</span>
                </button>
                <button className="rounded-full bg-surface-container-highest p-3 text-primary transition-all hover:bg-primary hover:text-on-primary">
                  <span className="material-symbols-outlined">add_card</span>
                </button>
                <button className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-on-primary transition-opacity hover:opacity-90">
                  Assign Curriculum
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <div className="rounded-xl bg-white/50 p-4">
                <p className="mb-1 text-xs uppercase tracking-[0.14em] text-stone-400">Total Sessions</p>
                <p className="font-headline text-5xl font-bold text-primary">148</p>
              </div>
              <div className="rounded-xl bg-white/50 p-4">
                <p className="mb-1 text-xs uppercase tracking-[0.14em] text-stone-400">Available Credit</p>
                <p className="font-headline text-5xl font-bold text-secondary">VND 2.450k</p>
              </div>
              <div className="rounded-xl bg-white/50 p-4">
                <p className="mb-1 text-xs uppercase tracking-[0.14em] text-stone-400">Lifetime Value</p>
                <p className="font-headline text-5xl font-bold text-on-surface">VND 18.2M</p>
              </div>
              <div className="rounded-xl bg-white/50 p-4">
                <p className="mb-1 text-xs uppercase tracking-[0.14em] text-stone-400">Student Rating</p>
                <p className="flex items-center gap-1 font-headline text-5xl font-bold text-[#8d6b2f]">
                  4.9
                  <span className="material-symbols-outlined text-xl">star</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-8 overflow-x-auto border-b border-stone-200">
        <div className="flex min-w-max gap-8">
          <button className="border-b-2 border-primary px-1 py-4 font-semibold text-primary">Overview</button>
          <button className="px-1 py-4 text-stone-400 transition-colors hover:text-primary">Schedule</button>
          <button className="px-1 py-4 text-stone-400 transition-colors hover:text-primary">Curriculum</button>
          <button className="px-1 py-4 text-stone-400 transition-colors hover:text-primary">YTT Status</button>
          <button className="px-1 py-4 text-stone-400 transition-colors hover:text-primary">Payment History</button>
          <button className="px-1 py-4 text-stone-400 transition-colors hover:text-primary">Private Notes</button>
          <button className="flex items-center gap-2 px-1 py-4 text-stone-400 transition-colors hover:text-primary">
            <span className="material-symbols-outlined text-base">psychology</span>
            AI Insights
          </button>
        </div>
      </section>

      <section className="grid grid-cols-12 gap-8">
        <div className="col-span-12 space-y-8 lg:col-span-4">
          <div className="rounded-[2rem] bg-white p-8 shadow-sm">
            <h3 className="mb-6 font-headline text-5xl font-bold">Recent Activity</h3>
            <div className="relative space-y-5 before:absolute before:bottom-2 before:left-3 before:top-2 before:w-px before:bg-stone-100 before:content-['']">
              {[
                ['check_circle', 'bg-primary', 'Completed: Sunrise Vinyasa', 'Today, 7:00 AM'],
                ['history_edu', 'bg-[#8d6b2f]', 'Assignment Submitted: Pranayama Basics', 'Yesterday, 9:15 PM'],
                ['payments', 'bg-secondary', 'Plan Renewed: 10 Class Pack', 'Oct 24, 2023'],
                ['check_circle', 'bg-primary', 'Completed: Private Alignment Session', 'Oct 22, 2023'],
              ].map(([icon, tone, title, time]) => (
                <div key={title} className="relative pl-10">
                  <div className={`absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full text-white ${tone}`}>
                    <span className="material-symbols-outlined text-[14px]">{icon}</span>
                  </div>
                  <p className="text-base font-medium">{title}</p>
                  <p className="text-xs text-stone-400">{time}</p>
                </div>
              ))}
            </div>
            <button className="mt-8 w-full rounded-lg py-3 text-sm font-medium text-primary transition-colors hover:bg-surface-container">
              View Full Timeline
            </button>
          </div>

          <div className="rounded-[2rem] bg-surface-container-high p-8">
            <h3 className="mb-4 font-headline text-5xl font-bold">Instructor&apos;s Private Notes</h3>
            <div className="min-h-[170px] rounded-xl border-b-2 border-secondary/30 bg-white p-4 text-sm leading-relaxed text-stone-600">
              <p className="mb-2 font-accent text-2xl italic text-secondary">Teacher&apos;s Note (Oct 25):</p>
              <p>
                Minh Anh is showing great progress in hip mobility. We need to focus more on grounding techniques and stabilizing
                the core during balancing poses. She mentioned a slight tension in the right wrist today.
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-stone-400">Last edited 2h ago</span>
              <button className="flex items-center gap-1 text-sm font-semibold text-primary">
                <span className="material-symbols-outlined text-base">edit_note</span>
                Edit Note
              </button>
            </div>
          </div>
        </div>

        <div className="col-span-12 space-y-8 lg:col-span-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-[2rem] bg-white p-8 shadow-sm">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-headline text-5xl font-bold">Assigned Curriculum</h3>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold tracking-[0.1em] text-primary">72% DONE</span>
              </div>
              <div className="space-y-5">
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-medium text-stone-600">Asana Foundations</span>
                    <span className="text-stone-400">12/15 Modules</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-100">
                    <div className="h-full w-[80%] bg-primary" />
                  </div>
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-medium text-stone-600">Anatomy of Breath</span>
                    <span className="text-stone-400">4/10 Modules</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-100">
                    <div className="h-full w-[40%] bg-primary" />
                  </div>
                </div>
              </div>
              <div className="mt-6 rounded-xl border border-[#8d6b2f]/15 bg-[#8d6b2f]/5 p-4">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#8d6b2f]">workspace_premium</span>
                  <div>
                    <p className="mb-1 text-sm font-bold text-[#8d6b2f]">YTT Milestone Reached</p>
                    <p className="text-xs leading-tight text-stone-600">
                      Minh Anh has completed over 50 hours of practical training. Eligible for mid-term review.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-secondary/10 bg-secondary/5 p-8">
              <div className="absolute -bottom-6 -right-6 text-secondary/10">
                <span className="material-symbols-outlined text-9xl">psychology</span>
              </div>
              <div className="mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">auto_awesome</span>
                <h3 className="font-headline text-5xl font-bold text-secondary">AI Insights</h3>
              </div>
              <p className="mb-6 text-sm leading-relaxed text-stone-700">
                Consistent attendance in early morning sessions. Showing 15% increase in session duration month-over-month.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2 rounded-lg bg-white/70 p-3 text-xs font-medium text-secondary">
                  <span className="material-symbols-outlined text-base">trending_up</span>
                  Recommended: Yin Yoga for Recovery
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-white/70 p-3 text-xs font-medium text-secondary">
                  <span className="material-symbols-outlined text-base">notification_important</span>
                  Potential churn risk: missed 2 classes last week
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-8 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-headline text-6xl font-bold">Upcoming Schedule</h3>
              <button className="text-sm font-semibold text-primary underline decoration-secondary underline-offset-4">
                Manage Bookings
              </button>
            </div>
            <div className="space-y-4">
              {[
                ['28', 'Vinyasa Flow Level 2', '08:00 - 09:30 • Studio A', 'Confirmed', 'bg-primary/10 text-primary'],
                ['30', 'Pranayama Workshop', '18:30 - 20:00 • Online', 'Waitlist #2', 'bg-tertiary/10 text-tertiary'],
              ].map(([day, title, time, status, statusTone]) => (
                <div key={title} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-surface-container-low p-6">
                  <div className="flex items-center gap-5">
                    <div className="w-14 border-r border-stone-200 pr-5 text-center">
                      <p className="text-xs font-bold uppercase text-stone-400">Oct</p>
                      <p className="font-headline text-5xl font-bold text-primary">{day}</p>
                    </div>
                    <div>
                      <p className="font-headline text-5xl font-bold">{title}</p>
                      <p className="flex items-center gap-1 text-xs text-stone-500">
                        <span className="material-symbols-outlined text-sm">schedule</span>
                        {time}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`rounded-full px-4 py-1.5 text-xs font-bold ${statusTone}`}>{status}</span>
                    <button className="text-stone-400 transition-colors hover:text-error">
                      <span className="material-symbols-outlined">cancel</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] bg-stone-900 text-stone-100 shadow-xl md:flex">
            <div className="relative h-64 md:h-auto md:w-1/3">
              <img
                alt="YTT Practice"
                className="h-full w-full object-cover opacity-80"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkWeueau0Vhg6KiNLtnANVizW7_3FqBwtiQw1aZRKPE6tNzlDwOP1Zq9jdyd8Mkdyu-Caro2XvcPV_kGBDJcvU7MwSDCEbcKtxq86eGryZb4ohDozFLPVkHTaET6Ikdyj-7AtM66KrIha-i0M2mvqoGHeaUxkhy6p4nZO_bD7HySIzyLZOpZX_UrbA4zj3OdyEssiVzDrhDgKcmgyLjzNyofkvTn8ysfXbkWNbeVq6FpTQoqYJiOsULJRkn67_IIKHTNdm0GR4c2XF"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900 to-transparent" />
              <div className="absolute bottom-5 left-5">
                <p className="mb-1 text-xs uppercase tracking-[0.14em] text-stone-400">YTT Track</p>
                <p className="font-headline text-5xl font-bold">200h Hatha-Yoga</p>
              </div>
            </div>
            <div className="space-y-5 p-8 md:w-2/3">
              <div className="mb-3 flex items-end justify-between">
                <div>
                  <p className="font-headline text-6xl font-bold text-primary-fixed">
                    142
                    <span className="ml-1 text-3xl text-stone-500">/ 200 hrs</span>
                  </p>
                  <p className="text-sm text-stone-400">Verified Training Hours</p>
                </div>
                <button className="rounded-full border border-white/20 bg-white/10 px-6 py-2 text-sm text-white transition-colors hover:bg-white/20">
                  View Full Report
                </button>
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span>Practical Training</span>
                  <span className="text-primary-fixed">92%</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-stone-800">
                  <div className="h-full w-[92%] bg-primary-fixed" />
                </div>
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span>Anatomy &amp; Theory</span>
                  <span className="text-secondary-fixed">65%</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-stone-800">
                  <div className="h-full w-[65%] bg-secondary-fixed" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-6">
        <Link href="/dashboard/students" className="text-sm font-medium text-primary underline underline-offset-4">
          ← Quay lại danh sách học viên (ID: {id})
        </Link>
      </div>
    </div>
  )
}
