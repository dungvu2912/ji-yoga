import { NextResponse, type NextRequest } from 'next/server'

import { createAdminClient } from '@/lib/supabase-admin'
import { getStripe, getStripeWebhookSecret } from '@/lib/stripe'
import { verifyPayOSWebhook, getPayOSChecksumKey } from '@/lib/payos'
import { notifyCreditAdded } from '@/lib/notifications'
import { CREDIT_PACKS } from '@/lib/constants'

// ---------------------------------------------------------------------------
// POST /api/payments/webhook — handle Stripe + PayOS webhooks
// ---------------------------------------------------------------------------

export async function POST(request: NextRequest) {
  const stripeSignature = request.headers.get('stripe-signature')

  if (stripeSignature) {
    return handleStripeWebhook(request, stripeSignature)
  }

  return handlePayOSWebhook(request)
}

// ---------------------------------------------------------------------------
// Stripe webhook handler
// ---------------------------------------------------------------------------

async function handleStripeWebhook(
  request: NextRequest,
  signature: string,
) {
  try {
    const stripe = getStripe()
    const webhookSecret = getStripeWebhookSecret()
    const rawBody = await request.text()

    let event: any
    try {
      event = stripe.webhooks.constructEvent(
        rawBody,
        signature,
        webhookSecret,
      )
    } catch (err) {
      console.error('[webhook/stripe] Signature verification failed:', err)
      return NextResponse.json(
        { success: false, error: 'Invalid signature' },
        { status: 400 },
      )
    }

    const admin = createAdminClient()

    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object as {
        id: string
        metadata: { user_id?: string; pack_id?: string; sessions?: string }
      }

      // Find pending transaction
      const { data: transaction, error: txErr } = await admin
        .from('transactions')
        .select('*')
        .eq('stripe_payment_intent_id', paymentIntent.id)
        .eq('status', 'pending')
        .maybeSingle()

      if (txErr || !transaction) {
        console.error('[webhook/stripe] Transaction not found for PI:', paymentIntent.id)
        return NextResponse.json({ received: true })
      }

      const tx = transaction as any

      // Mark completed
      await (admin
        .from('transactions') as any)
        .update({ status: 'completed' })
        .eq('id', tx.id)

      // Add credits if credit_purchase
      if (tx.type === 'credit_purchase') {
        const txMeta = tx.metadata as { pack_id?: string; sessions?: number } | null
        const packId = txMeta?.pack_id ?? paymentIntent.metadata.pack_id
        const pack = CREDIT_PACKS.find((p) => p.id === packId)
        const creditAmount = pack?.sessions ?? Number(paymentIntent.metadata.sessions ?? 0)

        if (creditAmount > 0) {
          await (admin.from('credits') as any).insert({
            student_id: tx.user_id,
            amount: creditAmount,
            source: 'purchase',
            reference_id: tx.id,
            note: `Mua ${pack?.label ?? `${creditAmount} credit`} qua Stripe`,
          })

          // Get new balance for notification
          const { data: creditRows } = await admin
            .from('credits')
            .select('amount')
            .eq('student_id', tx.user_id)

          const newBalance = ((creditRows ?? []) as any[]).reduce(
            (sum, row) => sum + row.amount,
            0,
          )

          await notifyCreditAdded(
            tx.user_id,
            creditAmount,
            newBalance,
          )
        }
      }

      return NextResponse.json({ received: true })
    }

    if (event.type === 'payment_intent.payment_failed') {
      const paymentIntent = event.data.object as { id: string }

      await (admin
        .from('transactions') as any)
        .update({ status: 'failed' })
        .eq('stripe_payment_intent_id', paymentIntent.id)
        .eq('status', 'pending')

      return NextResponse.json({ received: true })
    }

    // Unhandled event type
    return NextResponse.json({ received: true })
  } catch (err) {
    console.error('[webhook/stripe] Unexpected:', err)
    return NextResponse.json(
      { success: false, error: 'Webhook processing failed' },
      { status: 500 },
    )
  }
}

// ---------------------------------------------------------------------------
// PayOS webhook handler
// ---------------------------------------------------------------------------

