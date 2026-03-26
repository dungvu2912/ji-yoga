'use client'

import { useState, useTransition } from 'react'
import { cancelBookingAction } from '@/app/actions/booking'
import { toast } from 'sonner'

interface CancelBookingButtonProps {
  bookingId: string
  locale: string
}

export default function CancelBookingButton({ bookingId, locale }: CancelBookingButtonProps) {
  const [isPending, startTransition] = useTransition()
  const [showConfirm, setShowConfirm] = useState(false)
  const isVi = locale === 'vi'

  const handleCancel = async () => {
    startTransition(async () => {
      const res = await cancelBookingAction(bookingId)
      if (res.success) {
        toast.success(res.message)
        setShowConfirm(false)
      } else {
        toast.error(res.error)
      }
    })
  }

  if (showConfirm) {
    return (
      <div className="flex items-center gap-2">
        <button
          onClick={handleCancel}
          disabled={isPending}
          className="rounded-full bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700 transition-colors"
        >
          {isPending ? (isVi ? 'Đang xử lý...' : 'Processing...') : (isVi ? 'Xác nhận hủy' : 'Confirm Cancel')}
        </button>
        <button
          onClick={() => setShowConfirm(false)}
          disabled={isPending}
          className="rounded-full border border-stone-200 px-4 py-2 text-xs font-bold text-stone-500 hover:bg-stone-50 transition-colors"
        >
          {isVi ? 'Quay lại' : 'Back'}
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={() => setShowConfirm(true)}
      className="rounded-full bg-red-50 px-5 py-2.5 text-sm font-bold text-red-600 hover:bg-red-100 transition-colors"
    >
      {isVi ? 'Hủy đặt chỗ' : 'Cancel Booking'}
    </button>
  )
}
