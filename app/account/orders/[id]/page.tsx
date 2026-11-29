"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { formatKg, formatPrice } from "@/lib/utils";

const pipeline = ["Processing", "Arranged", "Out for delivery", "Delivered"] as const;

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { getOrder } = useAuth();
  const order = getOrder(id);

  if (!order) {
    return (
      <div className="px-8 py-24 text-center">
        <p className="font-serif text-4xl">Order not found.</p>
        <Link href="/account" className="btn-primary mt-6">Back to account</Link>
      </div>
    );
  }

  const idx = pipeline.indexOf(order.status as (typeof pipeline)[number]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-8">
      <Link href="/account?tab=orders" className="text-xs uppercase tracking-[0.16em] text-muted">
        ← Orders
      </Link>
      <h1 className="mt-4 font-serif text-5xl">{order.id}</h1>
      <p className="mt-2 text-muted">
        Placed {new Date(order.createdAt).toLocaleString()} · {formatPrice(order.total)}
      </p>

      <div className="mt-8 grid grid-cols-4 gap-2">
        {pipeline.map((step, i) => (
          <div key={step} className="text-center">
            <div className={`mx-auto h-2 rounded-full ${i <= idx ? "bg-sage" : "bg-rose-soft"}`} />
            <p className="mt-2 text-[10px] uppercase tracking-[0.12em] text-muted">{step}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 space-y-4 rounded-3xl bg-white p-6 shadow-card">
        {order.items.map((item) => (
          <div key={item.productId} className="flex gap-4">
            <div className="relative h-20 w-16 overflow-hidden rounded-xl">
              <Image src={item.image} alt="" fill className="object-cover" />
            </div>
            <div className="flex-1">
              <p className="font-serif text-xl">{item.name}</p>
              <p className="text-sm text-muted">{formatKg(item.kg)} · {formatPrice(item.unitPrice)} / kg</p>
            </div>
            <p>{formatPrice(item.subtotal)}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-3xl bg-blush p-6 text-sm">
        <p><strong>Deliver to</strong> {order.address.fullName}, {order.address.line1}, {order.address.city}</p>
        <p className="mt-2"><strong>Window</strong> {order.deliveryDate} · {order.timeSlot}</p>
      </div>
    </div>
  );
}
