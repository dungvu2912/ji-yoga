import { z } from 'zod'

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

const requiredString = (field?: string) =>
  z
    .string({ message: field ? `${field} không được để trống` : 'Vui lòng không để trống' })
    .min(1, { message: 'Vui lòng không để trống' })

const emailField = z
  .string({ message: 'Vui lòng không để trống' })
  .min(1, { message: 'Vui lòng không để trống' })
  .email({ message: 'Email không hợp lệ' })

const passwordField = z
  .string({ message: 'Vui lòng không để trống' })
  .min(8, { message: 'Tối thiểu 8 ký tự' })

/** Vietnamese phone: 0xx or +84xx, 9-11 digits */
const vnPhoneField = z
  .string({ message: 'Vui lòng không để trống' })
  .min(1, { message: 'Vui lòng không để trống' })
  .regex(/^(\+84|0)\d{8,10}$/, {
    message: 'Số điện thoại không hợp lệ (VD: 0912345678)',
  })

const uuidField = (label = 'ID') =>
  z
    .string({ message: `${label} không được để trống` })
    .uuid({ message: `${label} không hợp lệ` })

const optionalUrl = z
  .string()
  .url({ message: 'URL không hợp lệ' })
  .nullish()
  .or(z.literal(''))

const isoDatetime = (label = 'Thời gian') =>
  z
    .string({ message: `${label} không được để trống` })
    .min(1, { message: `${label} không được để trống` })
    .datetime({ message: `${label} không đúng định dạng ISO 8601` })

// ---------------------------------------------------------------------------
// 1. Auth – Login
// ---------------------------------------------------------------------------

export const loginSchema = z.object({
  email: emailField,
  password: z
    .string({ message: 'Vui lòng không để trống' })
    .min(1, { message: 'Vui lòng nhập mật khẩu' }),
})

export type LoginInput = z.infer<typeof loginSchema>

// ---------------------------------------------------------------------------
// 2. Auth – Register
// ---------------------------------------------------------------------------

export const registerSchema = z
  .object({
    full_name: requiredString('Họ và tên'),
    email: emailField,
    phone: vnPhoneField,
    password: passwordField,
    confirm_password: z
      .string({ message: 'Vui lòng không để trống' })
      .min(1, { message: 'Vui lòng xác nhận mật khẩu' }),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: 'Mật khẩu xác nhận không khớp',
    path: ['confirm_password'],
  })

export type RegisterInput = z.infer<typeof registerSchema>

// ---------------------------------------------------------------------------
// 3. Auth – Forgot Password
// ---------------------------------------------------------------------------

export const forgotPasswordSchema = z.object({
  email: emailField,
})

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>

// ---------------------------------------------------------------------------
// 4. Auth – Reset Password
// ---------------------------------------------------------------------------

export const resetPasswordSchema = z
  .object({
    password: passwordField,
    confirm_password: z
      .string({ message: 'Vui lòng không để trống' })
      .min(1, { message: 'Vui lòng xác nhận mật khẩu' }),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: 'Mật khẩu xác nhận không khớp',
    path: ['confirm_password'],
  })

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>

// ---------------------------------------------------------------------------
// 5. Classes – Create
// ---------------------------------------------------------------------------

export const createClassSchema = z.object({
  title: requiredString('Tiêu đề'),
  type: z.enum(['group', '1on1', 'ytt'], {
    message: 'Loại lớp không hợp lệ',
  }),
  format: z.enum(['online', 'offline'], {
    message: 'Hình thức không hợp lệ',
  }),
  level: z.string().nullish(),
  duration_min: z
    .number({ message: 'Thời lượng phải là số' })
    .int({ message: 'Thời lượng phải là số nguyên' })
    .min(15, { message: 'Giá trị tối thiểu là 15 phút' })
    .max(180, { message: 'Giá trị tối đa là 180 phút' }),
  max_slots: z
    .number({ message: 'Số chỗ phải là số' })
    .int({ message: 'Số chỗ phải là số nguyên' })
    .min(1, { message: 'Giá trị tối thiểu là 1' })
    .max(50, { message: 'Giá trị tối đa là 50' }),
  zoom_link: optionalUrl,
  location: z.string().nullish(),
  description: z.string().nullish(),
  cover_url: optionalUrl,
  is_published: z.boolean().default(false),
})

