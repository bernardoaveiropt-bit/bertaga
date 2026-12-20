import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";

const PAYMENTS = ["MB WAY", "Multibanco", "Visa", "Mastercard"];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-ink-600 bg-ink-950">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="space-y-4 md:col-span-1">
          <Logo />
          <p className="text-sm text-slate-400">A loja portuguesa para quem leva o Pokémon TCG a sério. Produtos originais, selados e bem embalados.</p>
          <div className="flex gap-2">
            <a href="#" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-lg bg-ink-700 hover:text-volt"><svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg></a>
            <a href="#" aria-label="YouTube" className="grid h-10 w-10 place-items-center rounded-lg bg-ink-700 hover:text-volt"><svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="2" y="5" width="20" height="14" rx="4" /><path d="M10 9l5 3-5 3z" fill="currentColor" /></svg></a>
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">Loja</h3>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li><Link className="hover:text-volt" href="/categoria/booster-boxes">Booster Boxes</Link></li>
            <li><Link className="hover:text-volt" href="/categoria/etbs">Elite Trainer Boxes</Link></li>
            <li><Link className="hover:text-volt" href="/categoria/tins-colecoes">Tins &amp; Coleções</Link></li>
            <li><Link className="hover:text-volt" href="/categoria/singles">Cartas Avulsas</Link></li>
            <li><Link className="hover:text-volt" href="/categoria/pre-reservas">Pré-Reservas</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">Ajuda</h3>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li><Link className="hover:text-volt" href="/carrinho">Carrinho</Link></li>
            <li><span>Envios e devoluções</span></li>
            <li><span>Condição das cartas (NM, LP, MP)</span></li>
            <li><span>Política de privacidade</span></li>
            <li><span>Termos e condições</span></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">Contactos</h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-volt" /> ola@bertagabox.pt</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-volt" /> +351 912 345 678</li>
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-volt" /> Funchal, Portugal</li>
          </ul>
          <p className="mb-2 mt-6 text-xs font-semibold uppercase tracking-wider text-slate-500">Pagamentos</p>
          <div className="flex flex-wrap gap-2">
            {PAYMENTS.map((p) => <span key={p} className="rounded-md border border-ink-500 bg-ink-800 px-2.5 py-1 text-[11px] font-bold text-slate-300">{p}</span>)}
          </div>
        </div>
      </div>
      <div className="border-t border-ink-700 py-5 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} Bertaga Box. Loja de demonstração — os produtos e preços são fictícios.</p>
        <p className="mt-1">Pokémon e todos os nomes associados são marcas registadas dos seus proprietários. Esta loja não é afiliada à The Pokémon Company.</p>
      </div>
    </footer>
  );
}
