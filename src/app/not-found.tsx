import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x grid min-h-[50vh] place-items-center py-20 text-center">
      <div>
        <p className="font-display text-7xl font-bold text-volt">404</p>
        <h1 className="mt-3 text-2xl font-bold">Esta página fugiu da Pokébola</h1>
        <p className="mt-2 text-slate-400">Não encontrámos o que procuravas.</p>
        <Link href="/produtos" className="btn-primary mt-6">Ver produtos</Link>
      </div>
    </div>
  );
}
