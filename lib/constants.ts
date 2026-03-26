import type { AchievementType, BookingStatus, ClassType, LessonType, TransactionPaymentMethod, YttHoursCategory } from '@/types/database'

export const BRAND_COLORS = {
  primary: '#2D6A4F',
  accent: '#40916C',
  gold: '#D4A373',
  cream: '#F8F3E9',
  charcoal: '#1F2937',
} as const

export const CLASS_TYPES: Record<
  ClassType,
  { label: string; color: string; icon: string }
> = {
  group: {
    label: 'Lớp nhóm',
    color: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    icon: 'users',
  },
  '1on1': {
    label: 'Lớp 1-1',
    color: 'bg-amber-100 text-amber-700 border-amber-200',
    icon: 'user',
  },
  ytt: {
    label: 'YTT 200h',
    color: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    icon: 'graduation-cap',
  },
}

export const YTT_REQUIRED_HOURS: Record<YttHoursCategory, number> = {
  techniques: 100,
  methodology: 25,
  anatomy: 20,
  philosophy: 30,
  ethics: 10,
  practicum_teaching: 10,
  practicum_self: 5,
}

export const YTT_CATEGORIES: Record<
  YttHoursCategory,
  { label: string; requiredHours: number; icon: string; color: string }
> = {
  techniques: {
    label: 'Kỹ thuật, thực hành & pranayama',
    requiredHours: YTT_REQUIRED_HOURS.techniques,
    icon: 'lotus',
    color: 'text-emerald-700 bg-emerald-50',
  },
  methodology: {
    label: 'Phương pháp giảng dạy',
    requiredHours: YTT_REQUIRED_HOURS.methodology,
    icon: 'presentation',
    color: 'text-sky-700 bg-sky-50',
  },
  anatomy: {
    label: 'Giải phẫu & sinh lý',
    requiredHours: YTT_REQUIRED_HOURS.anatomy,
    icon: 'bone',
    color: 'text-rose-700 bg-rose-50',
  },
  philosophy: {
    label: 'Triết lý Yoga',
    requiredHours: YTT_REQUIRED_HOURS.philosophy,
    icon: 'book-open',
    color: 'text-violet-700 bg-violet-50',
  },
  ethics: {
    label: 'Đạo đức nghề nghiệp',
    requiredHours: YTT_REQUIRED_HOURS.ethics,
    icon: 'scale',
    color: 'text-amber-700 bg-amber-50',
  },
  practicum_teaching: {
    label: 'Practicum giảng dạy',
    requiredHours: YTT_REQUIRED_HOURS.practicum_teaching,
    icon: 'mic',
    color: 'text-indigo-700 bg-indigo-50',
  },
  practicum_self: {
    label: 'Practicum tự tập',
    requiredHours: YTT_REQUIRED_HOURS.practicum_self,
    icon: 'heart-pulse',
    color: 'text-teal-700 bg-teal-50',
  },
}

export const LESSON_TYPES: Record<LessonType, { label: string; icon: string }> = {
  video: { label: 'Video', icon: '🎬' },
  article: { label: 'Bài đọc', icon: '📘' },
  quiz: { label: 'Quiz', icon: '📝' },
  assignment: { label: 'Bài tập', icon: '📤' },
  reflection: { label: 'Reflection', icon: '🧘' },
}

export const BOOKING_STATUSES: Record<BookingStatus, { label: string; color: string }> = {
  confirmed: { label: 'Đã xác nhận', color: 'text-emerald-700 bg-emerald-100' },
  cancelled: { label: 'Đã hủy', color: 'text-rose-700 bg-rose-100' },
  waitlist: { label: 'Danh sách chờ', color: 'text-amber-700 bg-amber-100' },
}

export const ACHIEVEMENT_DEFINITIONS: Record<
  AchievementType,
  { name: string; description: string; unlock_condition: string }
