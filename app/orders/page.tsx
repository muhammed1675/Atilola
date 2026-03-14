'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'
import Link from 'next/link'
import { Calendar, Package, ChevronRight } from 'lucide-react'
import { Empty } from '@/components/ui/empty'

interface Order {
  id: string
  status: string
  total_amount: number
  created_at: string
}

interface Booking {
  id: string
  service_type: string
  booking_date: string
  time_slot: string
  status: string
  total_price: number
  created_at: string
}

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (authLoading) return

    if (!user) {
      window.location.href = '/auth/login'
      return
    }

    const fetchData = async () => {
      try {
        const [ordersResponse, bookingsResponse] = await Promise.all([
          supabase
            .from('orders')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false }),
          supabase
            .from('bookings')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false }),
        ])

        if (ordersResponse.error) throw ordersResponse.error
        if (bookingsResponse.error) throw bookingsResponse.error

        setOrders(ordersResponse.data || [])
        setBookings(bookingsResponse.data || [])
      } catch (error) {
        console.error('Failed to fetch data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [user, authLoading])

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
      case 'confirmed':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">My Account</h1>
          <p className="text-muted-foreground">
            {user?.email}
          </p>
        </div>

        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList>
            <TabsTrigger value="orders" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="bookings" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Studio Bookings
            </TabsTrigger>
          </TabsList>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-4">
            {orders.length === 0 ? (
              <Empty
                icon="ShoppingBag"
                title="No orders yet"
                description="Start shopping to create your first order."
                action={{
                  label: "Shop Now",
                  href: "/shop"
                }}
              />
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <Card key={order.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-foreground">
                            Order #{order.id.slice(0, 8).toUpperCase()}
                          </h3>
                          <span
                            className={`text-xs px-2 py-1 rounded-full font-medium capitalize ${getStatusColor(
                              order.status
                            )}`}
                          >
                            {order.status}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Placed {formatDate(order.created_at)}
                        </p>
                      </div>

                      <div className="text-right mr-4">
                        <p className="font-semibold text-foreground">
                          ₦{order.total_amount.toLocaleString()}
                        </p>
                      </div>

                      <Button variant="ghost" size="icon">
                        <ChevronRight className="w-5 h-5" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings" className="space-y-4">
            {bookings.length === 0 ? (
              <Empty
                icon="Calendar"
                title="No bookings yet"
                description="Schedule a studio appointment to get started."
                action={{
                  label: "Book Studio",
                  href: "/studio"
                }}
              />
            ) : (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <Card key={booking.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-foreground capitalize">
                            {booking.service_type.replace('_', ' ')}
                          </h3>
                          <span
                            className={`text-xs px-2 py-1 rounded-full font-medium capitalize ${getStatusColor(
                              booking.status
                            )}`}
                          >
                            {booking.status}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(booking.booking_date)} at {booking.time_slot}
                        </p>
                      </div>

                      <div className="text-right mr-4">
                        <p className="font-semibold text-foreground">
                          ₦{booking.total_price.toLocaleString()}
                        </p>
                      </div>

                      <Button variant="ghost" size="icon">
                        <ChevronRight className="w-5 h-5" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Account Actions */}
        <div className="mt-12 pt-8 border-t border-border space-y-4">
          <h2 className="font-semibold text-foreground">Account Settings</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button variant="outline" className="w-full" asChild>
              <Link href="/account/edit">Edit Profile</Link>
            </Button>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/account/change-password">Change Password</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
