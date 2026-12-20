"use client";
import Link from "next/link";
import { useEffect } from "react";
import { ShoppingBag, X } from "lucide-react";
import { useCart } from "@/store/cart";
import { useCartSummary } from "@/hooks/useCartSummary";
import { formatEUR } from "@/lib/format";
import CartLineRow from "./CartLineRow";
import FreeShippingBar from "./FreeShippingBar";

export default function CartDrawer() {
  const open = useCart((s) => s.drawerOpen);
  const close = useCart((s) => s.closeDrawer);
  const { items, subtotal, count } = useCartSummary();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Carrinho">
      <div className="absolute inset-0 animate-fadeIn bg-black/70 backdrop-blur-sm" onClick={close} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md animate-slideIn flex-col border-l border-ink-600 bg-ink-800 shadow-2xl">
        <header className="flex items-center justify-between border-b border-ink-600 px-5 py-4">
          <h2 className="flex items-center gap-2 text-lg font-bold"><ShoppingBag className="h-5 w-5 text-volt" /> O teu carrinho ({count})</h2>
          <button onClick={close} aria-label="Fechar carrinho" className="grid h-10 w-10 place-items-center rounded-lg hover:bg-ink-600"><X className="h-5 w-5" /></button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="grid h-20 w-20 place-items-center rounded-full bg-ink-700"><ShoppingBag className="h-9 w-9 text-slate-500" /></div>
            <p className="text-lg font-bold text-white">O carrinho está vazio</p>
            <p className="text-sm text-slate-400">Ainda não escolheste nada. Há boosters à tua espera.</p>
            <Link href="/produtos" onClick={close} className="btn-primary">Ver produtos</Link>
          </div>
        ) : (
          <>
            <div className="px-5 pt-4"><FreeShippingBar subtotal={subtotal} /></div>
            <ul className="flex-1 divide-y divide-ink-600 overflow-y-auto px-5">
              {items.map((i) => <CartLineRow key={i.product.id} product={i.product} quantity={i.quantity} onNavigate={close} />)}
            </ul>
            <footer className="space-y-3 border-t border-ink-600 p-5">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Subtotal</span>
                <span className="font-display text-2xl font-bold text-white">{formatEUR(subtotal)}</span>
              </div>
              <p className="text-xs text-slate-500">IVA incluído. Portes calculados no checkout.</p>
              <Link href="/checkout" onClick={close} className="btn-primary w-full">Finalizar compra</Link>
              <Link href="/carrinho" onClick={close} className="btn-ghost w-full">Ver carrinho completo</Link>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
