import { createAdminClient } from '@/lib/supabase-admin'
import type { ClassesRow, SessionsRow, YttHoursCategory } from '@/types/database'

type NotificationPayload = {
  type: string
  title: string
  body: string
  data?: Record<string, unknown>
}

export async function sendNotification(
  userId: string,
  payload: NotificationPayload
): Promise<void> {
  const admin = createAdminClient()

  const { error } = await admin.from('notifications').insert({
    user_id: userId,
    type: payload.type,
    title: payload.title,
    body: payload.body,
    data: payload.data ?? null,
  } as never)

  if (error) {
    console.error('[notifications] Failed to insert notification:', error.message)
  }
}

export async function sendNotificationToMany(
  userIds: string[],
  payload: NotificationPayload
): Promise<void> {
  if (userIds.length === 0) return

  const admin = createAdminClient()

  const rows = userIds.map((userId) => ({
    user_id: userId,
    type: payload.type,
    title: payload.title,
    body: payload.body,
    data: payload.data ?? null,
  }))

  const { error } = await admin.from('notifications').insert(rows as never)

  if (error) {
    console.error('[notifications] Failed to insert bulk notifications:', error.message)
  }
}

// ─── Pre-built notification senders ──────────────────────────

export async function notifyBookingConfirmed(
  studentId: string,
  session: SessionsRow,
  classData: ClassesRow
): Promise<void> {
  await sendNotification(studentId, {
    type: 'booking_confirmed',
    title: 'Đặt chỗ thành công',
    body: `Bạn đã đặt chỗ thành công cho lớp "${classData.title}".`,
    data: { session_id: session.id, class_title: classData.title },
  })
}

export async function notifyBookingCancelled(
  studentId: string,
  session: SessionsRow,
  classData: ClassesRow,
  refundCredits?: number
): Promise<void> {
  const refundText = refundCredits ? ` Bạn được hoàn ${refundCredits} credit.` : ''
  await sendNotification(studentId, {
    type: 'booking_cancelled',
    title: 'Đặt chỗ đã hủy',
    body: `Đặt chỗ cho lớp "${classData.title}" đã được hủy.${refundText}`,
    data: { session_id: session.id, class_title: classData.title, refund_credits: refundCredits },
  })
}

export async function notifyWaitlistAvailable(
  studentId: string,
  session: SessionsRow,
  classData: ClassesRow,
  confirmDeadline: string
): Promise<void> {
  await sendNotification(studentId, {
    type: 'waitlist_promoted',
    title: 'Có chỗ trống!',
    body: `Có chỗ trống cho lớp "${classData.title}". Vui lòng xác nhận trong 2 giờ.`,
    data: {
      session_id: session.id,
      class_title: classData.title,
      confirm_deadline: confirmDeadline,
    },
  })
}

export async function notifySessionCancelled(
  studentIds: string[],
  session: SessionsRow,
  classData: ClassesRow,
  refundCredits?: number
): Promise<void> {
  const refundText = refundCredits ? ` Credit đã được hoàn lại.` : ''
  await sendNotificationToMany(studentIds, {
    type: 'booking_cancelled',
    title: 'Lớp học bị hủy',
    body: `Lớp "${classData.title}" đã bị hủy.${refundText}`,
    data: { session_id: session.id, class_title: classData.title, refund_credits: refundCredits },
  })
}

export async function notifyAssignmentGraded(
  studentId: string,
  assignmentId: string,
  lessonTitle: string,
  score: number
): Promise<void> {
  await sendNotification(studentId, {
    type: 'ytt_assignment_due',
    title: 'Bài tập đã được chấm',
    body: `Bài "${lessonTitle}" đã được chấm: ${score} điểm.`,
    data: { assignment_id: assignmentId, lesson_title: lessonTitle, score },
  })
}

export async function notifyHoursApproved(
  studentId: string,
  hoursId: string,
  category: YttHoursCategory,
  hours: number
): Promise<void> {
  await sendNotification(studentId, {
    type: 'ytt_hours_approved',
    title: 'Giờ YTT đã được duyệt',
    body: `${hours}h (${category}) đã được phê duyệt.`,
    data: { hours_id: hoursId, category, hours },
  })
}

export async function notifyHoursRejected(
  studentId: string,
  hoursId: string,
  category: YttHoursCategory,
  reason?: string
): Promise<void> {
  await sendNotification(studentId, {
    type: 'ytt_hours_rejected',
    title: 'Giờ YTT cần bổ sung',
    body: reason
      ? `Giờ ${category} chưa được duyệt: ${reason}`
      : `Giờ ${category} chưa được duyệt. Vui lòng liên hệ giáo viên.`,
    data: { hours_id: hoursId, category, reason },
  })
}

export async function notifyCertificateIssued(
  studentId: string,
  certificateId: string,
  verifyUrl: string
): Promise<void> {
  await sendNotification(studentId, {
    type: 'booking_confirmed',
    title: 'Chứng chỉ YTT đã sẵn sàng!',
    body: 'Chúc mừng bạn đã hoàn thành chương trình YTT 200h! Chứng chỉ đã được cấp.',
    data: { certificate_id: certificateId, verify_url: verifyUrl },
  })
}

export async function notifyCreditAdded(
  studentId: string,
  amount: number,
  balance: number
): Promise<void> {
  await sendNotification(studentId, {
    type: 'payment_success',
    title: 'Nạp credit thành công',
    body: `Bạn đã nạp thêm ${amount} credit. Số dư hiện tại: ${balance} credit.`,
    data: { amount, balance },
  })
}

export async function notifyClassReminder(
  studentId: string,
  session: SessionsRow,
  classData: ClassesRow
): Promise<void> {
  await sendNotification(studentId, {
    type: 'booking_confirmed',
    title: 'Nhắc lịch học',
    body: `Lớp "${classData.title}" sẽ bắt đầu trong 1 giờ nữa.`,
    data: { session_id: session.id, class_title: classData.title, starts_at: session.starts_at },
  })
}
