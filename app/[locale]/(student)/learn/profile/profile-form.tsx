'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { User, Phone, Tag, Save, CheckCircle2 } from 'lucide-react'
import { toast } from 'sonner'
import { updateProfileAction } from '@/app/actions/profile'

const profileSchema = z.object({
  full_name: z.string().min(2, 'Họ tên quá ngắn'),
  display_name: z.string().optional(),
  phone: z.string().optional(),
  timezone: z.string().optional(),
  language: z.enum(['vi', 'en']).optional(),
  avatar_url: z.string().url('URL ảnh không hợp lệ').or(z.literal('')).optional(),
})

type ProfileInput = z.infer<typeof profileSchema>

interface ProfileFormProps {
  initialData: {
    full_name: string | null
    display_name: string | null
    phone: string | null
    timezone: string | null
    language: string | null
    avatar_url: string | null
  }
}

export default function ProfileForm({ initialData }: ProfileFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const form = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      full_name: initialData.full_name || '',
      display_name: initialData.display_name || '',
      phone: initialData.phone || '',
      timezone: initialData.timezone || 'Asia/Ho_Chi_Minh',
      language: (initialData.language as 'vi' | 'en' | null) || 'vi',
      avatar_url: initialData.avatar_url || '',
    },
  })

  const onSubmit = async (values: ProfileInput) => {
    setIsSubmitting(true)
    setIsSuccess(false)
    try {
      const formData = new FormData()
      formData.append('full_name', values.full_name)
      if (values.display_name) formData.append('display_name', values.display_name)
      if (values.phone) formData.append('phone', values.phone)
      if (values.timezone) formData.append('timezone', values.timezone)
      if (values.language) formData.append('language', values.language)
      if (values.avatar_url) formData.append('avatar_url', values.avatar_url)

      const result = await updateProfileAction(formData)

      if (result.success) {
        toast.success('Cập nhật hồ sơ thành công')
        setIsSuccess(true)
        setTimeout(() => setIsSuccess(false), 3000)
      } else {
        toast.error(result.error)
      }
    } catch (err) {
      toast.error('Đã có lỗi xảy ra')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-primary/10 shadow-sm">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          <User size={20} />
        </div>
        <h2 className="text-xl font-headline font-bold text-primary">Thông tin cá nhân</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-label font-bold text-on-surface-variant tracking-wider uppercase ml-1">
            Họ và tên
          </label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-primary/40 group-focus-within:text-primary transition-colors">
              <User size={18} />
            </div>
            <input
              {...form.register('full_name')}
              className="w-full pl-12 pr-4 py-3 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              placeholder="Nguyễn Văn A"
            />
          </div>
          {form.formState.errors.full_name && (
            <p className="text-xs text-error mt-1 ml-1">{form.formState.errors.full_name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-xs font-label font-bold text-on-surface-variant tracking-wider uppercase ml-1">
            Tên hiển thị
          </label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-primary/40 group-focus-within:text-primary transition-colors">
              <Tag size={18} />
            </div>
            <input
              {...form.register('display_name')}
              className="w-full pl-12 pr-4 py-3 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              placeholder="Biệt danh"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-label font-bold text-on-surface-variant tracking-wider uppercase ml-1">
            Số điện thoại
          </label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-primary/40 group-focus-within:text-primary transition-colors">
              <Phone size={18} />
            </div>
            <input
              {...form.register('phone')}
              className="w-full pl-12 pr-4 py-3 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              placeholder="0901234567"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-label font-bold text-on-surface-variant tracking-wider uppercase ml-1">
            Múi giờ
          </label>
          <input
            {...form.register('timezone')}
            className="w-full px-4 py-3 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 transition-all outline-none"
            placeholder="Asia/Ho_Chi_Minh"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-label font-bold text-on-surface-variant tracking-wider uppercase ml-1">
            Ngôn ngữ
          </label>
          <select
            {...form.register('language')}
            className="w-full px-4 py-3 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 transition-all outline-none"
          >
            <option value="vi">Tiếng Việt</option>
            <option value="en">English</option>
          </select>
        </div>

        <div className="space-y-2 md:col-span-2">
          <label className="text-xs font-label font-bold text-on-surface-variant tracking-wider uppercase ml-1">
            URL ảnh đại diện
          </label>
          <input
            {...form.register('avatar_url')}
            className="w-full px-4 py-3 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 transition-all outline-none"
            placeholder="https://..."
          />
          <p className="text-xs text-on-surface-variant/70 ml-1">Avatar upload file sẽ được bổ sung ở bước tiếp theo; hiện tại đang dùng URL.</p>
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <button
          type="submit"
          disabled={isSubmitting || !form.formState.isDirty}
          className="flex items-center gap-2 px-8 py-3 bg-primary text-on-primary rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:grayscale disabled:hover:scale-100"
        >
          {isSuccess ? <CheckCircle2 size={18} /> : <Save size={18} />}
          {isSubmitting ? 'ĐANG LƯU...' : isSuccess ? 'ĐÃ LƯU' : 'LƯU THAY ĐỔI'}
        </button>
      </div>
    </form>
  )
}
