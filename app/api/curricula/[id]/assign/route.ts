import { NextRequest, NextResponse } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import { z } from 'zod'

function json<T>(data: T, status = 200) {
  return NextResponse.json(data, { status })
}
function error(msg: string, status = 400) {
  return NextResponse.json({ success: false, error: msg }, { status })
}

const assignSchema = z.object({
  student_ids: z
    .array(z.string().uuid({ message: 'Student ID must be a valid UUID' }))
    .min(1, { message: 'At least one student_id is required' }),
  starts_at: z.string().datetime().nullish(),
  ends_at: z.string().datetime().nullish(),
})

// ---------------------------------------------------------------------------
// POST /api/curricula/[id]/assign - Assign curriculum to students (teacher only)
// ---------------------------------------------------------------------------
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: curriculumId } = await params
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

  // Verify curriculum exists
  const { data: curriculum, error: currError } = await supabase
    .from('curricula')
    .select('id')
    .eq('id', curriculumId)
    .single()

  if (currError || !curriculum) {
    return error('Curriculum not found', 404)
  }

  const body = await request.json()
  const parsed = assignSchema.safeParse(body)
  if (!parsed.success) {
    return error(parsed.error.issues[0]?.message ?? 'Validation failed', 422)
  }

  const { student_ids, starts_at, ends_at } = parsed.data

  // Validate ends_at is after starts_at if both provided
  if (starts_at && ends_at && new Date(ends_at) <= new Date(starts_at)) {
    return error('ends_at must be after starts_at', 422)
  }

  // Build bulk insert records
  const records = student_ids.map((studentId) => ({
    curriculum_id: curriculumId,
    student_id: studentId,
    assigned_by: user.id,
    starts_at: starts_at ?? null,
    ends_at: ends_at ?? null,
  }))

  const { data: assignments, error: insertError } = await supabase
    .from('curriculum_assignments')
    .insert(records as any)
    .select()

  if (insertError) {
    // Handle unique constraint violations gracefully
    if (insertError.code === '23505') {
      return error('One or more students are already assigned to this curriculum', 409)
    }
    return error(insertError.message, 500)
  }

  return json({ success: true, data: assignments }, 201)
}
