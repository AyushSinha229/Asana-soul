import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Hero } from "@/components/home/hero"
import { Features } from "@/components/home/features"
import { FeaturedProducts } from "@/components/home/featured-products"
import { Lifestyle } from "@/components/home/lifestyle"
import { CTA } from "@/components/home/cta"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <FeaturedProducts />
      <Lifestyle />
      <CTA />
      <Footer />
    </main>
  )
}