export type CreateClassInput = z.infer<typeof createClassSchema>

// ---------------------------------------------------------------------------
// 6. Sessions – Create
// ---------------------------------------------------------------------------

export const createSessionSchema = z
  .object({
    class_id: uuidField('Lớp học'),
    starts_at: isoDatetime('Thời gian bắt đầu'),
    ends_at: isoDatetime('Thời gian kết thúc'),
    notes: z.string().nullish(),
    recurring: z
      .object({
        frequency: z.enum(['daily', 'weekly'], {
          message: 'Tần suất không hợp lệ',
        }),
        count: z
          .number({ message: 'Số lần lặp phải là số' })
          .int({ message: 'Số lần lặp phải là số nguyên' })
          .min(1, { message: 'Giá trị tối thiểu là 1' })
          .max(52, { message: 'Giá trị tối đa là 52' }),
        days_of_week: z
          .array(
            z
              .number()
              .int()
              .min(0, { message: 'Ngày trong tuần từ 0-6' })
              .max(6, { message: 'Ngày trong tuần từ 0-6' }),
          )
          .optional(),
      })
      .optional(),
  })
  .refine((data) => new Date(data.ends_at) > new Date(data.starts_at), {
    message: 'Thời gian kết thúc phải sau thời gian bắt đầu',
    path: ['ends_at'],
  })

export type CreateSessionInput = z.infer<typeof createSessionSchema>

// ---------------------------------------------------------------------------
// 7. Bookings – Create
// ---------------------------------------------------------------------------

export const bookingSchema = z.object({
  session_id: uuidField('Buổi học'),
  payment_method: z.enum(['credit', 'direct'], {
    message: 'Phương thức thanh toán không hợp lệ',
  }),
})

export type BookingInput = z.infer<typeof bookingSchema>

// ---------------------------------------------------------------------------
// 8. Bookings – Cancel
// ---------------------------------------------------------------------------

export const cancelBookingSchema = z.object({
  reason: z
    .string({ message: 'Vui lòng không để trống' })
    .min(1, { message: 'Vui lòng nhập lý do hủy' }),
})

export type CancelBookingInput = z.infer<typeof cancelBookingSchema>

// ---------------------------------------------------------------------------
// 9. Posts – Create
// ---------------------------------------------------------------------------

export const createPostSchema = z.object({
  title: requiredString('Tiêu đề'),
  slug: z.string().trim().min(1).max(160).nullish(),
  content: z.any(),
  excerpt: z.string().nullish(),
  cover_url: optionalUrl,
  status: z
    .enum(['draft', 'scheduled', 'published'], {
      message: 'Trạng thái không hợp lệ',
    })
    .default('draft'),
  category: z.string().nullish(),
  tags: z.array(z.string()).default([]),
  source_url: optionalUrl,
  source_type: z
    .enum(['original', 'youtube', 'facebook', 'instagram'], {
      message: 'Nguồn không hợp lệ',
    })
    .default('original'),
  meta_title: z.string().trim().max(60, { message: 'Meta title tối đa 60 ký tự' }).nullish(),
  meta_description: z
    .string()
    .trim()
    .max(160, { message: 'Meta description tối đa 160 ký tự' })
    .nullish(),
  og_image_url: optionalUrl,
  scheduled_at: z
    .string()
    .datetime({ message: 'Thời gian lên lịch không đúng định dạng' })
    .nullish(),
})

export type CreatePostInput = z.infer<typeof createPostSchema>

// ---------------------------------------------------------------------------
// 10. Posts – Update (partial)
// ---------------------------------------------------------------------------

