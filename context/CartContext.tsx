"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CartItem, Product } from "@/lib/types";
import { getProductById } from "@/lib/products";
import { clampKg, deliveryFeeFor } from "@/lib/utils";
import { readJson, writeJson } from "@/lib/storage";

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (productId: string, kg: number) => void;
  updateKg: (productId: string, kg: number) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  lines: Array<{
    product: Product;
    kg: number;
    unitPrice: number;
    subtotal: number;
  }>;
}

const CartContext = createContext<CartContextValue | null>(null);
const KEY = "bp-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setItems(readJson<CartItem[]>(KEY, []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) writeJson(KEY, items);
  }, [items, hydrated]);

  const addItem = useCallback((productId: string, kg: number) => {
    const nextKg = clampKg(kg);
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId ? { ...i, kg: clampKg(i.kg + nextKg) } : i
        );
      }
      return [...prev, { productId, kg: nextKg }];
    });
    setIsOpen(true);
  }, []);

  const updateKg = useCallback((productId: string, kg: number) => {
    setItems((prev) =>
      prev.map((i) =>
        i.productId === productId ? { ...i, kg: clampKg(kg) } : i
      )
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const lines = useMemo(() => {
    return items
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return null;
        return {
          product,
          kg: item.kg,
          unitPrice: product.pricePerKg,
          subtotal: product.pricePerKg * item.kg,
        };
      })
      .filter((line): line is NonNullable<typeof line> => Boolean(line));
  }, [items]);

  const subtotal = lines.reduce((sum, line) => sum + line.subtotal, 0);
  const deliveryFee = lines.length ? deliveryFeeFor(subtotal) : 0;
  const total = subtotal + deliveryFee;
  const count = items.length;

  const value: CartContextValue = {
    items,
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    addItem,
    updateKg,
    removeItem,
    clear,
    count,
    subtotal,
    deliveryFee,
    total,
    lines,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
