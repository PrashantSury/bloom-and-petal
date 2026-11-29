"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { Address, Order, User } from "@/lib/types";
import { readJson, writeJson } from "@/lib/storage";

interface AuthContextValue {
  user: User | null;
  users: User[];
  orders: Order[];
  ready: boolean;
  signup: (name: string, email: string, password: string) => string | null;
  login: (email: string, password: string) => string | null;
  logout: () => void;
  requestReset: (email: string) => string;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  saveAddress: (address: Address) => void;
  removeAddress: (id: string) => void;
  placeOrder: (order: Order) => void;
  getOrder: (id: string) => Order | undefined;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const USERS_KEY = "bp-users";
const SESSION_KEY = "bp-session";
const ORDERS_KEY = "bp-orders";

const demoUser: User = {
  id: "u-demo",
  name: "Elena Moreau",
  email: "elena@bloomandpetal.com",
  password: "bloom123",
  wishlist: ["p-blush-peonies", "p-red-garden-roses"],
  addresses: [
    {
      id: "a1",
      label: "Atelier",
      fullName: "Elena Moreau",
      phone: "+1 (212) 555-0199",
      line1: "18 Garden Lane",
      line2: "Suite 4",
      city: "New York",
      state: "NY",
      postalCode: "10014",
    },
  ],
};

const demoOrders: Order[] = [
  {
    id: "BP-20481",
    userId: "u-demo",
    email: "elena@bloomandpetal.com",
    createdAt: "2026-11-12T14:20:00.000Z",
    status: "Delivered",
    items: [
      {
        productId: "p-ivory-roses",
        name: "Ivory Garden Roses",
        image:
          "https://images.unsplash.com/photo-1486639107311-064febaff1c5?auto=format&fit=crop&w=400&q=80",
        kg: 2,
        unitPrice: 52,
        subtotal: 104,
      },
    ],
    subtotal: 104,
    deliveryFee: 14,
    total: 118,
    deliveryDate: "2026-11-13",
    timeSlot: "10:00 AM – 12:00 PM",
    paymentMethod: "card",
    guest: false,
    address: {
      fullName: "Elena Moreau",
      phone: "+1 (212) 555-0199",
      line1: "18 Garden Lane",
      city: "New York",
      state: "NY",
      postalCode: "10014",
    },
  },
  {
    id: "BP-20502",
    userId: "u-demo",
    email: "elena@bloomandpetal.com",
    createdAt: "2026-11-22T09:10:00.000Z",
    status: "Out for delivery",
    items: [
      {
        productId: "p-blush-peonies",
        name: "Blush Peonies",
        image:
          "https://images.unsplash.com/photo-1591767134753-0d1dffd53d6d?auto=format&fit=crop&w=400&q=80",
        kg: 1.5,
        unitPrice: 86,
        subtotal: 129,
      },
    ],
    subtotal: 129,
    deliveryFee: 14,
    total: 143,
    deliveryDate: "2026-11-29",
    timeSlot: "2:00 PM – 4:00 PM",
    paymentMethod: "card",
    guest: false,
    address: {
      fullName: "Elena Moreau",
      phone: "+1 (212) 555-0199",
      line1: "18 Garden Lane",
      city: "New York",
      state: "NY",
      postalCode: "10014",
    },
  },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>([demoUser]);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>(demoOrders);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const storedUsers = readJson<User[]>(USERS_KEY, [demoUser]);
    const storedOrders = readJson<Order[]>(ORDERS_KEY, demoOrders);
    const sessionId = readJson<string | null>(SESSION_KEY, null);
    setUsers(storedUsers);
    setOrders(storedOrders);
    setUser(storedUsers.find((u) => u.id === sessionId) ?? null);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    writeJson(USERS_KEY, users);
    writeJson(ORDERS_KEY, orders);
    writeJson(SESSION_KEY, user?.id ?? null);
  }, [users, orders, user, ready]);

  const persistUser = (next: User) => {
    setUsers((prev) => prev.map((u) => (u.id === next.id ? next : u)));
    setUser(next);
  };

  const signup = useCallback(
    (name: string, email: string, password: string) => {
      const exists = users.some(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      );
      if (exists) return "An account with this email already exists.";
      const next: User = {
        id: `u-${Date.now()}`,
        name,
        email,
        password,
        addresses: [],
        wishlist: [],
      };
      setUsers((prev) => [...prev, next]);
      setUser(next);
      return null;
    },
    [users]
  );

  const login = useCallback(
    (email: string, password: string) => {
      const found = users.find(
        (u) =>
          u.email.toLowerCase() === email.toLowerCase() &&
          u.password === password
      );
      if (!found) return "We couldn’t match that email and password.";
      setUser(found);
      return null;
    },
    [users]
  );

  const logout = useCallback(() => setUser(null), []);

  const requestReset = useCallback(
    (email: string) => {
      const found = users.some(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      );
      if (!found) {
        return "If that email is on file, a reset link will arrive shortly.";
      }
      return "A reset link has been sent to your inbox (demo — no email is dispatched).";
    },
    [users]
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      if (!user) return;
      const wishlist = user.wishlist.includes(productId)
        ? user.wishlist.filter((id) => id !== productId)
        : [...user.wishlist, productId];
      persistUser({ ...user, wishlist });
    },
    [user]
  );

  const isWishlisted = useCallback(
    (productId: string) => Boolean(user?.wishlist.includes(productId)),
    [user]
  );

  const saveAddress = useCallback(
    (address: Address) => {
      if (!user) return;
      const exists = user.addresses.some((a) => a.id === address.id);
      const addresses = exists
        ? user.addresses.map((a) => (a.id === address.id ? address : a))
        : [...user.addresses, address];
      persistUser({ ...user, addresses });
    },
    [user]
  );

  const removeAddress = useCallback(
    (id: string) => {
      if (!user) return;
      persistUser({
        ...user,
        addresses: user.addresses.filter((a) => a.id !== id),
      });
    },
    [user]
  );

  const placeOrder = useCallback((order: Order) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const getOrder = useCallback(
    (id: string) => orders.find((o) => o.id === id),
    [orders]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        orders,
        ready,
        signup,
        login,
        logout,
        requestReset,
        toggleWishlist,
        isWishlisted,
        saveAddress,
        removeAddress,
        placeOrder,
        getOrder,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
