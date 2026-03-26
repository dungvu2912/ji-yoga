export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export const USER_ROLE_VALUES = [
  'teacher',
  'regular_student',
  'ytt_student',
  'guest',
  'student',
  'admin',
] as const
export type UserRole = (typeof USER_ROLE_VALUES)[number]

export const CLASS_TYPE_VALUES = ['group', '1on1', 'ytt'] as const
export type ClassType = (typeof CLASS_TYPE_VALUES)[number]

export const CLASS_FORMAT_VALUES = ['online', 'offline'] as const
export type ClassFormat = (typeof CLASS_FORMAT_VALUES)[number]

export const SESSION_STATUS_VALUES = ['scheduled', 'cancelled', 'completed'] as const
export type SessionStatus = (typeof SESSION_STATUS_VALUES)[number]

export const BOOKING_STATUS_VALUES = ['confirmed', 'cancelled', 'waitlist'] as const
export type BookingStatus = (typeof BOOKING_STATUS_VALUES)[number]

export const BOOKING_PAYMENT_METHOD_VALUES = ['credit', 'direct'] as const
export type BookingPaymentMethod = (typeof BOOKING_PAYMENT_METHOD_VALUES)[number]

export const CREDIT_SOURCE_VALUES = ['purchase', 'refund', 'manual', 'bonus'] as const
export type CreditSource = (typeof CREDIT_SOURCE_VALUES)[number]

export const LESSON_TYPE_VALUES = ['video', 'article', 'quiz', 'assignment', 'reflection'] as const
export type LessonType = (typeof LESSON_TYPE_VALUES)[number]

export const LESSON_PROGRESS_STATUS_VALUES = ['not_started', 'in_progress', 'completed'] as const
export type LessonProgressStatus = (typeof LESSON_PROGRESS_STATUS_VALUES)[number]

export const POST_STATUS_VALUES = ['draft', 'scheduled', 'published'] as const
export type PostStatus = (typeof POST_STATUS_VALUES)[number]

export const POST_SOURCE_TYPE_VALUES = ['original', 'youtube', 'facebook', 'instagram'] as const
export type PostSourceType = (typeof POST_SOURCE_TYPE_VALUES)[number]

export const YTT_COHORT_STATUS_VALUES = ['upcoming', 'active', 'completed'] as const
export type YttCohortStatus = (typeof YTT_COHORT_STATUS_VALUES)[number]

export const YTT_ENROLLMENT_STATUS_VALUES = ['pending', 'active', 'graduated', 'withdrawn'] as const
export type YttEnrollmentStatus = (typeof YTT_ENROLLMENT_STATUS_VALUES)[number]

export const YTT_PAYMENT_STATUS_VALUES = ['pending', 'partial', 'complete'] as const
export type YttPaymentStatus = (typeof YTT_PAYMENT_STATUS_VALUES)[number]

export const YTT_HOURS_CATEGORY_VALUES = [
  'techniques',
  'methodology',
  'anatomy',
  'philosophy',
  'ethics',
  'practicum_teaching',
  'practicum_self',
] as const
export type YttHoursCategory = (typeof YTT_HOURS_CATEGORY_VALUES)[number]

export const YTT_HOURS_SOURCE_VALUES = ['auto', 'manual', 'teacher_override'] as const
export type YttHoursSource = (typeof YTT_HOURS_SOURCE_VALUES)[number]

export const YTT_HOURS_STATUS_VALUES = ['pending', 'approved', 'rejected'] as const
export type YttHoursStatus = (typeof YTT_HOURS_STATUS_VALUES)[number]

export const YTT_SUBMISSION_TYPE_VALUES = ['text', 'file', 'url'] as const
export type YttSubmissionType = (typeof YTT_SUBMISSION_TYPE_VALUES)[number]

export const YTT_ASSIGNMENT_STATUS_VALUES = ['not_submitted', 'submitted', 'graded', 'resubmit'] as const
export type YttAssignmentStatus = (typeof YTT_ASSIGNMENT_STATUS_VALUES)[number]

export const CERTIFICATE_TEMPLATE_VALUES = ['elegant', 'minimal', 'bold'] as const
export type CertificateTemplate = (typeof CERTIFICATE_TEMPLATE_VALUES)[number]

