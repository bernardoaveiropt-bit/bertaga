export type ShippingMethod = "continente" | "ilhas" | "levantamento";

export const FREE_SHIPPING_THRESHOLD = 60;

export const SHIPPING_OPTIONS: { id: ShippingMethod; name: string; eta: string; price: number; freeOver?: number }[] = [
  { id: "continente", name: "Portugal Continental", eta: "1–3 dias úteis · CTT Expresso", price: 3.99, freeOver: FREE_SHIPPING_THRESHOLD },
  { id: "ilhas", name: "Madeira e Açores", eta: "3–6 dias úteis · CTT", price: 7.9, freeOver: 120 },
  { id: "levantamento", name: "Levantamento em mão", eta: "Combinado por email · Funchal", price: 0 },
];

export function shippingCost(method: ShippingMethod, subtotal: number) {
  const opt = SHIPPING_OPTIONS.find((o) => o.id === method)!;
  if (subtotal === 0) return 0;
  if (opt.freeOver !== undefined && subtotal >= opt.freeOver) return 0;
  return opt.price;
}

export const isValidPostalCode = (v: string) => /^\d{4}-\d{3}$/.test(v.trim());
export const isValidPhone = (v: string) => /^(\+351\s?)?(9[1236]\d|2\d{2})\s?\d{3}\s?\d{3}$/.test(v.trim());
export const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export function isValidNIF(v: string) {
  if (!/^\d{9}$/.test(v)) return false;
  const d = v.split("").map(Number);
  const sum = d.slice(0, 8).reduce((acc, n, i) => acc + n * (9 - i), 0);
  const check = 11 - (sum % 11);
  return d[8] === (check >= 10 ? 0 : check);
}
