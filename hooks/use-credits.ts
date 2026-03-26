'use client'

import { useCallback, useEffect, useState } from 'react'
import { useSupabase } from './use-supabase'
import { useAuth } from './use-auth'
import type { CreditBalance, TransactionsRow } from '@/types'

const EMPTY_BALANCE: CreditBalance = {
  total_purchased: 0,
  total_used: 0,
  available: 0,
}

type UseCreditsReturn = {
  balance: CreditBalance
  transactions: TransactionsRow[]
  loading: boolean
  refetch: () => void
}

export function useCredits(): UseCreditsReturn {
  const supabase = useSupabase()
  const { user } = useAuth()
  const [balance, setBalance] = useState<CreditBalance>(EMPTY_BALANCE)
  const [transactions, setTransactions] = useState<TransactionsRow[]>([])
  const [loading, setLoading] = useState(true)
  const [fetchKey, setFetchKey] = useState(0)

  const refetch = useCallback(() => {
    setFetchKey((prev) => prev + 1)
  }, [])

  // Fetch credit data from API
  useEffect(() => {
    if (!user?.id) {
      setBalance(EMPTY_BALANCE)
      setTransactions([])
      setLoading(false)
      return
    }

    let mounted = true

    async function fetchCredits() {
      setLoading(true)

      try {
        const res = await fetch('/api/credits')
        const json = await res.json()

        if (!mounted) return

        if (res.ok && json.success) {
          setBalance(json.data.balance ?? EMPTY_BALANCE)
          setTransactions(json.data.transactions ?? [])
        }
      } catch {
        // Keep previous state on network error
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchCredits()

    return () => {
      mounted = false
    }
  }, [user?.id, fetchKey])

  // Realtime subscription on credits table for the current user
  useEffect(() => {
    if (!user?.id) return

    const channel = supabase
      .channel(`credits:${user.id}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'credits',
          filter: `student_id=eq.${user.id}`,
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

  return { balance, transactions, loading, refetch }
}
