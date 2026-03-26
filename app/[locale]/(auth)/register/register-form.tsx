'use client'

import { Link } from '@/i18n/routing'
import { useRouter } from 'next/navigation'
import { useState, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, Check, Circle, ArrowRight } from 'lucide-react'

import { registerSchema } from '@/lib/validations'
import { registerAction, signInWithSocialAction } from '@/app/actions/auth'

const registerWithTermsSchema = registerSchema.extend({
  accept_terms: z
    .boolean()
    .refine((value) => value, 'Bạn cần đồng ý điều khoản để tiếp tục.'),
})

type RegisterWithTermsInput = z.infer<typeof registerWithTermsSchema>

export default function RegisterForm() {
  const router = useRouter()
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)

  const form = useForm<RegisterWithTermsInput>({
    resolver: zodResolver(registerWithTermsSchema),
    defaultValues: {
      full_name: '',
      email: '',
      phone: '0900000000', // Defaulting for now as it's not in step 1 UI
      password: '',
      confirm_password: '',
      accept_terms: false,
    },
    mode: 'onChange',
  })

  const passwordValue = form.watch('password')

  const passwordCriteria = useMemo(() => {
    return [
      { label: 'Tối thiểu 8 ký tự', met: passwordValue.length >= 8 },
      { label: '1 Chữ hoa', met: /[A-Z]/.test(passwordValue) },
      { label: '1 Chữ số', met: /[0-9]/.test(passwordValue) },
      { label: 'Ký tự đặc biệt', met: /[^A-Za-z0-9]/.test(passwordValue) },
    ]
  }, [passwordValue])

  const onSubmit = async (values: RegisterWithTermsInput) => {
    setFormError('')
    setIsSubmitting(true)

    try {
      const formData = new FormData()
      formData.append('full_name', values.full_name)
      formData.append('email', values.email)
      formData.append('phone', values.phone)
      formData.append('password', values.password)
      formData.append('confirm_password', values.confirm_password)

      const result = await registerAction(formData)

      if (!result.success) {
        setFormError(result.error)
        return
      }

      setCurrentStep(3)
      setTimeout(() => {
        router.push(`/verify-email?email=${encodeURIComponent(values.email)}`)
        router.refresh()
      }, 2000)
    } catch (err) {
      console.error('[RegisterForm] submission error:', err)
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
      console.error('[RegisterForm] social login error:', err)
      setFormError('Không thể kết nối với dịch vụ đăng nhập xã hội.')
    }
  }

  return (
    <div className="w-full">
      {/* Step Indicator */}
      <div className="flex items-center justify-between mb-12 relative max-w-sm mx-auto">
        <div className="absolute top-1/2 left-0 w-full h-px bg-outline-variant/30 -translate-y-1/2 z-0"></div>
        {[
          { step: 1, label: 'TÀI KHOẢN' },
          { step: 2, label: 'HỒ SƠ' },
          { step: 3, label: 'HOÀN TẤT' },
        ].map((s) => (
          <div key={s.step} className="relative z-10 flex flex-col items-center group">
            <div 
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                currentStep >= s.step 
                  ? 'bg-primary text-on-primary scale-110 shadow-lg shadow-primary/20' 
                  : 'bg-surface-container-high text-on-surface-variant'
              }`}
            >
              {currentStep > s.step ? <Check size={20} /> : s.step}
            </div>
            <span className={`text-[10px] font-label font-bold mt-2 tracking-widest ${
              currentStep >= s.step ? 'text-primary' : 'text-on-surface-variant/50'
            }`}>
              {s.label}
            </span>
          </div>
        ))}
      </div>

      <div className="mb-10 text-center md:text-left">
        <h2 className="text-4xl font-headline font-bold text-primary mb-2">Tạo tài khoản</h2>
        <p className="text-on-surface-variant font-light">Bắt đầu miễn phí – không cần thẻ tín dụng</p>
      </div>

      <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <label className="text-xs font-label font-bold text-on-surface-variant tracking-wider uppercase">
            Họ và tên
          </label>
          <input
            placeholder="Nguyễn Văn A"
            className="w-full bg-surface-container-low border-none rounded-xl px-5 py-4 outline-none ring-1 ring-outline-variant focus:ring-2 focus:ring-primary transition-all"
            {...form.register('full_name')}
          />
          {form.formState.errors.full_name && (
            <p className="text-xs text-error mt-1">{form.formState.errors.full_name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-xs font-label font-bold text-on-surface-variant tracking-wider uppercase">
            Email
          </label>
          <input
            type="email"
            placeholder="example@email.com"
            className="w-full bg-surface-container-low border-none rounded-xl px-5 py-4 outline-none ring-1 ring-outline-variant focus:ring-2 focus:ring-primary transition-all"
            {...form.register('email')}
          />
          {form.formState.errors.email && (
            <p className="text-xs text-error mt-1">{form.formState.errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-xs font-label font-bold text-on-surface-variant tracking-wider uppercase">
            Mật khẩu
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              className="w-full bg-surface-container-low border-none rounded-xl px-5 py-4 outline-none ring-1 ring-outline-variant focus:ring-2 focus:ring-primary transition-all pr-12"
              {...form.register('password')}
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          
          {/* Password Strength Indicator */}
          <div className="flex gap-1 h-1 mt-3">
            {[1, 2, 3, 4].map((i) => (
              <div 
                key={i} 
                className={`flex-1 rounded-full transition-all duration-500 ${
                  passwordCriteria.filter(c => c.met).length >= i 
                    ? 'bg-secondary' 
                    : 'bg-outline-variant'
                }`}
              ></div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4">
            {passwordCriteria.map((c, i) => (
              <div key={i} className={`flex items-center gap-2 text-[11px] font-medium transition-colors ${c.met ? 'text-primary' : 'text-on-surface-variant/50'}`}>
                {c.met ? <Check size={12} className="text-emerald-500" /> : <Circle size={12} />}
                {c.label}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-label font-bold text-on-surface-variant tracking-wider uppercase">
            Xác nhận mật khẩu
          </label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full bg-surface-container-low border-none rounded-xl px-5 py-4 outline-none ring-1 ring-outline-variant focus:ring-2 focus:ring-primary transition-all"
            {...form.register('confirm_password')}
          />
          {form.formState.errors.confirm_password && (
            <p className="text-xs text-error mt-1">{form.formState.errors.confirm_password.message}</p>
          )}
        </div>

        <div className="pt-2">
          <label className="flex items-start gap-3 text-sm text-on-surface-variant cursor-pointer group">
            <input 
              type="checkbox" 
              className="mt-1 w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer" 
              {...form.register('accept_terms')} 
            />
            <span className="leading-tight select-none">
              Tôi đồng ý với <Link href="/terms" className="text-secondary hover:underline font-medium">Điều khoản dịch vụ</Link> và <Link href="/privacy" className="text-secondary hover:underline font-medium">Chính sách bảo mật</Link> của My Trầm Yoga.
            </span>
          </label>
          {form.formState.errors.accept_terms && (
            <p className="text-xs text-error mt-1">{form.formState.errors.accept_terms.message}</p>
          )}
        </div>

        {formError && (
          <div className="p-4 bg-error-container text-on-error-container rounded-xl text-sm border border-error/20">
            {formError}
          </div>
        )}

        <button
          disabled={isSubmitting || !form.formState.isValid}
          type="submit"
          className="w-full bg-primary text-on-primary py-5 rounded-full font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:grayscale disabled:hover:scale-100"
        >
          {isSubmitting ? 'ĐANG XỬ LÝ...' : 'Tiếp tục'}
          {!isSubmitting && <ArrowRight size={20} />}
        </button>

        <div className="relative py-4">
          <div className="absolute top-1/2 left-0 w-full h-px bg-outline-variant/30 -translate-y-1/2"></div>
          <span className="relative bg-white/0 backdrop-blur-sm px-4 mx-auto block w-max text-[10px] font-label font-bold text-on-surface-variant tracking-widest uppercase">
            Hoặc tiếp tục với
          </span>
        </div>

        <button 
          type="button"
          onClick={() => handleSocialLogin('google')}
          className="w-full bg-surface-container-low border border-outline-variant/30 py-4 rounded-full flex items-center justify-center gap-3 hover:bg-white transition-colors text-sm font-medium shadow-sm"
        >
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
          Đăng ký với Google
        </button>

        <button
          type="button"
          onClick={() => handleSocialLogin('facebook')}
          className="w-full bg-surface-container-low border border-outline-variant/30 py-4 rounded-full flex items-center justify-center gap-3 hover:bg-white transition-colors text-sm font-medium shadow-sm"
        >
          <img src="https://www.facebook.com/favicon.ico" alt="Facebook" className="w-5 h-5" />
          Đăng ký với Facebook
        </button>

        <p className="text-center text-sm text-on-surface-variant mt-8 font-light">
          Đã có tài khoản?{' '}
          <Link className="text-secondary font-bold hover:underline underline-offset-4" href="/login">
            Đăng nhập
          </Link>
        </p>
      </form>
    </div>
  )
}
