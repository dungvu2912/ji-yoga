import { NextResponse, type NextRequest } from 'next/server'

import { createClient } from '@/lib/supabase-server'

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
// GET /api/verify/[uuid] — verify certificate by UUID (public, NO auth)
//   If found + not revoked: return certificate + student name + cohort info
//   If not found or revoked: return 404 with Vietnamese error
// ---------------------------------------------------------------------------

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ uuid: string }> },
) {
  try {
    const { uuid } = await params
    const supabase = await createClient()

    // Find certificate by verify_uuid, join with student and cohort
    const { data: certificate, error: dbErr } = await supabase
      .from('certificates')
      .select(
        '*, student:users!inner(id, full_name, avatar_url), enrollment:ytt_enrollments!inner(id, cohort_id, cohort:ytt_cohorts!inner(id, name, starts_at, ends_at, format))',
      )
      .eq('verify_uuid', uuid)
      .maybeSingle()

    if (dbErr) {
      console.error('[verify/[uuid]/GET]', dbErr.message)
      return error('Lỗi hệ thống', 500)
    }

    if (!certificate) {
      return json(
        {
          success: false,
          error: 'Không tìm thấy chứng chỉ. Mã xác thực không hợp lệ.',
        },
        404,
      )
    }

    // Check if revoked
    if ((certificate as any).revoked_at) {
      return json(
        {
          success: false,
          error: 'Chứng chỉ này đã bị thu hồi.',
          revoked_at: (certificate as any).revoked_at,
          revoke_reason: (certificate as any).revoke_reason,
        },
        404,
      )
    }

    const student = (certificate as any).student as unknown as {
      id: string
      full_name: string
      avatar_url: string | null
    }

    const enrollment = (certificate as any).enrollment as unknown as {
      id: string
      cohort_id: string
      cohort: {
        id: string
        name: string
        starts_at: string
        ends_at: string
        format: string
      }
    }

    return json({
      success: true,
      data: {
        certificate: {
          id: (certificate as any).id,
          cert_number: (certificate as any).cert_number,
          template: (certificate as any).template,
          issued_at: (certificate as any).issued_at,
          verify_uuid: (certificate as any).verify_uuid,
        },
        student: {
          full_name: student.full_name,
          avatar_url: student.avatar_url,
        },
        cohort: {
          name: enrollment.cohort.name,
          starts_at: enrollment.cohort.starts_at,
          ends_at: enrollment.cohort.ends_at,
          format: enrollment.cohort.format,
        },
      },
    })
  } catch (err) {
    console.error('[verify/[uuid]/GET] Unexpected:', err)
    return error('Lỗi hệ thống', 500)
  }
}
