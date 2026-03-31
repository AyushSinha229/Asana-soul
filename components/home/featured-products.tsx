import { featuredProducts } from "@/lib/products"
import { ProductCard } from "@/components/product-card"
import Link from "next/link"

export function FeaturedProducts() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground mb-4">
            Featured Collection
          </h2>
          <p className="text-muted-foreground text-sm tracking-wide max-w-md mx-auto">
            Discover our most loved pieces, crafted for the mindful practitioner
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            href="/shop"
            className="inline-block border border-foreground text-foreground px-10 py-4 text-sm tracking-widest uppercase font-medium hover:bg-foreground hover:text-primary-foreground transition-colors"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  )
}
