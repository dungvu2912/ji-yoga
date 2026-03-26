import { NextResponse } from 'next/server'

import { createClient } from '@/lib/supabase-server'
import type { CreditsRow } from '@/types/database'

// ---------------------------------------------------------------------------
// GET /api/credits — return credit balance + transaction history
// ---------------------------------------------------------------------------

export async function GET() {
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

    // Fetch all credit rows for current user
    const { data: creditData, error: creditErr } = await supabase
      .from('credits')
      .select('*')
      .eq('student_id', user.id)
      .order('created_at', { ascending: false })

    if (creditErr) {
      console.error('[credits/GET]', creditErr.message)
      return NextResponse.json(
        { success: false, error: 'Không thể tải thông tin credit' },
        { status: 500 },
      )
    }

    const rows = (creditData ?? []) as unknown as CreditsRow[]

    // Calculate balances
    let totalPurchased = 0
    let totalUsed = 0

    for (const row of rows) {
      if (row.amount > 0) {
        totalPurchased += row.amount
      } else {
        totalUsed += Math.abs(row.amount)
      }
    }

    const available = totalPurchased - totalUsed

    // Return recent transactions (limit 50)
    const recentTransactions = rows.slice(0, 50)

    return NextResponse.json({
      success: true,
      data: {
        balance: {
          total_purchased: totalPurchased,
          total_used: totalUsed,
          available,
        },
        transactions: recentTransactions,
      },
    })
  } catch (err) {
    console.error('[credits/GET] Unexpected:', err)
    return NextResponse.json(
      { success: false, error: 'Lỗi hệ thống' },
      { status: 500 },
    )
  }
}
