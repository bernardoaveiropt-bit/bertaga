"use client";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import type { Product } from "@/types";
import { formatEUR } from "@/lib/format";
import { useCart } from "@/store/cart";
import ProductArt from "./ProductArt";
import { NewBadge, StatusBadge } from "./StatusBadge";

export default function ProductCard({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const soldOut = product.availability === "esgotado";
  const href = `/produto/${product.slug}`;

  return (
    <article className="group card flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-volt/50">
      <Link href={href} className="relative block aspect-square overflow-hidden" aria-label={product.name}>
        <ProductArt art={product.art} className={`h-full w-full transition duration-500 group-hover:scale-105 ${soldOut ? "opacity-50 grayscale" : ""}`} />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <StatusBadge status={product.availability} />
          {product.isNew && <NewBadge />}
        </div>
        {product.language && (
          <span className="absolute bottom-3 right-3 rounded-md bg-ink-900/80 px-2 py-1 text-[11px] font-bold text-white backdrop-blur">
            {product.language === "Inglês" ? "EN" : product.language === "Português" ? "PT" : "JP"}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{product.set ?? "Acessórios"}</p>
        <h3 className="line-clamp-2 min-h-[2.6rem] text-[15px] font-bold leading-snug">
          <Link href={href} className="hover:text-volt">{product.name}</Link>
        </h3>
        {product.single && (
          <p className="text-xs text-slate-400">{product.single.rarity} · {product.single.condition}</p>
        )}
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div>
            <p className="font-display text-xl font-bold text-white">{formatEUR(product.price)}</p>
            {product.compareAtPrice && <p className="text-xs text-slate-500 line-through">{formatEUR(product.compareAtPrice)}</p>}
          </div>
          <button
            onClick={() => add(product.id)}
            disabled={soldOut}
            aria-label={soldOut ? "Esgotado" : `Adicionar ${product.name} ao carrinho`}
            className="grid h-11 w-11 place-items-center rounded-xl bg-volt text-ink-900 transition hover:bg-volt-dark disabled:bg-ink-600 disabled:text-slate-500"
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </article>
  );
}
