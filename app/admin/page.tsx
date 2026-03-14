'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import {
  ShoppingCart,
  Package,
  Calendar,
  Users,
  TrendingUp,
  Eye,
} from 'lucide-react'

interface DashboardStats {
  totalOrders: number
  totalProducts: number
  totalBookings: number
  totalCustomers: number
  totalRevenue: number
  pendingOrders: number
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalOrders: 0,
    totalProducts: 0,
    totalBookings: 0,
    totalCustomers: 0,
    totalRevenue: 0,
    pendingOrders: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [
          ordersRes,
          productsRes,
          bookingsRes,
          customersRes,
          completedOrdersRes,
          pendingOrdersRes,
        ] = await Promise.all([
          supabase.from('orders').select('id', { count: 'exact' }),
          supabase.from('products').select('id', { count: 'exact' }),
          supabase.from('bookings').select('id', { count: 'exact' }),
          supabase.from('users').select('id', { count: 'exact' }),
          supabase
            .from('orders')
            .select('total_amount')
            .eq('status', 'completed'),
          supabase.from('orders').select('id', { count: 'exact' }).eq('status', 'pending'),
        ])

        const revenue = completedOrdersRes.data?.reduce((sum, order) => sum + order.total_amount, 0) || 0

        setStats({
          totalOrders: ordersRes.count || 0,
          totalProducts: productsRes.count || 0,
          totalBookings: bookingsRes.count || 0,
          totalCustomers: customersRes.count || 0,
          totalRevenue: revenue,
          pendingOrders: pendingOrdersRes.count || 0,
        })
      } catch (error) {
        console.error('Failed to fetch stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const statCards = [
    {
      icon: ShoppingCart,
      label: 'Total Orders',
      value: stats.totalOrders,
      href: '/admin/orders',
    },
    {
      icon: Package,
      label: 'Products',
      value: stats.totalProducts,
      href: '/admin/products',
    },
    {
      icon: Calendar,
      label: 'Bookings',
      value: stats.totalBookings,
      href: '/admin/bookings',
    },
    {
      icon: Users,
      label: 'Customers',
      value: stats.totalCustomers,
      href: '/admin/customers',
    },
  ]

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's what's happening with your business today.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.href} className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </div>
                <Link href={stat.href} className="text-muted-foreground hover:text-foreground">
                  <Icon className="w-6 h-6" />
                </Link>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Revenue & Pending */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
              <p className="text-3xl font-bold text-foreground">
                ₦{stats.totalRevenue.toLocaleString()}
              </p>
            </div>
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
          <p className="text-xs text-muted-foreground">From completed orders</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Pending Orders</p>
              <p className="text-3xl font-bold text-foreground">{stats.pendingOrders}</p>
            </div>
            <div className="text-2xl">⏳</div>
          </div>
          <Button asChild variant="outline" className="w-full mt-4" size="sm">
            <Link href="/admin/orders?status=pending">View Pending</Link>
          </Button>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="p-6">
        <h2 className="font-semibold text-foreground mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <Button asChild variant="outline">
            <Link href="/admin/products/new">Add Product</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/admin/orders">View Orders</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/admin/bookings">View Bookings</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/admin/customers">Customers</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/admin/settings">Settings</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">View Site</Link>
          </Button>
        </div>
      </Card>
    </div>
  )
}
