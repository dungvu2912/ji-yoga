import type { ReactNode } from 'react'

import PublicFooter from '@/components/layout/public-footer'
import PublicNav from '@/components/layout/public-nav'

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <PublicNav />
      <div className="flex-1 pt-24">{children}</div>
      <PublicFooter />
    </div>
  )
}
