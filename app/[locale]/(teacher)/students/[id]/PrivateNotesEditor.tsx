'use client'

import { useState } from 'react'
import { StickyNote, Save, Loader2, Check } from 'lucide-react'
import { updatePrivateNotesAction } from '@/app/actions/teacher'

export default function PrivateNotesEditor({ 
  userId, 
  initialNotes 
}: { 
  userId: string
  initialNotes: string 
}) {
  const [notes, setNotes] = useState(initialNotes)
  const [isPending, setIsPending] = useState(false)
  const [isDirty, setIsDirty] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSave = async () => {
    setIsPending(true)
    const result = await updatePrivateNotesAction(userId, notes)
    setIsPending(false)
    
    if (result.success) {
      setIsDirty(false)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } else {
      alert(result.error)
    }
  }

  return (
    <div className="space-y-4">
      <textarea
        value={notes}
        onChange={(e) => {
          setNotes(e.target.value)
          setIsDirty(true)
        }}
        placeholder="Nhập ghi chú cá nhân về học viên này..."
        className="w-full h-40 p-4 bg-white border border-outline-variant/50 rounded-xl text-sm outline-none focus:ring-2 focus:ring-secondary/20 transition-all resize-none text-on-surface"
      />
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {success && (
            <span className="text-xs text-green-600 font-medium flex items-center gap-1 animate-in fade-in">
              <Check size={14} /> Đã lưu ghi chú
            </span>
          )}
        </div>
        
        <button
          onClick={handleSave}
          disabled={!isDirty || isPending}
          className="flex items-center gap-2 px-6 py-2 bg-secondary text-primary font-bold rounded-xl text-sm transition-all shadow-sm hover:shadow-md active:scale-95 disabled:opacity-50 disabled:active:scale-100"
        >
          {isPending ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Save size={16} />
          )}
          <span>{isPending ? 'Đang lưu...' : 'Lưu ghi chú'}</span>
        </button>
      </div>
    </div>
  )
}
