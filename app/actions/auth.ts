'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { cookies, headers } from 'next/headers'

import { createClient } from '@/lib/supabase-server'
import { createAdminClient } from '@/lib/supabase-admin'
import { loginRedirectForRole, normalizeUserRole } from '@/lib/auth/roles'
import {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from '@/lib/validations'

const MAX_FAILED_ATTEMPTS = 5
const LOCK_WINDOW_MINUTES = 15
const REMEMBER_ME_TTL_SECONDS = 60 * 60 * 24 * 30
const AUTH_MODE_COOKIE = 'ji_auth_mode'
const AUTH_ACTIVE_COOKIE = 'ji_auth_active'

type ActionResult<T = unknown> =
  | { success: true; data?: T }
  | { success: false; error: string }

async function getActiveLock(email: string) {
  try {
    const admin = createAdminClient()
    const { data } = await (admin as any)
      .from('login_attempts')
      .select('failed_attempts, locked_until')
      .eq('email', email.toLowerCase())
      .maybeSingle()

    if (!data?.locked_until) {
      return { isLocked: false as const, remainingMinutes: 0 }
    }

    const lockedUntil = new Date(data.locked_until)
    const now = new Date()

    if (lockedUntil <= now) {
      return { isLocked: false as const, remainingMinutes: 0 }
    }

    const remainingMinutes = Math.max(
      1,
      Math.ceil((lockedUntil.getTime() - now.getTime()) / (60 * 1000)),
    )

    return { isLocked: true as const, remainingMinutes }
  } catch {
    return { isLocked: false as const, remainingMinutes: 0 }
  }
}

async function trackFailedAttempt(email: string) {
  try {
    const admin = createAdminClient()
    const lowerEmail = email.toLowerCase()
    const { data } = await (admin as any)
      .from('login_attempts')
      .select('failed_attempts')
      .eq('email', lowerEmail)
      .maybeSingle()

    const failedAttempts = Number(data?.failed_attempts ?? 0) + 1
    const shouldLock = failedAttempts >= MAX_FAILED_ATTEMPTS
    const lockedUntil = shouldLock
      ? new Date(Date.now() + LOCK_WINDOW_MINUTES * 60 * 1000).toISOString()
      : null

    await (admin as any).from('login_attempts').upsert(
      {
        email: lowerEmail,
        failed_attempts: failedAttempts,
        locked_until: lockedUntil,
        last_attempt_at: new Date().toISOString(),
      },
      { onConflict: 'email' },
    )

    return { shouldLock, remainingMinutes: LOCK_WINDOW_MINUTES }
  } catch {
    return { shouldLock: false, remainingMinutes: 0 }
  }
}

async function clearLoginAttempts(email: string) {
  try {
    const admin = createAdminClient()
    await (admin as any)
      .from('login_attempts')
      .upsert(
        {
          email: email.toLowerCase(),
          failed_attempts: 0,
          locked_until: null,
          last_attempt_at: new Date().toISOString(),
        },
        { onConflict: 'email' },
      )
  } catch {
    // Ignore when service role is not configured.
  }
}

async function logSuccessfulLogin(userId: string, email: string) {
  try {
    const admin = createAdminClient()
    const requestHeaders = await headers()
    const forwardedFor = requestHeaders.get('x-forwarded-for')
    const userAgent = requestHeaders.get('user-agent')
    const ipAddress = forwardedFor?.split(',')[0]?.trim() ?? null

    await (admin as any).from('login_events').insert({
      user_id: userId,
      email: email.toLowerCase(),
      ip_address: ipAddress,
      user_agent: userAgent,
      created_at: new Date().toISOString(),
    })
  } catch {
    // Ignore logging failures.
  }
}

export async function loginAction(
  formData: FormData,
): Promise<ActionResult<{ role: string; redirectTo: string }>> {
  const raw = {
    email: formData.get('email'),
    password: formData.get('password'),
  }

  const parsed = loginSchema.safeParse(raw)
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ',
    }
  }

  const email = parsed.data.email
  const rememberMe = String(formData.get('remember_me') ?? 'true') === 'true'
  const lock = await getActiveLock(email)
  if (lock.isLocked) {
    return {
      success: false,
      error: `Tài khoản tạm khóa do đăng nhập sai nhiều lần. Vui lòng thử lại sau ${lock.remainingMinutes} phút.`,
    }
  }

  const supabase = await createClient()
  const { data: authData, error } = await supabase.auth.signInWithPassword({
    email,
    password: parsed.data.password,
  })

  if (error) {
    let errorMessage = 'Email hoặc mật khẩu không đúng'

    if (error.message.toLowerCase().includes('email not confirmed')) {
      errorMessage = 'Email chưa được xác nhận. Vui lòng kiểm tra hộp thư và xác nhận trước khi đăng nhập.'
    }

    const failure = await trackFailedAttempt(email)
    if (failure.shouldLock) {
      errorMessage = `Tài khoản đã bị khóa tạm thời trong ${failure.remainingMinutes} phút do đăng nhập sai nhiều lần.`
    }

    return {
      success: false,
      error: errorMessage,
    }
  }

  await clearLoginAttempts(email)

  let role = 'regular_student'
  if (authData.user) {
    const { data: profile } = await (supabase as any)
      .from('profiles')
      .select('role, deleted_at')
      .eq('id', authData.user.id)
      .maybeSingle()

    if ((profile as any)?.deleted_at) {
      await supabase.auth.signOut()
      return {
        success: false,
        error: 'Tài khoản đã bị vô hiệu hóa. Vui lòng liên hệ hỗ trợ để khôi phục.',
      }
    }

    role = normalizeUserRole((profile as any)?.role)
    await logSuccessfulLogin(authData.user.id, email)
  }

  const redirectTo = loginRedirectForRole(role)
  const cookieStore = await cookies()

  if (rememberMe) {
    cookieStore.set(AUTH_MODE_COOKIE, 'remember', {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: REMEMBER_ME_TTL_SECONDS,
    })
    cookieStore.set(AUTH_ACTIVE_COOKIE, '1', {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: REMEMBER_ME_TTL_SECONDS,
    })
  } else {
    // Persist login mode for middleware checks, but keep active marker as session cookie.
    cookieStore.set(AUTH_MODE_COOKIE, 'ephemeral', {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: REMEMBER_ME_TTL_SECONDS,
    })
    cookieStore.set(AUTH_ACTIVE_COOKIE, '1', {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
    })
  }

  revalidatePath('/', 'layout')
  return { success: true, data: { role, redirectTo } }
}

