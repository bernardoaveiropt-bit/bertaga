"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { searchProducts } from "@/lib/products";
import { formatEUR } from "@/lib/format";
import ProductArt from "./ProductArt";

export default function SearchBox({ autoFocus = false, onDone }: { autoFocus?: boolean; onDone?: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const results = useMemo(() => searchProducts(q), [q]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    setOpen(false);
    router.push(`/produtos?q=${encodeURIComponent(q.trim())}`);
    onDone?.();
  };

  return (
    <div ref={ref} className="relative w-full">
      <form onSubmit={submit} role="search">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          autoFocus={autoFocus}
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder="Procurar cartas, coleções ou produtos…"
          aria-label="Pesquisar"
          className="w-full rounded-xl border border-ink-500 bg-ink-800 py-3 pl-10 pr-10 text-sm text-white placeholder:text-slate-500 focus:border-sapphire-light focus:outline-none"
        />
        {q && (
          <button type="button" aria-label="Limpar pesquisa" onClick={() => setQ("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        )}
      </form>

      {open && q.trim() && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-ink-500 bg-ink-800 shadow-2xl">
          {results.length === 0 ? (
            <p className="p-4 text-sm text-slate-400">Nada encontrado para “{q}”. Tenta “Charizard” ou “Surging Sparks”.</p>
          ) : (
            <ul>
              {results.map((p) => (
                <li key={p.id}>
                  <Link href={`/produto/${p.slug}`} onClick={() => { setOpen(false); setQ(""); onDone?.(); }} className="flex items-center gap-3 p-3 hover:bg-ink-700">
                    <ProductArt art={p.art} className="h-12 w-12 shrink-0 rounded-lg" />
                    <span className="min-w-0 flex-1">
                      <span className="line-clamp-1 text-sm font-semibold text-white">{p.name}</span>
                      <span className="text-xs text-slate-400">{p.set ?? "Acessórios"}</span>
                    </span>
                    <span className="text-sm font-bold text-volt">{formatEUR(p.price)}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href={`/produtos?q=${encodeURIComponent(q)}`} onClick={() => { setOpen(false); onDone?.(); }} className="block border-t border-ink-600 p-3 text-center text-sm font-semibold text-sapphire-light hover:bg-ink-700">
                  Ver todos os resultados
                </Link>
              </li>
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
