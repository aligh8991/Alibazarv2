"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem, CartState } from "./types";

const STORAGE_KEY = "alibazar.cart.v1";

const CartContext = createContext<CartState | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Load persisted cart on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  // Persist on any change
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items, hydrated]);

  const add: CartState["add"] = (newItem, qty = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex(
        (i) =>
          i.productId === newItem.productId &&
          i.variantLabel === newItem.variantLabel
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(10, next[idx].quantity + qty),
        };
        return next;
      }
      return [...prev, { ...newItem, quantity: Math.min(10, qty) }];
    });
    // NOTE: intentionally does NOT auto-open the drawer
  };

  const remove: CartState["remove"] = (productId, variantLabel) => {
    setItems((prev) =>
      prev.filter(
        (i) => !(i.productId === productId && i.variantLabel === variantLabel)
      )
    );
  };

  const updateQty: CartState["updateQty"] = (productId, variantLabel, qty) => {
    if (qty <= 0) return remove(productId, variantLabel);
    setItems((prev) =>
      prev.map((i) =>
        i.productId === productId && i.variantLabel === variantLabel
          ? { ...i, quantity: Math.min(10, qty) }
          : i
      )
    );
  };

  const clear = () => setItems([]);

  const subtotal = useMemo(
    () => items.reduce((s, i) => s + i.priceToman * i.quantity, 0),
    [items]
  );

  const count = useMemo(
    () => items.reduce((s, i) => s + i.quantity, 0),
    [items]
  );

  const value: CartState = {
    items,
    add,
    remove,
    updateQty,
    clear,
    subtotal,
    count,
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartState {
  const c = useContext(CartContext);
  if (!c) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return c;
}