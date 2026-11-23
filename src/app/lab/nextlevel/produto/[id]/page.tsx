import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { JOIAS, joiaPorId } from "@/lib/demos/joias";
import { LojaProvider } from "@/components/storefront-kit/shop-store";
import { AparenciaProvider } from "@/components/storefront-kit/aparencia";
import { CartDrawer } from "@/components/storefront-kit/cart-drawer";
import { HeaderNextlevel } from "@/components/storefront-kit/nextlevel-ui";
import { PdpNextlevel } from "@/components/storefront-kit/pdp-nextlevel";

export function generateStaticParams() {
  return JOIAS.map((j) => ({ id: j.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const joia = joiaPorId(id);
  if (!joia) return { title: "Produto não encontrado" };
  return {
    title: `${joia.nome} — demonstração`,
    description: joia.descricao,
    robots: { index: false, follow: false },
  };
}

export default async function ProdutoNextlevel({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const joia = joiaPorId(id);
  if (!joia) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: joia.nome,
    description: joia.descricao,
    category: joia.categoria,
    brand: { "@type": "Brand", name: "Demonstração Nextlevel" },
    offers: {
      "@type": "Offer",
      priceCurrency: "BRL",
      price: (joia.precoCents / 100).toFixed(2),
      availability: joia.esgotado ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
    },
    // Avaliação de demonstração: o tema real usa só avaliação de compra verificada.
    aggregateRating: { "@type": "AggregateRating", ratingValue: joia.nota, reviewCount: joia.avaliacoes, description: "Dados de demonstração" },
  };

  return (
    <LojaProvider>
      <AparenciaProvider>
        <CartDrawer />
        <HeaderNextlevel />
        <main className="nl-wrap nl-pagina">
          <PdpNextlevel joia={joia} />
        </main>
        <footer className="nl-base nl-wrap">
          <span>© 2026 demonstração · <Link href="/lab/nextlevel">voltar para a home</Link></span>
          <span>Nextlevel Commerce · tema Nextlevel</span>
        </footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </AparenciaProvider>
    </LojaProvider>
  );
}
