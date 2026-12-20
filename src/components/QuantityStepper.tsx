"use client";
import { Minus, Plus } from "lucide-react";

interface Props {
  value: number;
  max: number;
  onChange: (n: number) => void;
  size?: "sm" | "md";
}

export default function QuantityStepper({ value, max, onChange, size = "md" }: Props) {
  const box = size === "sm" ? "h-9 w-9" : "h-12 w-12";
  return (
    <div className="inline-flex items-center rounded-xl border border-ink-500 bg-ink-900">
      <button type="button" aria-label="Diminuir quantidade" className={`${box} grid place-items-center hover:text-volt`} onClick={() => onChange(value - 1)}>
        <Minus className="h-4 w-4" />
      </button>
      <span className="min-w-8 text-center text-sm font-bold text-white" aria-live="polite">{value}</span>
      <button type="button" aria-label="Aumentar quantidade" disabled={value >= max} className={`${box} grid place-items-center hover:text-volt disabled:opacity-30`} onClick={() => onChange(value + 1)}>
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
