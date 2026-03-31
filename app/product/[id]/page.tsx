import { notFound } from "next/navigation"
import { products } from "@/lib/products"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProductDetails } from "@/components/product/product-details"

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }))
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params
  const product = products.find((p) => p.id === id)
  
  if (!product) {
    return {
      title: "Product Not Found | Asana Soul",
    }
  }

  return {
    title: `${product.name} | Asana Soul`,
    description: product.description,
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = products.find((p) => p.id === id)

  if (!product) {
    notFound()
  }

  return (
    <main>
      <Navbar />
      <ProductDetails product={product} />
      <Footer />
    </main>
  )
}
