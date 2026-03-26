'use client'

import { FormEvent, useState } from 'react'

type NewsletterFormProps = {
  locale: string
  compact?: boolean
}

export default function NewsletterForm({ locale, compact = false }: NewsletterFormProps) {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const isVi = locale === 'vi'

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setStatus('submitting')
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name: name || undefined }),
      })

      if (!response.ok) throw new Error('Failed')
      setStatus('success')
      setEmail('')
      setName('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={onSubmit} className={compact ? 'space-y-2' : 'mt-8 flex flex-col gap-3 md:flex-row'}>
      {!compact && (
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-full border-0 bg-white px-6 py-4 outline-none ring-secondary focus:ring-2"
          placeholder={isVi ? 'Tên của bạn (tuỳ chọn)' : 'Your name (optional)'}
          type="text"
        />
      )}
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="flex-1 rounded-full border-0 bg-white px-6 py-4 outline-none ring-secondary focus:ring-2"
        placeholder={isVi ? 'Địa chỉ email của bạn' : 'Your email address'}
        type="email"
      />
      <button
        disabled={status === 'submitting'}
        className="rounded-full bg-primary px-8 py-4 font-medium text-white disabled:opacity-60"
        type="submit"
      >
        {status === 'submitting' ? (isVi ? 'Đang gửi...' : 'Sending...') : (isVi ? 'Gửi ngay' : 'Subscribe')}
      </button>
      {status === 'success' && (
        <p className="text-sm text-emerald-700">{isVi ? 'Đăng ký thành công.' : 'Subscribed successfully.'}</p>
      )}
      {status === 'error' && (
        <p className="text-sm text-red-600">{isVi ? 'Gửi thất bại, vui lòng thử lại.' : 'Submission failed. Please retry.'}</p>
      )}
    </form>
  )
}
