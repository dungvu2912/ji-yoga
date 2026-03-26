'use client'

import { Link } from '@/i18n/routing'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react'

import { loginSchema, type LoginInput } from '@/lib/validations'
import { loginAction, signInWithSocialAction } from '@/app/actions/auth'

function isSafeNextPath(path: string) {
  return path.startsWith('/') && !path.startsWith('//')
}

export default function LoginForm({ nextPath }: { nextPath: string }) {
  const router = useRouter()
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)

  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = async (values: LoginInput) => {
    setFormError('')
    setIsSubmitting(true)
    try {
      const formData = new FormData()
      formData.append('email', values.email)
      formData.append('password', values.password)
      formData.append('remember_me', String(rememberMe))

      const result = await loginAction(formData)

      if (!result.success) {
        setFormError(result.error)
        return
      }

      const role = result.data?.role

      if (isSafeNextPath(nextPath)) {
        router.push(nextPath)
        router.refresh()
        return
      }

      const destination = result.data?.redirectTo ?? (role === 'teacher' ? '/dashboard' : '/student/dashboard')
      router.push(destination)
      router.refresh()
    } catch (err) {
      console.error('[LoginForm] submission error:', err)
      setFormError('Đã có lỗi xảy ra. Vui lòng thử lại sau.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSocialLogin = async (provider: 'google' | 'facebook') => {
    try {
      const result = await signInWithSocialAction(provider)
      if (result.success && result.data?.url) {
        window.location.href = result.data.url
      } else if (!result.success) {
        setFormError(result.error)
      }
    } catch (err) {
      console.error('[LoginForm] social login error:', err)
      setFormError('Không thể kết nối với dịch vụ đăng nhập xã hội.')
    }
  }

  return (
    <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="space-y-5">
        {/* Email Field */}
        <div className="space-y-2">
          <label className="block text-xs font-label uppercase tracking-widest text-primary font-semibold ml-1" htmlFor="email">
            Email
          </label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-primary/40 group-focus-within:text-primary transition-colors">
              <Mail size={18} />
            </div>
            <input 
              className="w-full pl-12 pr-4 py-4 bg-surface-container border-none rounded-xl focus:ring-2 focus:ring-secondary/20 focus:bg-white transition-all duration-300 placeholder:text-on-surface-variant/40 outline-none" 
              id="email" 
              placeholder="ten@email.com" 
              type="email"
              {...form.register('email')}
            />
          </div>
          {form.formState.errors.email && (
            <p className="text-xs text-error mt-1 ml-1">{form.formState.errors.email.message}</p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-2">
          <label className="block text-xs font-label uppercase tracking-widest text-primary font-semibold ml-1" htmlFor="password">
            Mật khẩu
          </label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-primary/40 group-focus-within:text-primary transition-colors">
              <Lock size={18} />
            </div>
            <input 
              className="w-full pl-12 pr-12 py-4 bg-surface-container border-none rounded-xl focus:ring-2 focus:ring-secondary/20 focus:bg-white transition-all duration-300 placeholder:text-on-surface-variant/40 outline-none" 
              id="password" 
              placeholder="••••••••" 
              type={showPassword ? 'text' : 'password'}
              {...form.register('password')}
            />
            <button 
              className="absolute inset-y-0 right-4 flex items-center text-primary/40 hover:text-primary transition-colors" 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {form.formState.errors.password && (
            <p className="text-xs text-error mt-1 ml-1">{form.formState.errors.password.message}</p>
          )}
        </div>
      </div>

      {/* Options Row */}
      <div className="flex items-center justify-between px-1">
        <label className="flex items-center gap-3 cursor-pointer group">
          <input 
            type="checkbox" 
            className="w-4 h-4 rounded border-outline text-primary focus:ring-primary cursor-pointer"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
          <span className="text-sm text-on-surface-variant font-body select-none">Ghi nhớ đăng nhập</span>
        </label>
        <Link className="text-sm font-medium text-secondary hover:underline underline-offset-4 decoration-secondary/30" href="/forgot-password">
          Quên mật khẩu?
        </Link>
      </div>

      {formError && (
        <div className="p-4 bg-error-container text-on-error-container rounded-xl text-sm border border-error/20">
          {formError}
        </div>
      )}

      {/* Actions */}
      <div className="space-y-6 pt-2">
        <button 
          className="w-full py-5 bg-primary text-on-primary rounded-full font-label font-semibold tracking-widest uppercase text-sm hover:opacity-90 active:scale-[0.98] transition-all shadow-lg shadow-primary/10 flex items-center justify-center gap-2 disabled:opacity-50" 
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Đang xử lý...' : 'Đăng nhập'}
          {!isSubmitting && <ArrowRight size={18} />}
        </button>

        <div className="relative flex items-center justify-center">
          <div className="absolute w-full border-t border-surface-variant"></div>
          <span className="relative bg-surface-bright px-4 text-xs font-label uppercase tracking-[0.2em] text-on-surface-variant/60">hoặc đăng nhập với</span>
        </div>

        <button 
          className="w-full flex items-center justify-center gap-3 py-4 bg-white border border-outline-variant rounded-full font-label text-on-surface hover:bg-surface-container-low transition-colors active:scale-[0.98]" 
          type="button"
          onClick={() => handleSocialLogin('google')}
        >
          <img alt="Google" className="w-5 h-5" src="https://www.google.com/favicon.ico" />
          <span className="text-sm font-medium">Tiếp tục với Google</span>
        </button>

        <button
          className="w-full flex items-center justify-center gap-3 py-4 bg-white border border-outline-variant rounded-full font-label text-on-surface hover:bg-surface-container-low transition-colors active:scale-[0.98]"
          type="button"
          onClick={() => handleSocialLogin('facebook')}
        >
          <img alt="Facebook" className="w-5 h-5" src="https://www.facebook.com/favicon.ico" />
          <span className="text-sm font-medium">Tiếp tục với Facebook</span>
        </button>
      </div>
    </form>
  )
}
