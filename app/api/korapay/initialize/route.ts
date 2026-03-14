import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { orderId, amount, email, reference } = await request.json()

    if (!orderId || !amount || !email || !reference) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const korapaySecretKey = process.env.KORAPAY_SECRET_KEY

    if (!korapaySecretKey) {
      console.error('KORAPAY_SECRET_KEY not configured')
      return NextResponse.json(
        { error: 'Payment configuration error' },
        { status: 500 }
      )
    }

    // Initialize Korapay charge
    const response = await fetch('https://api.korapay.com/merchant/api/v1/charges/initialize', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${korapaySecretKey}`,
      },
      body: JSON.stringify({
        reference,
        amount: Math.round(amount * 100), // Convert to kobo (smallest unit)
        currency: 'NGN',
        customer: {
          email,
        },
        metadata: {
          order_id: orderId,
        },
        notification_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/korapay/webhook`,
        redirect_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment-success?reference=${reference}`,
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      console.error('Korapay error:', error)
      throw new Error('Failed to initialize payment')
    }

    const data = await response.json()

    return NextResponse.json(
      {
        authorizationUrl: data.data.checkout_url,
        reference,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Payment initialization error:', error)
    return NextResponse.json(
      { error: 'Failed to initialize payment' },
      { status: 500 }
    )
  }
}