export const updatePostSchema = createPostSchema.partial()

export type UpdatePostInput = z.infer<typeof updatePostSchema>

// ---------------------------------------------------------------------------
// 11. Curriculum – Create
// ---------------------------------------------------------------------------

export const createCurriculumSchema = z.object({
  title: requiredString('Tiêu đề'),
  type: z.enum(['group', '1on1', 'ytt'], {
    message: 'Loại giáo án không hợp lệ',
  }),
  description: z.string().nullish(),
  cover_url: optionalUrl,
  is_published: z.boolean().default(false),
})

export type CreateCurriculumInput = z.infer<typeof createCurriculumSchema>

// ---------------------------------------------------------------------------
// 12. Modules – Create
// ---------------------------------------------------------------------------

export const createModuleSchema = z.object({
  curriculum_id: uuidField('Giáo án'),
  title: requiredString('Tiêu đề'),
  description: z.string().nullish(),
  order_index: z
    .number({ message: 'Thứ tự phải là số' })
    .int({ message: 'Thứ tự phải là số nguyên' })
    .min(0, { message: 'Thứ tự không được âm' }),
  unlock_after_module_id: z
    .string()
    .uuid({ message: 'Module mở khóa không hợp lệ' })
    .nullish(),
})

export type CreateModuleInput = z.infer<typeof createModuleSchema>

// ---------------------------------------------------------------------------
// 13. Lessons – Create
// ---------------------------------------------------------------------------

export const createLessonSchema = z.object({
  module_id: uuidField('Module'),
  title: requiredString('Tiêu đề'),
  type: z.enum(['video', 'article', 'quiz', 'assignment', 'reflection'], {
    message: 'Loại bài học không hợp lệ',
  }),
  duration_min: z
    .number({ message: 'Thời lượng phải là số' })
    .int({ message: 'Thời lượng phải là số nguyên' })
    .min(0, { message: 'Thời lượng không được âm' })
    .nullish(),
  content: z.any().nullish(),
  video_id: z.string().nullish(),
  order_index: z
    .number({ message: 'Thứ tự phải là số' })
    .int({ message: 'Thứ tự phải là số nguyên' })
    .min(0, { message: 'Thứ tự không được âm' }),
  is_published: z.boolean().default(false),
})

export type CreateLessonInput = z.infer<typeof createLessonSchema>

// ---------------------------------------------------------------------------
// 14. Progress – Update
// ---------------------------------------------------------------------------

export const updateProgressSchema = z.object({
  lesson_id: uuidField('Bài học'),
  status: z.enum(['not_started', 'in_progress', 'completed'], {
    message: 'Trạng thái không hợp lệ',
  }),
  score: z
    .number({ message: 'Điểm phải là số' })
    .min(0, { message: 'Điểm tối thiểu là 0' })
    .max(100, { message: 'Điểm tối đa là 100' })
    .nullish(),
  notes: z.string().nullish(),
})

export type UpdateProgressInput = z.infer<typeof updateProgressSchema>

// ---------------------------------------------------------------------------
// 15. YTT Assignments – Submit
// ---------------------------------------------------------------------------

export const submitAssignmentSchema = z.object({
  submission_type: z.enum(['text', 'file', 'url'], {
    message: 'Loại nộp bài không hợp lệ',
  }),
  submission_content: requiredString('Nội dung nộp bài'),
})

export type SubmitAssignmentInput = z.infer<typeof submitAssignmentSchema>

// ---------------------------------------------------------------------------
// 16. YTT Assignments – Grade
// ---------------------------------------------------------------------------

export const gradeAssignmentSchema = z.object({
  score: z
    .number({ message: 'Điểm phải là số' })
    .min(0, { message: 'Điểm tối thiểu là 0' })
    .max(10, { message: 'Điểm tối đa là 10' }),
  feedback: requiredString('Nhận xét'),
  rubric: z.any().nullish(),
  status: z.enum(['not_submitted', 'submitted', 'graded', 'resubmit'], {
    message: 'Trạng thái không hợp lệ',
  }),
})

