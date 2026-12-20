import Link from "next/link";
import { Boxes, Layers, Shield, Sparkles, Package } from "lucide-react";

const ITEMS = [
  { slug: "booster-boxes", name: "Booster Boxes", icon: Boxes, color: "from-volt/30 to-poke/20" },
  { slug: "etbs", name: "Elite Trainer Boxes", icon: Package, color: "from-sapphire/40 to-sapphire-light/10" },
  { slug: "tins-colecoes", name: "Tins & Coleções", icon: Layers, color: "from-poke/35 to-volt/10" },
  { slug: "singles", name: "Cartas Avulsas / Singles", icon: Sparkles, color: "from-violet-500/35 to-sapphire/10" },
  { slug: "acessorios", name: "Proteção & Acessórios", icon: Shield, color: "from-emerald-500/30 to-sapphire-light/10" },
];

export default function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
      {ITEMS.map(({ slug, name, icon: Icon, color }, i) => (
        <Link key={slug} href={`/categoria/${slug}`} className={`group relative flex min-h-36 flex-col justify-between overflow-hidden rounded-2xl border border-ink-600 bg-gradient-to-br ${color} p-4 transition hover:-translate-y-1 hover:border-volt/60 ${i === 4 ? "col-span-2 lg:col-span-1" : ""}`}>
          <Icon className="h-9 w-9 text-white/90 transition group-hover:scale-110 group-hover:text-volt" />
          <span className="font-display text-base font-bold leading-tight text-white">{name}</span>
        </Link>
      ))}
    </div>
  );
}
