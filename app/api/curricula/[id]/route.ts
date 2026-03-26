import { NextRequest, NextResponse } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import { createCurriculumSchema } from '@/lib/validations'
import { calculateProgress } from '@/lib/utils'
import type { ModuleWithLessons, LessonWithProgress, LessonsRow } from '@/types'

function json<T>(data: T, status = 200) {
  return NextResponse.json(data, { status })
}
function error(msg: string, status = 400) {
  return NextResponse.json({ success: false, error: msg }, { status })
}

// ---------------------------------------------------------------------------
// GET /api/curricula/[id] - Get curriculum with full module + lesson tree
// ---------------------------------------------------------------------------
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return error('Unauthorized', 401)
  }

  const { data: profile } = await supabase
    .from('users')
    .select('role')
    .eq('id', user.id)
    .single()

  if (!profile) {
    return error('User profile not found', 404)
  }

  const isTeacher = (profile as any).role === 'teacher'
  const isStudent = (profile as any).role === 'student'

  // If student, verify they are assigned to this curriculum
  if (isStudent) {
    const { data: assignment } = await supabase
      .from('curriculum_assignments')
      .select('id')
      .eq('curriculum_id', id)
      .eq('student_id', user.id)
      .maybeSingle()

    if (!assignment) {
      return error('Not assigned to this curriculum', 403)
    }
  }

  // Fetch curriculum
  const { data: curriculum, error: currError } = await supabase
    .from('curricula')
    .select('*')
    .eq('id', id)
    .single()

  if (currError || !curriculum) {
    return error('Curriculum not found', 404)
  }

  // Fetch modules ordered by order_index
  const { data: modules, error: modError } = await supabase
    .from('modules')
    .select('*')
    .eq('curriculum_id', id)
    .order('order_index', { ascending: true })

  if (modError) {
    return error(modError.message, 500)
  }

  const moduleIds = ((modules ?? []) as any[]).map((m) => m.id)

  // Fetch all lessons for all modules
  let allLessons: LessonsRow[] = []
  if (moduleIds.length > 0) {
    const { data: lessons, error: lessonError } = await supabase
      .from('lessons')
      .select('*')
      .in('module_id', moduleIds)
      .order('order_index', { ascending: true })

    if (lessonError) {
      return error(lessonError.message, 500)
    }
    allLessons = (lessons ?? []) as LessonsRow[]
  }

  // For students, fetch their progress on all lessons
  let progressMap = new Map<string, { id: string; student_id: string; lesson_id: string; status: string; score: number | null; notes: string | null; time_spent_min: number | null; completed_at: string | null; updated_at: string }>()
  if (isStudent && allLessons.length > 0) {
    const lessonIds = allLessons.map((l) => l.id)
    const { data: progressData } = await supabase
      .from('lesson_progress')
      .select('*')
      .eq('student_id', user.id)
      .in('lesson_id', lessonIds)

    if (progressData) {
      progressMap = new Map((progressData as any[]).map((p) => [p.lesson_id, p]))
    }
  }

  // Build the module + lesson tree
  let totalLessons = 0
  let completedLessons = 0
  let nextLesson: LessonsRow | null = null
  let nextLessonFound = false

  const modulesWithLessons: ModuleWithLessons[] = ((modules ?? []) as any[]).map((mod: any) => {
    const moduleLessons = allLessons.filter((l) => l.module_id === mod.id)
    let moduleCompleted = 0

    const lessonsWithProgress: LessonWithProgress[] = moduleLessons.map((lesson) => {
      totalLessons++
      const progress = isStudent ? (progressMap.get(lesson.id) ?? null) : null

      if (progress && progress.status === 'completed') {
        moduleCompleted++
        completedLessons++
      } else if (!nextLessonFound && isStudent) {
        nextLesson = lesson
        nextLessonFound = true
      }

      return {
        ...lesson,
        progress,
      } as LessonWithProgress
    })

    return {
      ...(mod as Record<string, unknown>),
      lessons: lessonsWithProgress,
      progress_percent: calculateProgress(moduleCompleted, moduleLessons.length),
    } as ModuleWithLessons & { progress_percent: number }
  })

  const result = {
    ...(curriculum as any as Record<string, unknown>),
    modules: modulesWithLessons,
    progress_percent: calculateProgress(completedLessons, totalLessons),
    completed_lessons: completedLessons,
    total_lessons: totalLessons,
    next_lesson: isStudent ? nextLesson : null,
  }

  return json({ success: true, data: result })
}

// ---------------------------------------------------------------------------
// PATCH /api/curricula/[id] - Update curriculum (teacher only)
// ---------------------------------------------------------------------------
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return error('Unauthorized', 401)
  }

  const { data: profile } = await supabase
    .from('users')
    .select('role')
    .eq('id', user.id)
    .single()

  if ((profile as any)?.role !== 'teacher') {
    return error('Forbidden', 403)
  }

  const body = await request.json()
  const parsed = createCurriculumSchema.partial().safeParse(body)
  if (!parsed.success) {
    return error(parsed.error.issues[0]?.message ?? 'Validation failed', 422)
  }

  const data = parsed.data

  // Normalize empty cover_url to null
  const updateData: Record<string, unknown> = { ...data }
  if ('cover_url' in updateData && !updateData.cover_url) {
    updateData.cover_url = null
  }

  const { data: updated, error: updateError } = await supabase
    .from('curricula')
    .update(updateData as never)
    .eq('id', id)
    .select()
    .single()

  if (updateError) {
    return error(updateError.message, 500)
  }

  if (!updated) {
    return error('Curriculum not found', 404)
  }

  return json({ success: true, data: updated })
}
