import Link from 'next/link'

type Product = {
  name: string
  validity: string
  sessions: string
  price: string
}

type Integration = {
  name: string
  icon: string
  iconTone: string
  bgTone: string
}

const products: Product[] = [
  { name: 'Introductory Bloom', validity: 'Hiệu lực 30 ngày từ lúc mua', sessions: '5', price: '1,200,000 ₫' },
  { name: 'Consistent Practice', validity: 'Hiệu lực 90 ngày từ lúc mua', sessions: '12', price: '2,500,000 ₫' },
  { name: 'Deep Immersion', validity: 'Không giới hạn trong 6 tháng', sessions: '∞', price: '12,000,000 ₫' },
]

const integrations: Integration[] = [
  { name: 'Zoom', icon: 'videocam', iconTone: 'text-blue-600', bgTone: 'bg-blue-50' },
  { name: 'Google Calendar', icon: 'calendar_today', iconTone: 'text-red-600', bgTone: 'bg-red-50' },
  {
    name: 'Instagram',
    icon: 'photo_camera',
    iconTone: 'text-purple-600',
    bgTone: 'bg-gradient-to-tr from-yellow-100 via-red-100 to-purple-100',
  },
]

const tabs = ['Tổng quan', 'Lịch sử', 'Gói buổi', 'Payments', 'Email', 'AI', 'Tích hợp']

export default function StudentPaymentsPage() {
  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="mb-10 flex gap-8 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={
              tab === 'Payments'
                ? 'relative text-sm font-bold text-primary'
                : 'text-sm font-medium text-zinc-400 transition-colors hover:text-primary'
            }
          >
            {tab}
            {tab === 'Payments' ? <span className="absolute -bottom-2 left-0 h-0.5 w-full bg-primary" /> : null}
          </button>
        ))}
      </div>

      <section className="mb-12">
        <h1 className="mb-2 font-headline text-6xl text-primary">Payment Settings</h1>
        <p className="font-accent text-2xl italic text-zinc-500">
          Manage how you receive energy and provide value to your students.
        </p>
      </section>

      <div className="grid grid-cols-12 gap-8">
        <section className="col-span-12 space-y-8 lg:col-span-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="flex flex-col justify-between rounded-[2rem] bg-surface-container-low p-8">
              <div className="mb-8 flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm">
                  <span className="material-symbols-outlined text-3xl text-indigo-600">payments</span>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                  ✓ Connected
                </span>
              </div>
              <div>
                <h2 className="mb-1 font-headline text-4xl text-on-surface">Stripe</h2>
                <p className="mb-6 text-sm text-zinc-500">International card processing and recurring subscriptions.</p>
                <button className="text-sm font-bold text-secondary hover:underline">Manage Account</button>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-[2rem] bg-surface-container-low p-8">
              <div className="mb-8 flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm">
                  <span className="material-symbols-outlined text-3xl text-orange-500">account_balance</span>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                  ✓ Connected
                </span>
              </div>
              <div>
                <h2 className="mb-1 font-headline text-4xl text-on-surface">PayOS</h2>
                <p className="mb-6 text-sm text-zinc-500">Local bank transfers and QR payments for Vietnamese students.</p>
                <button className="text-sm font-bold text-secondary hover:underline">Manage Account</button>
              </div>
            </article>
          </div>

          <section className="rounded-[2rem] bg-surface-container-low p-8">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-headline text-5xl text-primary">Session Pack Products</h3>
              <Link
                href="/learn/billing/checkout/pack"
                className="rounded-full bg-primary-container px-6 py-2 text-sm font-medium text-on-primary-container transition-all hover:bg-primary hover:text-on-primary"
              >
                Add New Pack
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left">
                <thead>
                  <tr className="border-b border-zinc-200 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                    <th className="pb-4">Product Name</th>
                    <th className="pb-4 text-center">Sessions</th>
                    <th className="pb-4 text-right">Price</th>
                    <th className="pb-4" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {products.map((product) => (
                    <tr key={product.name} className="group transition-colors hover:bg-white/60">
                      <td className="py-6 pr-4">
                        <p className="font-headline text-4xl text-on-surface">{product.name}</p>
                        <p className="text-xs text-zinc-400">{product.validity}</p>
                      </td>
                      <td className="py-6 text-center font-medium text-primary">{product.sessions}</td>
                      <td className="py-6 text-right font-medium text-on-surface">{product.price}</td>
                      <td className="py-6 text-right">
                        <button className="material-symbols-outlined text-zinc-300 transition-colors hover:text-secondary">
                          more_vert
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </section>

        <aside className="col-span-12 space-y-8 lg:col-span-4">
          <section className="rounded-[2rem] bg-surface-container-high p-8 shadow-lg shadow-zinc-900/5">
            <div className="mb-6 flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary">monetization_on</span>
              <h4 className="font-headline text-4xl text-on-surface">Currency & Tax</h4>
            </div>

            <div className="space-y-6">
              <div>
                <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-400">
                  Display Currency
                </label>
                <select className="w-full rounded-xl border-none bg-white px-4 py-3 text-sm focus:ring-2 focus:ring-secondary/20">
                  <option>VND - Vietnamese Dong (₫)</option>
                  <option>USD - US Dollar ($)</option>
                  <option>EUR - Euro (€)</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-400">
                  Tax Registration (VAT)
                </label>
                <input
                  type="text"
                  placeholder="0123456789"
                  className="w-full rounded-xl border-none bg-white px-4 py-3 text-sm focus:ring-2 focus:ring-secondary/20"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button className="relative flex h-6 w-10 items-center rounded-full bg-primary/20 px-1" aria-label="VAT auto-calculate">
                  <span className="h-4 w-4 translate-x-4 rounded-full bg-primary transition-transform" />
                </button>
                <span className="text-sm text-zinc-600">Auto-calculate VAT on checkout</span>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h4 className="px-2 font-headline text-5xl text-on-surface">Integrations</h4>

            {integrations.map((integration) => (
              <article
                key={integration.name}
                className="group flex items-center justify-between rounded-[2rem] border border-zinc-100 bg-white p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${integration.bgTone}`}>
                    <span className={`material-symbols-outlined ${integration.iconTone}`}>{integration.icon}</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-surface">{integration.name}</p>
                    <p className="text-[10px] font-bold text-primary">✓ Connected</p>
                  </div>
                </div>
                <button className="material-symbols-outlined text-lg text-zinc-300 transition-colors hover:text-secondary">
                  settings
                </button>
              </article>
            ))}
          </section>
        </aside>
      </div>

      <footer className="mt-20 space-y-4 pb-8 text-center">
        <p className="font-accent text-4xl italic text-zinc-400">"The breath is the king of the mind."</p>
        <div className="mx-auto h-1 w-full max-w-xs overflow-hidden rounded-full bg-zinc-100">
          <div className="h-full w-full animate-pulse bg-gradient-to-r from-[#eec068]/20 via-[#eec068] to-[#eec068]/20" />
        </div>
      </footer>
    </div>
  )
}
