import { Truck } from "lucide-react";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/shipping";
import { formatEUR } from "@/lib/format";

export default function FreeShippingBar({ subtotal }: { subtotal: number }) {
  const missing = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  return (
    <div className="rounded-xl border border-ink-600 bg-ink-900 p-3">
      <p className="mb-2 flex items-center gap-2 text-sm text-slate-300">
        <Truck className="h-4 w-4 shrink-0 text-volt" />
        {missing > 0 ? (
          <span>Faltam <strong className="text-white">{formatEUR(missing)}</strong> para portes grátis em Portugal Continental</span>
        ) : (
          <strong className="text-emerald-300">Portes grátis em Portugal Continental!</strong>
        )}
      </p>
      <div className="h-2 overflow-hidden rounded-full bg-ink-600" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-gradient-to-r from-poke via-volt to-sapphire-light transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
