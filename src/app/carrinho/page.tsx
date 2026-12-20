import type { Metadata } from "next";
import CartPage from "@/components/CartPage";

export const metadata: Metadata = { title: "Carrinho" };

export default function Page() {
  return (
    <div className="container-x py-10">
      <h1 className="mb-8 text-3xl font-bold sm:text-4xl">Carrinho</h1>
      <CartPage />
    </div>
  );
}
