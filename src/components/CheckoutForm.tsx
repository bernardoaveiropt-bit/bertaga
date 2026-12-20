"use client";
import Link from "next/link";
import { useState } from "react";
import { Banknote, CheckCircle2, CreditCard, Smartphone, Store } from "lucide-react";
import { useCart } from "@/store/cart";
import { useCartSummary } from "@/hooks/useCartSummary";
import { formatEUR } from "@/lib/format";
import { isValidEmail, isValidNIF, isValidPhone, isValidPostalCode, SHIPPING_OPTIONS, shippingCost, type ShippingMethod } from "@/lib/shipping";
import type { Product } from "@/types";
import ProductArt from "./ProductArt";

type Payment = "mbway" | "multibanco" | "cartao";
type Fields = { nome: string; email: string; telemovel: string; morada: string; cp: string; localidade: string; nif: string; mbway: string; card: string; exp: string; cvc: string };
type Errors = Partial<Record<keyof Fields, string>>;

const INITIAL: Fields = { nome: "", email: "", telemovel: "", morada: "", cp: "", localidade: "", nif: "", mbway: "", card: "", exp: "", cvc: "" };

interface Order {
  ref: string;
  items: { product: Product; quantity: number }[];
  subtotal: number;
  shipping: number;
  total: number;
  payment: Payment;
  method: ShippingMethod;
  email: string;
  mb?: { entity: string; reference: string };
}

const PAYMENTS: { id: Payment; name: string; hint: string; icon: typeof Smartphone }[] = [
  { id: "mbway", name: "MB WAY", hint: "Aprova no telemóvel", icon: Smartphone },
  { id: "multibanco", name: "Multibanco", hint: "Referência para pagar", icon: Banknote },
  { id: "cartao", name: "Cartão", hint: "Crédito ou débito", icon: CreditCard },
];

function randomDigits(n: number) {
  return Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join("");
}