export const TRANSACTION_TYPE_VALUES = [
  'credit_purchase',
  'ytt_deposit',
  'ytt_installment',
  'direct_booking',
  'refund',
] as const
export type TransactionType = (typeof TRANSACTION_TYPE_VALUES)[number]

export const TRANSACTION_PAYMENT_METHOD_VALUES = ['stripe', 'payos', 'bank_transfer', 'manual'] as const
export type TransactionPaymentMethod = (typeof TRANSACTION_PAYMENT_METHOD_VALUES)[number]

export const TRANSACTION_STATUS_VALUES = ['pending', 'completed', 'failed', 'refunded'] as const
export type TransactionStatus = (typeof TRANSACTION_STATUS_VALUES)[number]

export const ACHIEVEMENT_TYPE_VALUES = [
  'streak_3',
  'streak_7',
  'streak_14',
  'streak_30',
  'lessons_10',
  'lessons_25',
  'lessons_50',
  'classes_5',
  'classes_10',
  'classes_25',
  'perfect_quiz',
  'ytt_halfway',
  'ytt_complete',
] as const
export type AchievementType = (typeof ACHIEVEMENT_TYPE_VALUES)[number]

export const APP_PLATFORM_VALUES = ['ios', 'android', 'web'] as const
export type AppPlatform = (typeof APP_PLATFORM_VALUES)[number]
export type ProfilesTable = {
  Row: {
    id: string
    email: string | null
    full_name: string | null
    display_name: string | null
    avatar_url: string | null
    phone: string | null
    timezone: string | null
    language: string | null
    role: UserRole
    deleted_at: string | null
    failed_login_attempts: number | null
    login_locked_until: string | null
    health_status: string | null
    yoga_goals: string | null
    goals: string[] | null
    experience_level: string | null
    health_notes: string | null
    private_notes: string | null
    updated_at: string
    created_at: string
  }
  Insert: {
    id: string
    email?: string | null
    full_name?: string | null
    display_name?: string | null
    avatar_url?: string | null
    phone?: string | null
    timezone?: string | null
    language?: string | null
    role?: UserRole
    deleted_at?: string | null
    failed_login_attempts?: number | null
    login_locked_until?: string | null
    health_status?: string | null
    yoga_goals?: string | null
    goals?: string[] | null
    experience_level?: string | null
    health_notes?: string | null
    private_notes?: string | null
    updated_at?: string
    created_at?: string
  }
  Update: {
    id?: string
    email?: string | null
    full_name?: string | null
    display_name?: string | null
    avatar_url?: string | null
    phone?: string | null
    timezone?: string | null
    language?: string | null
    role?: UserRole
    deleted_at?: string | null
    failed_login_attempts?: number | null
    login_locked_until?: string | null
    health_status?: string | null
    yoga_goals?: string | null
    goals?: string[] | null
    experience_level?: string | null
    health_notes?: string | null
    private_notes?: string | null
    updated_at?: string
    created_at?: string
  }
}

