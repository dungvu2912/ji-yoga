'use server'

import { revalidatePath } from 'next/cache'

import { createClient } from '@/lib/supabase-server'
import {
  addHoursSchema,
  approveHoursSchema,
  gradeAssignmentSchema,
  issueCertSchema,
} from '@/lib/validations'
import {
  notifyHoursApproved,
  notifyHoursRejected,
  notifyAssignmentGraded,
  notifyCertificateIssued,
} from '@/lib/notifications'
import { generateCertNumber } from '@/lib/utils'
import type { Json } from '@/types/database'

// ---------------------------------------------------------------------------
// Shared result type
// ---------------------------------------------------------------------------

type ActionResult<T = unknown> =
  | { success: true; data?: T }
  | { success: false; error: string }

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function requireTeacher(supabase: Awaited<ReturnType<typeof createClient>>) {
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { user: null, error: 'Vui lòng đăng nhập' }
  }

  const { data: profile } = await supabase
    .from('users')
    .select('role')
    .eq('id', user.id)
    .single()

  if (!profile || (profile as any).role !== 'teacher') {
    return { user: null, error: 'Chỉ giáo viên mới có thể thực hiện thao tác này' }
  }

  return { user, error: null }
}

async function requireAuth(supabase: Awaited<ReturnType<typeof createClient>>) {
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { user: null, error: 'Vui lòng đăng nhập' }
  }

  return { user, error: null }
}

// ---------------------------------------------------------------------------
// 1. Add Practice Hours (student)
// ---------------------------------------------------------------------------

export async function addPracticeHoursAction(
  formData: FormData,
): Promise<ActionResult> {
  try {
    const raw = {
      enrollment_id: formData.get('enrollment_id'),
      category: formData.get('category'),
      hours: Number(formData.get('hours')),
      session_id: (formData.get('session_id') as string) || null,
      description: (formData.get('description') as string) || null,
      source: formData.get('source') ?? 'manual',
      logged_at: formData.get('logged_at'),
    }

    const parsed = addHoursSchema.safeParse(raw)
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ',
      }
    }

    const supabase = await createClient()
    const { user, error: authError } = await requireAuth(supabase)
    if (!user) return { success: false, error: authError ?? 'Không có quyền' }

    // Verify enrollment exists and belongs to this student
    const { data: enrollment } = await supabase
      .from('ytt_enrollments')
      .select('id, student_id, status')
      .eq('id', parsed.data.enrollment_id)
      .single()

    if (!enrollment) {
      return { success: false, error: 'Không tìm thấy enrollment' }
    }

    const enr = enrollment as any
    if (enr.student_id !== user.id) {
      return {
        success: false,
        error: 'Bạn không có quyền ghi giờ cho enrollment này',
      }
    }

    if (enr.status !== 'active') {
      return {
        success: false,
        error: 'Enrollment không ở trạng thái hoạt động',
      }
    }

    const { data: hoursLog, error: insertErr } = await supabase
      .from('ytt_hours_log')
      .insert({
        enrollment_id: parsed.data.enrollment_id,
        student_id: user.id,
        category: parsed.data.category,
        hours: parsed.data.hours,
        session_id: parsed.data.session_id ?? null,
        description: parsed.data.description ?? null,
        source: parsed.data.source,
        status: 'pending',
        logged_at: parsed.data.logged_at,
      } as any)
      .select()
      .single()

    if (insertErr || !hoursLog) {
      console.error('[ytt/addHours]', insertErr?.message)
      return { success: false, error: 'Không thể ghi giờ thực hành' }
    }

    revalidatePath('/learn/ytt/hours')
    revalidatePath('/dashboard/ytt/hours/pending')

    return { success: true, data: hoursLog }
  } catch (err) {
    console.error('[ytt/addHours] Unexpected:', err)
    return { success: false, error: 'Lỗi hệ thống' }
  }
}

// ---------------------------------------------------------------------------
// 2. Approve / Reject Hours (teacher)
// ---------------------------------------------------------------------------

