"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatKg, formatPrice } from "@/lib/utils";
import { IconClose } from "./icons";
import { QuantitySelector } from "./QuantitySelector";
import { FREE_DELIVERY_THRESHOLD } from "@/lib/constants";

export function CartDrawer() {
  const { isOpen, closeCart, lines, updateKg, removeItem, subtotal, deliveryFee, total } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-ink/40" onClick={closeCart}>
      <aside
        className="flex h-full w-full max-w-md flex-col bg-cream shadow-soft animate-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-rose-soft/50 px-6 py-5">
          <div>
            <p className="font-serif text-2xl">Your atelier bag</p>
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted">Custom quantities in kilograms</p>
          </div>
          <button onClick={closeCart} aria-label="Close cart">
            <IconClose />
          </button>
        </div>
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          {lines.length === 0 && (
            <p className="text-sm text-muted">Your bag is empty. The coolers are full.</p>
          )}
          {lines.map((line) => (
            <div key={line.product.id} className="flex gap-4 border-b border-rose-soft/40 pb-5">
              <div className="relative h-24 w-20 overflow-hidden rounded-2xl">
                <Image src={line.product.images[0]} alt="" fill className="object-cover" />
              </div>
              <div className="flex-1">
                <Link href={`/shop/${line.product.slug}`} onClick={closeCart} className="font-serif text-lg">
                  {line.product.name}
                </Link>
                <p className="text-xs text-muted">{formatPrice(line.unitPrice)} / kg · {formatKg(line.kg)}</p>
                <div className="mt-2 scale-90 origin-left">
                  <QuantitySelector
                    compact
                    value={line.kg}
                    max={line.product.stockKg}
                    onChange={(kg) => updateKg(line.product.id, kg)}
                  />
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <p className="text-sm">{formatPrice(line.subtotal)}</p>
                  <button
                    className="text-[11px] uppercase tracking-[0.14em] text-rose-deep"
                    onClick={() => removeItem(line.product.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-rose-soft/50 px-6 py-5">
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="mt-1 flex justify-between text-sm">
            <span>Delivery</span>
            <span>{deliveryFee === 0 ? "Complimentary" : formatPrice(deliveryFee)}</span>
          </div>
          {subtotal > 0 && subtotal < FREE_DELIVERY_THRESHOLD && (
            <p className="mt-2 text-xs text-sage-deep">
              Add {formatPrice(FREE_DELIVERY_THRESHOLD - subtotal)} for complimentary delivery.
            </p>
          )}
          <div className="mt-3 flex justify-between font-serif text-2xl">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <Link
            href="/cart"
            onClick={closeCart}
            className="mt-4 block rounded-full border border-ink py-3 text-center text-[11px] uppercase tracking-[0.18em]"
          >
            Review bag
          </Link>
          <Link
            href="/checkout"
            onClick={closeCart}
            className="mt-2 block rounded-full bg-ink py-3 text-center text-[11px] uppercase tracking-[0.18em] text-cream"
          >
            Checkout
          </Link>
        </div>
      </aside>
    </div>
  );
}
