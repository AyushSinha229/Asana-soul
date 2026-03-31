export interface Product {
  id: string
  name: string
  price: number
  description: string
  features: string[]
  material: string
  color: string
  image: string
  category: string
}

export const products: Product[] = [
  {
    id: "1",
    name: "Serenity Mat",
    price: 989,
    description: "Our signature yoga mat combining premium grip with cloud-like comfort. Perfect for all practice levels.",
    features: ["Non-slip surface", "6mm thickness", "Alignment markers", "Carrying strap included"],
    material: "Natural Rubber",
    color: "Sage",
    image: "/products/mat-sage.jpg",
    category: "mats"
  },
  {
    id: "2",
    name: "Harmony Mat",
    price: 1519,
    description: "Eco-conscious design meets exceptional performance. Made from sustainable cork and natural rubber.",
    features: ["Cork surface", "Antimicrobial", "5mm thickness", "Self-cleaning"],
    material: "Cork",
    color: "Natural",
    image: "/products/mat-natural.jpg",
    category: "mats"
  },
  {
    id: "3",
    name: "Balance Mat",
    price: 579,
    description: "Lightweight and travel-friendly without compromising on quality. Your practice, anywhere.",
    features: ["Foldable design", "4mm thickness", "Ultra-light", "Machine washable"],
    material: "TPE",
    color: "Charcoal",
    image: "/products/mat-charcoal.jpg",
    category: "mats"
  },
  {
    id: "4",
    name: "Grounded Mat",
    price: 1749,
    description: "Our premium offering for the dedicated practitioner. Unmatched durability and cushioning.",
    features: ["8mm thickness", "Lifetime warranty", "Extra wide", "Memory foam layer"],
    material: "Natural Rubber",
    color: "Midnight",
    image: "/products/mat-midnight.jpg",
    category: "mats"
  },
  {
    id: "5",
    name: "Flow Mat",
    price: 799,
    description: "Designed for dynamic practices. Superior grip that improves with moisture.",
    features: ["Hot yoga ready", "Sweat-activated grip", "6mm thickness", "Quick-dry"],
    material: "Microfiber",
    color: "Ocean",
    image: "/products/mat-ocean.jpg",
    category: "mats"
  },
  {
    id: "6",
    name: "Meditation Cushion",
    price: 359,
    description: "Elevate your meditation practice with ergonomic support and timeless design.",
    features: ["Buckwheat fill", "Removable cover", "Height adjustable", "Organic cotton"],
    material: "Organic Cotton",
    color: "Sand",
    image: "/products/cushion-sand.jpg",
    category: "accessories"
  },
  {
    id: "7",
    name: "Yoga Block Set",
    price: 939,
    description: "High-density foam blocks for enhanced support and deeper stretches.",
    features: ["Set of 2", "Beveled edges", "Lightweight", "Multiple densities"],
    material: "Foam",
    color: "Terracotta",
    image: "/products/blocks-terracotta.jpg",
    category: "accessories"
  },
  {
    id: "8",
    name: "Stretch Strap",
    price: 829,
    description: "Premium cotton strap to deepen your practice and improve flexibility.",
    features: ["8ft length", "D-ring buckle", "Durable stitching", "Numbered loops"],
    material: "Cotton",
    color: "Oat",
    image: "/products/strap-oat.jpg",
    category: "accessories"
  }
]

export const featuredProducts = products.slice(0, 3) 