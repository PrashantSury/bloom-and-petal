"use client";

import { useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { FLOWER_COLORS, FLOWER_TYPES, OCCASIONS } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import { Occasion } from "@/lib/types";
import { Suspense } from "react";

function ShopInner() {
  const params = useSearchParams();
  const router = useRouter();
  const q = params.get("q") ?? "";
  const type = params.get("type") ?? "";
  const color = params.get("color") ?? "";
  const occasion = params.get("occasion") ?? "";
  const min = Number(params.get("min") ?? 0);
  const max = Number(params.get("max") ?? 200);
  const sort = params.get("sort") ?? "popularity";

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (!value || value === "all") next.delete(key);
    else next.set(key, value);
    router.push(`/shop?${next.toString()}`);
  };

  const filtered = useMemo(() => {
    let list = [...products];
    if (q) {
      const needle = q.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(needle));
    }
    if (type) list = list.filter((p) => p.type === type);
    if (color) list = list.filter((p) => p.color === color);
    if (occasion) list = list.filter((p) => p.occasions.includes(occasion as Occasion));
    list = list.filter((p) => p.pricePerKg >= min && p.pricePerKg <= max);
    if (sort === "price-asc") list.sort((a, b) => a.pricePerKg - b.pricePerKg);
    else if (sort === "price-desc") list.sort((a, b) => b.pricePerKg - a.pricePerKg);
    else if (sort === "newest") list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    else list.sort((a, b) => Number(b.popular) - Number(a.popular) || b.reviewCount - a.reviewCount);
    return list;
  }, [q, type, color, occasion, min, max, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <p className="text-[11px] uppercase tracking-[0.28em] text-gold-deep">The coolers</p>
      <h1 className="mt-2 font-serif text-5xl">Shop fresh flowers</h1>
      <p className="mt-3 max-w-2xl text-muted">
        Every stem is priced per kilogram. Filter by type, colour, and occasion — then choose the exact weight you need.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="h-fit space-y-6 rounded-3xl bg-white p-6 shadow-card">
          <div>
            <label className="label">Search by name</label>
            <input
              className="field"
              defaultValue={q}
              placeholder="Rose, lily, peony…"
              onKeyDown={(e) => {
                if (e.key === "Enter") setParam("q", (e.target as HTMLInputElement).value);
              }}
            />
          </div>
          <div>
            <label className="label">Flower type</label>
            <select className="field" value={type || "all"} onChange={(e) => setParam("type", e.target.value)}>
              <option value="all">All types</option>
              {FLOWER_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Colour</label>
            <select className="field" value={color || "all"} onChange={(e) => setParam("color", e.target.value)}>
              <option value="all">All colours</option>
              {FLOWER_COLORS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Occasion</label>
            <select className="field" value={occasion || "all"} onChange={(e) => setParam("occasion", e.target.value)}>
              <option value="all">All occasions</option>
              {OCCASIONS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Max price / kg · {formatPrice(max || 200)}</label>
            <input
              type="range"
              min={15}
              max={120}
              value={max || 200}
              onChange={(e) => setParam("max", e.target.value)}
              className="w-full accent-rose-deep"
            />
          </div>
        </aside>

        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">{filtered.length} varieties</p>
            <select className="field max-w-xs" value={sort} onChange={(e) => setParam("sort", e.target.value)}>
              <option value="popularity">Popularity</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
          {filtered.length === 0 ? (
            <p className="rounded-3xl bg-white p-10 text-center text-muted">No stems match those filters.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="p-20 text-center text-muted">Opening the coolers…</div>}>
      <ShopInner />
    </Suspense>
  );
}
