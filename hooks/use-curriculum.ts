'use client'

import { useEffect, useState } from 'react'
import type {
  CurriculumWithProgress,
  CurriculumDetail,
  LessonsRow,
} from '@/types'

// --------------------------------------------------------------------------
// useMyCurricula - list of curricula assigned to current student
// --------------------------------------------------------------------------

type UseMyCurriculaReturn = {
  curricula: CurriculumWithProgress[]
  loading: boolean
  error: string | null
}

export function useMyCurricula(): UseMyCurriculaReturn {
  const [curricula, setCurricula] = useState<CurriculumWithProgress[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true

    async function fetchCurricula() {
      setLoading(true)
      setError(null)

      try {
        const res = await fetch('/api/curricula')
        const json = await res.json()

        if (!mounted) return

        if (!res.ok || !json.success) {
          setError(json.error ?? 'Failed to fetch curricula')
          setCurricula([])
          return
        }

        setCurricula(json.data.curricula ?? json.data ?? [])
      } catch {
        if (mounted) {
          setError('Network error')
          setCurricula([])
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchCurricula()

    return () => {
      mounted = false
    }
  }, [])

  return { curricula, loading, error }
}

// --------------------------------------------------------------------------
// useCurriculum - single curriculum with full detail (modules + lessons)
// --------------------------------------------------------------------------

type UseCurriculumReturn = {
  curriculum: CurriculumDetail | null
  loading: boolean
  error: string | null
}

export function useCurriculum(id: string): UseCurriculumReturn {
  const [curriculum, setCurriculum] = useState<CurriculumDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) {
      setCurriculum(null)
      setLoading(false)
      return
    }

    let mounted = true

    async function fetchCurriculum() {
      setLoading(true)
      setError(null)

      try {
        const res = await fetch(`/api/curricula/${encodeURIComponent(id)}`)
        const json = await res.json()

        if (!mounted) return

        if (!res.ok || !json.success) {
          setError(json.error ?? 'Failed to fetch curriculum')
          setCurriculum(null)
          return
        }

        setCurriculum(json.data)
      } catch {
        if (mounted) {
          setError('Network error')
          setCurriculum(null)
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchCurriculum()

    return () => {
      mounted = false
    }
  }, [id])

  return { curriculum, loading, error }
}

// --------------------------------------------------------------------------
// useNextLesson - the next uncompleted lesson in a curriculum
// --------------------------------------------------------------------------

type UseNextLessonReturn = {
  lesson: LessonsRow | null
  loading: boolean
}

export function useNextLesson(curriculumId: string): UseNextLessonReturn {
  const [lesson, setLesson] = useState<LessonsRow | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!curriculumId) {
      setLesson(null)
      setLoading(false)
      return
    }

    let mounted = true

    async function fetchNextLesson() {
      setLoading(true)

      try {
        const res = await fetch(
          `/api/curricula/${encodeURIComponent(curriculumId)}`,
        )
        const json = await res.json()

        if (!mounted) return

        if (!res.ok || !json.success) {
          setLesson(null)
          return
        }

        // Walk through ordered modules and lessons to find the first incomplete
        const detail: CurriculumDetail = json.data
        let nextLesson: LessonsRow | null = null

        for (const mod of detail.modules) {
          for (const les of mod.lessons) {
            if (!les.progress || les.progress.status !== 'completed') {
              nextLesson = les
              break
            }
          }
          if (nextLesson) break
        }

        setLesson(nextLesson)
      } catch {
        if (mounted) setLesson(null)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchNextLesson()

    return () => {
      mounted = false
    }
  }, [curriculumId])

  return { lesson, loading }
}
