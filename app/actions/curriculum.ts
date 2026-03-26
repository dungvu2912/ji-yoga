'use server'

import { revalidatePath } from 'next/cache'

import { createClient } from '@/lib/supabase-server'
import {
  updateProgressSchema,
  submitAssignmentSchema,
} from '@/lib/validations'
import type { AchievementType } from '@/types/database'

// ---------------------------------------------------------------------------
// Shared result type
// ---------------------------------------------------------------------------

type ActionResult<T = unknown> =
  | { success: true; data?: T }
  | { success: false; error: string }

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const LESSON_MILESTONES: { count: number; type: AchievementType }[] = [
  { count: 10, type: 'lessons_10' },
  { count: 25, type: 'lessons_25' },
  { count: 50, type: 'lessons_50' },
]

const STREAK_MILESTONES: { days: number; type: AchievementType }[] = [
  { days: 3, type: 'streak_3' },
  { days: 7, type: 'streak_7' },
  { days: 14, type: 'streak_14' },
  { days: 30, type: 'streak_30' },
]

async function checkAndAwardAchievements(
  supabase: Awaited<ReturnType<typeof createClient>>,
  studentId: string,
  lessonId: string,
  score?: number | null,
) {
  try {
    // 1. Count total completed lessons
    const { count: completedCount } = await supabase
      .from('lesson_progress')
      .select('id', { count: 'exact', head: true })
      .eq('student_id', studentId)
      .eq('status', 'completed')

    const totalCompleted = completedCount ?? 0

    // 2. Check lesson milestones
    for (const milestone of LESSON_MILESTONES) {
      if (totalCompleted >= milestone.count) {
        // Check if already earned
        const { data: existing } = await supabase
          .from('achievements')
          .select('id')
          .eq('student_id', studentId)
          .eq('type', milestone.type)
          .maybeSingle()

        if (!existing) {
          await supabase.from('achievements').insert({
            student_id: studentId,
            type: milestone.type,
          } as any)
        }
      }
    }

    // 3. Check perfect quiz achievement
    if (score === 100) {
      // Verify this lesson is a quiz
      const { data: lesson } = await supabase
        .from('lessons')
        .select('type')
        .eq('id', lessonId)
        .single()

      if ((lesson as any)?.type === 'quiz') {
        const { data: existing } = await supabase
          .from('achievements')
          .select('id')
          .eq('student_id', studentId)
          .eq('type', 'perfect_quiz')
          .maybeSingle()

        if (!existing) {
          await supabase.from('achievements').insert({
            student_id: studentId,
            type: 'perfect_quiz',
          } as any)
        }
      }
    }

    // 4. Check streak achievements
    const { data: progressDates } = await supabase
      .from('lesson_progress')
      .select('completed_at')
      .eq('student_id', studentId)
      .eq('status', 'completed')
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: false })
      .limit(60) // Look at last 60 completions for streak calc

    if (progressDates && progressDates.length > 0) {
      const dates = (progressDates as any[])
        .map((p) => p.completed_at)
        .filter((d): d is string => d !== null)
        .map((d) => new Date(d))

      // Calculate streak from unique days
      const uniqueDays = [
        ...new Set(
          dates.map((d) => {
            const day = new Date(d)
            day.setHours(0, 0, 0, 0)
            return day.getTime()
          }),
        ),
      ].sort((a, b) => b - a)

      const today = new Date()
      today.setHours(0, 0, 0, 0)
      const yesterday = new Date(today.getTime() - 86_400_000)

      if (
        uniqueDays[0] === today.getTime() ||
        uniqueDays[0] === yesterday.getTime()
      ) {
        let streak = 1
        for (let i = 1; i < uniqueDays.length; i++) {
          if (uniqueDays[i - 1] - uniqueDays[i] === 86_400_000) {
            streak++
          } else {
            break
          }
        }

        for (const milestone of STREAK_MILESTONES) {
          if (streak >= milestone.days) {
            const { data: existing } = await supabase
              .from('achievements')
              .select('id')
              .eq('student_id', studentId)
              .eq('type', milestone.type)
              .maybeSingle()

            if (!existing) {
              await supabase.from('achievements').insert({
                student_id: studentId,
                type: milestone.type,
              } as any)
            }
          }
        }
      }
    }
  } catch (err) {
    // Achievement checks should not fail the main action
    console.error('[curriculum/achievements] Error:', err)
  }
}

// ---------------------------------------------------------------------------
// 1. Update Lesson Progress
// ---------------------------------------------------------------------------

