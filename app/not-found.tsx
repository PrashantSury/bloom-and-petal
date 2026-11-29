import Link from "next/link";

export default function NotFound() {
  return (
    <div className="px-8 py-24 text-center">
      <p className="text-[11px] uppercase tracking-[0.28em] text-gold-deep">404</p>
      <h1 className="mt-3 font-serif text-5xl">This page has wilted.</h1>
      <Link href="/shop" className="btn-primary mt-8">
        Shop fresh flowers
      </Link>
    </div>
  );
}
