"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Listing } from "@/api/order-api";

const STORAGE_KEY = "carento:saved-vehicles";

type CartContextValue = {
  items: Listing[];
  count: number;
  addItem: (listing: Listing) => void;
  removeItem: (type: Listing["type"], listingId: string) => void;
  clear: () => void;
  hasItem: (type: Listing["type"], listingId: string) => boolean;
};

const CartContext = createContext<CartContextValue | null>(null);

function keyOf(item: Pick<Listing, "type" | "listingId">) {
  return `${item.type}:${item.listingId}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Listing[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setItems(parsed.filter(
            (item): item is Listing =>
              item &&
              typeof item === "object" &&
              (item.type === "rent" || item.type === "buy") &&
              typeof item.listingId === "string",
          ));
        }
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hydrated) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch {
        // The in-memory cart remains usable if browser storage is unavailable.
      }
    }
  }, [items, hydrated]);

  const addItem = useCallback((listing: Listing) => {
    setItems((current) =>
      current.some((item) => keyOf(item) === keyOf(listing))
        ? current
        : [...current, listing],
    );
  }, []);

  const removeItem = useCallback((type: Listing["type"], listingId: string) => {
    setItems((current) =>
      current.filter((item) => !(item.type === type && item.listingId === listingId)),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);
  const hasItem = useCallback(
    (type: Listing["type"], listingId: string) =>
      items.some((item) => item.type === type && item.listingId === listingId),
    [items],
  );

  const value = useMemo(
    () => ({ items, count: items.length, addItem, removeItem, clear, hasItem }),
    [items, addItem, removeItem, clear, hasItem],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
