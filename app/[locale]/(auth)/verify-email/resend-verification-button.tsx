'use client'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { resendVerificationEmailAction } from '@/app/actions/auth'

export default function ResendVerificationButton({ email }: { email: string }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleClick = async () => {
    setMessage('')
    setError('')
    setIsSubmitting(true)

    const formData = new FormData()
    formData.append('email', email)

    const result = await resendVerificationEmailAction(formData)
    if (result.success) {
      setMessage('Đã gửi lại email xác nhận. Vui lòng kiểm tra hộp thư và thư rác.')
    } else {
      setError(result.error)
    }

    setIsSubmitting(false)
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={handleClick}
        disabled={isSubmitting || !email}
        className="inline-flex items-center gap-2 rounded-full border border-outline-variant px-4 py-2 text-sm font-medium text-primary hover:bg-surface-container disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={14} className="animate-spin" />
            Đang gửi lại...
          </>
        ) : (
          'Gửi lại email xác nhận'
        )}
      </button>

      {message && <p className="text-sm text-emerald-700">{message}</p>}
      {error && <p className="text-sm text-error">{error}</p>}
    </div>
  )
}
