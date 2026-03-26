import { NextResponse, type NextRequest } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import { getStripe } from '@/lib/stripe'
import { creditPurchaseSchema } from '@/lib/validations'
import { CREDIT_PACKS } from '@/lib/constants'
import type { TransactionsRow } from '@/types/database'

// ---------------------------------------------------------------------------
// POST /api/payments/stripe — create Stripe PaymentIntent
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

    // Validate body
    const body = await request.json()
    const parsed = creditPurchaseSchema.safeParse(body)

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]
      return NextResponse.json(
        {
          success: false,
          error: firstIssue?.message ?? 'Dữ liệu không hợp lệ',
        },
        { status: 400 },
      )
    }

    const { pack_id } = parsed.data

    // Find pack
    const pack = CREDIT_PACKS.find((p) => p.id === pack_id)
    if (!pack) {
      return NextResponse.json(
        { success: false, error: 'Gói tín dụng không tồn tại' },
        { status: 404 },
      )
    }

    // Create Stripe PaymentIntent (VND is zero-decimal currency)
    const stripe = getStripe()
    const paymentIntent = await stripe.paymentIntents.create({
      amount: pack.priceVnd,
      currency: 'vnd',
      metadata: {
        user_id: user.id,
        pack_id: pack.id,
        sessions: pack.sessions.toString(),
      },
    })

    // Store pending transaction in DB
    const { data: txData, error: txErr } = await supabase
      .from('transactions')
      .insert({
        user_id: user.id,
        type: 'credit_purchase',
        amount: pack.priceVnd,
        currency: 'vnd',
        payment_method: 'stripe',
        stripe_payment_intent_id: paymentIntent.id,
        status: 'pending',
        metadata: {
          pack_id: pack.id,
          pack_label: pack.label,
          sessions: pack.sessions,
        },
      } as never)
      .select()
      .single()

    const transaction = txData as unknown as TransactionsRow | null

    if (txErr || !transaction) {
      console.error('[payments/stripe] Insert transaction:', txErr?.message)
      return NextResponse.json(
        { success: false, error: 'Không thể tạo giao dịch' },
        { status: 500 },
      )
    }

    return NextResponse.json({
      success: true,
      data: {
        client_secret: paymentIntent.client_secret,
        transaction_id: transaction.id,
      },
    })
  } catch (err) {
    console.error('[payments/stripe] Unexpected:', err)
    return NextResponse.json(
      { success: false, error: 'Lỗi hệ thống' },
      { status: 500 },
    )
  }
}