async function handlePayOSWebhook(request: NextRequest) {
  try {
    const body = await request.json()

    // Verify webhook signature
    const checksumKey = getPayOSChecksumKey()
    const isValid = verifyPayOSWebhook(body as Record<string, unknown>, checksumKey)

    if (!isValid) {
      console.error('[webhook/payos] Invalid signature')
      return NextResponse.json(
        { success: false, error: 'Invalid signature' },
        { status: 400 },
      )
    }

    const admin = createAdminClient()

    const webhookData = body as {
      code: string
      desc: string
      success: boolean
      data: {
        orderCode: number
        amount: number
        description: string
        code?: string
        desc?: string
        [key: string]: unknown
      }
      signature: string
    }

    const orderCode = webhookData.data.orderCode.toString()

    // Check payment status (PayOS sends code "00" for success)
    if (webhookData.code !== '00' || !webhookData.success) {
      // Payment failed
      await (admin
        .from('transactions') as any)
        .update({ status: 'failed' })
        .eq('payos_order_id', orderCode)
        .eq('status', 'pending')

      return NextResponse.json({ received: true })
    }

    // Payment succeeded — find pending transaction
    const { data: transaction, error: txErr } = await admin
      .from('transactions')
      .select('*')
      .eq('payos_order_id', orderCode)
      .eq('status', 'pending')
      .maybeSingle()

    if (txErr || !transaction) {
      console.error('[webhook/payos] Transaction not found for order:', orderCode)
      return NextResponse.json({ received: true })
    }

    const tx2 = transaction as any

    // Mark completed
    await (admin
      .from('transactions') as any)
      .update({ status: 'completed' })
      .eq('id', tx2.id)

    // Handle based on transaction type
    if (tx2.type === 'credit_purchase') {
      const txMeta = tx2.metadata as { pack_id?: string; sessions?: number } | null
      const packId = txMeta?.pack_id
      const pack = CREDIT_PACKS.find((p) => p.id === packId)
      const creditAmount = pack?.sessions ?? txMeta?.sessions ?? 0

      if (creditAmount > 0) {
        await (admin.from('credits') as any).insert({
          student_id: tx2.user_id,
          amount: creditAmount,
          source: 'purchase',
          reference_id: tx2.id,
          note: `Mua ${pack?.label ?? `${creditAmount} credit`} qua PayOS`,
        })

        // Get new balance
        const { data: creditRows } = await admin
          .from('credits')
          .select('amount')
          .eq('student_id', tx2.user_id)

        const newBalance = ((creditRows ?? []) as any[]).reduce(
          (sum, row) => sum + row.amount,
          0,
        )

        await notifyCreditAdded(
          tx2.user_id,
          creditAmount,
          newBalance,
        )
      }
    } else if (
      tx2.type === 'ytt_deposit' ||
      tx2.type === 'ytt_installment'
    ) {
      const txMeta = tx2.metadata as {
        ytt_enrollment_id?: string
        type?: string
      } | null
      const enrollmentId = txMeta?.ytt_enrollment_id

      if (enrollmentId) {
        if (tx2.type === 'ytt_deposit') {
          // Update enrollment payment status to partial
          await (admin
            .from('ytt_enrollments') as any)
            .update({ payment_status: 'partial' })
            .eq('id', enrollmentId)
        } else {
          // ytt_installment: increment installment_paid
          const { data: enrollment } = await admin
            .from('ytt_enrollments')
            .select('installment_paid, cohort:ytt_cohorts!inner(installment_plan)')
            .eq('id', enrollmentId)
            .single()

          const enrollmentAny = enrollment as any
          if (enrollmentAny) {
            const newPaidCount = (enrollmentAny.installment_paid ?? 0) + 1
            const cohort = enrollmentAny.cohort as {
              installment_plan: { installments: unknown[] } | null
            }
            const totalInstallments =
              cohort?.installment_plan?.installments?.length ?? 0

            const paymentStatus =
              newPaidCount >= totalInstallments ? 'complete' : 'partial'

            await (admin
              .from('ytt_enrollments') as any)
              .update({
                installment_paid: newPaidCount,
                payment_status: paymentStatus,
              })
              .eq('id', enrollmentId)
          }
        }
      }
    }

    return NextResponse.json({ received: true })
  } catch (err) {
    console.error('[webhook/payos] Unexpected:', err)
    return NextResponse.json(
      { success: false, error: 'Webhook processing failed' },
      { status: 500 },
    )
  }
}
