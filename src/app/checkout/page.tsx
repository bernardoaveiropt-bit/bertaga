import type { Metadata } from "next";
import CheckoutForm from "@/components/CheckoutForm";

export const metadata: Metadata = { title: "Checkout" };

export default function Page() {
  return (
    <div className="container-x py-10">
      <h1 className="mb-8 text-3xl font-bold sm:text-4xl">Finalizar compra</h1>
      <CheckoutForm />
    </div>
  );
}
