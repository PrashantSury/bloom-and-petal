"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { QuantitySelector } from "@/components/QuantitySelector";
import { formatKg, formatPrice } from "@/lib/utils";
import { FREE_DELIVERY_THRESHOLD } from "@/lib/constants";

export default function CartPage() {
  const { lines, updateKg, removeItem, subtotal, deliveryFee, total } = useCart();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <h1 className="font-serif text-5xl">Your bag</h1>
      {lines.length === 0 ? (
        <div className="mt-10 rounded-3xl bg-white p-12 text-center shadow-card">
          <p className="text-muted">Nothing here yet.</p>
          <Link href="/shop" className="btn-primary mt-6">
            Shop fresh flowers
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            {lines.map((line) => (
              <div key={line.product.id} className="flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-card sm:flex-row">
                <div className="relative h-40 w-full overflow-hidden rounded-2xl sm:h-32 sm:w-28">
                  <Image src={line.product.images[0]} alt="" fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <Link href={`/shop/${line.product.slug}`} className="font-serif text-2xl">
                    {line.product.name}
                  </Link>
                  <p className="text-sm text-muted">
                    {formatPrice(line.unitPrice)} / kg · selected {formatKg(line.kg)}
                  </p>
                  <div className="mt-3">
                    <QuantitySelector
                      compact
                      value={line.kg}
                      max={line.product.stockKg}
                      onChange={(kg) => updateKg(line.product.id, kg)}
                    />
                  </div>
                </div>
                <div className="flex items-start justify-between sm:flex-col sm:items-end">
                  <p className="font-serif text-2xl">{formatPrice(line.subtotal)}</p>
                  <button className="text-[11px] uppercase tracking-[0.14em] text-rose-deep" onClick={() => removeItem(line.product.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <aside className="h-fit rounded-3xl bg-white p-6 shadow-card">
            <h2 className="font-serif text-2xl">Order summary</h2>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? "Complimentary" : formatPrice(deliveryFee)}</span>
              </div>
            </div>
            {subtotal < FREE_DELIVERY_THRESHOLD && (
              <p className="mt-3 text-xs text-sage-deep">
                Complimentary delivery from {formatPrice(FREE_DELIVERY_THRESHOLD)}.
              </p>
            )}
            <div className="mt-4 flex justify-between border-t border-rose-soft/50 pt-4 font-serif text-2xl">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <Link href="/checkout" className="btn-primary mt-6 w-full">
              Continue to checkout
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
