import Image from "next/image";
import Link from "next/link";
import { categories, products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { Newsletter } from "@/components/Newsletter";
import { IconCheck } from "@/components/icons";

const featured = products.filter((p) => p.featured);
const badges = [
  { title: "Freshness guarantee", body: "If a stem disappoints, we replace it the same day." },
  { title: "Same-day delivery", body: "Order by 1pm for Manhattan and nearby boroughs." },
  { title: "Custom quantities", body: "From 0.5 kg to full event lots — priced clearly per kilogram." },
];

export default function HomePage() {
  return (
    <div className="bg-petal-wash">
      <section className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:px-8 md:py-20">
        <div>
          <p className="text-[11px] uppercase tracking-[0.32em] text-gold-deep">Greenwich Village atelier</p>
          <h1 className="mt-4 font-serif text-5xl leading-[0.95] text-ink md:text-7xl">
            Flowers, measured with intention.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            Bloom & Petal sells farm-fresh stems by the kilogram — so you can fill a single vase or an entire ceremony with the same dawn-cut quality.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="btn-primary">
              Shop fresh flowers
            </Link>
            <Link href="/about" className="btn-ghost">
              The atelier
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-soft md:aspect-[5/6]">
          <Image
            src="https://images.unsplash.com/photo-1516565349308-c76fe36a115c?auto=format&fit=crop&w=1600&q=80"
            alt="A lush arrangement of garden roses"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute bottom-6 left-6 right-6 rounded-3xl bg-cream/90 p-5 backdrop-blur">
            <p className="font-serif text-2xl">Today’s coolers</p>
            <p className="text-sm text-muted">Peonies at peak · Ivory roses · King protea</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 md:grid-cols-3 md:px-8">
        {badges.map((badge) => (
          <div key={badge.title} className="rounded-3xl border border-rose-soft/60 bg-white/70 p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-mist text-sage-deep">
              <IconCheck />
            </div>
            <h3 className="mt-4 font-serif text-2xl">{badge.title}</h3>
            <p className="mt-2 text-sm text-muted">{badge.body}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold-deep">This week</p>
            <h2 className="mt-2 font-serif text-4xl md:text-5xl">Featured stems</h2>
          </div>
          <Link href="/shop" className="hidden text-[11px] uppercase tracking-[0.18em] md:inline">
            View all →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.slice(0, 6).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <p className="text-[11px] uppercase tracking-[0.28em] text-gold-deep">Browse by house</p>
        <h2 className="mt-2 font-serif text-4xl md:text-5xl">Popular categories</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group relative block aspect-[5/3] overflow-hidden rounded-[2rem]"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-cream">
                <h3 className="font-serif text-3xl">{cat.name}</h3>
                <p className="text-sm text-cream/80">{cat.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
