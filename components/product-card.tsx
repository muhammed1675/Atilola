'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart-context'
import { Heart } from 'lucide-react'
import { useState } from 'react'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    addItem(product, 1)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted)
  }

  return (
    <div className="group flex flex-col h-full">
      {/* Image */}
      <div className="relative mb-4 h-64 bg-muted rounded-lg overflow-hidden">
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
        >
          <Heart
            className={`w-5 h-5 ${
              isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <div className="mb-3 flex-1">
          <Link href={`/shop/${product.id}`}>
            <h3 className="font-semibold text-foreground hover:text-primary transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-muted-foreground mt-1 capitalize">
            {product.category}
          </p>
        </div>

        {/* Price and Button */}
        <div className="space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-foreground">
              ₦{product.price.toLocaleString()}
            </span>
          </div>
          <Button
            onClick={handleAddToCart}
            className="w-full"
            variant={isAdded ? 'default' : 'outline'}
          >
            {isAdded ? 'Added to Cart' : 'Add to Cart'}
          </Button>
        </div>
      </div>
    </div>
  )
}