> = {
  streak_3: {
    name: 'Chuỗi 3 ngày',
    description: 'Bạn đã duy trì luyện tập 3 ngày liên tiếp.',
    unlock_condition: 'Đăng nhập và hoàn thành hoạt động trong 3 ngày liên tiếp.',
  },
  streak_7: {
    name: 'Chuỗi 7 ngày',
    description: 'Bạn đã duy trì luyện tập 1 tuần liên tiếp.',
    unlock_condition: 'Duy trì chuỗi hoạt động 7 ngày.',
  },
  streak_14: {
    name: 'Chuỗi 14 ngày',
    description: 'Kỷ luật tuyệt vời với 14 ngày liên tiếp.',
    unlock_condition: 'Duy trì chuỗi hoạt động 14 ngày.',
  },
  streak_30: {
    name: 'Chuỗi 30 ngày',
    description: 'Mốc vàng của sự cam kết và kỷ luật.',
    unlock_condition: 'Duy trì chuỗi hoạt động 30 ngày.',
  },
  lessons_10: {
    name: '10 bài học',
    description: 'Bạn đã hoàn thành 10 bài học đầu tiên.',
    unlock_condition: 'Hoàn thành 10 lesson.',
  },
  lessons_25: {
    name: '25 bài học',
    description: 'Tiến độ học tập đang tăng tốc mạnh mẽ.',
    unlock_condition: 'Hoàn thành 25 lesson.',
  },
  lessons_50: {
    name: '50 bài học',
    description: 'Bạn đã đi rất xa trên hành trình này.',
    unlock_condition: 'Hoàn thành 50 lesson.',
  },
  classes_5: {
    name: '5 buổi học',
    description: 'Bạn đã tham gia 5 buổi lớp trực tiếp.',
    unlock_condition: 'Check-in 5 session lớp học.',
  },
  classes_10: {
    name: '10 buổi học',
    description: 'Độ ổn định trong luyện tập của bạn rất tốt.',
    unlock_condition: 'Check-in 10 session lớp học.',
  },
  classes_25: {
    name: '25 buổi học',
    description: 'Cột mốc luyện tập bền bỉ đáng tự hào.',
    unlock_condition: 'Check-in 25 session lớp học.',
  },
  perfect_quiz: {
    name: 'Quiz hoàn hảo',
    description: 'Bạn đạt điểm tuyệt đối trong một bài quiz.',
    unlock_condition: 'Đạt 100% điểm ở một quiz.',
  },
  ytt_halfway: {
    name: 'Nửa chặng YTT',
    description: 'Bạn đã hoàn thành 50% chương trình YTT.',
    unlock_condition: 'Đạt 100/200 giờ YTT yêu cầu.',
  },
  ytt_complete: {
    name: 'Hoàn thành YTT',
    description: 'Bạn đã hoàn tất chương trình 200h.',
    unlock_condition: 'Đạt đủ 200 giờ và hoàn tất đánh giá cuối kỳ.',
  },
}

export const CREDIT_PACKS = [
  {
    id: 'pack-1',
    sessions: 1,
    label: 'Gói 1 buổi',
    priceVnd: 350_000,
  },
  {
    id: 'pack-5',
    sessions: 5,
    label: 'Gói 5 buổi',
    priceVnd: 1_600_000,
  },
  {
    id: 'pack-10',
    sessions: 10,
    label: 'Gói 10 buổi',
    priceVnd: 3_000_000,
  },
] as const

export const CANCELLATION_WINDOW_HOURS = 2
export const ZOOM_AVAILABLE_MINUTES_BEFORE = 30
export const WAITLIST_CONFIRM_WINDOW_HOURS = 2

