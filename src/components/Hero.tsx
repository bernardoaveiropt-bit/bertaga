import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { formatDate, formatEUR } from "@/lib/format";

export default function Hero() {
  const featured = PRODUCTS.find((p) => p.id === "p04")!;
  const etb = PRODUCTS.find((p) => p.id === "p08")!;
  return (
    <section className="relative overflow-hidden border-b border-ink-600">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_80%_10%,rgba(238,21,21,.22),transparent),radial-gradient(50%_70%_at_10%_90%,rgba(47,107,255,.22),transparent)]" />
      <div className="container-x relative py-5 sm:py-8">
        <Link
          href="/categoria/pre-reservas"
          aria-label="Ver lançamentos e pré-reservas"
          className="block overflow-hidden rounded-2xl border border-ink-500 shadow-glow transition hover:border-volt/60 sm:rounded-3xl"
        >
          <Image
            src="/hero-bertaga-box.webp"
            alt="Bertaga Box: Pokémon TCG, Booster Boxes, ETBs, Singles e Pré-Reservas"
            width={1344}
            height={756}
            priority
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="h-auto w-full"
          />
        </Link>

        <div className="mt-8 grid items-end gap-6 pb-6 lg:grid-cols-[1fr_auto] lg:pb-8">
          <div className="max-w-3xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-volt/40 bg-volt/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-volt">
              <Sparkles className="h-3.5 w-3.5" /> Pré-reservas abertas
            </span>
            <h1 className="text-3xl font-bold leading-[1.1] sm:text-5xl">
              A próxima expansão <span className="bg-gradient-to-r from-volt via-poke to-sapphire-light bg-clip-text text-transparent">já pode ser tua.</span>
            </h1>
            <p className="mt-4 text-base text-slate-300 sm:text-lg">
              Mega Evolution chega a {formatDate(featured.releaseDate)}. Reserva agora ao preço de lançamento, paga já e recebes no dia em que o stock chegar.
            </p>
            <p className="mt-3 text-sm text-slate-400">Booster Box desde <strong className="text-white">{formatEUR(featured.price)}</strong> · ETB desde <strong className="text-white">{formatEUR(etb.price)}</strong></p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/categoria/pre-reservas" className="btn-primary">Ver lançamentos <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/produtos" className="btn-ghost">Explorar a loja</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
