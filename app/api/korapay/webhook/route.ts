import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import crypto from 'crypto'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Verify webhook signature
    const korapaySecretKey = process.env.KORAPAY_SECRET_KEY

    if (!korapaySecretKey) {
      return NextResponse.json(
        { error: 'Configuration error' },
        { status: 500 }
      )
    }

    const signature = request.headers.get('x-korapay-signature')
    const timestamp = request.headers.get('x-korapay-timestamp')

    if (!signature || !timestamp) {
      return NextResponse.json(
        { error: 'Missing signature headers' },
        { status: 401 }
      )
    }

    // Reconstruct the signed content
    const signedContent = `${timestamp}.${JSON.stringify(body)}`
    const hash = crypto
      .createHmac('sha256', korapaySecretKey)
      .update(signedContent)
      .digest('hex')

    if (hash !== signature) {
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 401 }
      )
    }

    // Process webhook
    if (body.event === 'charge.success') {
      const { reference, data } = body

      // Update order status
      const { error } = await supabase
        .from('orders')
        .update({
          status: 'completed',
          payment_reference: reference,
        })
        .eq('payment_reference', reference)

      if (error) {
        console.error('Failed to update order:', error)
        return NextResponse.json(
          { error: 'Failed to process payment' },
          { status: 500 }
        )
      }
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    )
  }
}
