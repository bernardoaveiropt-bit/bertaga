import { PRODUCTS } from "@/data/products";
import type { Availability, CategorySlug, Condition, Language, Product, Rarity } from "@/types";

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const getProductById = (id: string) => PRODUCTS.find((p) => p.id === id);

export function getRelated(product: Product, limit = 4) {
  return PRODUCTS.filter((p) => p.id !== product.id)
    .map((p) => ({ p, score: (p.category === product.category ? 2 : 0) + (p.set && p.set === product.set ? 3 : 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}

const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function searchProducts(query: string, limit = 6) {
  const q = normalize(query.trim());
  if (!q) return [];
  return PRODUCTS.filter((p) =>
    normalize([p.name, p.set ?? "", p.single?.pokemon ?? "", p.sku].join(" ")).includes(q),
  ).slice(0, limit);
}

export type SortKey = "relevancia" | "recentes" | "preco-asc" | "preco-desc";

export interface Filters {
  q: string;
  categories: CategorySlug[];
  languages: Language[];
  sets: string[];
  availability: Availability[];
  rarities: Rarity[];
  conditions: Condition[];
  minPrice: number | null;
  maxPrice: number | null;
}

export const EMPTY_FILTERS: Filters = {
  q: "", categories: [], languages: [], sets: [], availability: [], rarities: [], conditions: [], minPrice: null, maxPrice: null,
};

export function applyFilters(list: Product[], f: Filters, sort: SortKey) {
  const q = normalize(f.q.trim());
  const out = list.filter((p) => {
    if (q && !normalize([p.name, p.set ?? "", p.single?.pokemon ?? ""].join(" ")).includes(q)) return false;
    if (f.categories.length && !f.categories.includes(p.category)) return false;
    if (f.languages.length && (!p.language || !f.languages.includes(p.language))) return false;
    if (f.sets.length && (!p.set || !f.sets.includes(p.set))) return false;
    if (f.availability.length && !f.availability.includes(p.availability)) return false;
    if (f.rarities.length && (!p.single || !f.rarities.includes(p.single.rarity))) return false;
    if (f.conditions.length && (!p.single || !f.conditions.includes(p.single.condition))) return false;
    if (f.minPrice !== null && p.price < f.minPrice) return false;
    if (f.maxPrice !== null && p.price > f.maxPrice) return false;
    return true;
  });
  const rank = (p: Product) => (p.bestSeller ? 2 : 0) + (p.availability === "esgotado" ? -5 : 0) + (p.availability === "em-stock" ? 1 : 0);
  switch (sort) {
    case "recentes": return out.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
    case "preco-asc": return out.sort((a, b) => a.price - b.price);
    case "preco-desc": return out.sort((a, b) => b.price - a.price);
    default: return out.sort((a, b) => rank(b) - rank(a));
  }
}

export const SETS = Array.from(new Set(PRODUCTS.map((p) => p.set).filter((s): s is string => !!s && s !== "Vários"))).sort();
export const MAX_PRICE = Math.ceil(Math.max(...PRODUCTS.map((p) => p.price)) / 10) * 10;
