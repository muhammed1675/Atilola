'use client'

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useCart } from '@/lib/cart-context'
import Link from 'next/link'
import { Check } from 'lucide-react'

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { clearCart } = useCart()
  const [verified, setVerified] = useState(false)
  const [loading, setLoading] = useState(true)

  const reference = searchParams.get('reference')

  useEffect(() => {
    if (!reference) {
      router.push('/shop')
      return
    }

    const verifyPayment = async () => {
      try {
        const response = await fetch(
          `/api/korapay/verify?reference=${reference}`
        )

        if (response.ok) {
          clearCart()
          setVerified(true)
        }
      } catch (error) {
        console.error('Payment verification error:', error)
      } finally {
        setLoading(false)
      }
    }

    verifyPayment()
  }, [reference, router, clearCart])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Verifying payment...</p>
      </div>
    )
  }

  if (!verified) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
        <Card className="max-w-md w-full p-6 text-center space-y-4">
          <h1 className="text-2xl font-bold text-foreground">
            Payment Verification Failed
          </h1>
          <p className="text-muted-foreground">
            We couldn't verify your payment. Please contact support if you need assistance.
          </p>
          <div className="flex gap-2 pt-4">
            <Button asChild variant="outline" className="flex-1">
              <Link href="/orders">View Orders</Link>
            </Button>
            <Button asChild className="flex-1">
              <Link href="/shop">Continue Shopping</Link>
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <Card className="max-w-md w-full p-6 text-center space-y-6">
        {/* Success Icon */}
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
            <Check className="w-8 h-8 text-green-600" />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Payment Successful!</h1>
          <p className="text-muted-foreground">
            Thank you for your purchase. Your order has been confirmed and you'll
            receive a confirmation email shortly.
          </p>
        </div>

        {/* Order Details */}
        <div className="bg-muted/50 rounded-lg p-4 text-left space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Reference</span>
            <span className="font-mono text-foreground">{reference}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Status</span>
            <span className="font-medium text-green-600">Completed</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button asChild variant="outline" className="flex-1">
            <Link href="/orders">View Orders</Link>
          </Button>
          <Button asChild className="flex-1">
            <Link href="/shop">Continue Shopping</Link>
          </Button>
        </div>
      </Card>
    </div>
  )
}
