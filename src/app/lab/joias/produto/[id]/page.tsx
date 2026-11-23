import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JOIAS, fotoJoia, joiaPorId } from "@/lib/demos/joias";
import { ProductCard } from "@/components/storefront-kit/product-card";
import { PdpJoia } from "@/components/storefront-kit/pdp-produto";
import { LojaProvider } from "@/components/storefront-kit/shop-store";
import { HeaderShop } from "@/components/storefront-kit/header-shop";
import { CartDrawer } from "@/components/storefront-kit/cart-drawer";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const j = joiaPorId(id);
  return { title: j ? `${j.nome} — demonstração` : "Peça", robots: { index: false, follow: false } };
}

const LINKS = [
  { label: "Novidades", href: "/lab/joias#vitrine" },
  { label: "Anéis", href: "/lab/joias#vitrine" },
  { label: "Brincos", href: "/lab/joias#vitrine" },
  { label: "Colares", href: "/lab/joias#vitrine" },
  { label: "Pulseiras", href: "/lab/joias#vitrine" },
];

const DETALHES = [
  { t: "Prata 925", d: "Base em prata 925 com banho de ouro 18k ou ródio." },
  { t: "Banho garantido", d: "12 meses de garantia no banho, com cuidados orientados." },
  { t: "Medida certa", d: "Guia de medida na página; troca em 30 dias se errar." },
  { t: "Gravação a laser", d: "Até 8 caracteres, feita após a confirmação do pedido." },
];

const FAQ = [
  { q: "Como escolho a medida do anel?", a: "Use a guia da própria página: meça o dedo com um fio e compare com a tabela. Entre duas medidas, escolha a maior." },
  { q: "O banho escurece?", a: "Com os cuidados certos, não. Evite perfume, cloro e água do mar sobre a peça e guarde separada. A garantia cobre 12 meses." },
  { q: "A gravação muda o prazo?", a: "Sim: peças com gravação saem em até 5 dias úteis; sem gravação, em até 24h." },
  { q: "Posso trocar?", a: "Sim, em até 30 dias, sem uso e com etiqueta. Peça gravada só troca em caso de defeito." },
];

export default async function JoiaPage({ params }: Props) {
  const { id } = await params;
  const joia = joiaPorId(id);
  if (!joia) notFound();

  const outros = JOIAS.filter((j) => j.id !== joia.id).slice(0, 4);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: joia.nome,
    description: joia.descricao,
    category: joia.categoria,
    brand: { "@type": "Brand", name: "Áurea" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: joia.nota, reviewCount: joia.avaliacoes },
    offers: {
      "@type": "Offer",
      priceCurrency: "BRL",
      price: (joia.precoCents / 100).toFixed(2),
      availability: joia.esgotado ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
    },
  };

  return (
    <LojaProvider>
      <main className="sfk">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <div className="sfk-topbar">
          <div className="sfk-wrap sfk-topbar__in">
            <span>Frete grátis acima de R$ 249</span>
            <span>Parcele em até 6x</span>
            <span>Banho com 12 meses de garantia</span>
          </div>
        </div>

        <HeaderShop marca="Áurea" links={LINKS} />
        <CartDrawer />

        <div className="sfk-wrap" style={{ paddingTop: "var(--sfk-s-4)" }}>
          <p className="sfk-micro"><Link href="/lab/joias">Vitrine</Link> · {joia.categoria}</p>
        </div>

        <section className="sfk-wrap" style={{ paddingTop: "var(--sfk-s-5)", paddingBottom: "var(--sfk-s-8)" }}>
          <PdpJoia joia={joia} />
        </section>

        <section className="sfk-section sfk-band">
          <div className="sfk-wrap">
            <p className="sfk-label" style={{ marginBottom: "var(--sfk-s-5)" }}><b>01</b><span>Detalhes</span></p>
            <div className="sfk-grid">
              {DETALHES.map((s) => (
                <div key={s.t}>
                  <p className="sfk-h3">{s.t}</p>
                  <p className="sfk-small" style={{ marginTop: "var(--sfk-s-1)" }}>{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sfk-wrap sfk-section">
          <p className="sfk-label" style={{ marginBottom: "var(--sfk-s-5)" }}><b>02</b><span>Combine com</span></p>
          <div className="sfk-head">
            <div>
              <h2 className="sfk-h2">Outras peças</h2>
              <p>Do mesmo catálogo, com preço e parcela à vista.</p>
            </div>
            <Link className="sfk-link" href="/lab/joias#vitrine">Ver a vitrine</Link>
          </div>
          <div className="sfk-grid">
            {outros.map((o) => (
              <ProductCard
                key={o.id}
                name={o.nome}
                category={o.categoria}
                priceCents={o.precoCents}
                oldPriceCents={o.precoAntigoCents}
                installments={o.parcelas}
                rating={o.nota}
                reviews={o.avaliacoes}
                badge={o.selo}
                soldOut={o.esgotado}
                href={`/lab/joias/produto/${o.id}`}
                {...fotoJoia(o.id)}
              />
            ))}
          </div>
        </section>

        <section className="sfk-section sfk-band">
          <div className="sfk-wrap">
            <p className="sfk-label" style={{ marginBottom: "var(--sfk-s-5)" }}><b>03</b><span>Avaliações</span></p>
            <div className="sfk-note" style={{ display: "grid", gap: "var(--sfk-s-2)" }}>
              <p className="sfk-micro" style={{ color: "var(--sfk-ink)" }}>Ainda não há avaliação publicada desta peça</p>
              <p className="sfk-small">As notas da vitrine são <strong>de demonstração</strong>. Avaliação só entra depois de compra confirmada.</p>
            </div>
          </div>
        </section>

        <section className="sfk-wrap sfk-section">
          <p className="sfk-label" style={{ marginBottom: "var(--sfk-s-5)" }}><b>04</b><span>Dúvidas</span></p>
          <div style={{ display: "grid", gap: "var(--sfk-s-4)", maxWidth: "52rem" }}>
            {FAQ.map((f) => (
              <div key={f.q} style={{ borderTop: "1px solid var(--sfk-line-soft)", paddingTop: "var(--sfk-s-4)" }}>
                <p className="sfk-h3">{f.q}</p>
                <p className="sfk-small" style={{ marginTop: "var(--sfk-s-1)" }}>{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="sfk-wrap" style={{ paddingBottom: "var(--sfk-s-8)" }}>
          <p className="sfk-micro">Demonstração de módulo · fotos enviadas pelo dono · não é uma loja</p>
        </footer>
      </main>
    </LojaProvider>
  );
}
