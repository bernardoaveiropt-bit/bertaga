"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import type { Availability, CategorySlug, Condition, Language, Rarity } from "@/types";
import { applyFilters, EMPTY_FILTERS, MAX_PRICE, SETS, type Filters, type SortKey } from "@/lib/products";
import { formatEUR } from "@/lib/format";
import ProductGrid from "./ProductGrid";

const LANGS: Language[] = ["Inglês", "Português", "Japonês"];
const AVAIL: { id: Availability; label: string }[] = [
  { id: "em-stock", label: "Em Stock" },
  { id: "pre-reserva", label: "Pré-Reserva" },
];
const RARITIES: Rarity[] = ["Illustration Rare", "Special Illustration Rare", "Secret Rare", "Ultra Rare", "Rare Holo"];
const CONDITIONS: { id: Condition; label: string }[] = [
  { id: "NM", label: "NM — Near Mint" },
  { id: "LP", label: "LP — Lightly Played" },
  { id: "MP", label: "MP — Moderately Played" },
];
const SORTS: { id: SortKey; label: string }[] = [
  { id: "relevancia", label: "Relevância" },
  { id: "recentes", label: "Mais recentes" },
  { id: "preco-asc", label: "Preço: menor para maior" },
  { id: "preco-desc", label: "Preço: maior para menor" },
];

function toggle<T>(arr: T[], v: T) {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-b border-ink-600 pb-5">
      <legend className="mb-3 text-sm font-bold uppercase tracking-wider text-white">{title}</legend>
      <div className="space-y-2">{children}</div>
    </fieldset>
  );
}

function Check({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-lg py-1 text-sm text-slate-300 hover:text-white">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-4 w-4 rounded border-ink-500 bg-ink-900 accent-[#ffcb05]" />
      {label}
    </label>
  );
}

interface Props {
  /** Slug da categoria (ou "pre-reservas"). Sem valor = todos os produtos. */
  category?: string;
}

