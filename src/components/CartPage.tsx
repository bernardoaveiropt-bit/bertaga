"use client";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCartSummary } from "@/hooks/useCartSummary";
import { formatEUR } from "@/lib/format";
import { SHIPPING_OPTIONS, shippingCost } from "@/lib/shipping";
import CartLineRow from "./CartLineRow";
import FreeShippingBar from "./FreeShippingBar";

export default function CartPage() {
  const { items, subtotal, mounted } = useCartSummary();
  const shipping = shippingCost("continente", subtotal);

  if (!mounted) return <div className="h-64" aria-busy />;

  if (items.length === 0) {
    return (
      <div className="card flex flex-col items-center gap-4 p-12 text-center">
        <ShoppingBag className="h-12 w-12 text-slate-500" />
        <p className="text-xl font-bold text-white">O teu carrinho está vazio</p>
        <Link href="/produtos" className="btn-primary">Começar a comprar</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div className="space-y-4">
        <FreeShippingBar subtotal={subtotal} />
        <ul className="card divide-y divide-ink-600 px-5">
          {items.map((i) => <CartLineRow key={i.product.id} product={i.product} quantity={i.quantity} />)}
        </ul>
      </div>
      <aside className="card h-fit space-y-4 p-6 lg:sticky lg:top-32">
        <h2 className="text-xl font-bold">Resumo</h2>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between"><dt className="text-slate-400">Subtotal</dt><dd className="font-semibold text-white">{formatEUR(subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-slate-400">Portes (Continente)</dt><dd className="font-semibold text-white">{shipping === 0 ? "Grátis" : formatEUR(shipping)}</dd></div>
        </dl>
        <div className="flex items-center justify-between border-t border-ink-600 pt-4">
          <span className="font-bold text-white">Total estimado</span>
          <span className="font-display text-2xl font-bold text-volt">{formatEUR(subtotal + shipping)}</span>
        </div>
        <p className="text-xs text-slate-500">Ilhas {formatEUR(SHIPPING_OPTIONS[1].price)} · Levantamento em mão grátis. Escolhes no checkout.</p>
        <Link href="/checkout" className="btn-primary w-full">Avançar para o checkout</Link>
        <Link href="/produtos" className="btn-ghost w-full">Continuar a comprar</Link>
      </aside>
    </div>
  );
}
