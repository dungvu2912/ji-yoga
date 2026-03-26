import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase-server'
import { Link } from '@/i18n/routing'
import ProfileForm from './profile-form'
import HealthGoalsForm from './health-goals-form'
import DeleteAccountSection from './delete-account-section'
import ChangePasswordForm from './change-password-form'
import LoginHistorySection from './login-history-section'

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const { data: loginEvents } = await (supabase as any)
    .from('login_events')
    .select('id, created_at, ip_address, user_agent')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(5)

  if (!profile) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <h1 className="text-2xl font-headline text-error">Lỗi: Không tìm thấy hồ sơ người dùng.</h1>
      </div>
    )
  }

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-12 pb-20">
      <div className="space-y-2">
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Hồ sơ cá nhân</h1>
        <p className="text-on-surface-variant font-light text-lg">Quản lý thông tin và mục tiêu tập luyện của bạn</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <ProfileForm initialData={profile} />
        <HealthGoalsForm initialData={profile} />
      </div>

      <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/30">
        <h3 className="text-sm font-label font-bold text-primary uppercase tracking-widest mb-4">Bảo mật tài khoản</h3>
        <p className="text-sm text-on-surface-variant mb-4">Bạn có thể thay đổi mật khẩu hoặc quản lý lịch sử đăng nhập tại đây.</p>
        <ChangePasswordForm />
        <div className="mt-6 border-t border-outline-variant/30 pt-6">
          <h4 className="text-sm font-label font-bold uppercase tracking-wider text-primary mb-3">5 lần đăng nhập gần nhất</h4>
          <LoginHistorySection events={((loginEvents ?? []) as any[])} />
        </div>
        <div className="mt-4">
          <Link href="/forgot-password" className="text-sm font-medium text-secondary hover:underline">
            Hoặc gửi link đặt lại mật khẩu qua email
          </Link>
        </div>
      </div>

      <DeleteAccountSection />
    </div>
  )
}
