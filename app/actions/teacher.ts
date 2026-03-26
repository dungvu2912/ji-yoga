'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase-server'
import { z } from 'zod'
import { UserRole } from '@/types/database'
import { hasTeacherAccess } from '@/lib/auth/roles'

type ActionResult<T = unknown> =
  | { success: true; data?: T }
  | { success: false; error: string }

export async function assignRoleAction(
  userId: string,
  role: UserRole,
): Promise<ActionResult> {
  const supabase = await createClient()
  const { data: { user: currentUser } } = await supabase.auth.getUser()

  if (!currentUser) return { success: false, error: 'Chưa đăng nhập' }

  // Check if current user is teacher
  const { data } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', currentUser.id)
    .single()

  const currentProfile = data as { role: UserRole } | null
  if (!hasTeacherAccess(currentProfile?.role)) {
    return { success: false, error: 'Bạn không có quyền thực hiện hành động này' }
  }

  const { error } = await (supabase.from('profiles') as any)
    .update({ role, updated_at: new Date().toISOString() })
    .eq('id', userId)

  if (error) return { success: false, error: error.message }

  revalidatePath('/teacher/students')
  revalidatePath(`/teacher/students/${userId}`)
  return { success: true }
}

export async function updatePrivateNotesAction(
  userId: string,
  privateNotes: string,
): Promise<ActionResult> {
  const supabase = await createClient()
  const { data: { user: currentUser } } = await supabase.auth.getUser()

  if (!currentUser) return { success: false, error: 'Chưa đăng nhập' }

  // Check if current user is teacher
  const { data: profileResult } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', currentUser.id)
    .single()

  const currentProfile = profileResult as { role: UserRole } | null
  if (!hasTeacherAccess(currentProfile?.role)) {
    return { success: false, error: 'Bạn không có quyền thực hiện hành động này' }
  }

  const { error } = await (supabase.from('profiles') as any)
    .update({ 
      private_notes: privateNotes, 
      updated_at: new Date().toISOString() 
    })
    .eq('id', userId)

  if (error) return { success: false, error: error.message }

  revalidatePath(`/teacher/students/${userId}`)
  return { success: true }
}
