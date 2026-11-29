import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from "./constants";
import { getCountryConfig } from "./locale";

export function formatPrice(amount: number): string {
  const { locale, currency } = getCountryConfig();
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(amount);
}

export function formatKg(kg: number): string {
  return `${kg.toFixed(kg % 1 === 0 ? 0 : 1)} kg`;
}

export function clampKg(value: number): number {
  if (Number.isNaN(value) || value < 0.5) return 0.5;
  return Math.round(value * 2) / 2;
}

export function deliveryFeeFor(subtotal: number): number {
  return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
}

export function averageRating(ratings: number[]): number {
  if (!ratings.length) return 0;
  return ratings.reduce((sum, n) => sum + n, 0) / ratings.length;
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
