"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingCart, X } from "lucide-react";
import { NAV_LINKS } from "@/data/categories";
import { useCart } from "@/store/cart";
import { useCartSummary } from "@/hooks/useCartSummary";
import Logo from "./Logo";
import SearchBox from "./SearchBox";

export default function Header() {
  const pathname = usePathname();
  const openDrawer = useCart((s) => s.openDrawer);
  const { count } = useCartSummary();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [bump, setBump] = useState(false);

  useEffect(() => { setMenu(false); setSearch(false); }, [pathname]);
  useEffect(() => {
    if (count === 0) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 300);
    return () => clearTimeout(t);
  }, [count]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-600 bg-ink-900/90 backdrop-blur-lg">
      <div className="bg-gradient-to-r from-poke via-poke to-sapphire py-1.5 text-center text-xs font-semibold text-white">
        🚚 Portes grátis em Portugal Continental a partir de 60 €
      </div>
      <div className="container-x flex h-16 items-center gap-3">
        <button className="grid h-11 w-11 place-items-center rounded-lg hover:bg-ink-700 lg:hidden" aria-label="Abrir menu" onClick={() => setMenu(true)}>
          <Menu className="h-6 w-6" />
        </button>
        <Logo />
        <div className="mx-6 hidden max-w-xl flex-1 lg:block"><SearchBox /></div>
        <nav className="ml-auto hidden items-center gap-1 xl:flex" aria-label="Principal">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={`rounded-lg px-3 py-2 text-sm font-semibold transition hover:bg-ink-700 hover:text-volt ${pathname === l.href ? "text-volt" : "text-slate-300"}`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1 xl:ml-2">
          <button className="grid h-11 w-11 place-items-center rounded-lg hover:bg-ink-700 lg:hidden" aria-label="Pesquisar" onClick={() => setSearch((s) => !s)}>
            <Search className="h-5 w-5" />
          </button>
          <button onClick={openDrawer} aria-label={`Abrir carrinho, ${count} artigos`} className="relative grid h-11 w-11 place-items-center rounded-lg hover:bg-ink-700">
            <ShoppingCart className="h-6 w-6" />
            {count > 0 && (
              <span className={`absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-volt px-1 text-[11px] font-black text-ink-900 ${bump ? "animate-pop" : ""}`}>
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {search && <div className="container-x pb-3 lg:hidden"><SearchBox autoFocus onDone={() => setSearch(false)} /></div>}

      {/* Menu mobile */}
      {menu && (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 animate-fadeIn bg-black/70" onClick={() => setMenu(false)} />
          <div className="absolute left-0 top-0 flex h-full w-[82%] max-w-xs flex-col bg-ink-800 p-5">
            <div className="mb-6 flex items-center justify-between">
              <Logo />
              <button aria-label="Fechar menu" onClick={() => setMenu(false)} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-ink-600"><X className="h-5 w-5" /></button>
            </div>
            <nav className="flex flex-col gap-1">
              <Link href="/produtos" className="rounded-lg px-3 py-3 text-base font-bold text-white hover:bg-ink-700">Todos os produtos</Link>
              {NAV_LINKS.map((l) => (
                <Link key={l.href} href={l.href} className="rounded-lg px-3 py-3 text-base font-semibold text-slate-300 hover:bg-ink-700 hover:text-volt">{l.label}</Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
