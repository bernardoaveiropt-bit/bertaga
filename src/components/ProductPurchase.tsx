"use client";
import { useState } from "react";
import { Bell, Check, ShoppingCart } from "lucide-react";
import type { Product } from "@/types";
import { maxQuantity, useCart } from "@/store/cart";
import QuantityStepper from "./QuantityStepper";

export default function ProductPurchase({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const max = maxQuantity(product.id);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (product.availability === "esgotado") {
    return (
      <div className="rounded-2xl border border-ink-500 bg-ink-800 p-5">
        <p className="font-bold text-white">Produto esgotado</p>
        <p className="mt-1 text-sm text-slate-400">Subscreve a newsletter e avisamos-te quando houver restock.</p>
        <a href="#newsletter" className="btn-ghost mt-4 w-full sm:w-auto"><Bell className="h-4 w-4" /> Avisem-me</a>
      </div>
    );
  }

  const onAdd = () => {
    add(product.id, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <QuantityStepper value={qty} max={max} onChange={(n) => setQty(Math.max(1, Math.min(max, n)))} />
        <button onClick={onAdd} className="btn-primary flex-1 !py-3.5 text-base">
          {added ? <><Check className="h-5 w-5" /> Adicionado</> : <><ShoppingCart className="h-5 w-5" /> {product.availability === "pre-reserva" ? "Pré-reservar" : "Adicionar ao Carrinho"}</>}
        </button>
      </div>
      {product.availability === "em-stock" && product.stock <= 5 && <p className="text-sm font-semibold text-poke">Só restam {product.stock} em stock!</p>}
    </div>
  );
}
