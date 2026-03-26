'use client'

import { useState } from 'react'
import { Loader2, Lock } from 'lucide-react'
import { resetPasswordAction } from '@/app/actions/auth'

export default function ResetPasswordForm({ code }: { code: string }) {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setIsSubmitting(true)

    const formData = new FormData()
    formData.append('code', code)
    formData.append('password', password)
    formData.append('confirm_password', confirmPassword)

    const result = await resetPasswordAction(formData)

    if (!result.success) {
      setError(result.error)
      setIsSubmitting(false)
      return
    }

    setSuccess('Đặt lại mật khẩu thành công. Bạn có thể tiếp tục sử dụng tài khoản ngay bây giờ.')
    setPassword('')
    setConfirmPassword('')
    setIsSubmitting(false)
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="space-y-2">
        <label className="text-xs font-label font-bold uppercase tracking-wider text-on-surface-variant" htmlFor="password">
          Mật khẩu mới
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-4 flex items-center text-primary/40">
            <Lock size={18} />
          </div>
          <input
            id="password"
            type="password"
            value={password}
            required
            minLength={8}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl bg-surface-container-low py-4 pl-12 pr-4 outline-none ring-1 ring-outline-variant focus:ring-2 focus:ring-primary/20"
            placeholder="Tối thiểu 8 ký tự"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-label font-bold uppercase tracking-wider text-on-surface-variant" htmlFor="confirmPassword">
          Xác nhận mật khẩu mới
        </label>
        <input
          id="confirmPassword"
          type="password"
          value={confirmPassword}
          required
          minLength={8}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full rounded-xl bg-surface-container-low py-4 px-4 outline-none ring-1 ring-outline-variant focus:ring-2 focus:ring-primary/20"
          placeholder="Nhập lại mật khẩu"
        />
      </div>

      {error && <div className="rounded-xl bg-error-container px-4 py-3 text-sm text-on-error-container">{error}</div>}
      {success && <div className="rounded-xl bg-emerald-100 px-4 py-3 text-sm text-emerald-900">{success}</div>}

      <button
        type="submit"
        disabled={isSubmitting || !code}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-on-primary disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Đang cập nhật...
          </>
        ) : (
          'Đặt lại mật khẩu'
        )}
      </button>
    </form>
  )
}
