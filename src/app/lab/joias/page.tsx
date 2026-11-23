import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIAS_JOIA, JOIAS, fotoJoia, imagemHero } from "@/lib/demos/joias";
import type { ShowcaseItem } from "@/components/storefront-kit/showcase-tabs";
import { LojaProvider } from "@/components/storefront-kit/shop-store";
import { HeaderShop } from "@/components/storefront-kit/header-shop";
import { CartDrawer } from "@/components/storefront-kit/cart-drawer";
import { Vitrine } from "@/components/storefront-kit/vitrine";

export const metadata: Metadata = {
  title: "Módulo 1 — Vitrine (joias)",
  description: "Vitrine de semijoias com busca, filtros, ordenação, favoritos e sacola ligados.",
  robots: { index: false, follow: false },
};

const PRODUTOS: ShowcaseItem[] = JOIAS.map((j) => ({
  id: j.id,
  name: j.nome,
  category: j.categoria,
  priceCents: j.precoCents,
  oldPriceCents: j.precoAntigoCents,
  installments: j.parcelas,
  rating: j.nota,
  reviews: j.avaliacoes,
  badge: j.selo,
  soldOut: j.esgotado,
  href: `/lab/joias/produto/${j.id}`,
  ...fotoJoia(j.id),
}));

const LINKS = [
  { label: "Novidades", href: "#vitrine" },
  { label: "Anéis", href: "#vitrine" },
  { label: "Brincos", href: "#vitrine" },
  { label: "Colares", href: "#vitrine" },
  { label: "Pulseiras", href: "#vitrine" },
];

const CONFIANCA = [
  { titulo: "Banho garantido", texto: "12 meses de garantia no banho" },
  { titulo: "Embalagem de presente", texto: "Estojo e cartão inclusos" },
  { titulo: "Troca em 30 dias", texto: "Sem uso, com etiqueta" },
  { titulo: "Atendimento humano", texto: "Resposta em até 1 hora útil" },
];

const IconShield = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>);
const IconGift = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><rect x="3" y="8" width="18" height="13" rx="2" /><path d="M12 8v13M3 12h18" /></svg>);
const IconRefresh = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5" /></svg>);
const IconChat = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="M21 12a8 8 0 0 1-8 8H7l-4 3v-7a8 8 0 0 1 8-8h2a8 8 0 0 1 8 4z" /></svg>);
const ICONES = [IconShield, IconGift, IconRefresh, IconChat];

export default function VitrineJoias() {
  const hero = imagemHero();
  return (
    <LojaProvider>
      <main className="sfk">
        <div className="sfk-topbar">
          <div className="sfk-wrap sfk-topbar__in">
            <span>Frete grátis acima de R$ 249</span>
            <span>Parcele em até 6x</span>
            <span>Banho com 12 meses de garantia</span>
          </div>
        </div>

        <HeaderShop marca="Áurea" links={LINKS} />
        <CartDrawer />

        <section className="sfk-wrap" style={{ paddingTop: "var(--sfk-s-7)", paddingBottom: "var(--sfk-s-8)" }}>
          <div className="sfk-hero-grid">
            <div className="sfk-hero-copy">
              <p className="sfk-micro" style={{ marginBottom: "var(--sfk-s-4)" }}>Coleção 2026</p>
              <div className="sfk-rot">
                <div>
                  <h1 className="sfk-hero">Joias para todos os dias.</h1>
                  <p className="sfk-lead" style={{ marginTop: "var(--sfk-s-4)", maxWidth: "34ch" }}>Peças leves, banho durável e embalagem de presente.</p>
                </div>
                <div>
                  <h1 className="sfk-hero">Prata 925, ouro 18k.</h1>
                  <p className="sfk-lead" style={{ marginTop: "var(--sfk-s-4)", maxWidth: "34ch" }}>Escolha o banho e a medida direto na página da peça.</p>
                </div>
                <div>
                  <h1 className="sfk-hero">Grave as iniciais.</h1>
                  <p className="sfk-lead" style={{ marginTop: "var(--sfk-s-4)", maxWidth: "34ch" }}>Gravação a laser feita após a confirmação do pedido.</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "var(--sfk-s-3)", marginTop: "var(--sfk-s-6)", flexWrap: "wrap" }}>
                <Link className="sfk-btn" href="#vitrine">Ver a coleção</Link>
                <Link className="sfk-btn sfk-btn--ghost" href="#vitrine">Filtrar por categoria</Link>
              </div>
            </div>
            <div>
              <div className="sfk-hero-media">
                {hero.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element -- mídia demonstrativa com srcSet próprio
                  <img src={hero.imageUrl} srcSet={hero.srcSet} sizes="(max-width: 900px) 100vw, 58vw" alt="Coleção de joias em fundo claro" />
                ) : null}
              </div>
              <p className="sfk-hero-caption sfk-micro">Foto de referência · demonstração</p>
            </div>
          </div>
        </section>

        <div className="sfk-wrap">
          <div className="sfk-trust">
            {CONFIANCA.map((c, i) => {
              const Icone = ICONES[i] ?? IconShield;
              return (
                <div key={c.titulo} className="sfk-trust__item">
                  <span className="sfk-trust__icon"><Icone /></span>
                  <div>
                    <p className="sfk-trust__t">{c.titulo}</p>
                    <p className="sfk-trust__d">{c.texto}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <section id="vitrine" className="sfk-section sfk-band">
          <div className="sfk-wrap">
            <p className="sfk-label" style={{ marginBottom: "var(--sfk-s-5)" }}><b>01</b><span>Vitrine</span></p>
            <div className="sfk-head">
              <div>
                <h2 className="sfk-h2">Todas as peças</h2>
                <p>Busca, categoria, ordenação e favoritos funcionando de verdade.</p>
              </div>
              <Link className="sfk-link" href="#promo">Ver condições</Link>
            </div>
            <Vitrine produtos={PRODUTOS} categorias={CATEGORIAS_JOIA} />
          </div>
        </section>

        <section id="promo" className="sfk-wrap sfk-section">
          <div className="sfk-promo">
            <div className="sfk-promo__card">
              <p className="sfk-micro">Presente</p>
              <h3 className="sfk-h2">Embalagem e cartão</h3>
              <p className="sfk-small">Estojo, porta-joia e cartão para escrever à mão, sem custo extra.</p>
              <Link className="sfk-btn" href="#vitrine" style={{ alignSelf: "start", marginTop: "var(--sfk-s-2)" }}>Escolher presente</Link>
            </div>
            <div className="sfk-promo__card">
              <p className="sfk-micro">Gravação</p>
              <h3 className="sfk-h2">Iniciais a laser</h3>
              <p className="sfk-small">Escolha até 8 caracteres na página da peça. Feito após a confirmação.</p>
              <Link className="sfk-btn sfk-btn--ghost" href="#vitrine" style={{ alignSelf: "start", marginTop: "var(--sfk-s-2)" }}>Ver peças</Link>
            </div>
          </div>
        </section>

        <footer className="sfk-wrap" style={{ paddingBottom: "var(--sfk-s-8)" }}>
          <p className="sfk-micro">Demonstração de módulo · fotos enviadas pelo dono · não é uma loja</p>
        </footer>
      </main>
    </LojaProvider>
  );
}
