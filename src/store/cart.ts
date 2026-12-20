"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "@/types";
import { getProductById } from "@/lib/products";

interface CartState {
  lines: CartLine[];
  drawerOpen: boolean;
  add: (productId: string, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const MAX_PER_LINE = 10;

const limitFor = (productId: string) => {
  const p = getProductById(productId);
  if (!p || p.availability === "esgotado") return 0;
  return Math.min(MAX_PER_LINE, p.availability === "pre-reserva" ? MAX_PER_LINE : p.stock);
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      drawerOpen: false,
      add: (productId, quantity = 1) =>
        set((s) => {
          const max = limitFor(productId);
          if (max === 0) return s;
          const existing = s.lines.find((l) => l.productId === productId);
          if (existing) {
            return { lines: s.lines.map((l) => (l.productId === productId ? { ...l, quantity: Math.min(max, l.quantity + quantity) } : l)), drawerOpen: true };
          }
          return { lines: [...s.lines, { productId, quantity: Math.min(max, quantity) }], drawerOpen: true };
        }),
      setQuantity: (productId, quantity) =>
        set((s) => {
          if (quantity <= 0) return { lines: s.lines.filter((l) => l.productId !== productId) };
          const max = limitFor(productId);
          return { lines: s.lines.map((l) => (l.productId === productId ? { ...l, quantity: Math.min(max, quantity) } : l)) };
        }),
      remove: (productId) => set((s) => ({ lines: s.lines.filter((l) => l.productId !== productId) })),
      clear: () => set({ lines: [] }),
      openDrawer: () => set({ drawerOpen: true }),
      closeDrawer: () => set({ drawerOpen: false }),
    }),
    {
      name: "bertaga-box-cart",
      version: 1,
      partialize: (s) => ({ lines: s.lines }),
    },
  ),
);

export const maxQuantity = limitFor;
