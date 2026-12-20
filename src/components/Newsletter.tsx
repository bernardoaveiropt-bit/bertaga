"use client";
import { useState } from "react";
import { BellRing, CheckCircle2 } from "lucide-react";
import { isValidEmail } from "@/lib/shipping";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "ok">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setState(isValidEmail(email) ? "ok" : "error");
  };

  return (
    <section className="container-x mt-20">
      <div className="relative overflow-hidden rounded-3xl border border-ink-500 bg-gradient-to-br from-ink-700 via-ink-800 to-ink-900 p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-volt/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-10 h-64 w-64 rounded-full bg-sapphire/20 blur-3xl" />
        <div className="relative grid items-center gap-8 md:grid-cols-2">
          <div>
            <BellRing className="mb-4 h-9 w-9 text-volt" />
            <h2 className="text-3xl font-bold sm:text-4xl">Não percas nenhum restock</h2>
            <p className="mt-3 text-slate-300">Avisamos-te por email quando há pré-reservas abertas e quando os produtos mais procurados voltam ao stock. Sem spam.</p>
          </div>
          {state === "ok" ? (
            <p className="flex items-center gap-3 rounded-2xl bg-emerald-500/10 p-5 text-emerald-300"><CheckCircle2 className="h-6 w-6 shrink-0" /> Já estás na lista! Vais receber o próximo aviso no teu email.</p>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-2">
              <div className="flex flex-col gap-2 sm:flex-row">
                <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setState("idle"); }} placeholder="o.teu@email.pt" aria-label="Email" className="input flex-1" />
                <button className="btn-primary" type="submit">Quero ser avisado</button>
              </div>
              {state === "error" && <p className="text-sm text-poke" role="alert">Esse email não parece válido. Confirma e tenta outra vez.</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
