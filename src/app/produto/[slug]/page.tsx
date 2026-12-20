import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, ShieldCheck, Truck } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { getProduct, getRelated } from "@/lib/products";
import { formatDate, formatEUR } from "@/lib/format";
import ProductGallery from "@/components/ProductGallery";
import ProductPurchase from "@/components/ProductPurchase";
import ProductGrid from "@/components/ProductGrid";
import SectionHeading from "@/components/SectionHeading";
import Newsletter from "@/components/Newsletter";
import { StatusBadge } from "@/components/StatusBadge";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: p.name, description: p.shortDescription } : {};
}

const CONDITION_LABEL = { NM: "Near Mint", LP: "Lightly Played", MP: "Moderately Played" } as const;

export default async function ProdutoPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const cat = CATEGORIES.find((c) => c.slug === p.category)!;
  const related = getRelated(p);
  const preorder = p.availability === "pre-reserva";

  return (
    <>
      <div className="container-x py-8">
        <nav aria-label="Caminho" className="mb-6 text-sm text-slate-500">
          <Link href="/" className="hover:text-volt">Início</Link> / <Link href={`/categoria/${cat.slug}`} className="hover:text-volt">{cat.name}</Link> / <span className="text-slate-300">{p.name}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          <ProductGallery product={p} />

          <div className="space-y-6">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <StatusBadge status={p.availability} />
                {p.language && <span className="rounded-full bg-ink-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">{p.language}</span>}
                {p.set && <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{p.set}</span>}
              </div>
              <h1 className="text-3xl font-bold leading-tight sm:text-4xl">{p.name}</h1>
              <p className="mt-1 text-xs text-slate-500">SKU: {p.sku}</p>
            </div>

            <div className="flex items-baseline gap-3">
              <p className="font-display text-4xl font-bold text-volt">{formatEUR(p.price)}</p>
              {p.compareAtPrice && <p className="text-lg text-slate-500 line-through">{formatEUR(p.compareAtPrice)}</p>}
              <p className="text-xs text-slate-500">IVA incluído</p>
            </div>

            <p className="text-slate-300">{p.description}</p>

            {preorder && (
              <p className="rounded-xl border border-sapphire-light/30 bg-sapphire-light/10 p-4 text-sm text-sapphire-light">
                Lançamento previsto: <strong>{formatDate(p.releaseDate)}</strong>. Enviamos no dia em que o stock chegar. A data pode mudar por decisão do distribuidor.
              </p>
            )}

            {p.single && (
              <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-ink-600 bg-ink-800 p-4 text-sm">
                <div><dt className="text-xs uppercase tracking-wider text-slate-500">Coleção</dt><dd className="font-semibold text-white">{p.set}</dd></div>
                <div><dt className="text-xs uppercase tracking-wider text-slate-500">Número</dt><dd className="font-semibold text-white">{p.single.cardNumber}</dd></div>
                <div><dt className="text-xs uppercase tracking-wider text-slate-500">Raridade</dt><dd className="font-semibold text-white">{p.single.rarity}</dd></div>
                <div><dt className="text-xs uppercase tracking-wider text-slate-500">Condição</dt><dd className="font-semibold text-white">{p.single.condition} — {CONDITION_LABEL[p.single.condition]}</dd></div>
              </dl>
            )}

            <ProductPurchase product={p} />

            {p.contents && (
              <div>
                <h2 className="mb-3 text-lg font-bold">{p.category === "acessorios" ? "Especificações" : "O que vem na caixa"}</h2>
                <ul className="space-y-2">
                  {p.contents.map((c) => (
                    <li key={c} className="flex gap-2 text-sm text-slate-300"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /> {c}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid gap-3 border-t border-ink-600 pt-5 text-sm text-slate-400 sm:grid-cols-2">
              <p className="flex gap-2"><Truck className="h-5 w-5 shrink-0 text-volt" /> Envio em 24–48h. Portes grátis acima de 60 €.</p>
              <p className="flex gap-2"><ShieldCheck className="h-5 w-5 shrink-0 text-volt" /> Produto 100% original, comprado a distribuidores oficiais.</p>
            </div>
          </div>
        </div>

        <section className="mt-20">
          <SectionHeading kicker="Também podes gostar" title="Produtos relacionados" />
          <ProductGrid products={related} />
        </section>
      </div>
      <div id="newsletter"><Newsletter /></div>
    </>
  );
}
