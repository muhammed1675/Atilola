import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-20">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            About Velura & Bellnberry
          </h1>
          <p className="text-xl text-muted-foreground">
            Redefining luxury beauty and wellness for the modern woman
          </p>
        </div>

        {/* Story Section */}
        <div className="max-w-3xl mx-auto space-y-8 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Story</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Velura & Bellnberry was founded with a simple mission: to bring luxury beauty and wellness within reach of every woman. We believe that self-care is not a luxury—it's a necessity.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our carefully curated collection combines the finest international beauty brands with locally-sourced wellness products, all designed to help you look and feel your absolute best.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Values</h2>
            <div className="space-y-4">
              {[
                {
                  title: 'Quality First',
                  description: 'We only stock products that meet our rigorous standards of quality and efficacy',
                },
                {
                  title: 'Expert Care',
                  description: 'Our beauty professionals are highly trained and passionate about your transformation',
                },
                {
                  title: 'Luxury Experience',
                  description: 'Every interaction with us should feel like a treat—because you deserve it',
                },
                {
                  title: 'Sustainability',
                  description: 'We care about our planet as much as we care about you',
                },
              ].map((value, i) => (
                <div key={i} className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-foreground mb-1">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose Velura & Bellnberry?</h2>
            <ul className="space-y-3 text-lg text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold text-xl">✓</span>
                <span>Exclusive premium brands not available elsewhere</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold text-xl">✓</span>
                <span>Professional beauty studio with expert consultants</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold text-xl">✓</span>
                <span>Personalized recommendations tailored to your skin and needs</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold text-xl">✓</span>
                <span>Fast, reliable delivery and easy returns</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold text-xl">✓</span>
                <span>Luxury experience at every touchpoint</span>
              </li>
            </ul>
          </div>
        </div>

        {/* CTA Section */}
        <div className="max-w-2xl mx-auto bg-primary/5 rounded-lg border border-primary/20 p-8 text-center space-y-6">
          <h2 className="text-2xl font-bold text-foreground">
            Join the Velura & Bellnberry Community
          </h2>
          <p className="text-muted-foreground">
            Discover why thousands of women trust us for their beauty and wellness needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/shop" className="gap-2">
                Start Shopping
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/studio">Book a Consultation</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
