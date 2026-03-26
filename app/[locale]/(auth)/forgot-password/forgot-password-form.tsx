'use client'

import { useState } from 'react'
import { Loader2, Mail } from 'lucide-react'
import { forgotPasswordAction } from '@/app/actions/auth'

export default function ForgotPasswordForm({ locale }: { locale: string }) {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage('')
    setError('')
    setIsSubmitting(true)

    const formData = new FormData()
    formData.append('email', email)
    formData.append('locale', locale)

    const result = await forgotPasswordAction(formData)

    if (result.success) {
      setMessage(
        (result.data as { message?: string } | undefined)?.message ??
          'Nếu email tồn tại, chúng tôi đã gửi hướng dẫn đặt lại mật khẩu.',
      )
    } else {
      setError(result.error)
    }

    setIsSubmitting(false)
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="email" className="text-xs font-label font-bold uppercase tracking-wider text-on-surface-variant">
          Email
        </label>
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center text-primary/40 group-focus-within:text-primary transition-colors">
            <Mail size={18} />
          </div>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@example.com"
            className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 transition-all outline-none"
          />
        </div>
      </div>

      {message && <div className="rounded-xl bg-emerald-100 px-4 py-3 text-sm text-emerald-900">{message}</div>}
      {error && <div className="rounded-xl bg-error-container px-4 py-3 text-sm text-on-error-container">{error}</div>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-on-primary disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Đang gửi...
          </>
        ) : (
          'Gửi link đặt lại mật khẩu'
        )}
      </button>
    </form>
  )
}
