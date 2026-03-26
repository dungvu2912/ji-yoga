'use client'

import { useState, useTransition } from 'react'
import { createBookingAction } from '@/app/actions/booking'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

interface BookingButtonProps {
  sessionId: string
  isLoggedIn: boolean
  isFull: boolean
  isBooked: boolean
  locale: string
}

export default function BookingButton({ sessionId, isLoggedIn, isFull, isBooked, locale }: BookingButtonProps) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()
  const isVi = locale === 'vi'

  const handleBooking = async () => {
    if (!isLoggedIn) {
      toast.error(isVi ? 'Bạn cần đăng nhập để đặt chỗ.' : 'You need to login to book.')
      router.push('/login')
      return
    }

    startTransition(async () => {
      const res = await createBookingAction(sessionId)
      if (res.success) {
        toast.success(res.message)
      } else {
        toast.error(res.error)
      }
    })
  }

  if (isBooked) {
    return (
      <button 
        disabled 
        className="rounded-full bg-green-50 px-4 py-2 text-sm font-semibold text-green-700 border border-green-200"
      >
        {isVi ? 'Đã đặt chỗ' : 'Booked'}
      </button>
    )
  }

  return (
    <button
      onClick={handleBooking}
      disabled={isPending}
      className={[
        'rounded-full px-4 py-2 text-sm font-semibold transition-all',
        isFull
          ? 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'
          : 'bg-primary text-white hover:opacity-90 active:scale-95'
      ].join(' ')}
    >
      {isPending ? (
        <span className="flex items-center gap-2">
           <svg className="h-4 w-4 animate-spin text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
             <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
             <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
           </svg>
           {isVi ? 'Đang xử lý...' : 'Processing...'}
        </span>
      ) : isFull ? (
        isVi ? 'Chờ lượt' : 'Waitlist'
      ) : (
        isVi ? 'Đặt ngay' : 'Book now'
      )}
    </button>
  )
}
