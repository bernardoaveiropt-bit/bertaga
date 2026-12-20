import Link from "next/link";
import PackArt from "./PackArt";
import SectionHeading from "./SectionHeading";

const PACKS = [
  { set: "Surging Sparks", from: "#fde047", to: "#ea580c" },
  { set: "Prismatic Evolutions", from: "#f9a8d4", to: "#7c3aed" },
  { set: "Stellar Crown", from: "#38bdf8", to: "#1d4ed8" },
  { set: "Twilight Masquerade", from: "#a78bfa", to: "#0e7490" },
  { set: "Pokémon 151", from: "#4ade80", to: "#0f766e" },
  { set: "Mega Evolution", from: "#ee1515", to: "#6d28d9" },
];

export default function PacksShowcase() {
  return (
    <section className="mt-16">
      <div className="container-x">
        <SectionHeading kicker="Boosters" title="Escolhe o teu pack" href="/produtos" cta="Ver tudo" />
      </div>
      <div className="no-scrollbar container-x flex snap-x gap-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-6 lg:overflow-visible">
        {PACKS.map((p, i) => (
          <Link
            key={p.set}
            href={`/produtos?q=${encodeURIComponent(p.set)}`}
            className="group w-36 shrink-0 snap-start text-center sm:w-40 lg:w-auto"
            aria-label={`Ver produtos ${p.set}`}
          >
            <div className={`rounded-2xl border border-ink-600 bg-ink-800 px-4 pb-3 pt-5 transition group-hover:-translate-y-1 group-hover:border-volt/60 ${i % 2 ? "group-hover:rotate-2" : "group-hover:-rotate-2"}`}>
              <PackArt from={p.from} to={p.to} label={p.set} className="mx-auto h-44 w-auto drop-shadow-xl" />
            </div>
            <p className="mt-3 text-sm font-bold text-white group-hover:text-volt">{p.set}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
