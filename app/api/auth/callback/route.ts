import { NextResponse } from 'next/server'
// The client you created in your setup-step
import { createClient } from '@/lib/supabase-server'
import { loginRedirectForRole, normalizeUserRole } from '@/lib/auth/roles'

const AUTH_MODE_COOKIE = 'ji_auth_mode'
const AUTH_ACTIVE_COOKIE = 'ji_auth_active'
const REMEMBER_ME_TTL_SECONDS = 60 * 60 * 24 * 30

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? ''

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      let destination = '/student/dashboard'

      if (next.startsWith('/') && !next.startsWith('//')) {
        destination = next
      } else if (user) {
        const { data: profile } = await (supabase as any)
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .maybeSingle()

        const inferredRole = normalizeUserRole(
          (profile as any)?.role ?? user.user_metadata?.role,
        )
        destination = loginRedirectForRole(inferredRole)

        // Ensure profile exists for OAuth signup.
        await (supabase as any).from('profiles').upsert(
          {
            id: user.id,
            email: user.email ?? null,
            full_name:
              user.user_metadata?.full_name ??
              user.user_metadata?.name ??
              user.email ??
              'Yoga Student',
            avatar_url: user.user_metadata?.avatar_url ?? null,
            role: inferredRole === 'guest' ? 'regular_student' : inferredRole,
            language: 'vi',
            timezone: 'Asia/Ho_Chi_Minh',
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'id' },
        )
      }

      const isLocalEnv = process.env.NODE_ENV === 'development'
      const target = isLocalEnv
        ? `${origin}${destination}`
        : `${process.env.NEXT_PUBLIC_APP_URL}${destination}`
      const redirectResponse = NextResponse.redirect(target)
      redirectResponse.cookies.set(AUTH_MODE_COOKIE, 'remember', {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: REMEMBER_ME_TTL_SECONDS,
      })
      redirectResponse.cookies.set(AUTH_ACTIVE_COOKIE, '1', {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: REMEMBER_ME_TTL_SECONDS,
      })

      return redirectResponse
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/vi/login?error=oauth_callback_failed`)
}
