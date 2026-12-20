import { PackageCheck, ShieldCheck, Truck, CreditCard } from "lucide-react";

const ITEMS = [
  { icon: Truck, title: "Envio rápido", text: "Portugal Continental e Ilhas. Portes grátis acima de 60 €." },
  { icon: ShieldCheck, title: "100% originais e selados", text: "Compramos a distribuidores oficiais. Sem reprints, sem surpresas." },
  { icon: PackageCheck, title: "Embalagem de colecionador", text: "Cantos protegidos e plástico bolha. A caixa chega como saiu da fábrica." },
  { icon: CreditCard, title: "Pagamento seguro", text: "MB WAY, Multibanco ou cartão. Escolhe o que for mais fácil." },
];

export default function TrustSection() {
  return (
    <section className="container-x mt-20">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="card p-5">
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-volt/10 text-volt"><Icon className="h-6 w-6" /></div>
            <h3 className="mb-1 text-base font-bold">{title}</h3>
            <p className="text-sm text-slate-400">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
