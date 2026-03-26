import { type ClassValue, clsx } from 'clsx'
import { format, isAfter, isBefore, isValid, startOfDay, subDays, startOfWeek, endOfWeek } from 'date-fns'
import { vi } from 'date-fns/locale'
import { twMerge } from 'tailwind-merge'

import type { YttHoursLogRow, YttHoursCategory } from '@/types/database'
import type { HoursByCategory } from '@/types'

export type BadgeVariant = 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning' | 'info'

function toDate(value: string | Date): Date {
  const parsed = value instanceof Date ? value : new Date(value)
  if (!isValid(parsed)) {
    throw new Error('Invalid date input')
  }
  return parsed
}

export function cn(...classes: ClassValue[]) {
  return twMerge(clsx(classes))
}

export function formatVND(amount: number): string {
  return `${Math.round(amount).toLocaleString('vi-VN')}đ`
}

export function formatVNDShort(amount: number): string {
  const abs = Math.abs(amount)
  const sign = amount < 0 ? '-' : ''

  if (abs >= 1_000_000_000) {
    return `${sign}${(abs / 1_000_000_000).toFixed(abs >= 10_000_000_000 ? 0 : 1).replace(/\.0$/, '')}B đ`
  }

  if (abs >= 1_000_000) {
    return `${sign}${(abs / 1_000_000).toFixed(abs >= 10_000_000 ? 0 : 1).replace(/\.0$/, '')}M đ`
  }

  if (abs >= 1_000) {
    return `${sign}${(abs / 1_000).toFixed(abs >= 10_000 ? 0 : 1).replace(/\.0$/, '')}K đ`
  }

  return `${sign}${abs} đ`
}

export function formatDate(date: string | Date, formatPattern?: string): string {
  const target = toDate(date)

  if (formatPattern) {
    return format(target, formatPattern, { locale: vi })
  }

  const dayOfWeek = target.getDay()
  const dayText = dayOfWeek === 0 ? 'Chủ nhật' : `Thứ ${dayOfWeek + 1}`
  const datePart = format(target, "d 'tháng' M, yyyy", { locale: vi })

  return `${dayText}, ${datePart}`
}

export function formatTime(date: string | Date): string {
  return format(toDate(date), 'HH:mm', { locale: vi })
}

export function formatDateTime(date: string | Date): string {
  const target = toDate(date)
  return `${format(target, 'dd/MM/yyyy', { locale: vi })} · ${format(target, 'HH:mm', { locale: vi })}`
}

