'use client'

import { useCallback, useEffect, useState } from 'react'
import { useSupabase } from './use-supabase'
import { useAuth } from './use-auth'
import type { NotificationsRow } from '@/types'

type UseNotificationsReturn = {
  notifications: NotificationsRow[]
  unreadCount: number
  loading: boolean
  markRead: (id: string) => Promise<void>
  markAllRead: () => Promise<void>
  refetch: () => void
}

export function useNotifications(): UseNotificationsReturn {
  const supabase = useSupabase()
  const { user } = useAuth()
  const [notifications, setNotifications] = useState<NotificationsRow[]>([])
  const [loading, setLoading] = useState(true)
  const [fetchKey, setFetchKey] = useState(0)

  const refetch = useCallback(() => {
    setFetchKey((prev) => prev + 1)
  }, [])

  // Fetch notifications from API
  useEffect(() => {
    if (!user?.id) {
      setNotifications([])
      setLoading(false)
      return
    }

    let mounted = true

    async function fetchNotifications() {
      setLoading(true)

      try {
        const res = await fetch('/api/notifications')
        const json = await res.json()

        if (!mounted) return

        if (res.ok && json.success) {
          setNotifications(json.data.notifications ?? json.data ?? [])
        }
      } catch {
        // Keep previous state on network error
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchNotifications()

    return () => {
      mounted = false
    }
  }, [user?.id, fetchKey])

  // Realtime subscription on notifications table for the current user
  useEffect(() => {
    if (!user?.id) return

    const channel = supabase
      .channel(`notifications:${user.id}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${user.id}`,
        },
        () => {
          refetch()
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase, user?.id, refetch])

  const unreadCount = notifications.filter((n) => n.read_at === null).length

  const markRead = useCallback(async (id: string) => {
    try {
      await fetch(`/api/notifications/${encodeURIComponent(id)}/read`, {
        method: 'PATCH',
      })

      // Optimistic update
      setNotifications((prev) =>
        prev.map((n) =>
          n.id === id ? { ...n, read_at: new Date().toISOString() } : n,
        ),
      )
    } catch {
      // Silently fail; user can retry
    }
  }, [])

  const markAllRead = useCallback(async () => {
    try {
      await fetch('/api/notifications/read-all', {
        method: 'PATCH',
      })

      // Optimistic update
      const now = new Date().toISOString()
      setNotifications((prev) =>
        prev.map((n) => (n.read_at === null ? { ...n, read_at: now } : n)),
      )
    } catch {
      // Silently fail; user can retry
    }
  }, [])

  return {
    notifications,
    unreadCount,
    loading,
    markRead,
    markAllRead,
    refetch,
  }
}