export type GradeAssignmentInput = z.infer<typeof gradeAssignmentSchema>

// ---------------------------------------------------------------------------
// 17. YTT Cohorts – Create
// ---------------------------------------------------------------------------

const yttRequiredHoursSchema = z.object({
  techniques: z.number({ message: 'Số giờ Kỹ thuật phải là số' }).min(0, { message: 'Không được âm' }),
  methodology: z.number({ message: 'Số giờ Phương pháp phải là số' }).min(0, { message: 'Không được âm' }),
  anatomy: z.number({ message: 'Số giờ Giải phẫu phải là số' }).min(0, { message: 'Không được âm' }),
  philosophy: z.number({ message: 'Số giờ Triết lý phải là số' }).min(0, { message: 'Không được âm' }),
  ethics: z.number({ message: 'Số giờ Đạo đức phải là số' }).min(0, { message: 'Không được âm' }),
  practicum_teaching: z
    .number({ message: 'Số giờ Practicum giảng dạy phải là số' })
    .min(0, { message: 'Không được âm' }),
  practicum_self: z
    .number({ message: 'Số giờ Practicum tự tập phải là số' })
    .min(0, { message: 'Không được âm' }),
})

export const createCohortSchema = z
  .object({
    name: requiredString('Tên khóa'),
    starts_at: isoDatetime('Ngày bắt đầu'),
    ends_at: isoDatetime('Ngày kết thúc'),
    max_students: z
      .number({ message: 'Số học viên phải là số' })
      .int({ message: 'Số học viên phải là số nguyên' })
      .min(1, { message: 'Giá trị tối thiểu là 1' })
      .max(30, { message: 'Giá trị tối đa là 30' }),
    format: requiredString('Hình thức'),
    required_hours: yttRequiredHoursSchema,
    passing_score: z
      .number({ message: 'Điểm đạt phải là số' })
      .min(0, { message: 'Điểm tối thiểu là 0' })
      .max(10, { message: 'Điểm tối đa là 10' }),
    deposit_amount: z
      .number({ message: 'Tiền cọc phải là số' })
      .min(0, { message: 'Tiền cọc không được âm' })
      .nullish(),
    installment_plan: z.any().nullish(),
    description: z.string().nullish(),
  })
  .refine((data) => new Date(data.ends_at) > new Date(data.starts_at), {
    message: 'Ngày kết thúc phải sau ngày bắt đầu',
    path: ['ends_at'],
  })

export type CreateCohortInput = z.infer<typeof createCohortSchema>

// ---------------------------------------------------------------------------
// 18. YTT Enrollments – Enroll
// ---------------------------------------------------------------------------

export const enrollYTTSchema = z.object({
  cohort_id: uuidField('Khóa YTT'),
  student_id: uuidField('Học viên'),
})

export type EnrollYTTInput = z.infer<typeof enrollYTTSchema>

// ---------------------------------------------------------------------------
// 19. YTT Hours – Add
// ---------------------------------------------------------------------------

export const addHoursSchema = z.object({
  enrollment_id: uuidField('Enrollment'),
  category: z.enum(
    [
      'techniques',
      'methodology',
      'anatomy',
      'philosophy',
      'ethics',
      'practicum_teaching',
      'practicum_self',
    ],
    { message: 'Hạng mục giờ không hợp lệ' },
  ),
  hours: z
    .number({ message: 'Số giờ phải là số' })
    .min(0.5, { message: 'Giá trị tối thiểu là 0.5 giờ' })
    .max(8, { message: 'Giá trị tối đa là 8 giờ' }),
  session_id: z
    .string()
    .uuid({ message: 'Buổi học không hợp lệ' })
    .nullish(),
  description: z.string().nullish(),
  source: z.enum(['manual', 'teacher_override'], {
    message: 'Nguồn ghi giờ không hợp lệ',
  }),
  logged_at: isoDatetime('Ngày ghi nhận'),
})

