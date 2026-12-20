"use client";
import { useState } from "react";
import { ZoomIn } from "lucide-react";
import type { Product } from "@/types";
import ProductArt from "./ProductArt";
import { NewBadge, StatusBadge } from "./StatusBadge";

const VIEWS = ["Frente", "Detalhe", "Ambiente"];

export default function ProductGallery({ product }: { product: Product }) {
  const [view, setView] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  return (
    <div className="space-y-3">
      <div
        className="relative aspect-square cursor-zoom-in overflow-hidden rounded-3xl border border-ink-500"
        onClick={() => setZoom((z) => !z)}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
        }}
        onMouseLeave={() => setZoom(false)}
      >
        <div key={view} className="h-full w-full animate-fadeIn transition-transform duration-300" style={{ transform: zoom ? "scale(1.9)" : "scale(1)", transformOrigin: origin }}>
          <ProductArt art={product.art} view={view} className="h-full w-full" />
        </div>
        <div className="absolute left-4 top-4 flex gap-2">
          <StatusBadge status={product.availability} />
          {product.isNew && <NewBadge />}
        </div>
        <span className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-1 rounded-lg bg-ink-900/80 px-2.5 py-1.5 text-xs text-slate-300 backdrop-blur"><ZoomIn className="h-3.5 w-3.5" /> Toca para ampliar</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {VIEWS.map((v, i) => (
          <button key={v} onClick={() => { setView(i); setZoom(false); }} aria-label={`Ver imagem: ${v}`} aria-pressed={view === i}
            className={`overflow-hidden rounded-xl border-2 transition ${view === i ? "border-volt" : "border-ink-600 opacity-70 hover:opacity-100"}`}>
            <ProductArt art={product.art} view={i} className="aspect-square w-full" />
          </button>
        ))}
      </div>
    </div>
  );
}
