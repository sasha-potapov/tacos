"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { allToppings, tacos } from "@/data/tacos";

export type CartLine = {
  /** Unique id for this configured line. */
  id: string;
  /** Taco kind (matches a `Taco.slug`). */
  slug: string;
  /** Selected toppings, normalized to catalog order. */
  toppings: string[];
  quantity: number;
};

type CartContextValue = {
  lines: CartLine[];
  addLine: (slug: string, toppings: string[]) => void;
  removeLine: (id: string) => void;
  incrementLine: (id: string) => void;
  decrementLine: (id: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = "austins-best-tacos-cart-v2";

// Keep toppings in a stable, catalog-defined order so two selections with the
// same toppings compare equal regardless of the order they were picked in.
function normalizeToppings(toppings: string[]): string[] {
  const unique = Array.from(new Set(toppings));
  return allToppings.filter((topping) => unique.includes(topping));
}

function sameToppings(a: string[], b: string[]): boolean {
  return a.length === b.length && a.every((topping, i) => topping === b[i]);
}

function createId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `line-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function isCartLine(value: unknown): value is CartLine {
  if (typeof value !== "object" || value === null) return false;
  const line = value as Record<string, unknown>;
  return (
    typeof line.id === "string" &&
    typeof line.slug === "string" &&
    Array.isArray(line.toppings) &&
    line.toppings.every((t) => typeof t === "string") &&
    typeof line.quantity === "number"
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load any saved cart on first render (client-only).
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // One-time hydration from persisted storage on mount; running this in
          // an effect (rather than lazy initial state) keeps server and client
          // markup in sync and avoids a hydration mismatch.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setLines(parsed.filter(isCartLine));
        }
      }
    } catch {
      // Ignore unreadable storage and start with an empty cart.
    }
    setHydrated(true);
  }, []);

  // Persist whenever the cart changes, after the initial load.
  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  const addLine = (slug: string, toppings: string[]) => {
    const normalized = normalizeToppings(toppings);
    setLines((prev) => {
      // Merge into an existing line if the exact same taco + toppings is already
      // in the cart; otherwise add a new configured line.
      const existing = prev.find(
        (line) => line.slug === slug && sameToppings(line.toppings, normalized)
      );
      if (existing) {
        return prev.map((line) =>
          line.id === existing.id
            ? { ...line, quantity: line.quantity + 1 }
            : line
        );
      }
      return [
        ...prev,
        { id: createId(), slug, toppings: normalized, quantity: 1 },
      ];
    });
  };

  const removeLine = (id: string) => {
    setLines((prev) => prev.filter((line) => line.id !== id));
  };

  const incrementLine = (id: string) => {
    setLines((prev) =>
      prev.map((line) =>
        line.id === id ? { ...line, quantity: line.quantity + 1 } : line
      )
    );
  };

  const decrementLine = (id: string) => {
    setLines((prev) =>
      prev.flatMap((line) => {
        if (line.id !== id) return [line];
        if (line.quantity <= 1) return [];
        return [{ ...line, quantity: line.quantity - 1 }];
      })
    );
  };

  const clearCart = () => setLines([]);

  const totalItems = lines.reduce((sum, line) => sum + line.quantity, 0);

  const totalPrice = lines.reduce((sum, line) => {
    const taco = tacos.find((t) => t.slug === line.slug);
    return sum + (taco ? taco.price * line.quantity : 0);
  }, 0);

  return (
    <CartContext.Provider
      value={{
        lines,
        addLine,
        removeLine,
        incrementLine,
        decrementLine,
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
