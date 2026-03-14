'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Field, FieldLabel } from '@/components/ui/field'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Calendar, Clock } from 'lucide-react'
import Link from 'next/link'

const services = [
  { id: 'consultation', name: 'Beauty Consultation', duration: 30, price: 5000 },
  { id: 'facial', name: 'Luxury Facial', duration: 60, price: 15000 },
  { id: 'makeup', name: 'Professional Makeup', duration: 45, price: 12000 },
  { id: 'spa', name: 'Spa Treatment', duration: 90, price: 25000 },
  { id: 'nails', name: 'Nail Care', duration: 60, price: 10000 },
]

const timeSlots = [
  '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00',
]

export default function StudioBookingPage() {
  const { user } = useAuth()
  const [selectedService, setSelectedService] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [clientName, setClientName] = useState(user?.full_name || '')
  const [clientEmail, setClientEmail] = useState(user?.email || '')
  const [clientPhone, setClientPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  // Get minimum date (tomorrow)
  const getMinDate = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow.toISOString().split('T')[0]
  }

  // Get maximum date (90 days from now)
  const getMaxDate = () => {
    const maxDate = new Date()
    maxDate.setDate(maxDate.getDate() + 90)
    return maxDate.toISOString().split('T')[0]
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedService || !selectedDate || !selectedTime) {
      alert('Please fill in all required fields')
      return
    }

    if (!user) {
      window.location.href = '/auth/login'
      return
    }

    setLoading(true)

    try {
      const service = services.find((s) => s.id === selectedService)
      const bookingDateTime = `${selectedDate}T${selectedTime}:00`

      const { error } = await supabase.from('bookings').insert([
        {
          user_id: user.id,
          service_type: selectedService,
          booking_date: selectedDate,
          time_slot: selectedTime,
          client_name: clientName,
          client_email: clientEmail,
          client_phone: clientPhone,
          notes,
          status: 'pending',
          total_price: service?.price || 0,
        },
      ])

      if (error) throw error

      setSuccess(true)
      // Reset form
      setSelectedService('')
      setSelectedDate('')
      setSelectedTime('')
      setNotes('')

      // Show success for 3 seconds then redirect
      setTimeout(() => {
        window.location.href = '/orders'
      }, 3000)
    } catch (error) {
      console.error('Booking error:', error)
      alert('Failed to create booking. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md w-full p-6 text-center space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Booking Confirmed!</h2>
          <p className="text-muted-foreground">
            Your studio appointment has been booked. Check your email for confirmation details.
          </p>
          <p className="text-sm text-muted-foreground">
            Redirecting to your bookings...
          </p>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">Book Your Studio Experience</h1>
          <p className="text-muted-foreground">
            Schedule an appointment with our expert beauty professionals
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Service Selection */}
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Select Service</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {services.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => setSelectedService(service.id)}
                        className={`p-4 rounded-lg border-2 transition-all text-left ${
                          selectedService === service.id
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <p className="font-medium text-foreground">{service.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {service.duration} mins • ₦{service.price.toLocaleString()}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel>Preferred Date</FieldLabel>
                    <Input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min={getMinDate()}
                      max={getMaxDate()}
                      required
                    />
                  </Field>

                  <Field>
                    <FieldLabel>Preferred Time</FieldLabel>
                    <Select value={selectedTime} onValueChange={setSelectedTime}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((time) => (
                          <SelectItem key={time} value={time}>
                            {time}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </div>

                {/* Client Information */}
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Your Information</h3>
                  <div className="space-y-4">
                    <Field>
                      <FieldLabel>Full Name</FieldLabel>
                      <Input
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        required
                      />
                    </Field>

                    <Field>
                      <FieldLabel>Email</FieldLabel>
                      <Input
                        type="email"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        required
                      />
                    </Field>

                    <Field>
                      <FieldLabel>Phone Number</FieldLabel>
                      <Input
                        type="tel"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        required
                      />
                    </Field>
                  </div>
                </div>

                {/* Additional Notes */}
                <Field>
                  <FieldLabel>Special Requests (Optional)</FieldLabel>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any allergies, preferences, or special requests?"
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    rows={4}
                  />
                </Field>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={loading}
                  size="lg"
                >
                  {loading ? 'Booking...' : 'Confirm Booking'}
                </Button>
              </form>
            </Card>
          </div>

          {/* Services Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold text-foreground mb-4">Studio Hours</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monday - Friday</span>
                  <span className="font-medium">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Saturday</span>
                  <span className="font-medium">10:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sunday</span>
                  <span className="font-medium">Closed</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Booking Policy
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Book at least 24 hours in advance</li>
                <li>• Cancellations must be made 24 hours before</li>
                <li>• Deposit required for group bookings</li>
                <li>• Walk-ins available based on availability</li>
              </ul>
            </Card>

            {!user && (
              <Card className="p-6 border-primary/20 bg-primary/5">
                <p className="text-sm text-foreground mb-3">
                  Sign in for a personalized booking experience
                </p>
                <Button asChild className="w-full" variant="outline">
                  <Link href="/auth/login">Sign In</Link>
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
