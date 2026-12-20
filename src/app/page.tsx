import Link from "next/link";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import ProductGrid from "@/components/ProductGrid";
import SectionHeading from "@/components/SectionHeading";
import TrustSection from "@/components/TrustSection";
import Newsletter from "@/components/Newsletter";
import PacksShowcase from "@/components/PacksShowcase";
import { PRODUCTS } from "@/data/products";

export default function HomePage() {
  const best = PRODUCTS.filter((p) => p.bestSeller || p.isNew).slice(0, 8);
  return (
    <>
      <Hero />
      <PacksShowcase />
      <section className="container-x mt-14">
        <SectionHeading kicker="Explorar" title="Categorias em destaque" />
        <CategoryGrid />
      </section>
      <section className="container-x mt-16">
        <SectionHeading kicker="Favoritos" title="Destaques e mais vendidos" href="/produtos" />
        <ProductGrid products={best} />
        <div className="mt-6 text-center sm:hidden"><Link href="/produtos" className="btn-ghost">Ver todos os produtos</Link></div>
      </section>
      <TrustSection />
      <Newsletter />
    </>
  );
}