export type Database = {
  public: {
    Tables: {
      profiles: ProfilesTable
      users: ProfilesTable
      classes: {
        Row: {
          id: string
          title: string
          type: ClassType
          format: ClassFormat
          level: string | null
          duration_min: number
          max_slots: number
          zoom_link: string | null
          location: string | null
          description: string | null
          cover_url: string | null
          is_published: boolean
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          type: ClassType
          format: ClassFormat
          level?: string | null
          duration_min: number
          max_slots: number
          zoom_link?: string | null
          location?: string | null
          description?: string | null
          cover_url?: string | null
          is_published?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          type?: ClassType
          format?: ClassFormat
          level?: string | null
          duration_min?: number
          max_slots?: number
          zoom_link?: string | null
          location?: string | null
          description?: string | null
          cover_url?: string | null
          is_published?: boolean
          created_at?: string
        }
      }
      sessions: {
        Row: {
          id: string
          class_id: string
          starts_at: string
          ends_at: string
          status: SessionStatus
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          class_id: string
          starts_at: string
          ends_at: string
          status?: SessionStatus
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          class_id?: string
          starts_at?: string
          ends_at?: string
          status?: SessionStatus
          notes?: string | null
          created_at?: string
        }
      }
      bookings: {
        Row: {
          id: string
          student_id: string
          session_id: string
          status: BookingStatus
          payment_method: BookingPaymentMethod
          credit_used: number
          amount_paid: number
          waitlist_position: number | null
          cancellation_reason: string | null
          created_at: string
        }
        Insert: {
          id?: string
          student_id: string
          session_id: string
          status?: BookingStatus
          payment_method: BookingPaymentMethod
          credit_used?: number
          amount_paid?: number
          waitlist_position?: number | null
          cancellation_reason?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          student_id?: string
          session_id?: string
          status?: BookingStatus
          payment_method?: BookingPaymentMethod
          credit_used?: number
          amount_paid?: number
          waitlist_position?: number | null
          cancellation_reason?: string | null
          created_at?: string
        }
      }
      credits: {
        Row: {
          id: string
          student_id: string
          amount: number
          source: CreditSource
          reference_id: string | null
          note: string | null
          created_at: string
        }
        Insert: {
          id?: string
          student_id: string
          amount: number
          source: CreditSource
          reference_id?: string | null
          note?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          student_id?: string
          amount?: number
          source?: CreditSource
          reference_id?: string | null
          note?: string | null
          created_at?: string
        }
      }
      curricula: {
        Row: {
          id: string
          title: string
          type: ClassType
          cover_url: string | null
          description: string | null
          is_published: boolean
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          type: ClassType
          cover_url?: string | null
          description?: string | null
          is_published?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          type?: ClassType
          cover_url?: string | null
          description?: string | null
          is_published?: boolean
          created_at?: string
        }
      }
      curriculum_assignments: {
        Row: {
          id: string
          curriculum_id: string
          student_id: string
          assigned_by: string
          starts_at: string | null
          ends_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          curriculum_id: string
          student_id: string
          assigned_by: string
          starts_at?: string | null
          ends_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          curriculum_id?: string
          student_id?: string
          assigned_by?: string
          starts_at?: string | null
          ends_at?: string | null
          created_at?: string
        }
      }
      modules: {
        Row: {
          id: string
          curriculum_id: string
          title: string
          description: string | null
          order_index: number
          is_published: boolean
          unlock_after_module_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          curriculum_id: string
          title: string
          description?: string | null
          order_index: number
          is_published?: boolean
          unlock_after_module_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          curriculum_id?: string
          title?: string
          description?: string | null
          order_index?: number
          is_published?: boolean
          unlock_after_module_id?: string | null
          created_at?: string
        }
      }
      lessons: {
        Row: {
          id: string
          module_id: string
          title: string
          type: LessonType
          duration_min: number | null
          content: Json | null
          video_id: string | null
          order_index: number
          is_published: boolean
          created_at: string
        }
        Insert: {
          id?: string
          module_id: string
          title: string
          type: LessonType
          duration_min?: number | null
          content?: Json | null
          video_id?: string | null
          order_index: number
          is_published?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          module_id?: string
          title?: string
          type?: LessonType
          duration_min?: number | null
          content?: Json | null
          video_id?: string | null
          order_index?: number
          is_published?: boolean
          created_at?: string
        }
      }
      lesson_progress: {
        Row: {
          id: string
          student_id: string
          lesson_id: string
          status: LessonProgressStatus
          score: number | null
          notes: string | null
          time_spent_min: number | null
          completed_at: string | null
          updated_at: string
        }
        Insert: {
          id?: string
          student_id: string
          lesson_id: string
          status?: LessonProgressStatus
          score?: number | null
          notes?: string | null
          time_spent_min?: number | null
          completed_at?: string | null
          updated_at?: string
        }
        Update: {
          id?: string
          student_id?: string
          lesson_id?: string
          status?: LessonProgressStatus
          score?: number | null
          notes?: string | null
          time_spent_min?: number | null
          completed_at?: string | null
          updated_at?: string
        }
      }
      posts: {
        Row: {
          id: string
          author_id: string
          title: string
          slug: string
          content: Json | null
          excerpt: string | null
          cover_url: string | null
          status: PostStatus
          category: string | null
          tags: string[] | null
          source_url: string | null
          source_type: PostSourceType
          meta_title: string | null
          meta_description: string | null
          og_image_url: string | null
          scheduled_at: string | null
          published_at: string | null
          deleted_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          author_id: string
          title: string
          slug: string
          content?: Json | null
          excerpt?: string | null
          cover_url?: string | null
          status?: PostStatus
          category?: string | null
          tags?: string[] | null
          source_url?: string | null
          source_type?: PostSourceType
          meta_title?: string | null
          meta_description?: string | null
          og_image_url?: string | null
          scheduled_at?: string | null
          published_at?: string | null
          deleted_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          author_id?: string
          title?: string
          slug?: string
          content?: Json | null
          excerpt?: string | null
          cover_url?: string | null
          status?: PostStatus
          category?: string | null
          tags?: string[] | null
          source_url?: string | null
          source_type?: PostSourceType
          meta_title?: string | null
          meta_description?: string | null
          og_image_url?: string | null
          scheduled_at?: string | null
          published_at?: string | null
          deleted_at?: string | null
          created_at?: string
        }
      }
      ytt_cohorts: {
        Row: {
          id: string
          name: string
          starts_at: string
          ends_at: string
          max_students: number
          format: string
          status: YttCohortStatus
          required_hours: Json
          passing_score: number
          deposit_amount: number | null
          installment_plan: Json | null
          description: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          starts_at: string
          ends_at: string
          max_students?: number
          format: string
          status?: YttCohortStatus
          required_hours: Json
          passing_score?: number
          deposit_amount?: number | null
          installment_plan?: Json | null
          description?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          starts_at?: string
          ends_at?: string
          max_students?: number
          format?: string
          status?: YttCohortStatus
          required_hours?: Json
          passing_score?: number
          deposit_amount?: number | null
          installment_plan?: Json | null
          description?: string | null
          created_at?: string
        }
      }
      ytt_enrollments: {
        Row: {
          id: string
          cohort_id: string
          student_id: string
          status: YttEnrollmentStatus
          payment_status: YttPaymentStatus
          installment_paid: number
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          cohort_id: string
          student_id: string
          status?: YttEnrollmentStatus
          payment_status?: YttPaymentStatus
          installment_paid?: number
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          cohort_id?: string
          student_id?: string
          status?: YttEnrollmentStatus
          payment_status?: YttPaymentStatus
          installment_paid?: number
          notes?: string | null
          created_at?: string
        }
      }
      ytt_hours_log: {
        Row: {
          id: string
          enrollment_id: string
          student_id: string
          category: YttHoursCategory
          hours: number
          session_id: string | null
          description: string | null
          source: YttHoursSource
          status: YttHoursStatus
          approved_by: string | null
          approved_at: string | null
          teacher_note: string | null
          logged_at: string
        }
        Insert: {
          id?: string
          enrollment_id: string
          student_id: string
          category: YttHoursCategory
          hours: number
          session_id?: string | null
          description?: string | null
          source?: YttHoursSource
          status?: YttHoursStatus
          approved_by?: string | null
          approved_at?: string | null
          teacher_note?: string | null
          logged_at?: string
        }
        Update: {
          id?: string
          enrollment_id?: string
          student_id?: string
          category?: YttHoursCategory
          hours?: number
          session_id?: string | null
          description?: string | null
          source?: YttHoursSource
          status?: YttHoursStatus
          approved_by?: string | null
          approved_at?: string | null
          teacher_note?: string | null
          logged_at?: string
        }
      }
      ytt_assignments: {
        Row: {
          id: string
          lesson_id: string
          enrollment_id: string
          student_id: string
          submission_type: YttSubmissionType
          submission_content: string | null
          submitted_at: string | null
          score: number | null
          max_score: number
          graded_by: string | null
          graded_at: string | null
          feedback: string | null
          rubric: Json | null
          status: YttAssignmentStatus
          created_at: string
        }
        Insert: {
          id?: string
          lesson_id: string
          enrollment_id: string
          student_id: string
          submission_type: YttSubmissionType
          submission_content?: string | null
          submitted_at?: string | null
          score?: number | null
          max_score?: number
          graded_by?: string | null
          graded_at?: string | null
          feedback?: string | null
          rubric?: Json | null
          status?: YttAssignmentStatus
          created_at?: string
        }
        Update: {
          id?: string
          lesson_id?: string
          enrollment_id?: string
          student_id?: string
          submission_type?: YttSubmissionType
          submission_content?: string | null
          submitted_at?: string | null
          score?: number | null
          max_score?: number
          graded_by?: string | null
          graded_at?: string | null
          feedback?: string | null
          rubric?: Json | null
          status?: YttAssignmentStatus
          created_at?: string
        }
      }
      certificates: {
        Row: {
          id: string
          enrollment_id: string
          student_id: string
          cert_number: string
          template: CertificateTemplate
          issued_at: string | null
          issued_by: string | null
          pdf_url: string | null
          verify_uuid: string
          revoked_at: string | null
          revoke_reason: string | null
          created_at: string
        }
        Insert: {
          id?: string
          enrollment_id: string
          student_id: string
          cert_number: string
          template?: CertificateTemplate
          issued_at?: string | null
          issued_by?: string | null
          pdf_url?: string | null
          verify_uuid?: string
          revoked_at?: string | null
          revoke_reason?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          enrollment_id?: string
          student_id?: string
          cert_number?: string
          template?: CertificateTemplate
          issued_at?: string | null
          issued_by?: string | null
          pdf_url?: string | null
          verify_uuid?: string
          revoked_at?: string | null
          revoke_reason?: string | null
          created_at?: string
        }
      }
      transactions: {
        Row: {
          id: string
          user_id: string
          type: TransactionType
          amount: number
          currency: string
          payment_method: TransactionPaymentMethod
          stripe_payment_intent_id: string | null
          payos_order_id: string | null
          status: TransactionStatus
          metadata: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type: TransactionType
          amount: number
          currency?: string
          payment_method: TransactionPaymentMethod
          stripe_payment_intent_id?: string | null
          payos_order_id?: string | null
          status?: TransactionStatus
          metadata?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          type?: TransactionType
          amount?: number
          currency?: string
          payment_method?: TransactionPaymentMethod
          stripe_payment_intent_id?: string | null
          payos_order_id?: string | null
          status?: TransactionStatus
          metadata?: Json | null
          created_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          type: string
          title: string
          body: string
          data: Json | null
          read_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type: string
          title: string
          body: string
          data?: Json | null
          read_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          type?: string
          title?: string
          body?: string
          data?: Json | null
          read_at?: string | null
          created_at?: string
        }
      }
      achievements: {
        Row: {
          id: string
          student_id: string
          type: AchievementType
          earned_at: string
        }
        Insert: {
          id?: string
          student_id: string
          type: AchievementType
          earned_at?: string
        }
        Update: {
          id?: string
          student_id?: string
          type?: AchievementType
          earned_at?: string
        }
      }
      app_versions: {
        Row: {
          id: string
          platform: AppPlatform
          version: string
          min_required: string
          changelog_vi: Json
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          platform: AppPlatform
          version: string
          min_required: string
          changelog_vi?: Json
          is_active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          platform?: AppPlatform
          version?: string
          min_required?: string
          changelog_vi?: Json
          is_active?: boolean
          created_at?: string
        }
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}

export type PublicSchema = Database['public']
export type TableName = keyof PublicSchema['Tables']

export type TableRow<T extends TableName> = PublicSchema['Tables'][T]['Row']
export type TableInsert<T extends TableName> = PublicSchema['Tables'][T]['Insert']
export type TableUpdate<T extends TableName> = PublicSchema['Tables'][T]['Update']

export type ProfilesRow = TableRow<'profiles'>
export type UsersRow = TableRow<'profiles'> // Compatibility
export type ClassesRow = TableRow<'classes'>
export type SessionsRow = TableRow<'sessions'>
export type BookingsRow = TableRow<'bookings'>
export type CreditsRow = TableRow<'credits'>
export type CurriculaRow = TableRow<'curricula'>
export type CurriculumAssignmentsRow = TableRow<'curriculum_assignments'>
export type ModulesRow = TableRow<'modules'>
export type LessonsRow = TableRow<'lessons'>
export type LessonProgressRow = TableRow<'lesson_progress'>
export type PostsRow = TableRow<'posts'>
export type YttCohortsRow = TableRow<'ytt_cohorts'>
export type YttEnrollmentsRow = TableRow<'ytt_enrollments'>
export type YttHoursLogRow = TableRow<'ytt_hours_log'>
export type YttAssignmentsRow = TableRow<'ytt_assignments'>
export type CertificatesRow = TableRow<'certificates'>
export type TransactionsRow = TableRow<'transactions'>
export type NotificationsRow = TableRow<'notifications'>
export type AchievementsRow = TableRow<'achievements'>
export type AppVersionsRow = TableRow<'app_versions'>
