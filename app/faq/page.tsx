import type { Metadata } from "next";

export const metadata: Metadata = { title: "FAQ" };

const faqs = [
  {
    q: "Why do you sell flowers by the kilogram?",
    a: "It is how farms and florists already trade. Pricing per kilogram is transparent, and you can scale from a single vase (0.5 kg) to a ceremony wall without changing vendors.",
  },
  {
    q: "What is the minimum order?",
    a: "0.5 kilograms per variety. You may mix as many varieties as you like in one delivery.",
  },
  {
    q: "How many stems is a kilogram?",
    a: "It depends on the flower. Garden roses are roughly 25–35 stems per kg; hydrangeas fewer; baby’s breath far more. We list stock in kilograms because that is the honest unit.",
  },
  {
    q: "Do you offer refunds?",
    a: "If a stem arrives below our standard, photograph it and write to hello@bloomandpetal.com the same day. We replace or credit without argument.",
  },
  {
    q: "Can I order for a wedding?",
    a: "Yes. Use custom quantities (10+ kg) on each product page. For full-service design we still recommend a consult — this shop is for stems, not staffing.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:px-8">
      <h1 className="font-serif text-5xl">Questions, answered</h1>
      <div className="mt-10 space-y-6">
        {faqs.map((item) => (
          <details key={item.q} className="rounded-3xl bg-white p-6 shadow-card" open>
            <summary className="cursor-pointer font-serif text-2xl">{item.q}</summary>
            <p className="mt-3 leading-relaxed text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
