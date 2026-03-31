import { Hand, Leaf, Cloud } from "lucide-react"

const features = [
  {
    icon: Hand,
    title: "Non-Slip Grip",
    description: "Superior traction that improves with every practice"
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Material",
    description: "Sustainably sourced, biodegradable materials"
  },
  {
    icon: Cloud,
    title: "Extra Comfort",
    description: "Premium cushioning for joints and support"
  }
]

export function Features() {
  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary mb-6">
                <feature.icon className="h-7 w-7 text-accent" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl font-medium text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