export default function CheckoutForm() {
  const { items, subtotal, mounted } = useCartSummary();
  const clear = useCart((s) => s.clear);
  const [f, setF] = useState<Fields>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [method, setMethod] = useState<ShippingMethod>("continente");
  const [payment, setPayment] = useState<Payment>("mbway");
  const [order, setOrder] = useState<Order | null>(null);
  const [busy, setBusy] = useState(false);

  const shipping = shippingCost(method, subtotal);
  const total = subtotal + shipping;
  const pickup = method === "levantamento";

  const upd = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value;
    if (k === "cp") v = v.replace(/[^\d]/g, "").slice(0, 7).replace(/^(\d{4})(\d)/, "$1-$2");
    if (k === "nif") v = v.replace(/\D/g, "").slice(0, 9);
    setF((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }));
  };

  function validate(): Errors {
    const e: Errors = {};
    if (f.nome.trim().length < 3) e.nome = "Indica o teu nome completo.";
    if (!isValidEmail(f.email)) e.email = "Email inválido.";
    if (!isValidPhone(f.telemovel)) e.telemovel = "Telemóvel inválido (ex: 912 345 678).";
    if (!pickup) {
      if (f.morada.trim().length < 5) e.morada = "Indica a morada completa.";
      if (!isValidPostalCode(f.cp)) e.cp = "Formato: 1234-567.";
      if (f.localidade.trim().length < 2) e.localidade = "Indica a localidade.";
    }
    if (f.nif && !isValidNIF(f.nif)) e.nif = "NIF inválido.";
    if (payment === "mbway" && !isValidPhone(f.mbway || f.telemovel)) e.mbway = "Número MB WAY inválido.";
    if (payment === "cartao") {
      if (f.card.replace(/\s/g, "").length < 13) e.card = "Número de cartão inválido.";
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(f.exp)) e.exp = "MM/AA";
      if (!/^\d{3,4}$/.test(f.cvc)) e.cvc = "CVC inválido.";
    }
    return e;
  }

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      document.querySelector<HTMLElement>("[data-error='true']")?.focus();
      return;
    }
    setBusy(true);
    await new Promise((r) => setTimeout(r, 900)); // simulação
    setOrder({
      ref: `BB-${randomDigits(6)}`,
      items, subtotal, shipping, total, payment, method, email: f.email,
      mb: payment === "multibanco" ? { entity: "21" + randomDigits(3), reference: randomDigits(9).replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3") } : undefined,
    });
    clear();
    setBusy(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!mounted) return <div className="h-64" aria-busy />;

  if (order) return <Confirmation order={order} />;

  if (items.length === 0) {
    return (
      <div className="card flex flex-col items-center gap-4 p-12 text-center">
        <p className="text-xl font-bold text-white">Não tens nada no carrinho</p>
        <Link href="/produtos" className="btn-primary">Ver produtos</Link>
      </div>
    );
  }

  const field = (k: keyof Fields, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={k} className="label">{label}</label>
      <input id={k} value={f[k]} onChange={upd(k)} data-error={!!errors[k]} aria-invalid={!!errors[k]} className={`input ${errors[k] ? "!border-poke" : ""}`} {...props} />
      {errors[k] && <p className="mt-1 text-xs text-poke" role="alert">{errors[k]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-8 lg:grid-cols-[1fr_400px]">
      <div className="space-y-8">
        <section className="card space-y-4 p-6">
          <h2 className="text-lg font-bold">1. Contacto</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">{field("nome", "Nome completo", { autoComplete: "name" })}</div>
            {field("email", "Email", { type: "email", autoComplete: "email" })}
            {field("telemovel", "Telemóvel", { type: "tel", autoComplete: "tel", placeholder: "912 345 678" })}
          </div>
        </section>

        <section className="card space-y-4 p-6">
          <h2 className="text-lg font-bold">2. Envio</h2>
          <div className="space-y-2">
            {SHIPPING_OPTIONS.map((o) => {
              const cost = shippingCost(o.id, subtotal);
              return (
                <label key={o.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${method === o.id ? "border-volt bg-volt/5" : "border-ink-500 hover:border-ink-500"}`}>
                  <input type="radio" name="ship" checked={method === o.id} onChange={() => setMethod(o.id)} className="accent-[#ffcb05]" />
                  {o.id === "levantamento" && <Store className="h-5 w-5 text-slate-400" />}
                  <span className="flex-1"><span className="block font-semibold text-white">{o.name}</span><span className="text-xs text-slate-400">{o.eta}</span></span>
                  <span className="font-bold text-white">{cost === 0 ? "Grátis" : formatEUR(cost)}</span>
                </label>
              );
            })}
          </div>
          {!pickup && (
            <div className="grid gap-4 pt-2 sm:grid-cols-6">
              <div className="sm:col-span-6">{field("morada", "Morada", { autoComplete: "street-address", placeholder: "Rua, nº, andar" })}</div>
              <div className="sm:col-span-2">{field("cp", "Código postal", { inputMode: "numeric", placeholder: "1234-567", autoComplete: "postal-code" })}</div>
              <div className="sm:col-span-4">{field("localidade", "Localidade", { autoComplete: "address-level2" })}</div>
            </div>
          )}
          {field("nif", "NIF (opcional)", { inputMode: "numeric", placeholder: "Para fatura com contribuinte" })}
        </section>

        <section className="card space-y-4 p-6">
          <h2 className="text-lg font-bold">3. Pagamento</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {PAYMENTS.map(({ id, name, hint, icon: Icon }) => (
              <button type="button" key={id} onClick={() => setPayment(id)} aria-pressed={payment === id}
                className={`flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition ${payment === id ? "border-volt bg-volt/5" : "border-ink-500 hover:border-slate-500"}`}>
                <Icon className={`h-6 w-6 ${payment === id ? "text-volt" : "text-slate-400"}`} />
                <span className="font-bold text-white">{name}</span>
                <span className="text-xs text-slate-400">{hint}</span>
              </button>
            ))}
          </div>
          {payment === "mbway" && field("mbway", "Número MB WAY", { type: "tel", placeholder: f.telemovel || "912 345 678" })}
          {payment === "multibanco" && <p className="rounded-xl bg-ink-900 p-4 text-sm text-slate-300">Vais receber uma entidade e uma referência depois de confirmares. Tens 48h para pagar.</p>}
          {payment === "cartao" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">{field("card", "Número do cartão", { inputMode: "numeric", autoComplete: "cc-number", placeholder: "0000 0000 0000 0000" })}</div>
              {field("exp", "Validade", { placeholder: "MM/AA", autoComplete: "cc-exp" })}
              {field("cvc", "CVC", { inputMode: "numeric", autoComplete: "cc-csc" })}
            </div>
          )}
          <p className="text-xs text-slate-500">Demonstração: nenhum pagamento real é feito e nenhum dado é enviado.</p>
        </section>
      </div>

      <aside className="card h-fit space-y-4 p-6 lg:sticky lg:top-32">
        <h2 className="text-lg font-bold">Resumo da encomenda</h2>
        <ul className="max-h-64 space-y-3 overflow-y-auto">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="flex items-center gap-3">
              <ProductArt art={product.art} className="h-14 w-14 shrink-0 rounded-lg" />
              <span className="min-w-0 flex-1 text-sm"><span className="line-clamp-2 font-semibold text-white">{product.name}</span><span className="text-slate-400">Qtd. {quantity}</span></span>
              <span className="text-sm font-bold text-white">{formatEUR(product.price * quantity)}</span>
            </li>
          ))}
        </ul>
        <dl className="space-y-2 border-t border-ink-600 pt-4 text-sm">
          <div className="flex justify-between"><dt className="text-slate-400">Subtotal</dt><dd className="text-white">{formatEUR(subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-slate-400">Portes</dt><dd className="text-white">{shipping === 0 ? "Grátis" : formatEUR(shipping)}</dd></div>
        </dl>
        <div className="flex items-center justify-between border-t border-ink-600 pt-4">
          <span className="font-bold text-white">Total</span>
          <span className="font-display text-2xl font-bold text-volt">{formatEUR(total)}</span>
        </div>
        <button type="submit" disabled={busy} className="btn-primary w-full !py-4 text-base">{busy ? "A processar…" : `Confirmar e pagar ${formatEUR(total)}`}</button>
      </aside>
    </form>
  );
}

function Confirmation({ order }: { order: Order }) {
  const ship = SHIPPING_OPTIONS.find((o) => o.id === order.method)!;
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="card p-8 text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-400" />
        <h2 className="mt-4 text-3xl font-bold">Encomenda confirmada!</h2>
        <p className="mt-2 text-slate-400">Nº <strong className="text-white">{order.ref}</strong>. Enviámos o resumo para <strong className="text-white">{order.email}</strong>.</p>
        <p className="mt-1 text-xs text-slate-500">(Simulação — nenhum email foi enviado.)</p>
      </div>

      {order.payment === "multibanco" && order.mb && (
        <div className="card p-6">
          <h3 className="mb-3 font-bold">Paga por Multibanco</h3>
          <dl className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-ink-900 p-3"><dt className="text-xs text-slate-500">Entidade</dt><dd className="font-display text-lg font-bold text-white">{order.mb.entity}</dd></div>
            <div className="rounded-xl bg-ink-900 p-3"><dt className="text-xs text-slate-500">Referência</dt><dd className="font-display text-lg font-bold text-white">{order.mb.reference}</dd></div>
            <div className="rounded-xl bg-ink-900 p-3"><dt className="text-xs text-slate-500">Valor</dt><dd className="font-display text-lg font-bold text-volt">{formatEUR(order.total)}</dd></div>
          </dl>
        </div>
      )}
      {order.payment === "mbway" && <p className="card p-5 text-sm text-slate-300">Aprova o pagamento de <strong className="text-volt">{formatEUR(order.total)}</strong> na app MB WAY nos próximos 4 minutos.</p>}

      <div className="card p-6">
        <h3 className="mb-4 font-bold">Resumo</h3>
        <ul className="divide-y divide-ink-600">
          {order.items.map(({ product, quantity }) => (
            <li key={product.id} className="flex justify-between gap-4 py-2 text-sm"><span className="text-slate-300">{quantity}× {product.name}</span><span className="font-semibold text-white">{formatEUR(product.price * quantity)}</span></li>
          ))}
        </ul>
        <dl className="mt-4 space-y-1 border-t border-ink-600 pt-4 text-sm">
          <div className="flex justify-between"><dt className="text-slate-400">Envio: {ship.name}</dt><dd className="text-white">{order.shipping === 0 ? "Grátis" : formatEUR(order.shipping)}</dd></div>
          <div className="flex justify-between text-base"><dt className="font-bold text-white">Total</dt><dd className="font-bold text-volt">{formatEUR(order.total)}</dd></div>
        </dl>
      </div>
      <Link href="/" className="btn-primary w-full">Voltar à loja</Link>
    </div>
  );
}
