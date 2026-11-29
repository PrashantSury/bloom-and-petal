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
<<<<<<< HEAD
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
  },
  {
    id: "p-stargazer-lilies",
    slug: "stargazer-lilies",
    name: "Stargazer Lilies",
    shortDescription: "Fuchsia-speckled lilies with a dramatic perfume.",
    description:
      "Stargazers bring theatre to any arrangement. Speckled petals, strong fragrance, and a jewel-tone heart. We recommend them for birthdays, hotel suites, and celebratory installations where a little drama is welcome.",
    pricePerKg: 41,
    images: [
      "https://images.unsplash.com/photo-1468327768560-75b603c41037?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1455659817273-f68b889375d0?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1487530811176-3780de880c43?auto=format&fit=crop&w=1400&q=80",
    ],
    type: "Lilies",
    color: "Pink",
    occasions: ["Birthday", "Celebration", "Romance"],
    featured: false,
    popular: false,
    inStock: true,
    stockKg: 22,
    createdAt: "2026-08-30",
    rating: 4.6,
    reviewCount: 44,
    reviews: [
      {
        id: "r6",
        author: "Sofia M.",
        rating: 4,
        title: "Show-stopping scent",
        body: "Beautiful colour. Fragrance fills a room — we used 1.5kg in a loft and it was plenty.",
        date: "2026-10-11",
      },
    ],
  },
  {
    id: "p-mixed-atelier",
    slug: "atelier-mixed-bouquet",
    name: "Atelier Mixed Bouquet",
    shortDescription: "A designer mix of seasonal blooms, sold by the kilo.",
    description:
      "Our atelier mix is composed each morning: garden roses, ranunculus, spray fillers, and a whisper of greenery. It is the easiest way to bring a florist’s hand into your home or event without a custom consult. The mix changes with the market, always in a romantic palette.",
    pricePerKg: 36,
    images: [
      "https://images.unsplash.com/photo-1487530811176-3780de880c43?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1496062031456-07b21da7eb2d?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1526047932273-341f2a76927b?auto=format&fit=crop&w=1400&q=80",
    ],
    type: "Mixed Bouquets",
    color: "Mixed",
    occasions: ["Birthday", "Celebration", "Anniversary"],
    featured: true,
    popular: true,
    inStock: true,
    stockKg: 50,
    createdAt: "2026-10-12",
    rating: 4.8,
    reviewCount: 151,
    reviews: [
      {
        id: "r7",
        author: "Maya R.",
        rating: 5,
        title: "Looks like a $400 bouquet",
        body: "Ordered 2kg for a dinner party. Arranged itself. Guests asked for the florist’s name.",
        date: "2026-11-12",
      },
    ],
  },
  {
    id: "p-sunflowers",
    slug: "golden-sunflowers",
    name: "Golden Sunflowers",
    shortDescription: "Cheerful, large-headed sunflowers with sturdy stems.",
    description:
      "Market-fresh sunflowers with broad faces and strong, woody stems. Perfect for birthday installations, autumn tables, and farm-to-table events. Sold by the kilogram so you can fill galvanized buckets or line a long harvest table.",
    pricePerKg: 24,
    images: [
      "https://images.unsplash.com/photo-1597848212624-e6d5ae1ba0ba?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1470509035503-52d0b4710be5?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=1400&q=80",
    ],
    type: "Seasonal",
    color: "Yellow",
    occasions: ["Birthday", "Celebration"],
    featured: false,
    popular: true,
    inStock: true,
    stockKg: 40,
    createdAt: "2026-07-14",
    rating: 4.7,
    reviewCount: 83,
    reviews: [
      {
        id: "r8",
        author: "Owen P.",
        rating: 5,
        title: "Heads were huge",
        body: "5kg filled our shop window. Held up for five days with clean water.",
        date: "2026-08-19",
      },
    ],
  },
  {
    id: "p-phalaenopsis",
    slug: "white-phalaenopsis-orchids",
    name: "White Phalaenopsis Orchids",
    shortDescription: "Architectural orchid stems for premium installations.",
    description:
      "Long-lasting phalaenopsis stems with evenly spaced blooms and unblemished petals. These are a favourite for luxury retail, weddings, and condolence pieces that need presence without fuss. Handle gently; we pack them in rigid sleeves.",
    pricePerKg: 98,
    images: [
      "https://images.unsplash.com/photo-1566404791232-af9fe0ae8f8b?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1526047932273-341f2a76927b?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1468327768560-75b603c41037?auto=format&fit=crop&w=1400&q=80",
    ],
    type: "Exotic",
    color: "White",
    occasions: ["Wedding", "Sympathy", "Anniversary"],
    featured: true,
    popular: false,
    inStock: true,
    stockKg: 12,
    createdAt: "2026-10-20",
    rating: 4.9,
    reviewCount: 39,
    reviews: [
      {
        id: "r9",
        author: "Claire D.",
        rating: 5,
        title: "Hotel-lobby quality",
        body: "Two kilograms of stems lasted nearly three weeks. Impeccable packing.",
        date: "2026-11-01",
      },
    ],
  },
  {
    id: "p-hydrangea",
    slug: "cloud-hydrangeas",
    name: "Cloud Hydrangeas",
    shortDescription: "Voluminous hydrangea heads in a cool, romantic palette.",
    description:
      "Hydrangeas are sold by the kilogram because volume is the point. Each head is a bouquet on its own. We hydrate them overnight and ship with water tubes so they arrive plump, not papery. Use them to build quickly for events.",
    pricePerKg: 34,
    images: [
      "https://images.unsplash.com/photo-1530092285049-1c42085fd395?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1490750967868-88aa4c6bcb24?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1487530811176-3780de880c43?auto=format&fit=crop&w=1400&q=80",
    ],
    type: "Seasonal",
    color: "Purple",
    occasions: ["Wedding", "Celebration", "Sympathy"],
    featured: false,
    popular: true,
    inStock: true,
    stockKg: 31,
    createdAt: "2026-06-03",
    rating: 4.5,
    reviewCount: 57,
    reviews: [
      {
        id: "r10",
        author: "Hannah B.",
        rating: 4,
        title: "Filled a ceremony wall",
        body: "10kg covered a 3-metre wall with almost no extra filler. A few heads needed extra water.",
        date: "2026-07-22",
      },
    ],
  },
  {
    id: "p-tulips",
    slug: "spring-tulips",
    name: "Spring Tulips",
    shortDescription: "French-style tulips that continue to dance in the vase.",
    description:
      "These tulips are cut at a painterly stage — coloured, still slightly closed — so they lengthen and curve after you arrange them. Available in seasonal colourways; the current lot is a romantic mix leaning pink and apricot.",
    pricePerKg: 29,
    images: [
      "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1490750967868-88aa4c6bcb24?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1455659817273-f68b889375d0?auto=format&fit=crop&w=1400&q=80",
    ],
    type: "Seasonal",
    color: "Pink",
    occasions: ["Birthday", "Romance", "Celebration"],
    featured: false,
    popular: false,
    inStock: true,
    stockKg: 26,
    createdAt: "2026-03-08",
    rating: 4.6,
    reviewCount: 48,
    reviews: [
      {
        id: "r11",
        author: "Luca F.",
        rating: 5,
        title: "They moved like a still life",
        body: "Loved watching them grow in the vase. Ordered 1kg weekly for a month.",
        date: "2026-04-02",
      },
    ],
  },
  {
    id: "p-carnations",
    slug: "heritage-carnations",
    name: "Heritage Carnations",
    shortDescription: "Ruffled heritage carnations with surprising perfume.",
    description:
      "Forget the old reputation. These heritage carnations have dense, couture ruffles and a clove-like scent. They are workhorses for large-scale design: inexpensive per kilogram, long-lasting, and beautiful en masse.",
    pricePerKg: 18,
    images: [
      "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1487530811176-3780de880c43?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1496062031456-07b21da7eb2d?auto=format&fit=crop&w=1400&q=80",
    ],
    type: "Seasonal",
    color: "Pink",
    occasions: ["Wedding", "Funeral", "Celebration"],
    featured: false,
    popular: false,
    inStock: true,
    stockKg: 55,
    createdAt: "2026-05-19",
    rating: 4.4,
    reviewCount: 33,
    reviews: [
      {
        id: "r12",
        author: "Ivy C.",
        rating: 4,
        title: "Secret weapon for volume",
        body: "Used 8kg behind roses. Guests never knew. Colour was consistent.",
        date: "2026-06-16",
      },
    ],
  },
  {
    id: "p-babys-breath",
    slug: "cloud-babys-breath",
    name: "Cloud Baby’s Breath",
    shortDescription: "Airy gypsophila for veils of white in any design.",
    description:
      "Premium, well-branched baby’s breath — not the sparse supermarket bunches. Use it to soften bridal work, build clouds for photo moments, or wrap simply with silk ribbon. Extremely efficient by the kilogram.",
    pricePerKg: 16,
    images: [
      "https://images.unsplash.com/photo-1526047932273-341f2a76927b?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1487530811176-3780de880c43?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1559563362-c667ba5f5480?auto=format&fit=crop&w=1400&q=80",
    ],
    type: "Fillers",
    color: "White",
    occasions: ["Wedding", "Anniversary", "Sympathy"],
    featured: false,
    popular: true,
    inStock: true,
    stockKg: 60,
    createdAt: "2026-04-11",
    rating: 4.7,
    reviewCount: 90,
    reviews: [
      {
        id: "r13",
        author: "Greta N.",
        rating: 5,
        title: "Clouds, not stems",
        body: "2kg made a full photo backdrop with chicken wire. Fresh and fluffy.",
        date: "2026-05-09",
      },
    ],
  },
  {
    id: "p-ranunculus",
    slug: "tissue-ranunculus",
    name: "Tissue Ranunculus",
    shortDescription: "Paper-thin petals stacked into romantic, round blooms.",
    description:
      "Ranunculus are the jewellery of spring. Ours are tissue-grade, with many layers and a slightly closed centre so they open on your timeline. A favourite for bridal bouquets and intimate anniversary tables.",
    pricePerKg: 64,
    images: [
      "https://images.unsplash.com/photo-1468327768560-75b603c41037?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1490750967868-88aa4c6bcb24?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=1400&q=80",
    ],
    type: "Seasonal",
    color: "Orange",
    occasions: ["Wedding", "Romance", "Anniversary"],
    featured: true,
    popular: false,
    inStock: true,
    stockKg: 14,
    createdAt: "2026-02-14",
    rating: 4.9,
    reviewCount: 52,
    reviews: [
      {
        id: "r14",
        author: "Aisha W.",
        rating: 5,
        title: "Like silk in real life",
        body: "1kg was enough for four bouquets. Colour was a warm apricot — stunning.",
        date: "2026-03-01",
      },
    ],
  },
  {
    id: "p-anthurium",
    slug: "lacquer-anthuriums",
    name: "Lacquer Anthuriums",
    shortDescription: "Glossy exotic hearts for modern, architectural work.",
    description:
      "These anthuriums have a lacquered finish and a long vase life. They read contemporary and tropical without being loud. Excellent for boutique windows, modern weddings, and any design that needs a graphic silhouette.",
    pricePerKg: 72,
    images: [
      "https://images.unsplash.com/photo-1610397648930-477b8c7f0943?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1566404791232-af9fe0ae8f8b?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1487530811176-3780de880c43?auto=format&fit=crop&w=1400&q=80",
    ],
    type: "Exotic",
    color: "Red",
    occasions: ["Celebration", "Anniversary", "Romance"],
    featured: false,
    popular: false,
    inStock: true,
    stockKg: 9,
    createdAt: "2026-09-02",
    rating: 4.6,
    reviewCount: 21,
    reviews: [
      {
        id: "r15",
        author: "Theo A.",
        rating: 5,
        title: "Sculptural and lasting",
        body: "Still perfect after 12 days. Ordered 0.5kg as a trial, then 3kg for a launch.",
        date: "2026-09-25",
      },
    ],
  },
  {
    id: "p-lavender",
    slug: "provence-lavender",
    name: "Provence Lavender",
    shortDescription: "Fragrant lavender bunches for sachets, tables, and gifts.",
    description:
      "Harvested for both bloom and oil content. Use fresh in rustic tablescapes or hang to dry. Sold by the kilogram so you can fill bowls, wrap favours, or scent a boutique. A perennial favourite for sympathy and quiet celebrations.",
    pricePerKg: 22,
    images: [
      "https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1530092285049-1c42085fd395?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1487530811176-3780de880c43?auto=format&fit=crop&w=1400&q=80",
    ],
    type: "Fillers",
    color: "Purple",
    occasions: ["Sympathy", "Wedding", "Celebration"],
    featured: false,
    popular: false,
    inStock: true,
    stockKg: 24,
    createdAt: "2026-07-01",
    rating: 4.8,
    reviewCount: 67,
    reviews: [
      {
        id: "r16",
        author: "Beatrice H.",
        rating: 5,
        title: "The scent arrived first",
        body: "2kg for wedding favours. Guests still message me about it.",
        date: "2026-08-08",
      },
    ],
  },
  {
    id: "p-chrysanthemums",
    slug: "heirloom-chrysanthemums",
    name: "Heirloom Chrysanthemums",
    shortDescription: "Textured autumn mums with painterly colour.",
    description:
      "Heirloom chrysanthemums with incurved petals and unexpected colour — rust, blush, and antique gold. They are the backbone of autumn editorial work and last remarkably well in heat. Order extra kilograms for large ground meadows.",
    pricePerKg: 26,
    images: [
      "https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1470509035503-52d0b4710be5?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1597848212624-e6d5ae1ba0ba?auto=format&fit=crop&w=1400&q=80",
    ],
    type: "Seasonal",
    color: "Orange",
    occasions: ["Celebration", "Sympathy", "Birthday"],
    featured: false,
    popular: false,
    inStock: true,
    stockKg: 33,
    createdAt: "2026-09-28",
    rating: 4.5,
    reviewCount: 29,
    reviews: [
      {
        id: "r17",
        author: "Kenji O.",
        rating: 4,
        title: "Editorial texture",
        body: "3kg for a lookbook set. Colour variation was a feature, not a bug.",
        date: "2026-10-15",
      },
    ],
  },
  {
    id: "p-protea",
    slug: "king-protea",
    name: "King Protea",
    shortDescription: "Statement exotic blooms with a sculptural crown.",
    description:
      "King protea is our most architectural exotic. Each head is a centrepiece. We source them with tight inner crowns so they travel well and open slowly. A little goes a long way — start with 0.5kg if you are designing for a private table.",
    pricePerKg: 88,
    images: [
      "https://images.unsplash.com/photo-1610397648930-477b8c7f0943?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1566404791232-af9fe0ae8f8b?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1597848212624-e6d5ae1ba0ba?auto=format&fit=crop&w=1400&q=80",
    ],
    type: "Exotic",
    color: "Pink",
    occasions: ["Anniversary", "Celebration", "Romance"],
    featured: true,
    popular: false,
    inStock: true,
    stockKg: 7,
    createdAt: "2026-11-02",
    rating: 4.8,
    reviewCount: 18,
    reviews: [
      {
        id: "r18",
        author: "Marisol G.",
        rating: 5,
        title: "A single stem stopped the room",
        body: "0.5kg was six generous heads. Packed like jewellery.",
        date: "2026-11-18",
      },
    ],
  },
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
=======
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
>>>>>>> ee36f4b55eed84251d4559a5ecda8f56eadc075f
    .slice(0, limit);
}

export const categories = [
<<<<<<< HEAD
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
=======
  { name: "Garden Roses", type: "Roses", blurb: "Classic and fragrant", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80" },
  { name: "Peonies", type: "Peonies", blurb: "Seasonal luxury", image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80" },
  { name: "Lilies", type: "Lilies", blurb: "Elegant and long-lasting", image: "https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=800&q=80" },
>>>>>>> ee36f4b55eed84251d4559a5ecda8f56eadc075f
];
