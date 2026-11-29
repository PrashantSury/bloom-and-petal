"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { TIME_SLOTS } from "@/lib/constants";
import { CheckoutDraft, Order } from "@/lib/types";
import { cn, formatKg, formatPrice } from "@/lib/utils";

const steps = ["Contact & delivery", "Date & time", "Payment", "Review"];

const empty: CheckoutDraft = {
  name: "",
  email: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  postalCode: "",
  deliveryDate: "",
  timeSlot: TIME_SLOTS[2],
  paymentMethod: "card",
  createAccount: false,
  password: "",
  cardName: "",
  cardNumber: "",
  cardExpiry: "",
  cardCvc: "",
};

export default function CheckoutPage() {
  const { lines, subtotal, deliveryFee, total, clear } = useCart();
  const { user, signup, placeOrder } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<CheckoutDraft>({
    ...empty,
    name: user?.name ?? "",
    email: user?.email ?? "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (key: keyof CheckoutDraft, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const minDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + (d.getHours() >= 13 ? 1 : 0));
    return d.toISOString().slice(0, 10);
  }, []);

  const validate = () => {
    const next: Record<string, string> = {};
    if (step === 0) {
      if (!form.name.trim()) next.name = "Name is required.";
      if (!form.email.includes("@")) next.email = "A valid email is required.";
      if (form.phone.length < 8) next.phone = "Phone is required.";
      if (!form.line1.trim()) next.line1 = "Street address is required.";
      if (!form.city.trim()) next.city = "City is required.";
      if (!form.state.trim()) next.state = "State is required.";
      if (!form.postalCode.trim()) next.postalCode = "Postal code is required.";
      if (form.createAccount && !user && form.password.length < 6) {
        next.password = "Password must be at least 6 characters.";
      }
    }
    if (step === 1) {
      if (!form.deliveryDate) next.deliveryDate = "Choose a delivery date.";
      if (!form.timeSlot) next.timeSlot = "Choose a time slot.";
    }
    if (step === 2 && form.paymentMethod === "card") {
      if (!form.cardName.trim()) next.cardName = "Name on card is required.";
      if (form.cardNumber.replace(/\s/g, "").length < 16) next.cardNumber = "Enter a 16-digit card number.";
      if (!/^\d{2}\/\d{2}$/.test(form.cardExpiry)) next.cardExpiry = "Use MM/YY.";
      if (form.cardCvc.length < 3) next.cardCvc = "CVC is required.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const nextStep = () => {
    if (validate()) setStep((s) => Math.min(s + 1, 3));
  };

  const place = (e: FormEvent) => {
    e.preventDefault();
    if (!validate() || lines.length === 0) return;
    if (form.createAccount && !user) {
      const err = signup(form.name, form.email, form.password);
      if (err) {
        setErrors({ password: err });
        setStep(0);
        return;
      }
    }
    const order: Order = {
      id: `BP-${Math.floor(20000 + Math.random() * 70000)}`,
      userId: user?.id,
      email: form.email,
      createdAt: new Date().toISOString(),
      status: "Processing",
      items: lines.map((line) => ({
        productId: line.product.id,
        name: line.product.name,
        image: line.product.images[0],
        kg: line.kg,
        unitPrice: line.unitPrice,
        subtotal: line.subtotal,
      })),
      subtotal,
      deliveryFee,
      total,
      deliveryDate: form.deliveryDate,
      timeSlot: form.timeSlot,
      paymentMethod: form.paymentMethod,
      guest: !user && !form.createAccount,
      address: {
        fullName: form.name,
        phone: form.phone,
        line1: form.line1,
        line2: form.line2,
        city: form.city,
        state: form.state,
        postalCode: form.postalCode,
      },
    };
    placeOrder(order);
    clear();
    sessionStorage.setItem("bp-last-order", order.id);
    router.push(`/checkout/confirmation?order=${order.id}`);
  };

  if (lines.length === 0) {
    return (
      <div className="px-8 py-24 text-center">
        <p className="font-serif text-4xl">Your bag is empty.</p>
        <Link href="/shop" className="btn-primary mt-6">Shop flowers</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-8">
      <h1 className="font-serif text-5xl">Checkout</h1>
      <div className="mt-6 flex flex-wrap gap-3">
        {steps.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => i < step && setStep(i)}
            className={cn(
              "rounded-full px-4 py-1.5 text-[11px] uppercase tracking-[0.16em]",
              i === step ? "bg-ink text-cream" : i < step ? "bg-sage-mist text-sage-deep" : "bg-white text-muted"
            )}
          >
            {i + 1}. {label}
          </button>
        ))}
      </div>

      <form onSubmit={place} className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
        <div className="rounded-3xl bg-white p-6 shadow-card md:p-8">
          {step === 0 && (
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Full name" error={errors.name}><input className="field" value={form.name} onChange={(e) => set("name", e.target.value)} /></Field>
              <Field label="Email" error={errors.email}><input className="field" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} /></Field>
              <Field label="Phone" error={errors.phone}><input className="field" value={form.phone} onChange={(e) => set("phone", e.target.value)} /></Field>
              <Field label="Street address" error={errors.line1} className="md:col-span-2"><input className="field" value={form.line1} onChange={(e) => set("line1", e.target.value)} /></Field>
              <Field label="Apt / suite" className="md:col-span-2"><input className="field" value={form.line2} onChange={(e) => set("line2", e.target.value)} /></Field>
              <Field label="City" error={errors.city}><input className="field" value={form.city} onChange={(e) => set("city", e.target.value)} /></Field>
              <Field label="State" error={errors.state}><input className="field" value={form.state} onChange={(e) => set("state", e.target.value)} /></Field>
              <Field label="Postal code" error={errors.postalCode}><input className="field" value={form.postalCode} onChange={(e) => set("postalCode", e.target.value)} /></Field>
              {!user && (
                <div className="md:col-span-2 rounded-2xl bg-blush/60 p-4">
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={form.createAccount} onChange={(e) => set("createAccount", e.target.checked)} />
                    Create an account to track this order
                  </label>
                  {form.createAccount && (
                    <Field label="Password" error={errors.password} className="mt-3">
                      <input className="field" type="password" value={form.password} onChange={(e) => set("password", e.target.value)} />
                    </Field>
                  )}
                  <p className="mt-2 text-xs text-muted">Guest checkout is available — you can skip an account.</p>
                </div>
              )}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <Field label="Delivery date" error={errors.deliveryDate}>
                <input className="field" type="date" min={minDate} value={form.deliveryDate} onChange={(e) => set("deliveryDate", e.target.value)} />
              </Field>
              <div>
                <p className="label">Time slot</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => set("timeSlot", slot)}
                      className={cn(
                        "rounded-2xl border px-4 py-3 text-left text-sm",
                        form.timeSlot === slot ? "border-ink bg-ink text-cream" : "border-rose-soft bg-white"
                      )}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <p className="label">Payment method</p>
              <div className="flex gap-3">
                {(["card", "cod"] as const).map((method) => (
                  <button
                    type="button"
                    key={method}
                    onClick={() => set("paymentMethod", method)}
                    className={cn(
                      "rounded-full px-5 py-2 text-[11px] uppercase tracking-[0.16em]",
                      form.paymentMethod === method ? "bg-ink text-cream" : "bg-blush"
                    )}
                  >
                    {method === "card" ? "Card (Stripe-style)" : "Pay on delivery"}
                  </button>
                ))}
              </div>
              {form.paymentMethod === "card" && (
                <div className="rounded-3xl border border-rose-soft bg-gradient-to-br from-ink to-rose-deep p-6 text-cream">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Bloom & Petal · Secure</p>
                  <div className="mt-6 grid gap-3">
                    <input className="rounded-xl bg-white/10 px-4 py-3 outline-none placeholder:text-cream/50" placeholder="Name on card" value={form.cardName} onChange={(e) => set("cardName", e.target.value)} />
                    {errors.cardName && <Error>{errors.cardName}</Error>}
                    <input className="rounded-xl bg-white/10 px-4 py-3 outline-none placeholder:text-cream/50" placeholder="ACCT-000015" value={form.cardNumber} onChange={(e) => set("cardNumber", e.target.value)} />
                    {errors.cardNumber && <Error>{errors.cardNumber}</Error>}
                    <div className="grid grid-cols-2 gap-3">
                      <input className="rounded-xl bg-white/10 px-4 py-3 outline-none placeholder:text-cream/50" placeholder="MM/YY" value={form.cardExpiry} onChange={(e) => set("cardExpiry", e.target.value)} />
                      <input className="rounded-xl bg-white/10 px-4 py-3 outline-none placeholder:text-cream/50" placeholder="CVC" value={form.cardCvc} onChange={(e) => set("cardCvc", e.target.value)} />
                    </div>
                    {(errors.cardExpiry || errors.cardCvc) && <Error>{errors.cardExpiry || errors.cardCvc}</Error>}
                  </div>
                  <p className="mt-4 text-xs text-cream/70">Demo only — no charge is made. Replace with Stripe Elements in production.</p>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 text-sm">
              <h2 className="font-serif text-3xl">Review your order</h2>
              <p><strong>Deliver to</strong> {form.name}, {form.line1}, {form.city} {form.postalCode}</p>
              <p><strong>When</strong> {form.deliveryDate} · {form.timeSlot}</p>
              <p><strong>Pay</strong> {form.paymentMethod === "card" ? "Card" : "On delivery"}</p>
              <ul className="divide-y divide-rose-soft/40">
                {lines.map((line) => (
                  <li key={line.product.id} className="flex justify-between py-2">
                    <span>{line.product.name} · {formatKg(line.kg)}</span>
                    <span>{formatPrice(line.subtotal)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 flex justify-between">
            {step > 0 ? (
              <button type="button" className="btn-ghost" onClick={() => setStep((s) => s - 1)}>
                Back
              </button>
            ) : (
              <span />
            )}
            {step < 3 ? (
              <button type="button" className="btn-primary" onClick={nextStep}>
                Continue
              </button>
            ) : (
              <button type="submit" className="btn-primary">
                Place order
              </button>
            )}
          </div>
        </div>

        <aside className="h-fit rounded-3xl bg-white p-6 shadow-card">
          <h2 className="font-serif text-2xl">Summary</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {lines.map((line) => (
              <li key={line.product.id} className="flex justify-between gap-3">
                <span>{line.product.name} · {formatKg(line.kg)}</span>
                <span>{formatPrice(line.subtotal)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-1 border-t border-rose-soft/50 pt-4 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between"><span>Delivery</span><span>{deliveryFee === 0 ? "Complimentary" : formatPrice(deliveryFee)}</span></div>
            <div className="flex justify-between font-serif text-2xl"><span>Total</span><span>{formatPrice(total)}</span></div>
          </div>
        </aside>
      </form>
    </div>
  );
}

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="label">{label}</label>
      {children}
      {error && <Error>{error}</Error>}
    </div>
  );
}

function Error({ children }: { children: React.ReactNode }) {
  return <p className="mt-1 text-xs text-rose-deep">{children}</p>;
}
