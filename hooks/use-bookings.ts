'use client'

import { useCallback, useEffect, useState } from 'react'
import type { BookingWithSession, BookingsRow } from '@/types'

// --------------------------------------------------------------------------
// useMyBookings - student's own bookings with optional filters
// --------------------------------------------------------------------------

type UseMyBookingsParams = {
  status?: string
  from_date?: string
}

type UseMyBookingsReturn = {
  bookings: BookingWithSession[]
  upcomingCount: number
  loading: boolean
  error: string | null
  refetch: () => void
}

export function useMyBookings(params?: UseMyBookingsParams): UseMyBookingsReturn {
  const [bookings, setBookings] = useState<BookingWithSession[]>([])
  const [upcomingCount, setUpcomingCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [fetchKey, setFetchKey] = useState(0)

  const refetch = useCallback(() => {
    setFetchKey((prev) => prev + 1)
  }, [])

  useEffect(() => {
    let mounted = true

    async function fetchBookings() {
      setLoading(true)
      setError(null)

      try {
        const searchParams = new URLSearchParams()
        if (params?.status) searchParams.set('status', params.status)
        if (params?.from_date) searchParams.set('from_date', params.from_date)

        const query = searchParams.toString()
        const url = `/api/bookings${query ? `?${query}` : ''}`

        const res = await fetch(url)
        const json = await res.json()

        if (!mounted) return

        if (!res.ok || !json.success) {
          setError(json.error ?? 'Failed to fetch bookings')
          setBookings([])
          setUpcomingCount(0)
          return
        }

        const items: BookingWithSession[] = json.data.bookings ?? json.data ?? []
        setBookings(items)

        const now = new Date().toISOString()
        const upcoming = items.filter(
          (b) => b.status === 'confirmed' && b.session.starts_at > now,
        )
        setUpcomingCount(upcoming.length)
      } catch {
        if (mounted) {
          setError('Network error')
          setBookings([])
          setUpcomingCount(0)
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchBookings()

    return () => {
      mounted = false
    }
  }, [params?.status, params?.from_date, fetchKey])

  return { bookings, upcomingCount, loading, error, refetch }
}

// --------------------------------------------------------------------------
// useSessionBookings - teacher view of all bookings for a specific session
// --------------------------------------------------------------------------

type UseSessionBookingsReturn = {
  bookings: BookingsRow[]
  loading: boolean
  error: string | null
  refetch: () => void
}

export function useSessionBookings(sessionId: string): UseSessionBookingsReturn {
  const [bookings, setBookings] = useState<BookingsRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [fetchKey, setFetchKey] = useState(0)

  const refetch = useCallback(() => {
    setFetchKey((prev) => prev + 1)
  }, [])

  useEffect(() => {
    if (!sessionId) {
      setBookings([])
      setLoading(false)
      return
    }

    let mounted = true

    async function fetchSessionBookings() {
      setLoading(true)
      setError(null)

      try {
        const res = await fetch(
          `/api/bookings?session_id=${encodeURIComponent(sessionId)}`,
        )
        const json = await res.json()

        if (!mounted) return

        if (!res.ok || !json.success) {
          setError(json.error ?? 'Failed to fetch session bookings')
          setBookings([])
          return
        }

        setBookings(json.data.bookings ?? json.data ?? [])
      } catch {
        if (mounted) {
          setError('Network error')
          setBookings([])
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchSessionBookings()

    return () => {
      mounted = false
    }
  }, [sessionId, fetchKey])

  return { bookings, loading, error, refetch }
}