export async function updateLessonProgressAction(
  lessonId: string,
  status: string,
  score?: number,
  notes?: string,
): Promise<ActionResult> {
  try {
    const parsed = updateProgressSchema.safeParse({
      lesson_id: lessonId,
      status,
      score: score ?? null,
      notes: notes ?? null,
    })

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ',
      }
    }

    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return { success: false, error: 'Vui lòng đăng nhập' }
    }

    // Verify the lesson exists
    const { data: lessonRaw } = await supabase
      .from('lessons')
      .select('id, module_id')
      .eq('id', lessonId)
      .single()

    const lesson = lessonRaw as any
    if (!lesson) {
      return { success: false, error: 'Bài học không tồn tại' }
    }

    // Upsert progress - check if an existing record exists
    const { data: existingProgress } = await supabase
      .from('lesson_progress')
      .select('id')
      .eq('student_id', user.id)
      .eq('lesson_id', lessonId)
      .maybeSingle()

    const now = new Date().toISOString()
    const progressData = {
      student_id: user.id,
      lesson_id: lessonId,
      status: parsed.data.status,
      score: parsed.data.score ?? null,
      notes: parsed.data.notes ?? null,
      updated_at: now,
      completed_at: parsed.data.status === 'completed' ? now : null,
    }

    let progress
    const ep = existingProgress as any
    if (ep) {
      const { data, error } = await (supabase
        .from('lesson_progress') as any)
        .update(progressData)
        .eq('id', ep.id)
        .select()
        .single()

      if (error) {
        console.error('[curriculum/progress] Update:', error.message)
        return { success: false, error: 'Không thể cập nhật tiến trình' }
      }
      progress = data
    } else {
      const { data, error } = await supabase
        .from('lesson_progress')
        .insert(progressData as any)
        .select()
        .single()

      if (error) {
        console.error('[curriculum/progress] Insert:', error.message)
        return { success: false, error: 'Không thể tạo tiến trình' }
      }
      progress = data
    }

    // Check achievements on completion
    if (parsed.data.status === 'completed') {
      await checkAndAwardAchievements(
        supabase,
        user.id,
        lessonId,
        parsed.data.score,
      )
    }

    // Get curriculum id for revalidation via module -> curriculum
    const { data: moduleRow } = await supabase
      .from('modules')
      .select('curriculum_id')
      .eq('id', lesson.module_id)
      .single()

    const mr = moduleRow as any
    revalidatePath('/learn/progress')
    revalidatePath('/learn/curriculum')
    if (mr?.curriculum_id) {
      revalidatePath(`/learn/curriculum/${mr.curriculum_id}`)
    }

    return { success: true, data: progress }
  } catch (err) {
    console.error('[curriculum/progress] Unexpected:', err)
    return { success: false, error: 'Lỗi hệ thống' }
  }
}

// ---------------------------------------------------------------------------
// 2. Submit Assignment
// ---------------------------------------------------------------------------

export async function submitAssignmentAction(
  assignmentId: string,
  formData: FormData,
): Promise<ActionResult> {
  try {
    const raw = {
      submission_type: formData.get('submission_type'),
      submission_content: formData.get('submission_content'),
    }

    const parsed = submitAssignmentSchema.safeParse(raw)
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ',
      }
    }

    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return { success: false, error: 'Vui lòng đăng nhập' }
    }

    // Fetch assignment and verify ownership
    const { data: assignment, error: fetchErr } = await supabase
      .from('ytt_assignments')
      .select('id, student_id, status, lesson_id')
      .eq('id', assignmentId)
      .single()

    if (fetchErr || !assignment) {
      return { success: false, error: 'Bài tập không tồn tại' }
    }

    const asg = assignment as any
    if (asg.student_id !== user.id) {
      return { success: false, error: 'Bạn không có quyền nộp bài tập này' }
    }

    // Only allow submission if status is not_submitted or resubmit
    if (
      asg.status !== 'not_submitted' &&
      asg.status !== 'resubmit'
    ) {
      return {
        success: false,
        error: 'Bài tập này đã được nộp hoặc đã chấm điểm',
      }
    }

    const now = new Date().toISOString()

    const { data: updated, error: updateErr } = await (supabase
      .from('ytt_assignments') as any)
      .update({
        submission_type: parsed.data.submission_type,
        submission_content: parsed.data.submission_content,
        submitted_at: now,
        status: 'submitted',
      })
      .eq('id', assignmentId)
      .select()
      .single()

    if (updateErr || !updated) {
      console.error('[curriculum/submitAssignment]', updateErr?.message)
      return { success: false, error: 'Không thể nộp bài tập' }
    }

    revalidatePath('/learn/ytt/assignments')
    revalidatePath('/dashboard/ytt')

    return { success: true, data: updated }
  } catch (err) {
    console.error('[curriculum/submitAssignment] Unexpected:', err)
    return { success: false, error: 'Lỗi hệ thống' }
  }
}
