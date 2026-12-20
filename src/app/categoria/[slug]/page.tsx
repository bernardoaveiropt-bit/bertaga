import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Catalog from "@/components/Catalog";
import { CATEGORIES } from "@/data/categories";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  return { title: cat?.name ?? "Categoria", description: cat?.description };
}

export default async function CategoriaPage({ params }: Props) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();

  return (
    <div className="container-x py-10">
      <nav aria-label="Caminho" className="mb-4 text-sm text-slate-500">
        <Link href="/" className="hover:text-volt">Início</Link> / <Link href="/produtos" className="hover:text-volt">Produtos</Link> / <span className="text-slate-300">{cat.name}</span>
      </nav>
      <header className="mb-8">
        <h1 className="text-3xl font-bold sm:text-4xl">{cat.name}</h1>
        <p className="mt-2 max-w-2xl text-slate-400">{cat.description}</p>
      </header>
      <Suspense fallback={<p className="text-slate-400">A carregar…</p>}>
        {/* key força o reset dos filtros ao mudar de categoria */}
        <Catalog key={cat.slug} category={cat.slug} />
      </Suspense>
    </div>
  );
}
