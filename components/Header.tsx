"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { IconBag, IconClose, IconHeart, IconMenu, IconSearch, IconUser } from "./icons";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/delivery", label: "Delivery" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const { count, openCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [mobile, setMobile] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    const query = q.trim();
    router.push(query ? `/shop?q=${encodeURIComponent(query)}` : "/shop");
    setSearchOpen(false);
    setMobile(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-rose-soft/40 bg-cream/90 backdrop-blur-md">
      <div className="bg-ink text-center text-[11px] uppercase tracking-[0.22em] text-cream/90">
        <p className="px-4 py-2">Same-day delivery in Manhattan · Freshness guaranteed · Custom quantities from 0.5 kg</p>
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 md:px-8">
        <button
          className="md:hidden"
          aria-label="Open menu"
          onClick={() => setMobile(true)}
        >
          <IconMenu />
        </button>
        <Link href="/" className="flex-1 md:flex-none">
          <p className="font-serif text-2xl tracking-tight text-ink md:text-3xl">Bloom & Petal</p>
          <p className="hidden text-[10px] uppercase tracking-[0.28em] text-gold-deep sm:block">
            Fresh flowers by the kilogram
          </p>
        </Link>
        <nav className="hidden flex-1 items-center justify-center gap-8 text-[12px] uppercase tracking-[0.2em] text-ink md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-rose-deep">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            aria-label="Search"
            className="rounded-full p-2 hover:bg-blush"
            onClick={() => setSearchOpen((v) => !v)}
          >
            <IconSearch />
          </button>
          <Link href={user ? "/account" : "/login"} aria-label="Account" className="rounded-full p-2 hover:bg-blush">
            <IconUser />
          </Link>
          <Link href="/account?tab=wishlist" aria-label="Wishlist" className="hidden rounded-full p-2 hover:bg-blush sm:block">
            <IconHeart />
          </Link>
          <button
            aria-label="Open cart"
            onClick={openCart}
            className="relative rounded-full p-2 hover:bg-blush"
          >
            <IconBag />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-deep px-1 text-[10px] text-white">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
      <form
        onSubmit={onSearch}
        className={cn(
          "mx-auto max-w-7xl overflow-hidden px-4 transition-all md:px-8",
          searchOpen ? "max-h-24 pb-4" : "max-h-0"
        )}
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search flowers by name…"
          className="w-full rounded-full border border-rose-soft bg-white px-5 py-3 text-sm outline-none focus:border-gold"
        />
      </form>

      {mobile && (
        <div className="fixed inset-0 z-50 bg-ink/40 md:hidden" onClick={() => setMobile(false)}>
          <div
            className="h-full w-72 bg-cream p-6 shadow-soft"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-8 flex items-center justify-between">
              <p className="font-serif text-2xl">Bloom & Petal</p>
              <button onClick={() => setMobile(false)} aria-label="Close menu">
                <IconClose />
              </button>
            </div>
            <nav className="flex flex-col gap-4 text-sm uppercase tracking-[0.18em]">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setMobile(false)}>
                  {item.label}
                </Link>
              ))}
              <Link href="/account" onClick={() => setMobile(false)}>
                Account
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
