import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-4 px-4 py-16 leading-relaxed text-muted md:px-8">
      <h1 className="font-serif text-5xl text-ink">Privacy policy</h1>
      <p>Bloom & Petal collects only what we need to deliver flowers: name, contact details, address, and order history. Payment details in this demo never leave your browser and are not stored.</p>
      <p>We do not sell personal data. Newsletter addresses are used solely for atelier notes and may be unsubscribed at any time.</p>
      <p>This storefront currently keeps account data in your browser’s local storage for demonstration. A production deployment would use a secured server and encrypted payment processing (Stripe).</p>
    </article>
  );
}
