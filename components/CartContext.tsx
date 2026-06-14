"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { tacos } from "@/data/tacos";

type CartItems = Record<string, number>;

type CartContextValue = {
  items: CartItems;
  addItem: (slug: string) => void;
  removeItem: (slug: string) => void;
  setQuantity: (slug: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = "austins-best-tacos-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItems>({});
  const [hydrated, setHydrated] = useState(false);

  // Load any saved cart on first render (client-only).
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        // One-time hydration from persisted storage on mount; running this in an
        // effect (rather than lazy initial state) keeps server and client markup
        // in sync and avoids a hydration mismatch.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setItems(JSON.parse(saved) as CartItems);
      }
    } catch {
      // Ignore unreadable storage and start with an empty cart.
    }
    setHydrated(true);
  }, []);

  // Persist whenever the cart changes, after the initial load.
  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const addItem = (slug: string) => {
    setItems((prev) => ({ ...prev, [slug]: (prev[slug] ?? 0) + 1 }));
  };

  const removeItem = (slug: string) => {
    setItems((prev) => {
      const next = { ...prev };
      if (!next[slug]) return prev;
      if (next[slug] <= 1) {
        delete next[slug];
      } else {
        next[slug] -= 1;
      }
      return next;
    });
  };

  const setQuantity = (slug: string, quantity: number) => {
    setItems((prev) => {
      const next = { ...prev };
      if (quantity <= 0) {
        delete next[slug];
      } else {
        next[slug] = quantity;
      }
      return next;
    });
  };

  const clearCart = () => setItems({});

  const totalItems = Object.values(items).reduce((sum, qty) => sum + qty, 0);

  const totalPrice = Object.entries(items).reduce((sum, [slug, qty]) => {
    const taco = tacos.find((t) => t.slug === slug);
    return sum + (taco ? taco.price * qty : 0);
  }, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        setQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
