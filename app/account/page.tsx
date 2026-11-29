"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getProductById } from "@/lib/products";
import { formatPrice, cn } from "@/lib/utils";
import { Address } from "@/lib/types";

const tabs = [
  { id: "orders", label: "Orders" },
  { id: "addresses", label: "Addresses" },
  { id: "wishlist", label: "Wishlist" },
];

function AccountInner() {
  const { user, logout, orders, saveAddress, removeAddress, toggleWishlist } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const tab = params.get("tab") || "orders";
  const [form, setForm] = useState({
    label: "Home",
    fullName: user?.name ?? "",
    phone: "",
    line1: "",
    city: "",
    state: "",
    postalCode: "",
  });

  const mine = useMemo(
    () => orders.filter((o) => o.userId === user?.id || o.email === user?.email),
    [orders, user]
  );

  if (!user) {
    return (
      <div className="px-8 py-24 text-center">
        <p className="font-serif text-4xl">Sign in to your atelier account</p>
        <Link href="/login" className="btn-primary mt-6">Sign in</Link>
      </div>
    );
  }

  const onAddress = (e: FormEvent) => {
    e.preventDefault();
    const address: Address = {
      id: `a-${Date.now()}`,
      ...form,
    };
    saveAddress(address);
    setForm({ ...form, line1: "", city: "", state: "", postalCode: "", phone: "" });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold-deep">Member</p>
          <h1 className="font-serif text-5xl">{user.name}</h1>
          <p className="text-muted">{user.email}</p>
        </div>
        <button
          className="btn-ghost"
          onClick={() => {
            logout();
            router.push("/");
          }}
        >
          Sign out
        </button>
      </div>

      <div className="mt-8 flex gap-2">
        {tabs.map((t) => (
          <Link
            key={t.id}
            href={`/account?tab=${t.id}`}
            className={cn(
              "rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.16em]",
              tab === t.id ? "bg-ink text-cream" : "bg-white"
            )}
          >
            {t.label}
          </Link>
        ))}
      </div>

      {tab === "orders" && (
        <div className="mt-8 space-y-4">
          {mine.length === 0 && <p className="text-muted">No orders yet.</p>}
          {mine.map((order) => (
            <Link
              key={order.id}
              href={`/account/orders/${order.id}`}
              className="block rounded-3xl bg-white p-6 shadow-card transition hover:-translate-y-0.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-serif text-2xl">{order.id}</p>
                <span className="rounded-full bg-sage-mist px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-sage-deep">
                  {order.status}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted">
                {new Date(order.createdAt).toLocaleDateString()} · {formatPrice(order.total)} · {order.items.length} item(s)
              </p>
            </Link>
          ))}
        </div>
      )}

      {tab === "addresses" && (
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <form onSubmit={onAddress} className="space-y-3 rounded-3xl bg-white p-6 shadow-card">
            <h2 className="font-serif text-2xl">Save an address</h2>
            {(["label", "fullName", "phone", "line1", "city", "state", "postalCode"] as const).map((key) => (
              <div key={key}>
                <label className="label">{key}</label>
                <input
                  className="field"
                  required={key !== "label"}
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                />
              </div>
            ))}
            <button className="btn-primary">Save address</button>
          </form>
          <div className="space-y-4">
            {user.addresses.map((a) => (
              <div key={a.id} className="rounded-3xl bg-white p-6 shadow-card">
                <p className="text-[11px] uppercase tracking-[0.16em] text-gold-deep">{a.label}</p>
                <p className="mt-1 font-serif text-2xl">{a.fullName}</p>
                <p className="text-sm text-muted">
                  {a.line1}, {a.city} {a.state} {a.postalCode}
                </p>
                <button className="mt-3 text-[11px] uppercase tracking-[0.14em] text-rose-deep" onClick={() => removeAddress(a.id)}>
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "wishlist" && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {user.wishlist.length === 0 && <p className="text-muted">Your wishlist is quiet.</p>}
          {user.wishlist.map((id) => {
            const product = getProductById(id);
            if (!product) return null;
            return (
              <div key={id} className="overflow-hidden rounded-3xl bg-white shadow-card">
                <Link href={`/shop/${product.slug}`} className="relative block aspect-[4/5]">
                  <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                </Link>
                <div className="p-5">
                  <p className="font-serif text-2xl">{product.name}</p>
                  <p className="text-sm text-muted">{formatPrice(product.pricePerKg)} / kg</p>
                  <button className="mt-3 text-[11px] uppercase tracking-[0.14em] text-rose-deep" onClick={() => toggleWishlist(id)}>
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense>
      <AccountInner />
    </Suspense>
  );
}
