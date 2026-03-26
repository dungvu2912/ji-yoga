import { NextRequest, NextResponse } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import { updateProgressSchema } from '@/lib/validations'
import { calcStreak } from '@/lib/utils'
import type { AchievementType } from '@/types/database'

function json<T>(data: T, status = 200) {
  return NextResponse.json(data, { status })
}
function error(msg: string, status = 400) {
  return NextResponse.json({ success: false, error: msg }, { status })
}

// ---------------------------------------------------------------------------
// GET /api/lessons/progress - Get lesson progress for a specific lesson
// ---------------------------------------------------------------------------
export async function GET(request: NextRequest) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return error('Unauthorized', 401)
  }

  const lessonId = request.nextUrl.searchParams.get('lesson_id')
  if (!lessonId) {
    return error('lesson_id query parameter is required', 422)
  }

  const { data: progress, error: dbError } = await supabase
    .from('lesson_progress')
    .select('*')
    .eq('student_id', user.id)
    .eq('lesson_id', lessonId)
    .maybeSingle()

  if (dbError) {
    return error(dbError.message, 500)
  }

  return json({ success: true, data: progress })
}

// ---------------------------------------------------------------------------
// POST /api/lessons/progress - Update lesson progress
// ---------------------------------------------------------------------------
export async function POST(request: NextRequest) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return error('Unauthorized', 401)
  }

  const body = await request.json()
  const parsed = updateProgressSchema.safeParse(body)
  if (!parsed.success) {
    return error(parsed.error.issues[0]?.message ?? 'Validation failed', 422)
  }

  const { lesson_id, status, score, notes } = parsed.data

  // Check if progress already exists
  const { data: existing } = await supabase
    .from('lesson_progress')
    .select('*')
    .eq('student_id', user.id)
    .eq('lesson_id', lesson_id)
    .maybeSingle()

  const isFirstCompletion =
    status === 'completed' && (!existing || (existing as any).status !== 'completed')

  const now = new Date().toISOString()

  let progress
  if (existing) {
    // Update existing progress
    const updateData: Record<string, unknown> = {
      status,
      score: score ?? null,
      notes: notes ?? null,
      updated_at: now,
    }

    // Only set completed_at on first completion
    if (isFirstCompletion) {
      updateData.completed_at = now
    }

    const { data: updated, error: updateError } = await supabase
      .from('lesson_progress')
      .update(updateData as never)
      .eq('id', (existing as any).id)
      .select()
      .single()

    if (updateError) {
      return error(updateError.message, 500)
    }
    progress = updated
  } else {
    // Insert new progress
    const insertData: Record<string, unknown> = {
      student_id: user.id,
      lesson_id,
      status,
      score: score ?? null,
      notes: notes ?? null,
      completed_at: status === 'completed' ? now : null,
      updated_at: now,
    }

    const { data: inserted, error: insertError } = await supabase
      .from('lesson_progress')
      .insert(insertData as never)
      .select()
      .single()

    if (insertError) {
      return error(insertError.message, 500)
    }
    progress = inserted
  }

  // Check achievement unlocks if first completion
  const unlockedAchievements: AchievementType[] = []

  if (isFirstCompletion) {
    // Count total completed lessons for this student
    const { count: totalCompleted } = await supabase
      .from('lesson_progress')
      .select('id', { count: 'exact', head: true })
      .eq('student_id', user.id)
      .eq('status', 'completed')

    const completedCount = totalCompleted ?? 0

    // Check lesson-count achievements
    const lessonMilestones: { count: number; type: AchievementType }[] = [
      { count: 10, type: 'lessons_10' },
      { count: 25, type: 'lessons_25' },
      { count: 50, type: 'lessons_50' },
    ]

    for (const milestone of lessonMilestones) {
      if (completedCount >= milestone.count) {
        const { error: achieveError } = await supabase
          .from('achievements')
          .insert({
            student_id: user.id,
            type: milestone.type,
            earned_at: now,
          } as any)

        // No error means newly inserted (ignore conflict = already earned)
        if (!achieveError) {
          unlockedAchievements.push(milestone.type)
        }
      }
    }

    // Check streak achievements
    const { data: progressDates } = await supabase
      .from('lesson_progress')
      .select('completed_at')
      .eq('student_id', user.id)
      .eq('status', 'completed')
      .not('completed_at', 'is', null)

    if (progressDates && progressDates.length > 0) {
      const dates = progressDates
        .map((p: any) => (p.completed_at ? new Date(p.completed_at) : null))
        .filter((d): d is Date => d !== null)

      const streak = calcStreak(dates)

      const streakMilestones: { days: number; type: AchievementType }[] = [
        { days: 3, type: 'streak_3' },
        { days: 7, type: 'streak_7' },
        { days: 14, type: 'streak_14' },
        { days: 30, type: 'streak_30' },
      ]

      for (const milestone of streakMilestones) {
        if (streak >= milestone.days) {
          const { error: achieveError } = await supabase
            .from('achievements')
            .insert({
              student_id: user.id,
              type: milestone.type,
              earned_at: now,
            } as any)

          if (!achieveError) {
            unlockedAchievements.push(milestone.type)
          }
        }
      }
    }

    // Check perfect quiz achievement
    if (score === 100) {
      // Verify the lesson is a quiz type
      const { data: lesson } = await supabase
        .from('lessons')
        .select('type')
        .eq('id', lesson_id)
        .single()

      if ((lesson as any)?.type === 'quiz') {
        const { error: achieveError } = await supabase
          .from('achievements')
          .insert({
            student_id: user.id,
            type: 'perfect_quiz' as AchievementType,
            earned_at: now,
          } as any)

        if (!achieveError) {
          unlockedAchievements.push('perfect_quiz')
        }
      }
    }
  }

  return json({
    success: true,
    data: {
      progress,
      unlocked_achievements: unlockedAchievements,
    },
  })
}
