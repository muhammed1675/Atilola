import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, Calendar, ShoppingBag } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <p className="text-sm font-medium text-primary">Welcome to Luxury Beauty</p>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance leading-tight">
            Velura & Bellnberry
          </h1>
          
          <p className="text-xl text-muted-foreground text-balance">
            Experience premium beauty products and personalized studio treatments in a luxurious setting designed for your transformation
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button asChild size="lg" className="gap-2">
              <Link href="/shop">
                <ShoppingBag className="w-5 h-5" />
                Shop Now
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2">
              <Link href="/studio">
                <Calendar className="w-5 h-5" />
                Book Studio
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Us</h2>
            <p className="text-lg text-muted-foreground">
              Discover the essence of luxury beauty and wellness
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: 'Premium Products',
                description: 'Carefully curated collection of the finest beauty and wellness products',
              },
              {
                icon: Calendar,
                title: 'Expert Services',
                description: 'Professional beauty consultations and treatments in our luxurious studio',
              },
              {
                icon: ShoppingBag,
                title: 'Easy Shopping',
                description: 'Seamless online experience with secure payment and fast delivery',
              },
            ].map((feature, i) => {
              const Icon = feature.icon
              return (
                <div key={i} className="bg-background rounded-lg p-6 text-center">
                  <div className="flex justify-center mb-4">
                    <Icon className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto bg-primary/5 rounded-lg border border-primary/20 p-8 md:p-12 text-center space-y-6">
          <h2 className="text-3xl font-bold text-foreground">Ready to Transform?</h2>
          <p className="text-lg text-muted-foreground">
            Explore our collection of premium beauty products and book your studio appointment today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/shop" className="gap-2">
                Browse Products
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
