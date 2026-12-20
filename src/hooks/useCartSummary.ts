"use client";
import { useEffect, useMemo, useState } from "react";
import { useCart } from "@/store/cart";
import { getProductById } from "@/lib/products";
import type { Product } from "@/types";

/** Evita diferenças de hidratação: só devolve dados do carrinho depois de montar no cliente. */
export function useCartSummary() {
  const lines = useCart((s) => s.lines);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return useMemo(() => {
    const items = mounted
      ? lines.flatMap((l) => {
          const product = getProductById(l.productId);
          return product ? [{ product: product as Product, quantity: l.quantity }] : [];
        })
      : [];
    const count = items.reduce((n, i) => n + i.quantity, 0);
    const subtotal = items.reduce((n, i) => n + i.quantity * i.product.price, 0);
    return { items, count, subtotal, mounted };
  }, [lines, mounted]);
}
