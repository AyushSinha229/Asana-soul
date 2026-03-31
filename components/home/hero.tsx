import Link from "next/link"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/hero-yoga.jpg"
          alt="Woman practicing yoga in peaceful setting"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-light tracking-wide mb-6 text-balance">
          Stay Grounded
        </h1>
        <p className="text-lg md:text-xl text-white/90 font-light tracking-wide mb-10 max-w-xl mx-auto">
          Premium yoga mats designed for balance and comfort
        </p>
        <Link
          href="/shop"
          className="inline-block bg-white text-foreground px-10 py-4 text-sm tracking-widest uppercase font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
        >
          Shop Now
        </Link>
      </div>
    </section>
  )
}