export async function registerAction(
  formData: FormData,
): Promise<ActionResult> {
  const raw = {
    full_name: formData.get('full_name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    password: formData.get('password'),
    confirm_password: formData.get('confirm_password'),
  }

  const parsed = registerSchema.safeParse(raw)
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ',
    }
  }

  const { full_name, email, phone, password } = parsed.data

  const supabase = await createClient()

  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name,
        phone,
        role: 'regular_student',
      },
    },
  })

  if (authError) {
    if (authError.message.includes('already registered')) {
      return { success: false, error: 'Email này đã được đăng ký' }
    }
    return { success: false, error: authError.message }
  }

  if (!authData.user) {
    return { success: false, error: 'Không thể tạo tài khoản' }
  }

  const { error: profileError } = await (supabase as any).from('profiles').upsert(
    {
      id: authData.user.id,
      email,
      full_name,
      phone,
      role: 'regular_student',
      language: 'vi',
      timezone: 'Asia/Ho_Chi_Minh',
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'id' },
  )

  if (profileError) {
    console.error('[auth/register] Upsert profile error:', profileError.message)
  }

  revalidatePath('/', 'layout')
  return { success: true }
}

export async function logoutAction(): Promise<void> {
  const supabase = await createClient()
  await supabase.auth.signOut()
  const cookieStore = await cookies()
  cookieStore.delete(AUTH_MODE_COOKIE)
  cookieStore.delete(AUTH_ACTIVE_COOKIE)
  revalidatePath('/', 'layout')
  redirect('/vi/login')
}

export async function forgotPasswordAction(
  formData: FormData,
): Promise<ActionResult> {
  const rawEmail = String(formData.get('email') ?? '')
  const locale = String(formData.get('locale') ?? 'vi')

  const parsed = forgotPasswordSchema.safeParse({ email: rawEmail })
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? 'Email không hợp lệ',
    }
  }

  const supabase = await createClient()
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${appUrl}/${locale}/reset-password`,
  })

  if (error) {
    console.error('[auth/forgotPassword]', error.message)
  }

  return {
    success: true,
    data: {
      message:
        'Nếu email tồn tại trong hệ thống, bạn sẽ nhận được hướng dẫn đặt lại mật khẩu trong vài phút.',
    },
  }
}

export async function resetPasswordAction(
  formData: FormData,
): Promise<ActionResult> {
  const code = String(formData.get('code') ?? '')
  const password = String(formData.get('password') ?? '')
  const confirm_password = String(formData.get('confirm_password') ?? '')

  const parsed = resetPasswordSchema.safeParse({ password, confirm_password })
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? 'Mật khẩu không hợp lệ',
    }
  }

  if (!code) {
    return {
      success: false,
      error: 'Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.',
    }
  }

  const supabase = await createClient()

  const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)

  if (exchangeError) {
    return {
      success: false,
      error: 'Liên kết đã hết hạn hoặc không hợp lệ. Vui lòng yêu cầu gửi lại email đặt lại mật khẩu.',
    }
  }

  const { error: updateError } = await supabase.auth.updateUser({
    password: parsed.data.password,
  })

  if (updateError) {
    return {
      success: false,
      error: 'Không thể cập nhật mật khẩu. Vui lòng thử lại.',
    }
  }

  revalidatePath('/', 'layout')
  return { success: true }
}

export async function signInWithSocialAction(
  provider: 'google' | 'facebook',
): Promise<ActionResult<{ url: string }>> {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/callback`,
    },
  })

  if (error) {
    return { success: false, error: error.message }
  }

  if (!data?.url) {
    return { success: false, error: 'Không thể tạo URL đăng nhập' }
  }

  return { success: true, data: { url: data.url } }
}

export async function resendVerificationEmailAction(
  formData: FormData,
): Promise<ActionResult> {
  const rawEmail = String(formData.get('email') ?? '')

  const parsed = forgotPasswordSchema.safeParse({ email: rawEmail })
  if (!parsed.success) {
    return { success: false, error: 'Email không hợp lệ' }
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.resend({
    type: 'signup',
    email: parsed.data.email,
  })

  if (error) {
    return { success: false, error: 'Không thể gửi lại email xác nhận. Vui lòng thử lại sau.' }
  }

  return { success: true }
}

export async function deleteAccountAction(): Promise<ActionResult> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { success: false, error: 'Chưa đăng nhập' }
  }

  const now = new Date().toISOString()

  const { error: profileError } = await (supabase.from('profiles') as any)
    .update({
      deleted_at: now,
      is_active: false,
      updated_at: now,
    })
    .eq('id', user.id)

  if (profileError) {
    return { success: false, error: profileError.message }
  }

  // Soft delete only: retain data for 30 days by policy/cleanup job.
  await supabase.auth.signOut()
  const cookieStore = await cookies()
  cookieStore.delete(AUTH_MODE_COOKIE)
  cookieStore.delete(AUTH_ACTIVE_COOKIE)
  revalidatePath('/', 'layout')
  return { success: true }
}
