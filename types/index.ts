export * from './database'

import type { Session } from '@supabase/supabase-js'
import type {
  AchievementType,
  BookingsRow,
  CertificateTemplate,
  CertificatesRow,
  ClassesRow,
  CreditsRow,
  CurriculaRow,
  CurriculumAssignmentsRow,
  LessonProgressRow,
  LessonProgressStatus,
  LessonsRow,
  ModulesRow,
  NotificationsRow,
  PostsRow,
  SessionsRow,
  TransactionsRow,
  UserRole,
  UsersRow,
  YttAssignmentsRow,
  YttCohortsRow,
  YttEnrollmentsRow,
  YttHoursCategory,
  YttHoursLogRow,
  YttAssignmentStatus,
  YttSubmissionType,
} from './database'

// ─── Auth ────────────────────────────────────────────────────

export type AuthUser = {
  id: string
  email: string
  role: UserRole
  full_name: string
  avatar_url: string | null
  onboarding_complete: boolean
  ytt_enrolled: boolean
}

export type SessionWithUser = {
  session: Session
  user: AuthUser
}

// ─── API Responses ───────────────────────────────────────────

export type ApiSuccess<T> = {
  success: true
  data: T
}

export type ApiError = {
  success: false
  error: string
  code?: string
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError

export type PaginatedData<T> = {
  items: T[]
  total: number
  page: number
  per_page: number
  has_more: boolean
}

// ─── Booking ─────────────────────────────────────────────────

export type BookingWithSession = BookingsRow & {
  session: SessionsRow & {
    class: ClassesRow
  }
}

export type SessionWithClass = SessionsRow & {
  class: ClassesRow
}

export type SessionWithBookings = SessionsRow & {
  class: ClassesRow
  bookings: BookingsRow[]
  booking_count: number
}

export type AvailableSession = SessionWithClass & {
  available_slots: number
  user_booking_status: 'none' | 'confirmed' | 'waitlist'
}

// ─── Curriculum ──────────────────────────────────────────────

export type CurriculumWithProgress = CurriculaRow & {
  assignment: CurriculumAssignmentsRow | null
  progress_percent: number
  completed_lessons: number
  total_lessons: number
  next_lesson: LessonsRow | null
}

export type ModuleWithLessons = ModulesRow & {
  lessons: LessonWithProgress[]
}

export type LessonWithProgress = LessonsRow & {
  progress: LessonProgressRow | null
}

export type CurriculumDetail = CurriculaRow & {
  modules: ModuleWithLessons[]
  progress_percent: number
  completed_lessons: number
  total_lessons: number
}

// ─── YTT ─────────────────────────────────────────────────────

export type HoursByCategory = Record<
  YttHoursCategory,
  {
    earned: number
    required: number
    percent: number
  }
>

export type EnrollmentWithHours = YttEnrollmentsRow & {
  cohort: YttCohortsRow
  student: UsersRow
  hours_by_category: HoursByCategory
  total_hours: number
  required_hours: number
  completion_percent: number
}

export type YTTProgressSummary = {
  enrollment: YttEnrollmentsRow
  cohort: YttCohortsRow
  hours_by_category: HoursByCategory
  total_hours: number
  required_hours: number
  completion_percent: number
  assignments_count: number
  assignments_graded: number
  average_score: number | null
}

// ─── Payments ────────────────────────────────────────────────

export type CreditBalance = {
  total_purchased: number
  total_used: number
  available: number
}

export type CheckoutItem = {
  type: 'credit_purchase' | 'ytt_deposit' | 'ytt_installment'
  amount_vnd: number
  description: string
  metadata: Record<string, string>
}

// ─── Notifications ───────────────────────────────────────────

export type NotificationData =
  | { type: 'booking_confirmed'; session_id: string; class_title: string }
  | { type: 'booking_cancelled'; session_id: string; class_title: string; refund_credits?: number }
  | { type: 'waitlist_promoted'; session_id: string; class_title: string; confirm_deadline: string }
  | { type: 'session_cancelled'; session_id: string; class_title: string; refund_credits?: number }
  | { type: 'payment_success'; transaction_id: string; amount: number }
  | { type: 'payment_failed'; transaction_id: string }
  | { type: 'ytt_hours_approved'; hours_id: string; category: YttHoursCategory; hours: number }
  | { type: 'ytt_hours_rejected'; hours_id: string; category: YttHoursCategory; reason?: string }
  | { type: 'assignment_graded'; assignment_id: string; lesson_title: string; score: number }
  | { type: 'certificate_issued'; certificate_id: string; verify_url: string }
  | { type: 'credit_added'; amount: number; balance: number }
  | { type: 'curriculum_assigned'; curriculum_id: string; curriculum_title: string }
  | { type: 'class_reminder'; session_id: string; class_title: string; starts_at: string }

// ─── Content ─────────────────────────────────────────────────

export type PostWithAuthor = PostsRow & {
  author: Pick<UsersRow, 'id' | 'full_name' | 'avatar_url'>
}

export type VideoEmbed = {
  platform: 'youtube' | 'facebook' | 'instagram' | 'cloudflare'
  video_id: string
  embed_url: string
  thumbnail: string | null
}

// ─── Form Types (inferred from Zod schemas in validations.ts) ────

export type LoginForm = {
  email: string
  password: string
}

export type RegisterForm = {
  full_name: string
  email: string
  phone: string
  password: string
  confirm_password: string
}

export type ForgotPasswordForm = {
  email: string
}

export type ResetPasswordForm = {
  password: string
  confirm_password: string
}

export type BookingForm = {
  session_id: string
  payment_method: 'credit' | 'direct'
}

export type CancelBookingForm = {
  reason: string
}

export type CreateClassForm = {
  title: string
  type: 'group' | '1on1' | 'ytt'
  format: 'online' | 'offline'
  level: string | null
  duration_min: number
  max_slots: number
  zoom_link: string | null
  location: string | null
  description: string | null
  cover_url: string | null
  is_published: boolean
}

export type CreateSessionForm = {
  class_id: string
  starts_at: string
  ends_at: string
  notes: string | null
  recurring?: {
    frequency: 'daily' | 'weekly'
    count: number
    days_of_week?: number[]
  }
}

export type CreatePostForm = {
  title: string
  slug?: string | null
  content: unknown
  excerpt: string | null
  cover_url: string | null
  status: 'draft' | 'scheduled' | 'published'
  category: string | null
  tags: string[]
  source_url: string | null
  source_type: 'original' | 'youtube' | 'facebook' | 'instagram'
  meta_title?: string | null
  meta_description?: string | null
  og_image_url?: string | null
  scheduled_at: string | null
}

export type UpdatePostForm = Partial<CreatePostForm>

export type CreateCurriculumForm = {
  title: string
  type: 'group' | '1on1' | 'ytt'
  description: string | null
  cover_url: string | null
  is_published: boolean
}

export type CreateModuleForm = {
  curriculum_id: string
  title: string
  description: string | null
  order_index: number
  unlock_after_module_id: string | null
}

export type CreateLessonForm = {
  module_id: string
  title: string
  type: 'video' | 'article' | 'quiz' | 'assignment' | 'reflection'
  duration_min: number | null
  content: unknown
  video_id: string | null
  order_index: number
  is_published: boolean
}

export type UpdateProgressForm = {
  lesson_id: string
  status: LessonProgressStatus
  score: number | null
  notes: string | null
}

export type SubmitAssignmentForm = {
  submission_type: YttSubmissionType
  submission_content: string
}

export type GradeAssignmentForm = {
  score: number
  feedback: string
  rubric: Record<string, unknown> | null
  status: YttAssignmentStatus
}

export type CreateCohortForm = {
  name: string
  starts_at: string
  ends_at: string
  max_students: number
  format: string
  required_hours: Record<YttHoursCategory, number>
  passing_score: number
  deposit_amount: number | null
  installment_plan: unknown
  description: string | null
}

export type EnrollYTTForm = {
  cohort_id: string
  student_id: string
}

export type AddHoursForm = {
  enrollment_id: string
  category: YttHoursCategory
  hours: number
  session_id: string | null
  description: string
  source: 'manual' | 'teacher_override'
  logged_at: string
}

export type ApproveHoursForm = {
  status: 'approved' | 'rejected'
  teacher_note: string | null
}

export type IssueCertForm = {
  enrollment_id: string
  template: CertificateTemplate
}

export type CreditPurchaseForm = {
  pack_id: 'pack-1' | 'pack-5' | 'pack-10'
}

export type ProfileUpdateForm = {
  full_name: string
  phone: string | null
  avatar_url: string | null
}

export type NotificationPrefsForm = {
  email_booking: boolean
  email_ytt: boolean
  email_newsletter: boolean
  push_enabled: boolean
}
