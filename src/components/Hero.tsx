import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import ProductArt from "./ProductArt";
import { PRODUCTS } from "@/data/products";
import { formatDate, formatEUR } from "@/lib/format";

export default function Hero() {
  const featured = PRODUCTS.find((p) => p.id === "p04")!;
  const etb = PRODUCTS.find((p) => p.id === "p08")!;
  return (
    <section className="relative overflow-hidden border-b border-ink-600">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_80%_20%,rgba(238,21,21,.28),transparent),radial-gradient(50%_70%_at_10%_90%,rgba(47,107,255,.25),transparent)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:44px_44px]" />
      <div className="container-x relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2">
        <div>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-volt/40 bg-volt/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-volt">
            <Sparkles className="h-3.5 w-3.5" /> Pré-reservas abertas
          </span>
          <h1 className="text-4xl font-bold leading-[1.05] sm:text-6xl">
            A próxima expansão <span className="bg-gradient-to-r from-volt via-poke to-sapphire-light bg-clip-text text-transparent">já tem caixa tua.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg text-slate-300">
            Mega Evolution chega a {formatDate(featured.releaseDate)}. Reserva agora ao preço de lançamento, paga já e recebes no dia em que o stock chegar.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/categoria/pre-reservas" className="btn-primary">Ver lançamentos <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/produtos" className="btn-ghost">Explorar a loja</Link>
          </div>
          <p className="mt-6 text-sm text-slate-400">Booster Box desde <strong className="text-white">{formatEUR(featured.price)}</strong> · ETB desde <strong className="text-white">{formatEUR(etb.price)}</strong></p>
        </div>

        <div className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-4">
          <Link href={`/produto/${featured.slug}`} className="col-span-2 overflow-hidden rounded-3xl border border-ink-500 shadow-glow transition hover:-translate-y-1">
            <ProductArt art={featured.art} className="aspect-[16/11] w-full" />
          </Link>
          <Link href={`/produto/${etb.slug}`} className="overflow-hidden rounded-2xl border border-ink-500 transition hover:-translate-y-1">
            <ProductArt art={etb.art} className="aspect-square w-full" />
          </Link>
          <div className="grid place-items-center rounded-2xl border border-ink-500 bg-ink-800 p-4 text-center">
            <div>
              <p className="font-display text-3xl font-bold text-volt">60 €</p>
              <p className="text-xs text-slate-300">portes grátis em Portugal Continental</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
