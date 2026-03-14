import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <h3 className="font-bold text-lg text-foreground">Velura & Bellnberry</h3>
            <p className="text-sm text-muted-foreground">
              Luxury beauty studio and curated e-commerce platform for elevated self-care.
            </p>
          </div>

          {/* Shop */}
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop" className="text-muted-foreground hover:text-foreground transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/shop?category=skincare" className="text-muted-foreground hover:text-foreground transition-colors">
                  Skincare
                </Link>
              </li>
              <li>
                <Link href="/shop?category=makeup" className="text-muted-foreground hover:text-foreground transition-colors">
                  Makeup
                </Link>
              </li>
              <li>
                <Link href="/shop?category=wellness" className="text-muted-foreground hover:text-foreground transition-colors">
                  Wellness
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio */}
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">Studio</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/studio" className="text-muted-foreground hover:text-foreground transition-colors">
                  Book Now
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="w-4 h-4" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="w-4 h-4" />
                <a href="mailto:info@velura.com" className="hover:text-foreground transition-colors">
                  info@velura.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>123 Beauty Lane, Studio City, CA 90210</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between text-xs text-muted-foreground">
          <p>&copy; 2024 Velura & Bellnberry. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              Returns
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
