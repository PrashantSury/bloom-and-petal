"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function SignupPage() {
  const { signup } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    const err = signup(name, email, password);
    if (err) {
      setError(err);
      return;
    }
    router.push("/account");
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-serif text-5xl">Create an account</h1>
      <p className="mt-2 text-sm text-muted">Save addresses, wishlists, and order tracking.</p>
      <form onSubmit={onSubmit} className="mt-8 space-y-4 rounded-3xl bg-white p-8 shadow-card">
        <div>
          <label className="label">Full name</label>
          <input className="field" required value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className="label">Email</label>
          <input className="field" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label className="label">Password</label>
          <input className="field" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <p className="text-sm text-rose-deep">{error}</p>}
        <button className="btn-primary w-full">Sign up</button>
        <p className="text-center text-sm text-muted">
          Already with us? <Link href="/login" className="text-ink">Sign in</Link>
        </p>
      </form>
    </div>
  );
}
