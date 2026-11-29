"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function ForgotPasswordPage() {
  const { requestReset } = useAuth();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setMessage(requestReset(email));
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-serif text-5xl">Reset password</h1>
      <form onSubmit={onSubmit} className="mt-8 space-y-4 rounded-3xl bg-white p-8 shadow-card">
        <div>
          <label className="label">Email</label>
          <input className="field" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        {message && <p className="text-sm text-sage-deep">{message}</p>}
        <button className="btn-primary w-full">Send reset link</button>
        <Link href="/login" className="block text-center text-sm text-muted">Back to sign in</Link>
      </form>
    </div>
  );
}
