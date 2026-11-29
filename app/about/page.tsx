import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 md:px-8">
      <p className="text-[11px] uppercase tracking-[0.28em] text-gold-deep">The house</p>
      <h1 className="mt-3 font-serif text-5xl md:text-6xl">An atelier for flowers sold with honesty.</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        Bloom & Petal opened on Garden Lane in 2014. We buy at dawn, hydrate with patience, and sell by the kilogram so designers, hosts, and private clients can order exactly the volume they need — not a pre-tied bouquet they have to unmake.
      </p>
      <div className="relative mt-10 aspect-[16/8] overflow-hidden rounded-[2rem]">
        <Image
          src="https://images.unsplash.com/photo-1487530811176-3780de880c43?auto=format&fit=crop&w=1600&q=80"
          alt="Bloom & Petal atelier"
          fill
          className="object-cover"
        />
      </div>
      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <p className="leading-relaxed text-muted">
          Every lot is graded for stem length, petal integrity, and vase life. If a box is not atelier-standard, it does not reach the cooler. We work with a small group of farms in Ecuador, Holland, California, and the Hudson Valley.
        </p>
        <p className="leading-relaxed text-muted">
          Custom kilogram ordering is how florists actually work. We simply made it available to everyone — with live pricing, same-day Manhattan delivery, and a freshness guarantee written in plain language.
        </p>
      </div>
    </div>
  );
}