export function formatRelativeTime(date: string | Date): string {
  const target = toDate(date)
  const now = new Date()
  const diffMs = now.getTime() - target.getTime()
  const diffSec = Math.floor(Math.abs(diffMs) / 1000)

  if (diffMs < 0) {
    if (diffSec < 60) return 'Sắp tới'
    const min = Math.floor(diffSec / 60)
    if (min < 60) return `Trong ${min} phút`
    const hrs = Math.floor(min / 60)
    if (hrs < 24) return `Trong ${hrs} giờ`
    const days = Math.floor(hrs / 24)
    return `Trong ${days} ngày`
  }

  if (diffSec < 60) return 'Vừa xong'

  const minutes = Math.floor(diffSec / 60)
  if (minutes < 60) return `${minutes} phút trước`

  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} giờ trước`

  if (hours < 48) return 'Hôm qua'

  const days = Math.floor(hours / 24)
  if (days < 30) return `${days} ngày trước`

  const months = Math.floor(days / 30)
  if (months < 12) return `${months} tháng trước`

  const years = Math.floor(months / 12)
  return `${years} năm trước`
}

export function formatDuration(minutes: number): string {
  const total = Math.max(0, Math.floor(minutes))
  const hrs = Math.floor(total / 60)
  const mins = total % 60

  if (hrs === 0) return `${mins} phút`
  if (mins === 0) return `${hrs} giờ`
  return `${hrs} giờ ${mins} phút`
}

export function formatHours(hours: number): string {
  return `${Number(hours.toFixed(1))}h`
}

export function getInitials(name: string): string {
  const chunks = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)

  if (chunks.length === 0) return ''
  if (chunks.length === 1) return chunks[0].slice(0, 2).toUpperCase()

  return `${chunks[0][0] ?? ''}${chunks[chunks.length - 1][0] ?? ''}`.toUpperCase()
}

export function slugify(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export function truncate(text: string, length: number): string {
  if (length <= 0) return ''
  if (text.length <= length) return text
  return `${text.slice(0, Math.max(0, length - 1)).trimEnd()}…`
}

export function classTypeColor(type: string): string {
  switch (type) {
    case 'group':
      return 'bg-emerald-100 text-emerald-700 border-emerald-200'
    case '1on1':
      return 'bg-amber-100 text-amber-700 border-amber-200'
    case 'ytt':
      return 'bg-indigo-100 text-indigo-700 border-indigo-200'
    default:
      return 'bg-slate-100 text-slate-700 border-slate-200'
  }
}

export function classTypeBadgeVariant(type: string): BadgeVariant {
  switch (type) {
    case 'group':
      return 'success'
    case '1on1':
      return 'warning'
    case 'ytt':
      return 'info'
    default:
      return 'secondary'
  }
}

export function lessonTypeIcon(type: string): string {
  switch (type) {
    case 'video':
      return '🎬'
    case 'article':
      return '📘'
    case 'quiz':
      return '📝'
    case 'assignment':
      return '📤'
    case 'reflection':
      return '🧘'
    default:
      return '📄'
  }
}

export function statusColor(status: string): string {
  switch (status) {
    case 'completed':
    case 'confirmed':
    case 'approved':
    case 'published':
    case 'active':
      return 'text-emerald-700 bg-emerald-100'
    case 'pending':
    case 'in_progress':
    case 'scheduled':
    case 'waitlist':
    case 'submitted':
      return 'text-amber-700 bg-amber-100'
    case 'cancelled':
    case 'failed':
    case 'rejected':
    case 'withdrawn':
      return 'text-rose-700 bg-rose-100'
    default:
      return 'text-slate-700 bg-slate-100'
  }
}

export function generateCertNumber(cohortId: string, sequence: number): string {
  const nowYear = new Date().getFullYear().toString()
  const yearFromCohort = cohortId.match(/(20\d{2})/)?.[1] ?? nowYear
  const serial = Math.max(1, Math.floor(sequence)).toString().padStart(3, '0')
  return `YTT-${yearFromCohort}-${serial}`
}

export function calculateProgress(completed: number, total: number): number {
  if (total <= 0) return 0
  return Math.min(100, Math.max(0, Math.round((completed / total) * 100)))
}

export function hoursToProgress(earned: number, required: number): number {
  if (required <= 0) return 0
  return Math.min(100, Math.max(0, Number(((earned / required) * 100).toFixed(1))))
}

export function isOverdue(date: string | Date): boolean {
  return isBefore(toDate(date), new Date())
}

export function isDueSoon(date: string | Date, days = 2): boolean {
  const target = toDate(date)
  const now = new Date()
  const start = subDays(now, 0)
  const end = new Date(now.getTime() + days * 24 * 60 * 60 * 1000)
  return isAfter(target, start) && isBefore(target, end)
}

export function getStreakMessage(days: number): string {
  if (days >= 30) return 'Chuỗi 30 ngày thật xuất sắc. Giữ nhịp này để bứt phá hơn nữa.'
  if (days >= 14) return 'Bạn đang rất ổn định. Chỉ thêm vài ngày nữa là chạm mốc lớn.'
  if (days >= 7) return 'Một tuần liên tiếp rất đáng tự hào. Tiếp tục duy trì nhé.'
  if (days >= 3) return 'Khởi đầu tốt. Giữ nhịp thêm vài buổi để tạo thói quen vững chắc.'
  if (days > 0) return 'Bạn đã bắt đầu. Mỗi ngày một chút sẽ tạo thay đổi lớn.'
  return 'Bắt đầu hôm nay để mở chuỗi đầu tiên của bạn.'
}

export function creditLabel(amount: number): string {
  const normalized = Math.abs(Math.trunc(amount))
  return `${normalized} credit`
}

export function getWeekRange(date: Date = new Date()) {
  const start = startOfWeek(date, { weekStartsOn: 1 })
  const end = endOfWeek(date, { weekStartsOn: 1 })
  return { start, end }
}

/* ---------------------------------------------------------------------------
 * Booking & scheduling helpers
 * ------------------------------------------------------------------------- */

export function getAvailableSlots(maxSlots: number, bookings: number): number {
  return Math.max(0, maxSlots - bookings)
}

export function canCancelBooking(startsAt: string | Date, windowHours = 2): boolean {
  const sessionStart = toDate(startsAt)
  const now = new Date()
  const cutoff = new Date(sessionStart.getTime() - windowHours * 60 * 60 * 1000)
  return isBefore(now, cutoff)
}

export function isZoomAvailable(startsAt: string | Date, minutesBefore = 30): boolean {
  const sessionStart = toDate(startsAt)
  const now = new Date()
  const openTime = new Date(sessionStart.getTime() - minutesBefore * 60 * 1000)
  return isAfter(now, openTime) && isBefore(now, sessionStart)
}

/* ---------------------------------------------------------------------------
 * Streak calculation
 * ------------------------------------------------------------------------- */

export function calcStreak(progressDates: Date[]): number {
  if (progressDates.length === 0) return 0

  const uniqueDays = [
    ...new Set(progressDates.map((d) => startOfDay(d).getTime())),
  ].sort((a, b) => b - a)

  const today = startOfDay(new Date()).getTime()
  const yesterday = startOfDay(subDays(new Date(), 1)).getTime()

  // Streak must start from today or yesterday
  if (uniqueDays[0] !== today && uniqueDays[0] !== yesterday) return 0

  let streak = 1
  for (let i = 1; i < uniqueDays.length; i++) {
    const diff = uniqueDays[i - 1] - uniqueDays[i]
    // Exactly one day apart (86 400 000 ms)
    if (diff === 86_400_000) {
      streak++
    } else {
      break
    }
  }

  return streak
}

/* ---------------------------------------------------------------------------
 * YTT hours & progress helpers
 * ------------------------------------------------------------------------- */

export function calcTotalHours(log: YttHoursLogRow[]): number {
  return log
    .filter((entry) => entry.status === 'approved')
    .reduce((sum, entry) => sum + entry.hours, 0)
}

export function calcHoursByCategory(
  log: YttHoursLogRow[],
  required: Record<YttHoursCategory, number>,
): HoursByCategory {
  const approved = log.filter((entry) => entry.status === 'approved')

  const result = {} as HoursByCategory
  for (const category of Object.keys(required) as YttHoursCategory[]) {
    const earned = approved
      .filter((entry) => entry.category === category)
      .reduce((sum, entry) => sum + entry.hours, 0)
    const req = required[category]
    result[category] = {
      earned,
      required: req,
      percent: req > 0 ? Math.min(100, Math.round((earned / req) * 100)) : 0,
    }
  }

  return result
}

export function calcYTTProgress(
  earned: HoursByCategory,
  required: Record<YttHoursCategory, number>,
): number {
  const categories = Object.keys(required) as YttHoursCategory[]
  if (categories.length === 0) return 0

  const totalEarned = categories.reduce((sum, cat) => sum + earned[cat].earned, 0)
  const totalRequired = categories.reduce((sum, cat) => sum + required[cat], 0)

  if (totalRequired <= 0) return 0
  return Math.min(100, Math.round((totalEarned / totalRequired) * 100))
}

export function isYTTEligible(
  hours: HoursByCategory,
  required: Record<YttHoursCategory, number>,
  minScore: number,
  avgScore: number,
): boolean {
  const categories = Object.keys(required) as YttHoursCategory[]
  const allCategoriesMet = categories.every(
    (cat) => hours[cat].earned >= required[cat],
  )
  return allCategoriesMet && avgScore >= minScore
}
