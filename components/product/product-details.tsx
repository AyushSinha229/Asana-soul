"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, ChevronLeft, Check } from "lucide-react"
import type { Product } from "@/lib/products"

interface ProductDetailsProps {
  product: Product
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  // Simulated additional images (in real app would come from product data)
  const images = [product.image, product.image, product.image]

  const decrementQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1)
  }

  const incrementQuantity = () => {
    setQuantity(quantity + 1)
  }

  return (
    <section className="py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <Link 
          href="/shop" 
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Shop
        </Link>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square bg-secondary overflow-hidden">
              <Image
                src={images[selectedImage]}
                alt={product.name}
                width={800}
                height={800}
                className="w-full h-full object-cover"
                priority
              />
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-4">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square bg-secondary overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? "border-foreground" : "border-transparent"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    width={200}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:py-8">
            <h1 className="font-serif text-3xl md:text-4xl font-light text-foreground mb-2">
              {product.name}
            </h1>
            <p className="text-2xl text-foreground mb-6">
              ${product.price}
            </p>

            <p className="text-muted-foreground leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Features */}
            <div className="mb-8">
              <h3 className="text-sm uppercase tracking-wide text-foreground mb-4">Features</h3>
              <ul className="space-y-3">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-accent flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Product Details */}
            <div className="mb-8 py-6 border-t border-b border-border">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Material</span>
                  <p className="text-foreground mt-1">{product.material}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Color</span>
                  <p className="text-foreground mt-1">{product.color}</p>
                </div>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mb-8">
              <h3 className="text-sm uppercase tracking-wide text-foreground mb-4">Quantity</h3>
              <div className="inline-flex items-center border border-border">
                <button
                  onClick={decrementQuantity}
                  className="p-3 text-foreground hover:bg-secondary transition-colors disabled:opacity-50"
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center text-foreground">{quantity}</span>
                <button
                  onClick={incrementQuantity}
                  className="p-3 text-foreground hover:bg-secondary transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button className="w-full bg-foreground text-primary-foreground py-4 text-sm tracking-widest uppercase font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
              Add to Cart
            </button>

            {/* Additional Info */}
            <div className="mt-8 space-y-4 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <span className="w-1 h-1 bg-accent rounded-full" />
                Free shipping on orders over $75
              </p>
              <p className="flex items-center gap-2">
                <span className="w-1 h-1 bg-accent rounded-full" />
                30-day return policy
              </p>
              <p className="flex items-center gap-2">
                <span className="w-1 h-1 bg-accent rounded-full" />
                Sustainably made
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
