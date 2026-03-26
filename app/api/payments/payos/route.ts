import { NextResponse, type NextRequest } from 'next/server'
import { z } from 'zod'

import { createClient } from '@/lib/supabase-server'
import { createPayOSOrder, generateOrderCode } from '@/lib/payos'
import { CREDIT_PACKS, PAYOS_CONFIG } from '@/lib/constants'
import type { TransactionsRow, YttEnrollmentsRow } from '@/types/database'

const payosCreditSchema = z.object({
  pack_id: z.enum(['pack-1', 'pack-5', 'pack-10'], {
    message: 'Gói tín dụng không hợp lệ',
  }),
})

const payosYttSchema = z.object({
  ytt_enrollment_id: z.string().uuid({ message: 'Enrollment ID không hợp lệ' }),
  type: z.enum(['ytt_deposit', 'ytt_installment'], {
    message: 'Loại thanh toán không hợp lệ',
  }),
})

type EnrollmentWithCohort = YttEnrollmentsRow & {
  cohort: {
    name: string
    deposit_amount: number | null
    installment_plan: { installments: { amount: number; label: string }[] } | null
  }
}

// ---------------------------------------------------------------------------
// POST /api/payments/payos — create PayOS payment order
// ---------------------------------------------------------------------------

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Vui lòng đăng nhập' },
        { status: 401 },
      )
    }

    const body = await request.json()

    // Determine payment type: credit pack or YTT payment
    const creditParsed = payosCreditSchema.safeParse(body)
    const yttParsed = payosYttSchema.safeParse(body)

    let amount: number
    let description: string
    let transactionType: 'credit_purchase' | 'ytt_deposit' | 'ytt_installment'
    let metadata: Record<string, unknown>

    if (creditParsed.success) {
      // Credit pack purchase
      const pack = CREDIT_PACKS.find((p) => p.id === creditParsed.data.pack_id)
      if (!pack) {
        return NextResponse.json(
          { success: false, error: 'Gói tín dụng không tồn tại' },
          { status: 404 },
        )
      }

      amount = pack.priceVnd
      description = pack.label
      transactionType = 'credit_purchase'
      metadata = {
        pack_id: pack.id,
        pack_label: pack.label,
        sessions: pack.sessions,
      }
    } else if (yttParsed.success) {
      // YTT payment
      const { ytt_enrollment_id, type } = yttParsed.data

      // Fetch enrollment with cohort to determine amount
      const { data: enrollmentData, error: enrollErr } = await supabase
        .from('ytt_enrollments')
        .select('*, cohort:ytt_cohorts!inner(*)')
        .eq('id', ytt_enrollment_id)
        .single()

      const enrollment = enrollmentData as unknown as EnrollmentWithCohort | null

      if (enrollErr || !enrollment) {
        return NextResponse.json(
          { success: false, error: 'Không tìm thấy đăng ký YTT' },
          { status: 404 },
        )
      }

      // Ensure student owns this enrollment
      if (enrollment.student_id !== user.id) {
        return NextResponse.json(
          { success: false, error: 'Bạn không có quyền thanh toán đăng ký này' },
          { status: 403 },
        )
      }

      const cohort = enrollment.cohort

      if (type === 'ytt_deposit') {
        amount = cohort.deposit_amount ?? 0
        if (amount <= 0) {
          return NextResponse.json(
            { success: false, error: 'Khóa học không yêu cầu cọc' },
            { status: 400 },
          )
        }
        description = `Cọc YTT ${cohort.name}`
        transactionType = 'ytt_deposit'
      } else {
        // ytt_installment: determine next installment amount from plan
        const plan = cohort.installment_plan
        const nextIndex = enrollment.installment_paid ?? 0
        const installment = plan?.installments?.[nextIndex]

        if (!installment) {
          return NextResponse.json(
            { success: false, error: 'Không tìm thấy đợt thanh toán tiếp theo' },
            { status: 400 },
          )
        }

        amount = installment.amount
        description = `YTT ${cohort.name} - ${installment.label}`
        transactionType = 'ytt_installment'
      }

      metadata = {
        ytt_enrollment_id,
        type,
        cohort_name: cohort.name,
      }
    } else {
      return NextResponse.json(
        { success: false, error: 'Dữ liệu thanh toán không hợp lệ' },
        { status: 400 },
      )
    }

    // Generate order code and create PayOS order
    const orderCode = generateOrderCode()
    const expiredAt = Math.floor(
      (Date.now() + PAYOS_CONFIG.expireAfterMinutes * 60 * 1000) / 1000,
    )

    const payosResponse = await createPayOSOrder({
      orderCode,
      amount,
      description: description.slice(0, 25), // PayOS description max 25 chars
      returnUrl: PAYOS_CONFIG.returnUrl,
      cancelUrl: PAYOS_CONFIG.cancelUrl,
      expiredAt,
    })

    // Store pending transaction in DB
    const { data: txData, error: txErr } = await supabase
      .from('transactions')
      .insert({
        user_id: user.id,
        type: transactionType,
        amount,
        currency: 'vnd',
        payment_method: 'payos',
        payos_order_id: orderCode.toString(),
        status: 'pending',
        metadata,
      } as never)
      .select()
      .single()

    const transaction = txData as unknown as TransactionsRow | null

    if (txErr || !transaction) {
      console.error('[payments/payos] Insert transaction:', txErr?.message)
      return NextResponse.json(
        { success: false, error: 'Không thể tạo giao dịch' },
        { status: 500 },
      )
    }

    return NextResponse.json({
      success: true,
      data: {
        checkoutUrl: payosResponse.data.checkoutUrl,
        qrCode: payosResponse.data.qrCode,
        orderCode: payosResponse.data.orderCode,
        transaction_id: transaction.id,
      },
    })
  } catch (err) {
    console.error('[payments/payos] Unexpected:', err)
    return NextResponse.json(
      { success: false, error: 'Lỗi hệ thống' },
      { status: 500 },
    )
  }
}
