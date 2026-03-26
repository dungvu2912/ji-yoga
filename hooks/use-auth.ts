'use client'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSupabase } from './use-supabase'
import type { AuthUser } from '@/types'
import type { UsersRow } from '@/types/database'

type UseAuthReturn = {
  user: AuthUser | null
  loading: boolean
  signOut: () => Promise<void>
}

export function useAuth(): UseAuthReturn {
  const supabase = useSupabase()
  const router = useRouter()
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchUserProfile = useCallback(
    async (userId: string, email: string) => {
      const { data: profile, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single()

      if (error || !profile) {
        setUser(null)
        return
      }

      const p = profile as any
      setUser({
        id: p.id,
        email,
        role: p.role,
        full_name: p.full_name,
        avatar_url: p.avatar_url,
        onboarding_complete: p.onboarding_complete,
        ytt_enrolled: false,
      })
    },
    [supabase],
  )

  useEffect(() => {
    let mounted = true

    async function getInitialUser() {
      try {
        const {
          data: { user: authUser },
        } = await supabase.auth.getUser()

        if (!mounted) return

        if (authUser?.id && authUser.email) {
          await fetchUserProfile(authUser.id, authUser.email)
        } else {
          setUser(null)
        }
      } catch {
        if (mounted) setUser(null)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    getInitialUser()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return

      if (event === 'SIGNED_OUT' || !session?.user) {
        setUser(null)
        setLoading(false)
        return
      }

      if (
        event === 'SIGNED_IN' ||
        event === 'TOKEN_REFRESHED' ||
        event === 'USER_UPDATED'
      ) {
        setLoading(true)
        await fetchUserProfile(session.user.id, session.user.email ?? '')
        setLoading(false)
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [supabase, fetchUserProfile])

  const signOut = useCallback(async () => {
    await supabase.auth.signOut()
    setUser(null)
    router.refresh()
  }, [supabase, router])

  return { user, loading, signOut }
}
