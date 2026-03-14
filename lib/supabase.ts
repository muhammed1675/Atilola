import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseKey)

export type User = {
  id: string
  email: string
  full_name: string
  role: 'customer' | 'admin'
  created_at: string
}

export type Product = {
  id: string
  name: string
  description: string
  price: number
  image_url: string
  category: string
  stock: number
  created_at: string
}

export type Order = {
  id: string
  user_id: string
  status: 'pending' | 'completed' | 'cancelled'
  total_amount: number
  created_at: string
}

export type Booking = {
  id: string
  user_id: string
  booking_date: string
  time_slot: string
  status: 'pending' | 'confirmed' | 'cancelled'
  created_at: string
}
