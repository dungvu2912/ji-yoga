'use client'

import { useState } from 'react'
import { Shield, Check, Loader2 } from 'lucide-react'
import { assignRoleAction } from '@/app/actions/teacher'
import { UserRole } from '@/types/database'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu'

export default function RoleAssigner({ 
  userId, 
  currentRole 
}: { 
  userId: string
  currentRole: UserRole 
}) {
  const [isPending, setIsPending] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleRoleChange = async (newRole: UserRole) => {
    if (newRole === currentRole) return
    
    setIsPending(true)
    const result = await assignRoleAction(userId, newRole)
    setIsPending(false)
    
    if (result.success) {
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } else {
      alert(result.error)
    }
  }

  const roleLabels: Record<string, string> = {
    teacher: 'Giảng viên',
    ytt_student: 'Học viên YTT',
    regular_student: 'Học viên thường',
    guest: 'Khách',
    student: 'Học viên thường (legacy)',
    admin: 'Admin (legacy)',
  }

  return (
    <div className="flex items-center gap-3">
      {success && (
        <span className="text-xs text-green-600 font-medium flex items-center gap-1 animate-in fade-in slide-in-from-right-2">
          <Check size={14} /> Đã cập nhật
        </span>
      )}
      
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button 
            disabled={isPending}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm disabled:opacity-50"
          >
            {isPending ? <Loader2 size={16} className="animate-spin" /> : <Shield size={16} />}
            <span>Thay đổi vai trò</span>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48 p-2 rounded-2xl border border-primary/10 shadow-xl bg-white/95 backdrop-blur-md">
          {Object.entries(roleLabels).map(([role, label]) => (
            <DropdownMenuItem 
              key={role}
              onClick={() => handleRoleChange(role as UserRole)}
              className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors ${
                currentRole === role ? 'bg-primary/5 text-primary font-bold' : 'hover:bg-surface-container'
              }`}
            >
              {label}
              {currentRole === role && <Check size={14} />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
