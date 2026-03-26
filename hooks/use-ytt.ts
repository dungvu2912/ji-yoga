'use client'

import { useEffect, useState } from 'react'
import type { YttHoursLogRow, YttAssignmentsRow, HoursByCategory } from '@/types'
import type { YttHoursCategory } from '@/types/database'
import { calcHoursByCategory, calcTotalHours, calcYTTProgress } from '@/lib/utils'

// --------------------------------------------------------------------------
// useYTTProgress - hours log and category breakdown for an enrollment
// --------------------------------------------------------------------------

type UseYTTProgressReturn = {
  hours: YttHoursLogRow[]
  byCategory: HoursByCategory
  totalHours: number
  progressPercent: number
  loading: boolean
}

const EMPTY_BY_CATEGORY = {} as HoursByCategory

export function useYTTProgress(enrollmentId: string): UseYTTProgressReturn {
  const [hours, setHours] = useState<YttHoursLogRow[]>([])
  const [byCategory, setByCategory] = useState<HoursByCategory>(EMPTY_BY_CATEGORY)
  const [totalHours, setTotalHours] = useState(0)
  const [progressPercent, setProgressPercent] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!enrollmentId) {
      setHours([])
      setByCategory(EMPTY_BY_CATEGORY)
      setTotalHours(0)
      setProgressPercent(0)
      setLoading(false)
      return
    }

    let mounted = true

    async function fetchYTTProgress() {
      setLoading(true)

      try {
        const res = await fetch(
          `/api/ytt/hours?enrollment_id=${encodeURIComponent(enrollmentId)}`,
        )
        const json = await res.json()

        if (!mounted) return

        if (!res.ok || !json.success) {
          setHours([])
          setByCategory(EMPTY_BY_CATEGORY)
          setTotalHours(0)
          setProgressPercent(0)
          return
        }

        const hoursLog: YttHoursLogRow[] = json.data.hours ?? json.data ?? []
        const requiredHours: Record<YttHoursCategory, number> =
          json.data.required_hours ?? {}

        const computed = calcHoursByCategory(hoursLog, requiredHours)
        const total = calcTotalHours(hoursLog)
        const progress = calcYTTProgress(computed, requiredHours)

        setHours(hoursLog)
        setByCategory(computed)
        setTotalHours(total)
        setProgressPercent(progress)
      } catch {
        if (mounted) {
          setHours([])
          setByCategory(EMPTY_BY_CATEGORY)
          setTotalHours(0)
          setProgressPercent(0)
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchYTTProgress()

    return () => {
      mounted = false
    }
  }, [enrollmentId])

  return { hours, byCategory, totalHours, progressPercent, loading }
}

// --------------------------------------------------------------------------
// useYTTAssignments - assignments list for an enrollment
// --------------------------------------------------------------------------

type UseYTTAssignmentsReturn = {
  assignments: YttAssignmentsRow[]
  pendingCount: number
  loading: boolean
}

export function useYTTAssignments(enrollmentId: string): UseYTTAssignmentsReturn {
  const [assignments, setAssignments] = useState<YttAssignmentsRow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!enrollmentId) {
      setAssignments([])
      setLoading(false)
      return
    }

    let mounted = true

    async function fetchAssignments() {
      setLoading(true)

      try {
        const res = await fetch(
          `/api/ytt/assignments?enrollment_id=${encodeURIComponent(enrollmentId)}`,
        )
        const json = await res.json()

        if (!mounted) return

        if (!res.ok || !json.success) {
          setAssignments([])
          return
        }

        setAssignments(json.data.assignments ?? json.data ?? [])
      } catch {
        if (mounted) setAssignments([])
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchAssignments()

    return () => {
      mounted = false
    }
  }, [enrollmentId])

  const pendingCount = assignments.filter(
    (a) => a.status === 'not_submitted' || a.status === 'resubmit',
  ).length

  return { assignments, pendingCount, loading }
}
