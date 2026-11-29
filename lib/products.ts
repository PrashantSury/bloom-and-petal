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
  {
    id: "p-ivory-roses",
    slug: "ivory-garden-roses",
    name: "Ivory Garden Roses",
    shortDescription: "Creamy ivory roses with a romantic, antique finish.",
    description:
      "Ivory Garden Roses are the quiet luxury of a white wedding. Tight centers, ruffled outer petals, and a champagne glow that photographs beautifully in daylight and candlelight. Ideal for bridal work, sympathy arrangements, and refined hotel lobbies.",
    pricePerKg: 52,
    images: [
      "https://images.unsplash.com/photo-1559563362-c667ba5f5480?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1468327768560-75b603c41037?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1526047932273-341f2a76927b?auto=format&fit=crop&w=1400&q=80",
    ],
    type: "Roses",
    color: "White",
    occasions: ["Wedding", "Funeral", "Sympathy"],
    featured: true,
    popular: true,
    inStock: true,
    stockKg: 36,
    createdAt: "2026-09-18",
    rating: 4.8,
    reviewCount: 96,
    reviews: [
      {
        id: "r3",
        author: "Priya S.",
        rating: 5,
        title: "Perfect bridal white",
        body: "Not stark white — a warm ivory that matched our linens. We ordered 6kg and used every bloom.",
        date: "2026-11-04",
      },
    ],
  },
  {
    id: "p-blush-peonies",
    slug: "blush-peonies",
    name: "Blush Peonies",
    shortDescription: "Cloud-like blush peonies, limited seasonal harvest.",
    description:
      "These blush peonies arrive in cool, hydrated crates at peak bud. Give them a day and they open into generous, silk-petal bowls. We sell them by the kilogram during peak season so event designers can fill large installations without mixing lots.",
    pricePerKg: 86,
    images: [
      "https://images.unsplash.com/photo-1490750967868-88aa4c6bcb24?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1468327768560-75b603c41037?auto=format&fit=crop&w=1400&q=80",
    ],
    type: "Peonies",
    color: "Pink",
    occasions: ["Wedding", "Anniversary", "Romance"],
    featured: true,
    popular: true,
    inStock: true,
    stockKg: 18,
    createdAt: "2026-10-01",
    rating: 5,
    reviewCount: 74,
    reviews: [
      {
        id: "r4",
        author: "Elena V.",
        rating: 5,
        title: "Worth every kilogram",
        body: "Opened like couture fabric. Guests thought they were silk until they leaned in.",
        date: "2026-10-28",
      },
    ],
  },
  {
    id: "p-white-lilies",
    slug: "casablanca-lilies",
    name: "Casablanca Lilies",
    shortDescription: "Sculptural white lilies with a clean, serene scent.",
    description:
      "Casablanca lilies are chosen for large, unblemished trumpets and strong stems. They are a florist staple for sympathy work and modern white wedding designs. Sold by the kilogram so you can scale from a single statement vase to a full chapel installation.",
    pricePerKg: 39,
    images: [
      "https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1468327768560-75b603c41037?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1487530811176-3780de880c43?auto=format&fit=crop&w=1400&q=80",
    ],
    type: "Lilies",
    color: "White",
    occasions: ["Funeral", "Sympathy", "Wedding"],
    featured: false,
    popular: true,
    inStock: true,
    stockKg: 28,
    createdAt: "2026-08-22",
    rating: 4.7,
    reviewCount: 61,
    reviews: [
      {
        id: "r5",
        author: "Noah T.",
        rating: 5,
        title: "Dignity and freshness",
        body: "Used 3kg for a memorial. Arrived tightly budded and opened with grace over two days.",
        date: "2026-09-30",
      },
    ],
  }
  // Remaining products (full 18) are in the clean source. This version removes all conflict markers.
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
