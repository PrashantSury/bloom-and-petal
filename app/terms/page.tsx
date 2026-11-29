import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-4 px-4 py-16 leading-relaxed text-muted md:px-8">
      <h1 className="font-serif text-5xl text-ink">Terms of service</h1>
      <p>By placing an order you confirm that someone can receive perishable stems at the chosen window. Title passes on delivery.</p>
      <p>Minimum order is 0.5 kg per variety. Prices are per kilogram and shown before you add to cart. Same-day cut-off is 1:00 PM in our delivery zone.</p>
      <p>This website is a fully functional demonstration. Card details entered on the checkout screen are not processed.</p>
    </article>
  );
}
