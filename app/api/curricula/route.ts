import { NextRequest, NextResponse } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import { createCurriculumSchema } from '@/lib/validations'
import { calculateProgress } from '@/lib/utils'

function json<T>(data: T, status = 200) {
  return NextResponse.json(data, { status })
}
function error(msg: string, status = 400) {
  return NextResponse.json({ success: false, error: msg }, { status })
}

// ---------------------------------------------------------------------------
// GET /api/curricula - List curricula (auth required)
// ---------------------------------------------------------------------------
export async function GET(_request: NextRequest) {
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

  if (isTeacher) {
    // Teacher sees all curricula
    const { data: curricula, error: dbError } = await supabase
      .from('curricula')
      .select('*')
      .order('created_at', { ascending: false })

    if (dbError) {
      return error(dbError.message, 500)
    }

    return json({ success: true, data: curricula })
  }

  // Student: only assigned curricula with progress info
  const { data: assignments, error: assignError } = await supabase
    .from('curriculum_assignments')
    .select('*, curriculum:curricula(*)')
    .eq('student_id', user.id)

  if (assignError) {
    return error(assignError.message, 500)
  }

  if (!assignments || assignments.length === 0) {
    return json({ success: true, data: [] })
  }

  // For each assigned curriculum, calculate progress
  const results = await Promise.all(
    (assignments as any[]).map(async (assignment: any) => {
      const curriculum = assignment.curriculum as Record<string, unknown>
      const curriculumId = curriculum.id as string

      // Get all lessons for this curriculum via modules
      const { data: modules } = await supabase
        .from('modules')
        .select('id')
        .eq('curriculum_id', curriculumId)

      const moduleIds = ((modules ?? []) as any[]).map((m) => m.id)

      let totalLessons = 0
      let completedLessons = 0

      if (moduleIds.length > 0) {
        const { count: lessonCount } = await supabase
          .from('lessons')
          .select('id', { count: 'exact', head: true })
          .in('module_id', moduleIds)

        totalLessons = lessonCount ?? 0

        if (totalLessons > 0) {
          const { count: completedCount } = await supabase
            .from('lesson_progress')
            .select('id', { count: 'exact', head: true })
            .eq('student_id', user.id)
            .eq('status', 'completed')
            .in(
              'lesson_id',
              (
                await supabase.from('lessons').select('id').in('module_id', moduleIds)
              ).data?.map((l: any) => l.id) ?? []
            )

          completedLessons = completedCount ?? 0
        }
      }

      return {
        ...curriculum,
        assignment: {
          id: assignment.id,
          curriculum_id: assignment.curriculum_id,
          student_id: assignment.student_id,
          assigned_by: assignment.assigned_by,
          starts_at: assignment.starts_at,
          ends_at: assignment.ends_at,
          created_at: assignment.created_at,
        },
        progress_percent: calculateProgress(completedLessons, totalLessons),
        completed_lessons: completedLessons,
        total_lessons: totalLessons,
      }
    })
  )

  return json({ success: true, data: results })
}

// ---------------------------------------------------------------------------
// POST /api/curricula - Create curriculum (teacher only)
// ---------------------------------------------------------------------------
export async function POST(request: NextRequest) {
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
  const parsed = createCurriculumSchema.safeParse(body)
  if (!parsed.success) {
    return error(parsed.error.issues[0]?.message ?? 'Validation failed', 422)
  }

  const data = parsed.data

  const { data: curriculum, error: insertError } = await supabase
    .from('curricula')
    .insert({
      title: data.title,
      type: data.type,
      description: data.description ?? null,
      cover_url: data.cover_url || null,
      is_published: data.is_published,
    } as any)
    .select()
    .single()

  if (insertError) {
    return error(insertError.message, 500)
  }

  return json({ success: true, data: curriculum }, 201)
}
