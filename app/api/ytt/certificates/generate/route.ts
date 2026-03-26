import { NextResponse, type NextRequest } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import { issueCertSchema } from '@/lib/validations'
import { generateCertNumber, calcTotalHours, calcHoursByCategory, isYTTEligible } from '@/lib/utils'
import { notifyCertificateIssued } from '@/lib/notifications'
import type { YttHoursCategory } from '@/types/database'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function json<T>(data: T, status = 200) {
  return NextResponse.json(data, { status })
}
function error(msg: string, status = 400) {
  return NextResponse.json({ success: false, error: msg }, { status })
}

// ---------------------------------------------------------------------------
// POST /api/ytt/certificates/generate — generate and issue certificate
//   Teacher only
// ---------------------------------------------------------------------------

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return error('Vui lòng đăng nhập', 401)
    }

    const { data: profile } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()

    if (!profile || (profile as any).role !== 'teacher') {
      return error('Chỉ giáo viên mới có thể cấp chứng chỉ', 403)
    }

    const body = await request.json()
    const parsed = issueCertSchema.safeParse(body)

    if (!parsed.success) {
      return error(parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ')
    }

    const { enrollment_id, template } = parsed.data

    // Fetch enrollment with cohort
    const { data: enrollment } = await supabase
      .from('ytt_enrollments')
      .select('*, cohort:ytt_cohorts!inner(*)')
      .eq('id', enrollment_id)
      .single()

    if (!enrollment) {
      return error('Không tìm thấy enrollment', 404)
    }

    // Check enrollment status
    if ((enrollment as any).status !== 'graduated' && (enrollment as any).status !== 'active') {
      return error('Học viên chưa đủ điều kiện cấp chứng chỉ (status phải là graduated hoặc active)', 400)
    }

    // Check if certificate already issued
    const { data: existingCert } = await supabase
      .from('certificates')
      .select('id')
      .eq('enrollment_id', enrollment_id)
      .is('revoked_at', null)
      .maybeSingle()

    if (existingCert) {
      return error('Chứng chỉ đã được cấp cho enrollment này', 409)
    }

    const cohort = (enrollment as any).cohort as unknown as {
      id: string
      name: string
      required_hours: Record<string, unknown>
      passing_score: number
    }
    const requiredHours = cohort.required_hours as unknown as Record<YttHoursCategory, number>

    // Check hours eligibility
    const { data: hoursLog } = await supabase
      .from('ytt_hours_log')
      .select('*')
      .eq('enrollment_id', enrollment_id)

    const studentHours = hoursLog ?? []
    const hoursByCategory = calcHoursByCategory(studentHours, requiredHours)
    const totalHours = calcTotalHours(studentHours)

    // Check assignment scores
    const { data: assignments } = await supabase
      .from('ytt_assignments')
      .select('score, status')
      .eq('enrollment_id', enrollment_id)
      .eq('status', 'graded')

    const gradedAssignments = assignments ?? []
    let avgScore = 0
    if (gradedAssignments.length > 0) {
      const totalScore = gradedAssignments.reduce(
        (sum: number, a: any) => sum + (a.score ?? 0),
        0,
      )
      avgScore = totalScore / gradedAssignments.length
    }

    // Check eligibility
    const eligible = isYTTEligible(
      hoursByCategory,
      requiredHours,
      cohort.passing_score,
      avgScore,
    )

    if (!eligible) {
      return error(
        `Học viên chưa đủ điều kiện. Tổng giờ: ${totalHours}, Điểm TB: ${avgScore.toFixed(1)}, Điểm đạt: ${cohort.passing_score}`,
        400,
      )
    }

    // Count existing certs for sequence number
    const { count: certCount } = await supabase
      .from('certificates')
      .select('id', { count: 'exact', head: true })
      .eq(
        'enrollment_id',
        // We count by cohort, not enrollment — find all enrollments for this cohort
        enrollment_id,
      )

    // Actually count by cohort: get all enrollment IDs for this cohort
    const { data: cohortEnrollments } = await supabase
      .from('ytt_enrollments')
      .select('id')
      .eq('cohort_id', (enrollment as any).cohort_id)

    const cohortEnrollmentIds = (cohortEnrollments ?? []).map((e: any) => e.id)

    let cohortCertCount = 0
    if (cohortEnrollmentIds.length > 0) {
      const { count } = await supabase
        .from('certificates')
        .select('id', { count: 'exact', head: true })
        .in('enrollment_id', cohortEnrollmentIds)

      cohortCertCount = count ?? 0
    }

    const sequenceNumber = cohortCertCount + 1
    const certNumber = generateCertNumber(cohort.id, sequenceNumber)

    // Insert certificate row
    const { data: certificate, error: certErr } = await supabase
      .from('certificates')
      .insert({
        enrollment_id,
        student_id: (enrollment as any).student_id,
        cert_number: certNumber,
        template,
        issued_at: new Date().toISOString(),
        issued_by: user.id,
      } as any)
      .select()
      .single()

    if (certErr || !certificate) {
      console.error('[ytt/certificates/generate/POST]', certErr?.message)
      return error('Không thể cấp chứng chỉ', 500)
    }

    // Build verify URL
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? ''
    const verifyUrl = `${appUrl}/api/verify/${(certificate as any).verify_uuid}`

    // Notify student
    await notifyCertificateIssued(
      (enrollment as any).student_id,
      (certificate as any).id,
      verifyUrl,
    )

    return json(
      {
        success: true,
        data: {
          certificate,
          verify_url: verifyUrl,
          hours_summary: {
            total_hours: totalHours,
            hours_by_category: hoursByCategory,
          },
          avg_score: avgScore,
        },
      },
      201,
    )
  } catch (err) {
    console.error('[ytt/certificates/generate/POST] Unexpected:', err)
    return error('Lỗi hệ thống', 500)
  }
}
