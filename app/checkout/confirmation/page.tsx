"use client";

import Link from "next/link";
import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { formatKg, formatPrice } from "@/lib/utils";

function ConfirmationInner() {
  const params = useSearchParams();
  const id = params.get("order") ?? "";
  const { getOrder } = useAuth();
  const order = useMemo(() => getOrder(id), [getOrder, id]);

  if (!order) {
    return (
      <div className="px-8 py-24 text-center">
        <p className="font-serif text-4xl">We could not find that order.</p>
        <Link href="/shop" className="btn-primary mt-6">Continue shopping</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:px-8">
      <p className="text-[11px] uppercase tracking-[0.28em] text-gold-deep">Thank you</p>
      <h1 className="mt-3 font-serif text-5xl">Your flowers are being arranged.</h1>
      <p className="mt-4 text-muted">
        Order <strong>{order.id}</strong> is confirmed. A receipt has been noted for {order.email}.
      </p>
      <div className="mt-10 rounded-3xl bg-white p-8 shadow-card">
        <div className="grid gap-4 text-sm md:grid-cols-2">
          <p><span className="text-muted">Status</span><br />{order.status}</p>
          <p><span className="text-muted">Delivery</span><br />{order.deliveryDate} · {order.timeSlot}</p>
          <p><span className="text-muted">Address</span><br />{order.address.line1}, {order.address.city}</p>
          <p><span className="text-muted">Payment</span><br />{order.paymentMethod === "card" ? "Card" : "Pay on delivery"}</p>
        </div>
        <ul className="mt-6 divide-y divide-rose-soft/40 text-sm">
          {order.items.map((item) => (
            <li key={item.productId} className="flex justify-between py-3">
              <span>{item.name} · {formatKg(item.kg)}</span>
              <span>{formatPrice(item.subtotal)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between font-serif text-2xl">
          <span>Total</span>
          <span>{formatPrice(order.total)}</span>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/account?tab=orders" className="btn-primary">View in account</Link>
        <Link href="/shop" className="btn-ghost">Continue shopping</Link>
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<p className="p-20 text-center text-muted">Confirming…</p>}>
      <ConfirmationInner />
    </Suspense>
  );
}
