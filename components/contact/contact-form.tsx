'use client'

import { FormEvent, useState } from 'react'

type ContactFormProps = {
  locale: string
}

export default function ContactForm({ locale }: ContactFormProps) {
  const isVi = locale === 'vi'
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setStatus('submitting')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, recaptchaToken: undefined }),
      })

      if (!response.ok) throw new Error('Failed')

      setStatus('success')
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-3xl bg-white p-6 shadow-sm border border-primary/10">
      <div className="grid gap-4 md:grid-cols-2">
        <input
          required
          value={form.name}
          onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          className="rounded-xl border border-outline-variant/30 px-4 py-3"
          placeholder={isVi ? 'Họ tên' : 'Full name'}
        />
        <input
          required
          type="email"
          value={form.email}
          onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          className="rounded-xl border border-outline-variant/30 px-4 py-3"
          placeholder="Email"
        />
      </div>

      <input
        value={form.phone}
        onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
        className="w-full rounded-xl border border-outline-variant/30 px-4 py-3"
        placeholder={isVi ? 'Số điện thoại (tuỳ chọn)' : 'Phone (optional)'}
      />

      <input
        required
        value={form.subject}
        onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
        className="w-full rounded-xl border border-outline-variant/30 px-4 py-3"
        placeholder={isVi ? 'Chủ đề' : 'Subject'}
      />

      <textarea
        required
        value={form.message}
        onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
        rows={6}
        className="w-full rounded-xl border border-outline-variant/30 px-4 py-3"
        placeholder={isVi ? 'Nội dung' : 'Message'}
      />

      <button
        disabled={status === 'submitting'}
        type="submit"
        className="rounded-full bg-primary px-8 py-3 font-semibold text-white disabled:opacity-60"
      >
        {status === 'submitting' ? (isVi ? 'Đang gửi...' : 'Sending...') : (isVi ? 'Gửi liên hệ' : 'Send message')}
      </button>

      {status === 'success' && <p className="text-emerald-700">{isVi ? 'Cô sẽ phản hồi trong 24h.' : 'You will receive a response within 24h.'}</p>}
      {status === 'error' && <p className="text-red-600">{isVi ? 'Gửi thất bại, vui lòng thử lại.' : 'Submission failed. Please retry.'}</p>}
    </form>
  )
}