export default function Catalog({ category }: Props) {
  const params = useSearchParams();
  const q = params.get("q") ?? "";
  const isPreorder = category === "pre-reservas";
  const lockedCategory = category && !isPreorder ? (category as CategorySlug) : null;

  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [sort, setSort] = useState<SortKey>("relevancia");
  const [drawer, setDrawer] = useState(false);

  const effective: Filters = {
    ...filters,
    q,
    categories: lockedCategory ? [lockedCategory] : filters.categories,
    availability: isPreorder ? ["pre-reserva"] : filters.availability,
  };

  const results = useMemo(() => applyFilters(PRODUCTS, effective, sort), [effective.q, effective.categories.join(), effective.languages.join(), effective.sets.join(), effective.availability.join(), effective.rarities.join(), effective.conditions.join(), effective.minPrice, effective.maxPrice, sort]); // eslint-disable-line react-hooks/exhaustive-deps

  const showSingles = lockedCategory === "singles" || (!lockedCategory && filters.categories.includes("singles"));
  const activeCount =
    filters.languages.length + filters.sets.length + filters.rarities.length + filters.conditions.length +
    (lockedCategory || isPreorder ? 0 : filters.categories.length + filters.availability.length) +
    (filters.minPrice !== null || filters.maxPrice !== null ? 1 : 0);

  const set = (patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch }));

  const panel = (
    <div className="space-y-5">
      {!lockedCategory && !isPreorder && (
        <Group title="Categoria">
          {CATEGORIES.filter((c) => c.slug !== "pre-reservas").map((c) => (
            <Check key={c.slug} label={c.name} checked={filters.categories.includes(c.slug as CategorySlug)} onChange={() => set({ categories: toggle(filters.categories, c.slug as CategorySlug) })} />
          ))}
        </Group>
      )}
      <Group title="Idioma">
        {LANGS.map((l) => <Check key={l} label={l} checked={filters.languages.includes(l)} onChange={() => set({ languages: toggle(filters.languages, l) })} />)}
      </Group>
      <Group title="Coleção / Expansão">
        {SETS.map((s) => <Check key={s} label={s} checked={filters.sets.includes(s)} onChange={() => set({ sets: toggle(filters.sets, s) })} />)}
      </Group>
      {!isPreorder && (
        <Group title="Disponibilidade">
          {AVAIL.map((a) => <Check key={a.id} label={a.label} checked={filters.availability.includes(a.id)} onChange={() => set({ availability: toggle(filters.availability, a.id) })} />)}
        </Group>
      )}
      <Group title="Preço">
        <div className="flex items-center gap-2">
          <input aria-label="Preço mínimo" inputMode="decimal" placeholder="Mín." className="input !py-2" value={filters.minPrice ?? ""} onChange={(e) => set({ minPrice: e.target.value === "" ? null : Number(e.target.value) })} />
          <span className="text-slate-500">–</span>
          <input aria-label="Preço máximo" inputMode="decimal" placeholder={`Máx. ${MAX_PRICE}`} className="input !py-2" value={filters.maxPrice ?? ""} onChange={(e) => set({ maxPrice: e.target.value === "" ? null : Number(e.target.value) })} />
        </div>
        <input type="range" min={0} max={MAX_PRICE} step={5} value={filters.maxPrice ?? MAX_PRICE} aria-label="Preço máximo" onChange={(e) => set({ maxPrice: Number(e.target.value) >= MAX_PRICE ? null : Number(e.target.value) })} className="w-full accent-[#ffcb05]" />
        <p className="text-xs text-slate-500">Até {formatEUR(filters.maxPrice ?? MAX_PRICE)}</p>
      </Group>
      {showSingles && (
        <>
          <Group title="Raridade (Singles)">
            {RARITIES.map((r) => <Check key={r} label={r} checked={filters.rarities.includes(r)} onChange={() => set({ rarities: toggle(filters.rarities, r) })} />)}
          </Group>
          <Group title="Condição (Singles)">
            {CONDITIONS.map((c) => <Check key={c.id} label={c.label} checked={filters.conditions.includes(c.id)} onChange={() => set({ conditions: toggle(filters.conditions, c.id) })} />)}
          </Group>
        </>
      )}
      {activeCount > 0 && (
        <button className="btn-ghost w-full" onClick={() => setFilters(EMPTY_FILTERS)}>Limpar filtros ({activeCount})</button>
      )}
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      <aside className="hidden lg:block" aria-label="Filtros">{panel}</aside>

      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-400">
            <strong className="text-white">{results.length}</strong> {results.length === 1 ? "produto" : "produtos"}
            {q && <> para “<span className="text-volt">{q}</span>”</>}
          </p>
          <div className="flex items-center gap-2">
            <button className="btn-ghost !py-2.5 lg:hidden" onClick={() => setDrawer(true)}>
              <SlidersHorizontal className="h-4 w-4" /> Filtros{activeCount > 0 && ` (${activeCount})`}
            </button>
            <label className="sr-only" htmlFor="sort">Ordenar por</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className="input !w-auto !py-2.5">
              {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="card p-10 text-center">
            <p className="text-lg font-bold text-white">Nenhum produto encontrado</p>
            <p className="mt-2 text-sm text-slate-400">Tenta tirar alguns filtros ou procurar outra coisa.</p>
            <button className="btn-primary mt-5" onClick={() => setFilters(EMPTY_FILTERS)}>Limpar filtros</button>
          </div>
        ) : (
          <ProductGrid products={results} />
        )}
      </div>

      {drawer && (
        <div className="fixed inset-0 z-[65] lg:hidden" role="dialog" aria-modal="true" aria-label="Filtros">
          <div className="absolute inset-0 animate-fadeIn bg-black/70" onClick={() => setDrawer(false)} />
          <div className="absolute bottom-0 left-0 right-0 flex max-h-[88%] flex-col rounded-t-3xl border-t border-ink-500 bg-ink-800">
            <div className="flex items-center justify-between border-b border-ink-600 px-5 py-4">
              <h2 className="text-lg font-bold">Filtros</h2>
              <button aria-label="Fechar filtros" onClick={() => setDrawer(false)} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-ink-600"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{panel}</div>
            <div className="border-t border-ink-600 p-4"><button className="btn-primary w-full" onClick={() => setDrawer(false)}>Ver {results.length} resultados</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
