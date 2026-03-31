import Link from "next/link"

export function CTA() {
  return (
    <section className="py-32 px-6 bg-card">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-6">
          Start Your Practice Today
        </h2>
        <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
          Join thousands of practitioners who have found their grounding with Asana Soul.
        </p>
        <Link
          href="/shop"
          className="inline-block bg-foreground text-primary-foreground px-12 py-4 text-sm tracking-widest uppercase font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
        >
          Shop Now
        </Link>
      </div>
    </section>
  )
}
