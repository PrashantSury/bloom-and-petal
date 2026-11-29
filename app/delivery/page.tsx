import type { Metadata } from "next";
import { FREE_DELIVERY_THRESHOLD } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = { title: "Delivery" };

export default function DeliveryPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:px-8">
      <h1 className="font-serif text-5xl">Delivery information</h1>
      <div className="mt-8 space-y-6 text-muted leading-relaxed">
        <p>Same-day delivery is available across Manhattan and nearby Brooklyn and Queens for orders placed before 1:00 PM.</p>
        <p>A {formatPrice(14)} courier fee applies under {formatPrice(FREE_DELIVERY_THRESHOLD)}. Above that threshold, delivery is complimentary within our zone.</p>
        <p>Choose a two-hour window at checkout. Stems travel in water and insulated crates. Someone should be present to receive the cooler.</p>
        <p>Sunday deliveries are limited. Large event lots (over 15 kg) should be booked 48 hours ahead so we can source a dedicated van.</p>
      </div>
    </div>
  );
}