export async function approveHoursAction(
  hoursId: string,
  status: 'approved' | 'rejected',
  note?: string,
): Promise<ActionResult> {
  try {
    const parsed = approveHoursSchema.safeParse({
      status,
      teacher_note: note ?? null,
    })
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ',
      }
    }

    const supabase = await createClient()
    const { user, error: authError } = await requireTeacher(supabase)
    if (!user) return { success: false, error: authError ?? 'Không có quyền' }

    // Fetch the hours log entry
    const { data: hoursLog, error: fetchErr } = await supabase
      .from('ytt_hours_log')
      .select('id, student_id, category, hours, status')
      .eq('id', hoursId)
      .single()

    if (fetchErr || !hoursLog) {
      return { success: false, error: 'Không tìm thấy bản ghi giờ' }
    }

    const hl = hoursLog as any
    if (hl.status !== 'pending') {
      return {
        success: false,
        error: 'Bản ghi giờ này đã được xử lý trước đó',
      }
    }

    const now = new Date().toISOString()

    const { data: updated, error: updateErr } = await (supabase
      .from('ytt_hours_log') as any)
      .update({
        status: parsed.data.status,
        approved_by: user.id,
        approved_at: now,
        teacher_note: parsed.data.teacher_note ?? null,
      })
      .eq('id', hoursId)
      .select()
      .single()

    if (updateErr || !updated) {
      console.error('[ytt/approveHours]', updateErr?.message)
      return { success: false, error: 'Không thể cập nhật trạng thái giờ' }
    }

    // Send notification
    if (parsed.data.status === 'approved') {
      await notifyHoursApproved(
        hl.student_id,
        hoursId,
        hl.category,
        hl.hours,
      )

      // Check YTT halfway achievement
      await checkYTTMilestones(supabase, hl.student_id)
    } else {
      await notifyHoursRejected(
        hl.student_id,
        hoursId,
        hl.category,
        note,
      )
    }

    revalidatePath('/learn/ytt/hours')
    revalidatePath('/dashboard/ytt/hours/pending')
    revalidatePath('/dashboard/ytt')

    return { success: true, data: updated }
  } catch (err) {
    console.error('[ytt/approveHours] Unexpected:', err)
    return { success: false, error: 'Lỗi hệ thống' }
  }
}

async function checkYTTMilestones(
  supabase: Awaited<ReturnType<typeof createClient>>,
  studentId: string,
) {
  try {
    // Get all approved hours for this student
    const { data: approvedHours } = await supabase
      .from('ytt_hours_log')
      .select('hours')
      .eq('student_id', studentId)
      .eq('status', 'approved')

    if (!approvedHours) return

    const totalHours = (approvedHours as any[]).reduce(
      (sum, row) => sum + row.hours,
      0,
    )

    // YTT halfway: 100+ hours
    if (totalHours >= 100) {
      const { data: existing } = await supabase
        .from('achievements')
        .select('id')
        .eq('student_id', studentId)
        .eq('type', 'ytt_halfway')
        .maybeSingle()

      if (!existing) {
        await supabase.from('achievements').insert({
          student_id: studentId,
          type: 'ytt_halfway',
        } as any)
      }
    }

    // YTT complete: 200+ hours
    if (totalHours >= 200) {
      const { data: existing } = await supabase
        .from('achievements')
        .select('id')
        .eq('student_id', studentId)
        .eq('type', 'ytt_complete')
        .maybeSingle()

      if (!existing) {
        await supabase.from('achievements').insert({
          student_id: studentId,
          type: 'ytt_complete',
        } as any)
      }
    }
  } catch (err) {
    console.error('[ytt/milestones] Error:', err)
  }
}

// ---------------------------------------------------------------------------
// 3. Grade Assignment (teacher)
// ---------------------------------------------------------------------------

export async function gradeAssignmentAction(
  assignmentId: string,
  score: number,
  feedback: string,
  rubric?: unknown,
): Promise<ActionResult> {
  try {
    const parsed = gradeAssignmentSchema.safeParse({
      score,
      feedback,
      rubric: rubric ?? null,
      status: 'graded',
    })
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ',
      }
    }

    const supabase = await createClient()
    const { user, error: authError } = await requireTeacher(supabase)
    if (!user) return { success: false, error: authError ?? 'Không có quyền' }

    // Fetch the assignment
    const { data: assignment, error: fetchErr } = await supabase
      .from('ytt_assignments')
      .select('id, student_id, lesson_id, status')
      .eq('id', assignmentId)
      .single()

    if (fetchErr || !assignment) {
      return { success: false, error: 'Bài tập không tồn tại' }
    }

    const asg = assignment as any
    if (asg.status !== 'submitted') {
      return {
        success: false,
        error: 'Bài tập chưa được nộp hoặc đã chấm điểm',
      }
    }

    const now = new Date().toISOString()

    const { data: updated, error: updateErr } = await (supabase
      .from('ytt_assignments') as any)
      .update({
        score: parsed.data.score,
        feedback: parsed.data.feedback,
        rubric: (parsed.data.rubric as Json) ?? null,
        status: 'graded',
        graded_by: user.id,
        graded_at: now,
      })
      .eq('id', assignmentId)
      .select()
      .single()

    if (updateErr || !updated) {
      console.error('[ytt/gradeAssignment]', updateErr?.message)
      return { success: false, error: 'Không thể chấm bài tập' }
    }

    // Get lesson title for notification
    const { data: lesson } = await supabase
      .from('lessons')
      .select('title')
      .eq('id', asg.lesson_id)
      .single()

    await notifyAssignmentGraded(
      asg.student_id,
      assignmentId,
      (lesson as any)?.title ?? 'Bài tập',
      parsed.data.score,
    )

    revalidatePath('/learn/ytt/assignments')
    revalidatePath('/dashboard/ytt')

    return { success: true, data: updated }
  } catch (err) {
    console.error('[ytt/gradeAssignment] Unexpected:', err)
    return { success: false, error: 'Lỗi hệ thống' }
  }
}

