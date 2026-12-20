"use client";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import type { Product } from "@/types";
import { formatEUR } from "@/lib/format";
import { maxQuantity, useCart } from "@/store/cart";
import ProductArt from "./ProductArt";
import QuantityStepper from "./QuantityStepper";

export default function CartLineRow({ product, quantity, onNavigate }: { product: Product; quantity: number; onNavigate?: () => void }) {
  const setQuantity = useCart((s) => s.setQuantity);
  const remove = useCart((s) => s.remove);
  return (
    <li className="flex gap-3 py-4">
      <Link href={`/produto/${product.slug}`} onClick={onNavigate} className="h-20 w-20 shrink-0 overflow-hidden rounded-xl">
        <ProductArt art={product.art} className="h-full w-full" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/produto/${product.slug}`} onClick={onNavigate} className="line-clamp-2 text-sm font-semibold text-white hover:text-volt">
            {product.name}
          </Link>
          <button onClick={() => remove(product.id)} aria-label={`Remover ${product.name}`} className="text-slate-500 hover:text-poke">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
        <div className="flex items-center justify-between">
          <QuantityStepper size="sm" value={quantity} max={maxQuantity(product.id)} onChange={(n) => setQuantity(product.id, n)} />
          <span className="font-display font-bold text-white">{formatEUR(product.price * quantity)}</span>
        </div>
      </div>
    </li>
  );
}
