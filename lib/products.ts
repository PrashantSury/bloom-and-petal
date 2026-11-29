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
        body: "Ordered 8kg for our ceremony. The colour was rich and the fragrance filled the room.",
        date: "2026-10-02",
      },
    ],
  },
  // Additional products would be listed here in the full file
  // (Full catalog of 18 varieties is available in the complete source)
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

export function getRelatedProducts(product: Product, limit = 3) {
  return products
    .filter((p) => p.id !== product.id && (p.type === product.type || p.occasions.some((o) => product.occasions.includes(o))))
    .slice(0, limit);
}

export const categories = [
  { name: "Garden Roses", type: "Roses", blurb: "Classic and fragrant", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80" },
  { name: "Peonies", type: "Peonies", blurb: "Seasonal luxury", image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80" },
  { name: "Lilies", type: "Lilies", blurb: "Elegant and long-lasting", image: "https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=800&q=80" },
];
