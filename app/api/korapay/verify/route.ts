import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const reference = searchParams.get('reference')

    if (!reference) {
      return NextResponse.json(
        { error: 'Missing reference parameter' },
        { status: 400 }
      )
    }

    const korapaySecretKey = process.env.KORAPAY_SECRET_KEY

    if (!korapaySecretKey) {
      return NextResponse.json(
        { error: 'Configuration error' },
        { status: 500 }
      )
    }

    // Verify payment with Korapay
    const response = await fetch(
      `https://api.korapay.com/merchant/api/v1/charges/${reference}/verify`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${korapaySecretKey}`,
        },
      }
    )

    if (!response.ok) {
      const error = await response.json()
      console.error('Korapay verification error:', error)
      return NextResponse.json(
        { error: 'Failed to verify payment' },
        { status: 400 }
      )
    }

    const data = await response.json()

    if (data.data.status === 'success') {
      // Update order status
      const { error } = await supabase
        .from('orders')
        .update({ status: 'completed' })
        .eq('payment_reference', reference)

      if (error) {
        console.error('Failed to update order:', error)
        return NextResponse.json(
          { error: 'Failed to complete order' },
          { status: 500 }
        )
      }

      return NextResponse.json({ verified: true }, { status: 200 })
    }

    return NextResponse.json(
      { error: 'Payment not confirmed' },
      { status: 400 }
    )
  } catch (error) {
    console.error('Verification error:', error)
    return NextResponse.json(
      { error: 'Verification failed' },
      { status: 500 }
    )
  }
}
