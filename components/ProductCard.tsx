"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { IconHeart } from "./icons";
import { StarRating } from "./StarRating";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { user, toggleWishlist, isWishlisted } = useAuth();
  const wished = isWishlisted(product.id);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Link href={`/shop/${product.slug}`}>
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        </Link>
        <button
          type="button"
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => {
            if (!user) {
              window.location.href = "/login?next=/shop";
              return;
            }
            toggleWishlist(product.id);
          }}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-rose-deep shadow-sm backdrop-blur transition hover:scale-105"
        >
          <IconHeart filled={wished} />
        </button>
        {!product.inStock && (
          <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-cream">
            Sold out
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold-deep">
          {product.type} · {product.color}
        </p>
        <Link href={`/shop/${product.slug}`} className="mt-1 font-serif text-2xl text-ink">
          {product.name}
        </Link>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">
          {product.shortDescription}
        </p>
        <div className="mt-3 flex items-center gap-2">
          <StarRating rating={product.rating} />
          <span className="text-xs text-muted">({product.reviewCount})</span>
        </div>
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="font-serif text-xl text-ink">{formatPrice(product.pricePerKg)}</p>
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted">per kg</p>
          </div>
          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addItem(product.id, 0.5)}
            className="rounded-full bg-ink px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-cream transition hover:bg-rose-deep disabled:opacity-40"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
