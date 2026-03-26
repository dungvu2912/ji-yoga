'use client'

import { useState } from 'react'
import { LogOut, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { signOutOtherDevicesAction } from '@/app/actions/profile'

type LoginEventItem = {
  id: string
  created_at: string
  ip_address: string | null
  user_agent: string | null
}

export default function LoginHistorySection({ events }: { events: LoginEventItem[] }) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSignOutOthers = async () => {
    setIsSubmitting(true)
    const result = await signOutOtherDevicesAction()

    if (result.success) {
      toast.success('Đã đăng xuất các thiết bị khác')
    } else {
      toast.error(result.error)
    }

    setIsSubmitting(false)
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {events.length === 0 ? (
          <p className="text-sm text-on-surface-variant">Chưa có dữ liệu đăng nhập gần đây.</p>
        ) : (
          events.map((event) => (
            <div key={event.id} className="rounded-xl border border-outline-variant/30 bg-white px-4 py-3 text-sm">
              <p className="font-medium">{new Date(event.created_at).toLocaleString('vi-VN')}</p>
              <p className="text-on-surface-variant">IP: {event.ip_address ?? 'N/A'}</p>
              <p className="text-on-surface-variant line-clamp-1">Thiết bị: {event.user_agent ?? 'Unknown'}</p>
            </div>
          ))
        )}
      </div>

      <button
        type="button"
        onClick={handleSignOutOthers}
        disabled={isSubmitting}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-outline-variant text-sm font-medium hover:bg-white disabled:opacity-60"
      >
        {isSubmitting ? <Loader2 size={14} className="animate-spin" /> : <LogOut size={14} />}
        Đăng xuất tất cả thiết bị khác
      </button>
    </div>
  )
}