export type AddHoursInput = z.infer<typeof addHoursSchema>

// ---------------------------------------------------------------------------
// 20. YTT Hours – Approve / Reject
// ---------------------------------------------------------------------------

export const approveHoursSchema = z.object({
  status: z.enum(['approved', 'rejected'], {
    message: 'Trạng thái duyệt không hợp lệ',
  }),
  teacher_note: z.string().nullish(),
})

export type ApproveHoursInput = z.infer<typeof approveHoursSchema>

// ---------------------------------------------------------------------------
// 21. Certificates – Issue
// ---------------------------------------------------------------------------

export const issueCertSchema = z.object({
  enrollment_id: uuidField('Enrollment'),
  template: z.enum(['elegant', 'minimal', 'bold'], {
    message: 'Mẫu chứng chỉ không hợp lệ',
  }),
})

export type IssueCertInput = z.infer<typeof issueCertSchema>

// ---------------------------------------------------------------------------
// 22. Payments – Credit Purchase
// ---------------------------------------------------------------------------

export const creditPurchaseSchema = z.object({
  pack_id: z.enum(['pack-1', 'pack-5', 'pack-10'], {
    message: 'Gói tín dụng không hợp lệ',
  }),
})

export type CreditPurchaseInput = z.infer<typeof creditPurchaseSchema>

// ---------------------------------------------------------------------------
// 23. Payments – PayOS Webhook
// ---------------------------------------------------------------------------

export const payosWebhookSchema = z.object({
  code: z.string(),
  desc: z.string(),
  success: z.boolean(),
  data: z.object({
    orderCode: z.number(),
    amount: z.number(),
    description: z.string(),
    accountNumber: z.string().nullish(),
    reference: z.string().nullish(),
    transactionDateTime: z.string().nullish(),
    currency: z.string().nullish(),
    paymentLinkId: z.string().nullish(),
    code: z.string().nullish(),
    desc: z.string().nullish(),
    counterAccountBankId: z.string().nullish(),
    counterAccountBankName: z.string().nullish(),
    counterAccountName: z.string().nullish(),
    counterAccountNumber: z.string().nullish(),
    virtualAccountName: z.string().nullish(),
    virtualAccountNumber: z.string().nullish(),
  }),
  signature: z.string(),
})

export type PayosWebhookInput = z.infer<typeof payosWebhookSchema>

// ---------------------------------------------------------------------------
// 24. Stripe Webhook – not needed (raw body + signature verification)
// ---------------------------------------------------------------------------

// Stripe webhooks are verified via raw body + stripe-signature header.
// No Zod schema is required.

// ---------------------------------------------------------------------------
// 25. Profile – Update
// ---------------------------------------------------------------------------

export const profileUpdateSchema = z.object({
  full_name: requiredString('Họ và tên'),
  phone: z
    .string()
    .regex(/^(\+84|0)\d{8,10}$/, {
      message: 'Số điện thoại không hợp lệ (VD: 0912345678)',
    })
    .nullish()
    .or(z.literal('')),
  avatar_url: optionalUrl,
})

export type ProfileUpdateInput = z.infer<typeof profileUpdateSchema>

// ---------------------------------------------------------------------------
// 26. Notification Preferences
// ---------------------------------------------------------------------------

export const notificationPrefsSchema = z.object({
  email_booking: z.boolean({ message: 'Giá trị phải là đúng hoặc sai' }),
  email_ytt: z.boolean({ message: 'Giá trị phải là đúng hoặc sai' }),
  email_newsletter: z.boolean({ message: 'Giá trị phải là đúng hoặc sai' }),
  push_enabled: z.boolean({ message: 'Giá trị phải là đúng hoặc sai' }),
})

export type NotificationPrefsInput = z.infer<typeof notificationPrefsSchema>
