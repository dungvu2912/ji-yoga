'use client'

import { useMemo, useState } from 'react'
import { Heart, Target, Save, CheckCircle2 } from 'lucide-react'
import { toast } from 'sonner'
import { updateHealthAndGoalsAction } from '@/app/actions/profile'

interface HealthGoalsFormProps {
  initialData: {
    health_status: string | null
    yoga_goals: string | null
    goals?: string[] | null
    experience_level?: string | null
    health_notes?: string | null
  }
}

const GOAL_OPTIONS = [
  { key: 'recovery', label: 'Phục hồi' },
  { key: 'stress_relief', label: 'Giảm stress' },
  { key: 'balance', label: 'Cân bằng' },
  { key: 'flexibility', label: 'Linh hoạt' },
  { key: 'other', label: 'Khác' },
]

export default function HealthGoalsForm({ initialData }: HealthGoalsFormProps) {
  const [healthNotes, setHealthNotes] = useState(initialData.health_notes || initialData.health_status || '')
  const [yogaGoalsText, setYogaGoalsText] = useState(initialData.yoga_goals || '')
  const [experienceLevel, setExperienceLevel] = useState<
    'new' | '1-2_years' | '3+_years'
  >((initialData.experience_level as 'new' | '1-2_years' | '3+_years') || 'new')
  const [goals, setGoals] = useState<string[]>(initialData.goals || [])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const initialGoalsHash = useMemo(() => JSON.stringify([...(initialData.goals || [])].sort()), [initialData.goals])
  const currentGoalsHash = useMemo(() => JSON.stringify([...goals].sort()), [goals])

  const isDirty =
    healthNotes !== (initialData.health_notes || initialData.health_status || '') ||
    yogaGoalsText !== (initialData.yoga_goals || '') ||
    currentGoalsHash !== initialGoalsHash ||
    experienceLevel !== ((initialData.experience_level as 'new' | '1-2_years' | '3+_years') || 'new')

  const toggleGoal = (goal: string) => {
    setGoals((prev) => (prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setIsSuccess(false)
    try {
      const result = await updateHealthAndGoalsAction({
        healthNotes,
        yogaGoalsText,
        goals,
        experienceLevel,
      })

      if (result.success) {
        toast.success('Cập nhật sức khỏe & mục tiêu thành công')
        setIsSuccess(true)
        setTimeout(() => setIsSuccess(false), 3000)
      } else {
        toast.error(result.error)
      }
    } catch {
      toast.error('Đã có lỗi xảy ra')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-secondary/10 shadow-sm">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
          <Heart size={20} />
        </div>
        <h2 className="text-xl font-headline font-bold text-primary">Thông tin cho cô giáo</h2>
      </div>

      <p className="text-sm text-on-surface-variant">Đây là thông tin tham khảo để thiết kế giáo án phù hợp, không phải hồ sơ y tế.</p>

      <div className="space-y-3">
        <label className="text-xs font-label font-bold text-on-surface-variant tracking-wider uppercase ml-1 flex items-center gap-2">
          <Target size={14} className="text-secondary" />
          Mục tiêu tập luyện
        </label>
        <div className="flex flex-wrap gap-2">
          {GOAL_OPTIONS.map((goal) => {
            const selected = goals.includes(goal.key)
            return (
              <button
                key={goal.key}
                type="button"
                onClick={() => toggleGoal(goal.key)}
                className={`rounded-full px-4 py-2 text-sm transition-colors ${
                  selected
                    ? 'bg-secondary text-on-secondary'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                {goal.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-label font-bold text-on-surface-variant tracking-wider uppercase ml-1">
          Kinh nghiệm yoga
        </label>
        <select
          value={experienceLevel}
          onChange={(e) => setExperienceLevel(e.target.value as 'new' | '1-2_years' | '3+_years')}
          className="w-full px-4 py-3 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-secondary/20 transition-all outline-none"
        >
          <option value="new">Mới bắt đầu</option>
          <option value="1-2_years">1-2 năm</option>
          <option value="3+_years">3+ năm</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-label font-bold text-on-surface-variant tracking-wider uppercase ml-1 flex items-center gap-2">
          <Heart size={14} className="text-secondary" />
          Ghi chú sức khỏe
        </label>
        <textarea
          value={healthNotes}
          onChange={(e) => setHealthNotes(e.target.value)}
          className="w-full px-5 py-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-secondary/20 transition-all outline-none min-h-[120px] resize-none"
          placeholder="Mô tả tình trạng sức khỏe/chấn thương (nếu có)..."
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-label font-bold text-on-surface-variant tracking-wider uppercase ml-1">Mục tiêu chi tiết</label>
        <textarea
          value={yogaGoalsText}
          onChange={(e) => setYogaGoalsText(e.target.value)}
          className="w-full px-5 py-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-secondary/20 transition-all outline-none min-h-[100px] resize-none"
          placeholder="Mô tả thêm mục tiêu nếu cần..."
        />
      </div>

      <div className="flex justify-end pt-4">
        <button
          type="submit"
          disabled={isSubmitting || !isDirty}
          className="flex items-center gap-2 px-8 py-3 bg-secondary text-on-secondary rounded-full font-bold shadow-lg shadow-secondary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:grayscale disabled:hover:scale-100"
        >
          {isSuccess ? <CheckCircle2 size={18} /> : <Save size={18} />}
          {isSubmitting ? 'ĐANG LƯU...' : isSuccess ? 'ĐÃ LƯU' : 'LƯU THAY ĐỔI'}
        </button>
      </div>
    </form>
  )
}
