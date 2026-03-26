import { createClient } from '@/lib/supabase-server'
import { notFound } from 'next/navigation'
import { User, Mail, Phone, Calendar, Heart, Target, StickyNote, Shield, GraduationCap, ArrowLeft } from 'lucide-react'
import { Link } from '@/i18n/routing'
import RoleAssigner from './RoleAssigner'
import PrivateNotesEditor from './PrivateNotesEditor'
import { ProfilesRow } from '@/types/database'

export default async function StudentDetailPage({
  params,
}: {
  params: Promise<{ id: string; locale: string }>
}) {
  const { id, locale } = await params
  const supabase = await createClient()

  const { data: student, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !student) {
    return notFound()
  }

  const profile = student as ProfilesRow

  const { data: recentBookings } = await (supabase as any)
    .from('bookings')
    .select('id, status, created_at, session:sessions(starts_at, class:classes(title))')
    .eq('student_id', id)
    .order('created_at', { ascending: false })
    .limit(8)

  const { data: progressSummary } = await (supabase as any)
    .from('lesson_progress')
    .select('status')
    .eq('student_id', id)

  const { data: yttHours } = await (supabase as any)
    .from('ytt_hours_log')
    .select('hours')
    .eq('student_id', id)
    .eq('status', 'approved')

  const completedLessons = ((progressSummary ?? []) as any[]).filter((item) => item.status === 'completed').length
  const totalLessons = (progressSummary ?? []).length
  const approvedHours = ((yttHours ?? []) as any[]).reduce((sum, row) => sum + Number(row.hours ?? 0), 0)

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-8 pb-20">
      <Link 
        href="/teacher/students" 
        className="inline-flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors mb-4 group"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-medium">Quay lại danh sách</span>
      </Link>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-primary/10">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-3xl bg-primary/10 flex items-center justify-center text-primary font-bold text-3xl md:text-4xl shadow-inner uppercase">
            {profile.full_name?.charAt(0) || <User size={40} />}
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">{profile.full_name}</h1>
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 bg-surface-container-high rounded-full text-[10px] font-label font-bold tracking-widest uppercase text-on-surface-variant">
                ID: {profile.id.substring(0, 8)}...
              </span>
              <span className={`px-3 py-1 rounded-full text-[10px] font-label font-bold tracking-widest uppercase ${
                profile.role === 'teacher' ? 'bg-secondary/10 text-secondary' :
                profile.role === 'ytt_student' ? 'bg-primary/10 text-primary' :
                'bg-surface-container-high text-on-surface-variant'
              }`}>
                {profile.role === 'teacher' ? 'Giảng viên' :
                 profile.role === 'ytt_student' ? 'Học viên YTT' :
                 'Học viên'}
              </span>
            </div>
          </div>
        </div>
        
        <RoleAssigner userId={profile.id} currentRole={profile.role as any} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Section: Contact & Basic Info */}
          <div className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-primary/5 shadow-sm space-y-6">
            <h2 className="text-xl font-headline font-bold text-primary flex items-center gap-2">
              <User size={20} className="text-secondary" />
              Thông tin liên hệ
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-container-low border border-outline-variant/20">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary/60 border border-outline-variant/10">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-label font-bold text-on-surface-variant tracking-widest uppercase">Email</p>
                  <p className="font-medium text-sm">{profile.email || 'N/A'}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-container-low border border-outline-variant/20">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary/60 border border-outline-variant/10">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-label font-bold text-on-surface-variant tracking-widest uppercase">Số điện thoại</p>
                  <p className="font-medium text-sm">{profile.phone || 'N/A'}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-container-low border border-outline-variant/20">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary/60 border border-outline-variant/10">
                  <Calendar size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-label font-bold text-on-surface-variant tracking-widest uppercase">Ngày tham gia</p>
                  <p className="font-medium text-sm">{profile.created_at ? new Date(profile.created_at).toLocaleDateString('vi-VN') : 'N/A'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Health & Goals */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-secondary/10 shadow-sm space-y-4">
              <h2 className="text-lg font-headline font-bold text-primary flex items-center gap-2">
                <Heart size={18} className="text-secondary" />
                Sức khỏe
              </h2>
              <div className="p-4 bg-surface-container-low rounded-xl min-h-[120px] text-sm text-on-surface-variant font-light leading-relaxed">
                {profile.health_status || 'Chưa có thông tin.'}
              </div>
            </div>
            <div className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-primary/10 shadow-sm space-y-4">
              <h2 className="text-lg font-headline font-bold text-primary flex items-center gap-2">
                <Target size={18} className="text-primary/60" />
                Mục tiêu
              </h2>
              <div className="p-4 bg-surface-container-low rounded-xl min-h-[120px] text-sm text-on-surface-variant font-light leading-relaxed">
                {profile.yoga_goals || 'Chưa có thông tin.'}
              </div>
            </div>
          </div>

          <div className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-primary/10 shadow-sm space-y-4">
            <h2 className="text-lg font-headline font-bold text-primary">Tiến độ học tập</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl bg-surface-container-low p-4">
                <p className="text-xs uppercase tracking-widest text-on-surface-variant font-label">Bài học hoàn thành</p>
                <p className="text-2xl font-headline font-bold text-primary mt-1">
                  {completedLessons}/{totalLessons}
                </p>
              </div>
              <div className="rounded-xl bg-surface-container-low p-4">
                <p className="text-xs uppercase tracking-widest text-on-surface-variant font-label">Giờ YTT đã duyệt</p>
                <p className="text-2xl font-headline font-bold text-primary mt-1">{approvedHours}</p>
              </div>
              <div className="rounded-xl bg-surface-container-low p-4">
                <p className="text-xs uppercase tracking-widest text-on-surface-variant font-label">Vai trò</p>
                <p className="text-2xl font-headline font-bold text-primary mt-1">{profile.role}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-primary/10 shadow-sm space-y-4">
            <h2 className="text-lg font-headline font-bold text-primary">Lịch sử booking gần đây</h2>
            {((recentBookings ?? []) as any[]).length === 0 ? (
              <p className="text-sm text-on-surface-variant">Chưa có booking nào.</p>
            ) : (
              <div className="space-y-3">
                {((recentBookings ?? []) as any[]).map((booking) => (
                  <div key={booking.id} className="rounded-xl border border-outline-variant/30 bg-white p-4 text-sm">
                    <p className="font-medium text-primary">
                      {(booking.session?.class as any)?.title ?? 'Lớp học'}
                    </p>
                    <p className="text-on-surface-variant">
                      Buổi học: {booking.session?.starts_at ? new Date(booking.session.starts_at).toLocaleString('vi-VN') : 'N/A'}
                    </p>
                    <p className="text-on-surface-variant">Trạng thái: {booking.status}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-8">
          {/* Section: Private Notes */}
          <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 space-y-4">
            <h2 className="text-lg font-headline font-bold text-primary flex items-center gap-2">
              <StickyNote size={18} className="text-secondary" />
              Ghi chú riêng tư
            </h2>
              <p className="text-xs text-on-surface-variant italic">Chỉ giảng viên có thể thấy ghi chú này.</p>
              <PrivateNotesEditor 
              userId={profile.id} 
              initialNotes={profile.private_notes || ''} 
            />
          </div>

          {/* Section: Account Management */}
          <div className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-primary/10 shadow-sm space-y-4">
            <h2 className="text-lg font-headline font-bold text-primary flex items-center gap-2">
              <Shield size={18} className="text-primary/60" />
              Quản lý tài khoản
            </h2>
            <RoleAssigner 
              userId={profile.id} 
              currentRole={profile.role} 
            />
          </div>

          {/* Section: Quick Actions */}
          <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10 space-y-4">
            <h2 className="text-sm font-label font-bold text-primary uppercase tracking-widest">Hành động nhanh</h2>
            <div className="grid grid-cols-1 gap-3">
              <Link 
                href={`mailto:${profile.email}`}
                className="w-full py-3 bg-white border border-outline-variant rounded-xl text-sm font-medium hover:bg-surface-container transition-colors flex items-center justify-center gap-2"
              >
                <Mail size={16} />
                Gửi email
              </Link>
              <button className="w-full py-3 bg-white border border-outline-variant rounded-xl text-sm font-medium hover:bg-surface-container transition-colors flex items-center justify-center gap-2">
                <Calendar size={16} />
                Lịch sử đặt chỗ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
