# Bloom & Petal

<<<<<<< HEAD
A premium flower e-commerce storefront built with Next.js 14 (App Router), TypeScript, and Tailwind CSS. Flowers are sold in custom kilogram quantities with live pricing, a cart, multi-step checkout, and demo accounts.

## Run locally
=======
A premium flower e-commerce storefront built with **Next.js 14** (App Router), **TypeScript**, and **Tailwind CSS**. Customers can purchase a variety of fresh flowers in **custom kilogram (KG) quantities** with live pricing.

## Features

- **Custom KG Ordering** — Select quantity in 0.5 kg increments (presets: 0.5, 1, 2, 5 kg + custom input) with real-time price calculation
- **Product Catalog** — 18+ flower varieties with high-quality images, ratings, reviews, and filters (type, color, occasion, price)
- **Shopping Cart** — Persistent cart (localStorage) with quantity updates and delivery fee calculation
- **Multi-step Checkout** — Delivery address, date/time slots, payment method selection (demo UI)
- **User Accounts** — Sign up, login, order history, wishlist, saved addresses (demo authentication)
- **Responsive Design** — Elegant, romantic aesthetic with soft pink, cream, and gold palette
- **Additional Pages** — About, Delivery Info, FAQ, Contact, Privacy, Terms

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React Context (Cart + Auth)
- localStorage persistence

## Run Locally
>>>>>>> ee36f4b55eed84251d4559a5ecda8f56eadc075f

Prerequisites: Node.js 18+ and npm.

```bash
<<<<<<< HEAD
cd bloom-and-petal
=======
>>>>>>> ee36f4b55eed84251d4559a5ecda8f56eadc075f
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

<<<<<<< HEAD
Demo account: `elena@bloomandpetal.com` / `bloom123`

Cart, wishlist, addresses, and orders persist in the browser (`localStorage`). Checkout is a Stripe-style UI only — no real payments are processed.
=======
### Demo Account
- **Email:** `elena@bloomandpetal.com`
- **Password:** `bloom123`

## Project Structure

```
app/              # Next.js App Router pages
components/       # Reusable UI components
context/          # Cart and Auth providers
lib/              # Types, products data, utilities
```

## Notes

- Cart, wishlist, addresses, and orders persist in the browser (`localStorage`)
- Checkout is a Stripe-style demo UI — no real payments are processed
- Images are sourced from Unsplash

## License

MIT
>>>>>>> ee36f4b55eed84251d4559a5ecda8f56eadc075f
