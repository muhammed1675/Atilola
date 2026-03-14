import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { v4 as uuidv4 } from 'uuid'

export async function POST(request: NextRequest) {
  try {
    const { userId, items, totalAmount, shippingAddress } = await request.json()

    if (!userId || !items || !totalAmount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create order
    const orderId = uuidv4()
    const paymentReference = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    const { error: orderError } = await supabase.from('orders').insert([
      {
        id: orderId,
        user_id: userId,
        status: 'pending',
        total_amount: totalAmount,
        payment_reference: paymentReference,
        shipping_address: shippingAddress,
      },
    ])

    if (orderError) throw orderError

    // Create order items
    const orderItems = items.map((item: any) => ({
      id: uuidv4(),
      order_id: orderId,
      product_id: item.id,
      quantity: item.quantity,
      price: item.price,
    }))

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems)

    if (itemsError) throw itemsError

    return NextResponse.json(
      {
        orderId,
        paymentReference,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Order creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}
