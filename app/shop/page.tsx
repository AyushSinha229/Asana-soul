import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ShopContent } from "@/components/shop/shop-content";

export const metadata = {
  title: "Shop | Asana Soul",
  description: "Browse our collection of premium yoga mats and accessories.",
};

export default function ShopPage() {
  return (
    <main>
      <Navbar />
      <div className="min-h-screen">
        {/* Page Header */}
        <section className="py-16 px-6 bg-secondary">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-4">
              Shop
            </h1>
            <p className="text-muted-foreground max-w-md mx-auto">
              Discover our curated collection of premium yoga essentials
            </p>
          </div>
        </section>

        {/* Shop Content */}
        <ShopContent />
      </div>
      <Footer />
    </main>
  );
}