export const ROUTES = {
  home: '/',
  schedule: '/schedule',
  blog: '/blog',
  blogDetail: (slug: string) => `/blog/${slug}`,
  ytt: '/ytt',
  yttApply: '/ytt/apply',
  yttApplySuccess: '/ytt/apply/success',
  yttAlumni: '/ytt/alumni',
  verify: (uuid: string) => `/verify/${uuid}`,

  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  verifyEmail: '/verify-email',

  learn: '/learn',
  learnCurriculum: '/learn/curriculum',
  learnCurriculumDetail: (id: string) => `/learn/curriculum/${id}`,
  learnLesson: (cid: string, lid: string) => `/learn/curriculum/${cid}/lessons/${lid}`,
  learnSchedule: '/learn/schedule',
  learnBookings: '/learn/schedule/bookings',
  learnProgress: '/learn/progress',
  learnYtt: '/learn/ytt',
  learnYttHours: '/learn/ytt/hours',
  learnYttAssignments: '/learn/ytt/assignments',
  learnBilling: '/learn/billing',
  learnCheckoutPack: '/learn/billing/checkout/pack',
  learnInvoice: (id: string) => `/learn/billing/invoice/${id}`,
  learnProfile: '/learn/profile',
  learnNotifications: '/learn/notifications',

  dashboard: '/dashboard',
  dashboardSchedule: '/dashboard/schedule',
  dashboardStudents: '/dashboard/students',
  dashboardStudentDetail: (id: string) => `/dashboard/students/${id}`,
  dashboardContent: '/dashboard/content',
  dashboardContentNew: '/dashboard/content/new',
  dashboardContentEdit: (id: string) => `/dashboard/content/${id}/edit`,
  dashboardContentVideos: '/dashboard/content/videos',
  dashboardContentSchedule: '/dashboard/content/schedule',
  dashboardCurriculum: '/dashboard/curriculum',
  dashboardCurriculumNew: '/dashboard/curriculum/new',
  dashboardCurriculumDetail: (id: string) => `/dashboard/curriculum/${id}`,
  dashboardClasses: '/dashboard/classes',
  dashboardClassesNew: '/dashboard/classes/new',
  dashboardClassDetail: (id: string) => `/dashboard/classes/${id}`,
  dashboardBookings: '/dashboard/bookings',
  dashboardYtt: '/dashboard/ytt',
  dashboardYttCohortNew: '/dashboard/ytt/cohorts/new',
  dashboardYttCohortDetail: (id: string) => `/dashboard/ytt/cohorts/${id}`,
  dashboardYttAssessment: (id: string) => `/dashboard/ytt/cohorts/${id}/assessment`,
  dashboardYttCertificates: (id: string) => `/dashboard/ytt/cohorts/${id}/certificates`,
  dashboardYttHoursPending: '/dashboard/ytt/hours/pending',
  dashboardYttAlumni: '/dashboard/ytt/alumni',
  dashboardYttAnalytics: '/dashboard/ytt/analytics',
  dashboardAnalytics: '/dashboard/analytics',
  dashboardSettings: '/dashboard/settings',

  apiAuthCallback: '/api/auth/callback',
  apiBookings: '/api/bookings',
  apiBookingById: (id: string) => `/api/bookings/${id}`,
  apiBookingCancel: (id: string) => `/api/bookings/${id}/cancel`,
  apiCredits: '/api/credits',
  apiWaitlist: '/api/waitlist',
  apiPaymentsStripe: '/api/payments/stripe',
  apiPaymentsPayOS: '/api/payments/payos',
  apiPaymentsWebhook: '/api/payments/webhook',
  apiPosts: '/api/posts',
  apiPostById: (id: string) => `/api/posts/${id}`,
  apiLessonProgress: '/api/lessons/progress',
  apiYttHours: '/api/ytt/hours',
  apiYttHoursApprove: (id: string) => `/api/ytt/hours/${id}/approve`,
  apiYttCertGenerate: '/api/ytt/certificates/generate',
  apiNotifications: '/api/notifications',
  apiAiWritePost: '/api/ai/write-post',
  apiAppVersion: '/api/app-version',
  apiVerifyByUuid: (uuid: string) => `/api/verify/${uuid}`,
} as const

