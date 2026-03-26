'use client'

import { useState } from 'react'
import { Trash2, AlertTriangle, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { deleteAccountAction } from '@/app/actions/auth'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'

export default function DeleteAccountSection() {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
      const result = await deleteAccountAction()
      if (result.success) {
        toast.success('Tài khoản của bạn đã được xóa. Hẹn gặp lại!')
        // redirect is handled in the server action or we can do it here
        window.location.href = '/'
      } else {
        toast.error(result.error || 'Không thể xóa tài khoản')
      }
    } catch (err) {
      toast.error('Đã có lỗi xảy ra khi xóa tài khoản')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="bg-error/5 rounded-2xl p-6 border border-error/20 mt-12">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-error/10 flex items-center justify-center text-error">
          <AlertTriangle size={20} />
        </div>
        <h3 className="text-xl font-headline font-bold text-error">Khu vực nguy hiểm</h3>
      </div>
      
      <p className="text-sm text-on-surface-variant mb-6 max-w-2xl">
        Xóa tài khoản sẽ gỡ bỏ tất cả thông tin cá nhân, lịch sử tập luyện và các khóa học đã đăng ký. 
        Tài khoản sẽ được vô hiệu hóa ngay và giữ dữ liệu trong tối đa <strong className="text-error">30 ngày</strong> trước khi xóa vĩnh viễn.
      </p>

      <AlertDialog>
        <AlertDialogTrigger asChild>
          <button className="flex items-center gap-2 px-6 py-2 bg-error text-on-error rounded-full text-sm font-bold shadow-lg shadow-error/20 hover:bg-error/90 transition-all">
            <Trash2 size={16} />
            XÓA TÀI KHOẢN VĨNH VIỄN
          </button>
        </AlertDialogTrigger>
        <AlertDialogContent className="rounded-2xl border-none shadow-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-headline font-bold text-error">Xác nhận xóa tài khoản?</AlertDialogTitle>
            <AlertDialogDescription className="text-on-surface-variant">
              Bạn có chắc chắn muốn xóa tài khoản? Tài khoản sẽ bị vô hiệu hóa ngay. Dữ liệu được lưu tối đa 30 ngày trước khi xóa vĩnh viễn.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-full px-6 border-outline-variant">Hủy</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-error text-on-error hover:bg-error/90 rounded-full px-6 font-bold"
            >
              {isDeleting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Đang xóa...
                </>
              ) : (
                'Tôi chắc chắn, hãy xóa tài khoản'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
