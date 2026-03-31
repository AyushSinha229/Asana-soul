"use client"

import Image from "next/image"
import Link from "next/link"
import type { Product } from "@/lib/products"

interface ProductCardProps {
  product: Product
  showAddToCart?: boolean
}
const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(price);
};

export function ProductCard({ product, showAddToCart = false }: ProductCardProps) {
  return (
    <div className="group">
      <Link href={`/product/${product.id}`} className="block">
        <div className="aspect-square bg-secondary overflow-hidden mb-4">
          <Image
            src={product.image}
            alt={product.name}
            width={600}
            height={600}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="text-center">
          <h3 className="font-serif text-lg text-foreground mb-1 group-hover:text-accent transition-colors">
            {product.name}
          </h3>
          <p className="text-muted-foreground text-sm">
            {formatPrice(product.price)}
          </p>
        </div>
      </Link>
      {showAddToCart && (
        <div className="mt-4 text-center">
          <button className="w-full bg-foreground text-primary-foreground py-3 text-sm tracking-wide uppercase hover:bg-accent hover:text-accent-foreground transition-colors">
            Add to Cart
          </button>
        </div>
      )}
    </div>
  );
}
