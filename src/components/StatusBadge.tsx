import type { Availability } from "@/types";
import { cn } from "@/lib/format";

const MAP: Record<Availability, { label: string; cls: string }> = {
  "em-stock": { label: "Em Stock", cls: "bg-emerald-500/15 text-emerald-300 ring-emerald-400/30" },
  "pre-reserva": { label: "Pré-Reserva", cls: "bg-sapphire-light/15 text-sapphire-light ring-sapphire-light/30" },
  esgotado: { label: "Esgotado", cls: "bg-slate-500/20 text-slate-300 ring-slate-400/30" },
};

export function StatusBadge({ status, className }: { status: Availability; className?: string }) {
  const m = MAP[status];
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ring-1", m.cls, className)}>{m.label}</span>;
}

export function NewBadge({ className }: { className?: string }) {
  return <span className={cn("inline-flex items-center rounded-full bg-volt px-2.5 py-1 text-[11px] font-black uppercase tracking-wide text-ink-900", className)}>Novo</span>;
}
