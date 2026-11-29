"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { getProductBySlug, getRelatedProducts } from "@/lib/products";
import { QuantitySelector } from "@/components/QuantitySelector";
import { ProductCard } from "@/components/ProductCard";
import { StarRating } from "@/components/StarRating";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { formatKg, formatPrice } from "@/lib/utils";
import { IconHeart } from "@/components/icons";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);
  const { addItem } = useCart();
  const { user, toggleWishlist, isWishlisted } = useAuth();
  const [kg, setKg] = useState(1);
  const [active, setActive] = useState(0);
  const total = useMemo(() => (product ? product.pricePerKg * kg : 0), [product, kg]);
  const related = product ? getRelatedProducts(product) : [];
  const wished = product ? isWishlisted(product.id) : false;

  if (!product) {
    return (
      <div className="px-8 py-24 text-center">
        <p className="font-serif text-4xl">This stem has left the cooler.</p>
        <Link href="/shop" className="btn-primary mt-6">
          Back to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <p className="text-xs text-muted">
        <Link href="/shop" className="hover:text-ink">Shop</Link> / {product.type} / {product.name}
      </p>
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-blush">
            <Image src={product.images[active]} alt={product.name} fill className="object-cover" priority />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {product.images.map((src, i) => (
              <button
                key={src + i}
                onClick={() => setActive(i)}
                className={`relative aspect-[4/3] overflow-hidden rounded-2xl ring-2 ${active === i ? "ring-gold" : "ring-transparent"}`}
              >
                <Image src={src} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold-deep">
            {product.type} · {product.color}
          </p>
          <h1 className="mt-2 font-serif text-5xl">{product.name}</h1>
          <div className="mt-3 flex items-center gap-3">
            <StarRating rating={product.rating} />
            <span className="text-sm text-muted">{product.rating} · {product.reviewCount} reviews</span>
          </div>
          <p className="mt-6 text-lg leading-relaxed text-muted">{product.description}</p>
          <div className="mt-8 rounded-3xl bg-white p-6 shadow-card">
            <div className="flex items-end justify-between">
              <div>
                <p className="font-serif text-4xl">{formatPrice(product.pricePerKg)}</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-muted">per kilogram</p>
              </div>
              <p className={`text-sm ${product.inStock ? "text-sage-deep" : "text-rose-deep"}`}>
                {product.inStock ? `In stock · ${formatKg(product.stockKg)} available` : "Currently unavailable"}
              </p>
            </div>
            <div className="mt-6">
              <p className="label">Select quantity (kg)</p>
              <QuantitySelector value={kg} max={product.stockKg} onChange={setKg} />
            </div>
            <div className="mt-6 flex flex-col gap-4 border-t border-rose-soft/50 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Total for {formatKg(kg)}</p>
                <p className="font-serif text-3xl">{formatPrice(total)}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="rounded-full border border-rose-soft p-3 text-rose-deep"
                  onClick={() => {
                    if (!user) {
                      window.location.href = `/login?next=/shop/${product.slug}`;
                      return;
                    }
                    toggleWishlist(product.id);
                  }}
                  aria-label="Wishlist"
                >
                  <IconHeart filled={wished} />
                </button>
                <button
                  className="btn-primary"
                  disabled={!product.inStock}
                  onClick={() => addItem(product.id, kg)}
                >
                  Add to cart
                </button>
              </div>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {product.occasions.map((o) => (
              <Link
                key={o}
                href={`/shop?occasion=${o}`}
                className="rounded-full bg-blush px-3 py-1 text-[11px] uppercase tracking-[0.14em]"
              >
                {o}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="font-serif text-4xl">Customer reviews</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {product.reviews.map((review) => (
            <blockquote key={review.id} className="rounded-3xl bg-white p-6 shadow-card">
              <StarRating rating={review.rating} />
              <p className="mt-3 font-serif text-2xl">{review.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{review.body}</p>
              <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-gold-deep">
                {review.author} · {review.date}
              </p>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-serif text-4xl">You may also love</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
