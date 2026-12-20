import { Suspense } from "react";
import type { Metadata } from "next";
import Catalog from "@/components/Catalog";

export const metadata: Metadata = { title: "Todos os produtos" };

export default function ProdutosPage() {
  return (
    <div className="container-x py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold sm:text-4xl">Todos os produtos</h1>
        <p className="mt-2 text-slate-400">Boosters, caixas, singles e acessórios. Filtra à vontade.</p>
      </header>
      <Suspense fallback={<p className="text-slate-400">A carregar…</p>}>
        <Catalog />
      </Suspense>
    </div>
  );
}
