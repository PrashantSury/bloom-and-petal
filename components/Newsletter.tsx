"use client";

import { FormEvent, useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setDone(true);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
      <div className="overflow-hidden rounded-[2.5rem] bg-blush px-8 py-14 text-center md:px-16">
        <p className="text-[11px] uppercase tracking-[0.28em] text-gold-deep">Stay in bloom</p>
        <h2 className="mt-3 font-serif text-4xl text-ink md:text-5xl">Notes from the atelier</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Peak harvests, last-minute wedding lots, and the occasional quiet sale — sent sparingly.
        </p>
        {done ? (
          <p className="mt-8 text-sage-deep">Thank you. We will write when the coolers are interesting.</p>
        ) : (
          <form onSubmit={onSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="flex-1 rounded-full border border-rose-soft bg-white px-5 py-3 text-sm outline-none focus:border-gold"
            />
            <button className="rounded-full bg-ink px-6 py-3 text-[11px] uppercase tracking-[0.18em] text-cream">
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
