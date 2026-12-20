import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SectionHeading({ title, kicker, href, cta = "Ver tudo" }: { title: string; kicker?: string; href?: string; cta?: string }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        {kicker && <p className="mb-1 text-xs font-bold uppercase tracking-[.2em] text-volt">{kicker}</p>}
        <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
      </div>
      {href && (
        <Link href={href} className="hidden items-center gap-1 text-sm font-semibold text-sapphire-light hover:underline sm:flex">
          {cta} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