export const NOTIFICATION_TYPES = {
  booking_confirmed: 'Xác nhận đặt lớp',
  booking_cancelled: 'Thông báo hủy lớp',
  waitlist_promoted: 'Đã lên từ danh sách chờ',
  payment_success: 'Thanh toán thành công',
  payment_failed: 'Thanh toán thất bại',
  ytt_assignment_due: 'Nhắc hạn nộp bài YTT',
  ytt_hours_approved: 'Giờ YTT đã được duyệt',
  ytt_hours_rejected: 'Giờ YTT cần bổ sung',
  curriculum_assigned: 'Đã được giao giáo án',
  lesson_unlocked: 'Bài học mới đã mở',
  newsletter: 'Bản tin',
  system: 'Hệ thống',
} as const

export const PAYMENT_METHODS: Record<
  TransactionPaymentMethod,
  { label: string; icon: string }
> = {
  stripe: { label: 'Stripe', icon: '💳' },
  payos: { label: 'PayOS', icon: '🏦' },
  bank_transfer: { label: 'Chuyển khoản', icon: '🏛️' },
  manual: { label: 'Thủ công', icon: '🧾' },
}

export const Vietnamese_PROVINCES = [
  'An Giang',
  'Bà Rịa - Vũng Tàu',
  'Bắc Giang',
  'Bắc Kạn',
  'Bạc Liêu',
  'Bắc Ninh',
  'Bến Tre',
  'Bình Định',
  'Bình Dương',
  'Bình Phước',
  'Bình Thuận',
  'Cà Mau',
  'Cần Thơ',
  'Cao Bằng',
  'Đà Nẵng',
  'Đắk Lắk',
  'Đắk Nông',
  'Điện Biên',
  'Đồng Nai',
  'Đồng Tháp',
  'Gia Lai',
  'Hà Giang',
  'Hà Nam',
  'Hà Nội',
  'Hà Tĩnh',
  'Hải Dương',
  'Hải Phòng',
  'Hậu Giang',
  'Hòa Bình',
  'Hưng Yên',
  'Khánh Hòa',
  'Kiên Giang',
  'Kon Tum',
  'Lai Châu',
  'Lâm Đồng',
  'Lạng Sơn',
  'Lào Cai',
  'Long An',
  'Nam Định',
  'Nghệ An',
  'Ninh Bình',
  'Ninh Thuận',
  'Phú Thọ',
  'Phú Yên',
  'Quảng Bình',
  'Quảng Nam',
  'Quảng Ngãi',
  'Quảng Ninh',
  'Quảng Trị',
  'Sóc Trăng',
  'Sơn La',
  'Tây Ninh',
  'Thái Bình',
  'Thái Nguyên',
  'Thanh Hóa',
  'Thừa Thiên Huế',
  'Tiền Giang',
  'TP. Hồ Chí Minh',
  'Trà Vinh',
  'Tuyên Quang',
  'Vĩnh Long',
  'Vĩnh Phúc',
  'Yên Bái',
] as const

export const PAYOS_CONFIG = {
  returnUrl: (process.env.NEXT_PUBLIC_APP_URL ?? '') + '/learn/billing/success',
  cancelUrl: (process.env.NEXT_PUBLIC_APP_URL ?? '') + '/learn/billing/cancelled',
  expireAfterMinutes: 15,
} as const

export const MAX_FILE_SIZE_MB = 10
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024

export const SUPPORTED_VIDEO_FORMATS = ['mp4', 'mov', 'avi', 'webm'] as const
export const SUPPORTED_FILE_FORMATS = ['pdf', 'doc', 'docx', 'jpg', 'png'] as const

export const CLASS_FORMAT_LABELS = {
  online: 'Online',
  offline: 'Tại phòng tập',
} as const
