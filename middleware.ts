import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { hasStudentAccess, hasTeacherAccess, hasYttAccess, normalizeUserRole } from '@/lib/auth/roles'

import type { Database, UserRole } from '@/types/database'

const intlMiddleware = createMiddleware(routing);
const AUTH_MODE_COOKIE = 'ji_auth_mode'
const AUTH_ACTIVE_COOKIE = 'ji_auth_active'

function isValidHttpUrl(value: string | undefined): value is string {
  if (!value) return false
  if (value.includes('your_supabase_project_url')) return false

  try {
    const parsed = new URL(value)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

function hasUsableSupabaseConfig(url: string | undefined, anonKey: string | undefined) {
  if (!isValidHttpUrl(url) || !anonKey) return false
  if (anonKey.includes('your_supabase_anon_key')) return false
  return true
}

function buildLoginRedirect(request: NextRequest, locale: string = 'vi') {
  const redirectUrl = request.nextUrl.clone()
  // Ensure locale prefix
  redirectUrl.pathname = `/${locale}/login`
  const nextPath = `${request.nextUrl.pathname}${request.nextUrl.search}`
  redirectUrl.searchParams.set('next', nextPath)
  return NextResponse.redirect(redirectUrl)
}

async function getRole(
  request: NextRequest,
  response: NextResponse,
  userId: string
): Promise<UserRole | null> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!hasUsableSupabaseConfig(supabaseUrl, supabaseAnonKey)) return null

  const client = createServerClient<Database>(supabaseUrl!, supabaseAnonKey!, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          request.cookies.set(name, value)
          response.cookies.set(name, value, options as any)
        })
      },
    },
  })

  const { data } = await (client as any).from('profiles').select('role').eq('id', userId).maybeSingle()
  return ((data as { role?: UserRole } | null)?.role ?? null) as UserRole | null
}

export async function middleware(request: NextRequest) {
  // 1. Run next-intl middleware first
  const response = intlMiddleware(request);

  // Extract locale from pathname for redirect building
  const pathname = request.nextUrl.pathname;
  const locale = routing.locales.find(l => pathname.startsWith(`/${l}`)) || routing.defaultLocale;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!hasUsableSupabaseConfig(supabaseUrl, supabaseAnonKey)) {
    return response;
  }

  // 2. Initialize Supabase client
  const supabase = createServerClient<Database>(supabaseUrl!, supabaseAnonKey!, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          request.cookies.set(name, value)
          response.cookies.set(name, value, options as any)
        })
      },
    },
  })

  // 3. User & Role checks
  const { data: { user } } = await supabase.auth.getUser()

  // Protect internal routes
  const protectedPaths = ['/learn', '/student', '/dashboard', '/api/bookings', '/api/ytt', '/api/payments', '/api/ai', '/api/teacher'];
  const isProtected = protectedPaths.some(p => pathname.includes(p));

  if (isProtected && !user) {
    return buildLoginRedirect(request, locale);
  }

  if (user) {
    const authMode = request.cookies.get(AUTH_MODE_COOKIE)?.value
    const authActive = request.cookies.get(AUTH_ACTIVE_COOKIE)?.value

    if (authMode === 'ephemeral' && !authActive) {
      await supabase.auth.signOut()
      response.cookies.delete(AUTH_MODE_COOKIE)
      response.cookies.delete(AUTH_ACTIVE_COOKIE)
      return buildLoginRedirect(request, locale)
    }

    const dbRole = await getRole(request, response, user.id);
    const role = (dbRole ?? user.user_metadata?.role) as UserRole | undefined;
    const normalizedRole = normalizeUserRole(role)

    if (isProtected && normalizedRole === 'guest') {
      return buildLoginRedirect(request, locale);
    }

    // Role-based authorization
    if (pathname.includes('/dashboard') && !hasTeacherAccess(normalizedRole)) {
      const url = request.nextUrl.clone()
      url.pathname = `/${locale}/unauthorized`
      return NextResponse.redirect(url)
    }

    if ((pathname.includes('/learn') || pathname.includes('/student')) && !hasStudentAccess(normalizedRole)) {
      const url = request.nextUrl.clone()
      url.pathname = `/${locale}/unauthorized`
      return NextResponse.redirect(url)
    }

    if ((pathname.includes('/student/ytt') || pathname.includes('/learn/ytt')) && !hasYttAccess(normalizedRole)) {
      const url = request.nextUrl.clone()
      url.pathname = `/${locale}/unauthorized`
      url.searchParams.set('reason', 'ytt_required')
      return NextResponse.redirect(url)
    }

    if ((pathname.includes('/api/ai') || pathname.includes('/api/teacher')) && !hasTeacherAccess(normalizedRole)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }
  }

  return response
}

export const config = {
  matcher: [
    // Match all pathnames except for
    // - … if they start with `/api`, `/_next` or `/_vercel`
    // - … the ones containing a dot (e.g. `favicon.ico`)
    '/((?!api|_next|_vercel|.*\\..*).*)',
    // However, we want to match our specific protected API routes
    '/api/bookings/:path*',
    '/api/ytt/:path*',
    '/api/payments/:path*',
    '/api/ai/:path*',
    '/api/teacher/:path*',
  ],
}