// ---------------------------------------------------------------------------
// 4. Issue Certificate (teacher)
// ---------------------------------------------------------------------------

export async function issueCertificateAction(
  enrollmentId: string,
  template: 'elegant' | 'minimal' | 'bold',
): Promise<ActionResult> {
  try {
    const parsed = issueCertSchema.safeParse({
      enrollment_id: enrollmentId,
      template,
    })
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ',
      }
    }

    const supabase = await createClient()
    const { user, error: authError } = await requireTeacher(supabase)
    if (!user) return { success: false, error: authError ?? 'Không có quyền' }

    // Fetch enrollment with cohort and student info
    const { data: enrollment, error: fetchErr } = await supabase
      .from('ytt_enrollments')
      .select('*, cohort:ytt_cohorts!inner(*), student:users!inner(*)')
      .eq('id', enrollmentId)
      .single()

    if (fetchErr || !enrollment) {
      return { success: false, error: 'Không tìm thấy enrollment' }
    }

    const enrl = enrollment as any
    if (enrl.status !== 'active' && enrl.status !== 'graduated') {
      return {
        success: false,
        error: 'Enrollment không ở trạng thái hợp lệ để cấp chứng chỉ',
      }
    }

    // Check if certificate already exists for this enrollment
    const { data: existingCert } = await supabase
      .from('certificates')
      .select('id')
      .eq('enrollment_id', enrollmentId)
      .is('revoked_at', null)
      .maybeSingle()

    if (existingCert) {
      return {
        success: false,
        error: 'Chứng chỉ đã được cấp cho enrollment này',
      }
    }

    // Generate a unique cert number
    // Count existing certificates in this cohort for sequential numbering
    const cohort = enrl.cohort as { id: string; name: string }
    const student = enrl.student as { id: string; full_name: string }

    const { count: existingCertCount } = await supabase
      .from('certificates')
      .select('id', { count: 'exact', head: true })
      .in(
        'enrollment_id',
        // Get all enrollment ids in this cohort
        (
          await supabase
            .from('ytt_enrollments')
            .select('id')
            .eq('cohort_id', cohort.id)
        ).data?.map((e: any) => e.id) ?? [],
      )

    const certNumber = generateCertNumber(
      cohort.name,
      (existingCertCount ?? 0) + 1,
    )

    const now = new Date().toISOString()
    const verifyUuid = crypto.randomUUID()

    const { data: certificate, error: certErr } = await supabase
      .from('certificates')
      .insert({
        enrollment_id: enrollmentId,
        student_id: student.id,
        cert_number: certNumber,
        template,
        issued_at: now,
        issued_by: user.id,
        verify_uuid: verifyUuid,
      } as any)
      .select()
      .single()

    const cert = certificate as any
    if (certErr || !cert) {
      console.error('[ytt/issueCert]', certErr?.message)
      return { success: false, error: 'Không thể cấp chứng chỉ' }
    }

    // Update enrollment status to graduated
    await (supabase
      .from('ytt_enrollments') as any)
      .update({ status: 'graduated' })
      .eq('id', enrollmentId)

    // Notify student
    const verifyUrl = `${process.env.NEXT_PUBLIC_APP_URL}/verify/${verifyUuid}`
    await notifyCertificateIssued(student.id, cert.id, verifyUrl)

    revalidatePath('/learn/ytt')
    revalidatePath('/dashboard/ytt')
    revalidatePath(`/dashboard/ytt/cohorts/${cohort.id}/certificates`)

    return {
      success: true,
      data: {
        certificate: cert,
        verify_url: verifyUrl,
      },
    }
  } catch (err) {
    console.error('[ytt/issueCert] Unexpected:', err)
    return { success: false, error: 'Lỗi hệ thống' }
  }
}
