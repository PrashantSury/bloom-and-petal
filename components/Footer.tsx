"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { CONTACT } from "@/lib/constants";

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setDone(true);
  };

  return (
    <footer className="mt-20 border-t border-rose-soft/50 bg-ink text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-4 md:px-8">
        <div>
          <p className="font-serif text-3xl">Bloom & Petal</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/70">
            A Greenwich Village atelier selling farm-fresh flowers by the kilogram — for homes, hotels, and celebrations.
          </p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Visit</p>
          <p className="mt-3 text-sm leading-relaxed text-cream/80">{CONTACT.address}</p>
          <p className="mt-2 text-sm text-cream/80">{CONTACT.hours}</p>
          <p className="mt-2 text-sm">
            <a href={`tel:${CONTACT.phone}`} className="hover:text-gold">
              {CONTACT.phone}
            </a>
            <br />
            <a href={`mailto:${CONTACT.email}`} className="hover:text-gold">
              {CONTACT.email}
            </a>
          </p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold">House</p>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            <li><Link href="/about" className="hover:text-gold">About us</Link></li>
            <li><Link href="/delivery" className="hover:text-gold">Delivery information</Link></li>
            <li><Link href="/faq" className="hover:text-gold">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-gold">Contact</Link></li>
            <li><Link href="/privacy" className="hover:text-gold">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-gold">Terms of service</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold">The list</p>
          <p className="mt-3 text-sm text-cream/70">Seasonal notes, atelier openings, and quiet sales.</p>
          {done ? (
            <p className="mt-4 text-sm text-gold">You are on the list. Welcome.</p>
          ) : (
            <form onSubmit={onSubmit} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full rounded-full border border-cream/20 bg-transparent px-4 py-2 text-sm outline-none placeholder:text-cream/40 focus:border-gold"
              />
              <button className="rounded-full bg-gold px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-ink">
                Join
              </button>
            </form>
          )}
          <div className="mt-6 flex gap-4 text-xs uppercase tracking-[0.18em] text-cream/70">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-gold">Instagram</a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-gold">Pinterest</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-gold">Facebook</a>
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10 py-6 text-center text-[11px] uppercase tracking-[0.18em] text-cream/50">
        © {new Date().getFullYear()} Bloom & Petal. All flowers picked with care.
      </div>
    </footer>
  );
}
