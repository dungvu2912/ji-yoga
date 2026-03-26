export const CANONICAL_USER_ROLES = ['teacher', 'regular_student', 'ytt_student', 'guest'] as const
export type CanonicalUserRole = (typeof CANONICAL_USER_ROLES)[number]

export function normalizeUserRole(role: string | null | undefined): CanonicalUserRole {
  if (!role) return 'guest'

  switch (role) {
    case 'teacher':
      return 'teacher'
    case 'ytt_student':
      return 'ytt_student'
    case 'regular_student':
    case 'student':
      return 'regular_student'
    case 'admin':
      return 'teacher'
    case 'guest':
    default:
      return 'guest'
  }
}

export function hasTeacherAccess(role: string | null | undefined) {
  return normalizeUserRole(role) === 'teacher'
}

export function hasStudentAccess(role: string | null | undefined) {
  const normalized = normalizeUserRole(role)
  return normalized === 'regular_student' || normalized === 'ytt_student' || normalized === 'teacher'
}

export function hasYttAccess(role: string | null | undefined) {
  const normalized = normalizeUserRole(role)
  return normalized === 'ytt_student' || normalized === 'teacher'
}

export function loginRedirectForRole(role: string | null | undefined) {
  const normalized = normalizeUserRole(role)

  if (normalized === 'teacher') return '/dashboard'
  if (normalized === 'ytt_student') return '/student/ytt'
  if (normalized === 'regular_student') return '/student/dashboard'

  return '/student/dashboard'
}
