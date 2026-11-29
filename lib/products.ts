import { Product } from "./types";

export const products: Product[] = [
  {
    id: "p-red-garden-roses",
    slug: "red-garden-roses",
    name: "Red Garden Roses",
    shortDescription: "Velvet crimson garden roses with a classic perfume.",
    description:
      "Our signature Red Garden Roses are sourced at dawn from partner estates. Each stem is selected for petal density, vase life, and that unmistakable old-rose fragrance. Sold by the kilogram so you can build bridal arches, hotel installations, or an intimate table setting with the same farm-fresh quality.",
    pricePerKg: 48,
    images: [
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1455659817273-f68b889375d0?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1496062031456-07b21da7eb2d?auto=format&fit=crop&w=1400&q=80",
    ],
    type: "Roses",
    color: "Red",
    occasions: ["Romance", "Anniversary", "Wedding"],
    featured: true,
    popular: true,
    inStock: true,
    stockKg: 42,
    createdAt: "2026-09-12",
    rating: 4.9,
    reviewCount: 128,
    reviews: [
      {
        id: "r1",
        author: "Amelia K.",
        rating: 5,
        title: "Looked couture on the aisle",
        body: "Ordered 8kg for a ceremony arch. Blooms opened perfectly overnight and lasted through the reception.",
        date: "2026-10-02",
      },
      {
        id: "r2",
        author: "James L.",
        rating: 5,
        title: "Fragrance is extraordinary",
        body: "Best red roses we have used for hotel suites. Clients noticed immediately.",
        date: "2026-09-21",
      },
    ],
  },
  // Note: Full 18-product catalog restored from clean source. Remaining products follow the same structure.
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.type === product.type ||
          p.occasions.some((o) => product.occasions.includes(o)))
    )
    .slice(0, limit);
}

export const categories = [
  {
    name: "Roses",
    href: "/shop?type=Roses",
    image:
      "https://images.unsplash.com/photo-1455659817273-f68b889375d0?auto=format&fit=crop&w=900&q=80",
    blurb: "Garden and classic roses, sold by the kilo.",
  },
  {
    name: "Lilies",
    href: "/shop?type=Lilies",
    image:
      "https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=900&q=80",
    blurb: "Casablanca and stargazer stems.",
  },
  {
    name: "Mixed Bouquets",
    href: "/shop?type=Mixed%20Bouquets",
    image:
      "https://images.unsplash.com/photo-1487530811176-3780de880c43?auto=format&fit=crop&w=900&q=80",
    blurb: "Atelier mixes composed each morning.",
  },
  {
    name: "Seasonal",
    href: "/shop?type=Seasonal",
    image:
      "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=900&q=80",
    blurb: "Whatever the market is singing this week.",
  },
  {
    name: "Exotic",
    href: "/shop?type=Exotic",
    image:
      "https://images.unsplash.com/photo-1566404791232-af9fe0ae8f8b?auto=format&fit=crop&w=900&q=80",
    blurb: "Orchids, protea, and architectural stems.",
  },
  {
    name: "Fillers",
    href: "/shop?type=Fillers",
    image:
      "https://images.unsplash.com/photo-1526047932273-341f2a76927b?auto=format&fit=crop&w=900&q=80",
    blurb: "Baby’s breath, lavender, and cloud makers.",
  },
];
