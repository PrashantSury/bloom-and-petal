export type FlowerType =
  | "Roses"
  | "Lilies"
  | "Peonies"
  | "Mixed Bouquets"
  | "Seasonal"
  | "Exotic"
  | "Fillers";

export type FlowerColor =
  | "Red"
  | "White"
  | "Pink"
  | "Yellow"
  | "Purple"
  | "Orange"
  | "Mixed"
  | "Green";

export type Occasion =
  | "Wedding"
  | "Birthday"
  | "Funeral"
  | "Anniversary"
  | "Romance"
  | "Sympathy"
  | "Celebration";

export interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  pricePerKg: number;
  images: string[];
  type: FlowerType;
  color: FlowerColor;
  occasions: Occasion[];
  featured: boolean;
  popular: boolean;
  inStock: boolean;
  stockKg: number;
  createdAt: string;
  rating: number;
  reviewCount: number;
  reviews: Review[];
}

export interface CartItem {
  productId: string;
  kg: number;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  addresses: Address[];
  wishlist: string[];
}

export type OrderStatus =
  | "Processing"
  | "Arranged"
  | "Out for delivery"
  | "Delivered";

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  kg: number;
  unitPrice: number;
  subtotal: number;
}

export interface Order {
  id: string;
  userId?: string;
  email: string;
  createdAt: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  deliveryDate: string;
  timeSlot: string;
  paymentMethod: string;
  address: Omit<Address, "id" | "label">;
  guest: boolean;
}

export interface CheckoutDraft {
  name: string;
  email: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  postalCode: string;
  deliveryDate: string;
  timeSlot: string;
  paymentMethod: "card" | "cod";
  createAccount: boolean;
  password: string;
  cardName: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
}
