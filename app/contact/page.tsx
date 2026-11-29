"use client";

import { FormEvent, useState } from "react";
import { CONTACT } from "@/lib/constants";

export default function ContactPage() {
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    if (!email.includes("@") || message.trim().length < 10) {
      setError("Please include a valid email and a message of at least 10 characters.");
      return;
    }
    setError("");
    setDone(true);
  };

  return (
    <div className="mx-auto grid max-w-5xl gap-12 px-4 py-16 md:grid-cols-2 md:px-8">
      <div>
        <h1 className="font-serif text-5xl">Write to the atelier</h1>
        <p className="mt-4 text-muted">{CONTACT.address}</p>
        <p className="mt-2 text-muted">{CONTACT.hours}</p>
        <p className="mt-2">{CONTACT.phone}<br />{CONTACT.email}</p>
      </div>
      {done ? (
        <p className="rounded-3xl bg-white p-8 font-serif text-3xl shadow-card">We have your note. A human will reply within one business day.</p>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4 rounded-3xl bg-white p-8 shadow-card">
          <div>
            <label className="label">Name</label>
            <input name="name" required className="field" />
          </div>
          <div>
            <label className="label">Email</label>
            <input name="email" type="email" required className="field" />
          </div>
          <div>
            <label className="label">Message</label>
            <textarea name="message" required rows={5} className="field" />
          </div>
          {error && <p className="text-sm text-rose-deep">{error}</p>}
          <button className="btn-primary">Send</button>
        </form>
      )}
    </div>
  );
}
