'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase-server'
import { z } from 'zod'

const profileSchema = z.object({
  full_name: z.string().min(2, 'Họ tên quá ngắn'),
  display_name: z.string().optional(),
  phone: z.string().optional(),
  avatar_url: z.string().optional(),
  timezone: z.string().optional(),
  language: z.enum(['vi', 'en']).optional(),
  health_status: z.string().optional(),
  yoga_goals: z.string().optional(),
  health_notes: z.string().optional(),
  experience_level: z.enum(['new', '1-2_years', '3+_years']).optional(),
  goals: z.array(z.string()).optional(),
})

type ProfileInput = z.infer<typeof profileSchema>

type ActionResult<T = unknown> =
  | { success: true; data?: T }
  | { success: false; error: string }

const changePasswordSchema = z
  .object({
    current_password: z.string().min(1, 'Vui lòng nhập mật khẩu hiện tại'),
    new_password: z
      .string()
      .min(8, 'Mật khẩu mới tối thiểu 8 ký tự')
      .regex(/\d/, 'Mật khẩu mới cần có ít nhất 1 chữ số'),
    confirm_password: z.string().min(1, 'Vui lòng xác nhận mật khẩu mới'),
  })
  .refine((data) => data.new_password === data.confirm_password, {
    message: 'Mật khẩu xác nhận không khớp',
    path: ['confirm_password'],
  })

export async function updateProfileAction(
  formData: FormData,
): Promise<ActionResult> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { success: false, error: 'Chưa đăng nhập' }
  }

  const raw = {
    full_name: formData.get('full_name'),
    display_name: formData.get('display_name'),
    phone: formData.get('phone'),
    avatar_url: formData.get('avatar_url'),
    timezone: formData.get('timezone'),
    language: formData.get('language'),
    health_status: formData.get('health_status'),
    yoga_goals: formData.get('yoga_goals'),
    health_notes: formData.get('health_notes'),
    experience_level: formData.get('experience_level'),
    goals: formData.getAll('goals').map((value) => String(value)),
  }

  const parsed = profileSchema.safeParse(raw)
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ',
    }
  }

  const { error } = await (supabase.from('profiles') as any)
    .update({
      full_name: parsed.data.full_name,
      display_name: parsed.data.display_name ?? null,
      phone: parsed.data.phone ?? null,
      avatar_url: parsed.data.avatar_url ?? null,
      timezone: parsed.data.timezone ?? null,
      language: parsed.data.language ?? null,
      health_status: parsed.data.health_status ?? null,
      yoga_goals: parsed.data.yoga_goals ?? null,
      health_notes: parsed.data.health_notes ?? null,
      experience_level: parsed.data.experience_level ?? null,
      goals: parsed.data.goals ?? null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', user.id)

  if (error) {
    return { success: false, error: error.message }
  }

  revalidatePath('/profile')
  return { success: true }
}

export async function updateHealthAndGoalsAction(
  payload: {
    healthNotes: string
    yogaGoalsText: string
    goals: string[]
    experienceLevel: 'new' | '1-2_years' | '3+_years'
  },
): Promise<ActionResult> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { success: false, error: 'Chưa đăng nhập' }
  }

  const { error } = await (supabase.from('profiles') as any)
    .update({
      health_status: payload.healthNotes,
      yoga_goals: payload.yogaGoalsText,
      health_notes: payload.healthNotes,
      goals: payload.goals,
      experience_level: payload.experienceLevel,
      updated_at: new Date().toISOString(),
    })
    .eq('id', user.id)

  if (error) {
    return { success: false, error: error.message }
  }

  revalidatePath('/profile')
  return { success: true }
}

export async function changePasswordAction(formData: FormData): Promise<ActionResult> {
  const parsed = changePasswordSchema.safeParse({
    current_password: formData.get('current_password'),
    new_password: formData.get('new_password'),
    confirm_password: formData.get('confirm_password'),
  })

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ',
    }
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user?.email) {
    return { success: false, error: 'Chưa đăng nhập' }
  }

  // Re-authenticate with current password before changing.
  const { error: signInError } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: parsed.data.current_password,
  })

  if (signInError) {
    return { success: false, error: 'Mật khẩu hiện tại không đúng' }
  }

  const { error: updateError } = await supabase.auth.updateUser({
    password: parsed.data.new_password,
  })

  if (updateError) {
    return { success: false, error: 'Không thể cập nhật mật khẩu. Vui lòng thử lại.' }
  }

  return { success: true }
}

export async function signOutOtherDevicesAction(): Promise<ActionResult> {
  const supabase = await createClient()
  const { error } = await supabase.auth.signOut({ scope: 'others' })

  if (error) {
    return { success: false, error: 'Không thể đăng xuất các thiết bị khác' }
  }

  return { success: true }
}
