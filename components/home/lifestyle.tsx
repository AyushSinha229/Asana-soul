import Image from "next/image"

export function Lifestyle() {
  return (
    <section className="py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="aspect-[4/5] relative overflow-hidden">
            <Image
              src="/lifestyle-yoga.jpg"
              alt="Peaceful yoga practice in nature"
              fill
              className="object-cover"
            />
          </div>

          {/* Text Content */}
          <div className="lg:pl-8">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-6 leading-tight">
              Find Your Balance
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              At Asana Soul, we believe that mindfulness begins with the foundation beneath you. 
              Our mats are designed to support your journey toward inner peace and physical wellness.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Each product is thoughtfully crafted using sustainable materials, 
              ensuring your practice nurtures both body and planet. Because true balance 
              extends beyond the mat.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 text-sm">
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-accent" />
                <span className="text-foreground tracking-wide">Sustainably Made</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-accent" />
                <span className="text-foreground tracking-wide">Ethically Sourced</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
