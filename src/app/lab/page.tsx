import type { Metadata } from "next";
import { ProductCard } from "@/components/storefront-kit/product-card";

export const metadata: Metadata = {
  title: "Design Lab — padrão de vitrine",
  description: "Régua visual do motor modular: tipografia, grade, cartão, preço, estados e movimento.",
  robots: { index: false, follow: false },
};

const PECAS = [
  { name: "Brinco Argola Fina", category: "Brincos", priceCents: 12900, installments: 3 },
  { name: "Colar Ponto de Luz", category: "Colares", priceCents: 18900, oldPriceCents: 22900, installments: 3, badge: "Novo" },
  { name: "Anel Aro Duplo", category: "Anéis", priceCents: 9900, installments: 2, soldOut: true },
  { name: "Pulseira Elo Médio", category: "Pulseiras", priceCents: 15900, installments: 3 },
];

const FAIXA = ["Banho com garantia", "Envio em 24h", "Troca em 30 dias", "Compra segura", "Atendimento humano"];

export default function DesignLab() {
  return (
    <main className="sfk">
      <div className="sfk-wrap" style={{ paddingBlock: "var(--sfk-s-4)" }}>
        <p className="sfk-micro">Laboratório de padrão visual · não é uma loja</p>
      </div>

      <section className="sfk-wrap" style={{ paddingTop: "var(--sfk-s-6)", paddingBottom: "var(--sfk-s-8)" }}>
        <div className="sfk-hero-grid">
          <div className="sfk-hero-copy">
            <p className="sfk-label" style={{ marginBottom: "var(--sfk-s-5)" }}><b>01</b><span>Abertura</span></p>
            <h1 className="sfk-hero">A régua que todo módulo vai seguir.</h1>
            <p className="sfk-lead" style={{ marginTop: "var(--sfk-s-5)", maxWidth: "38ch" }}>
              Tipografia real, grade editorial e detalhe de acabamento. Sem foto, o espaço é declarado — nunca emprestado de outro segmento.
            </p>
            <div style={{ display: "flex", gap: "var(--sfk-s-3)", marginTop: "var(--sfk-s-6)", flexWrap: "wrap" }}>
              <button type="button" className="sfk-btn">Ver a coleção</button>
              <button type="button" className="sfk-btn sfk-btn--ghost">Nossa história</button>
            </div>
          </div>
          <div>
            <div className="sfk-hero-media"><span className="sfk-slot">Foto de campanha · 4:3</span></div>
            <p className="sfk-hero-caption sfk-micro">Campanha · outono 2026</p>
          </div>
        </div>
      </section>

      <div className="sfk-marquee" aria-hidden>
        <div className="sfk-marquee__track">
          <span>{FAIXA.join(" · ")}</span>
          <span>{FAIXA.join(" · ")}</span>
        </div>
      </div>

      <section className="sfk-section sfk-band">
        <div className="sfk-wrap">
          <p className="sfk-label" style={{ marginBottom: "var(--sfk-s-5)" }}><b>02</b><span>Vitrine</span></p>
          <div className="sfk-head">
            <div>
              <h2 className="sfk-h2">Mais desejadas</h2>
              <p>Quatro estados: padrão, com selo e preço anterior, esgotado e sem foto.</p>
            </div>
            <a className="sfk-link" href="#estados">Ver estados</a>
          </div>
          <div className="sfk-grid">
            {PECAS.map((p, i) => (
              <div key={p.name} className="sfk-rise" style={{ animationDelay: `${i * 60}ms` }}>
                <ProductCard {...p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sfk-wrap sfk-section">
        <p className="sfk-label" style={{ marginBottom: "var(--sfk-s-5)" }}><b>03</b><span>Tipografia</span></p>
        <div style={{ display: "grid", gap: "var(--sfk-s-5)", maxWidth: "46rem" }}>
          <p className="sfk-h1">Título de abertura em Plus Jakarta</p>
          <p className="sfk-h2">Seção com entrelinha curta</p>
          <p className="sfk-h3">Bloco e nome de produto</p>
          <p className="sfk-body">
            Corpo em Inter, 16 px, largura limitada. Frases curtas, sem enchimento — o texto existe para vender, não para preencher.
          </p>
          <p className="sfk-small">Apoio em 14 px, para parcelamento, prazo e observações.</p>
          <p className="sfk-micro">Rótulo em Geist Mono · 11 px · caixa alta · 0,18em</p>
        </div>
      </section>

      <section id="estados" className="sfk-section sfk-band">
        <div className="sfk-wrap">
          <p className="sfk-label" style={{ marginBottom: "var(--sfk-s-5)" }}><b>04</b><span>Estados</span></p>
          <div className="sfk-grid">
            {[0, 1].map((n) => (
              <div key={n} style={{ display: "grid", gap: "var(--sfk-s-3)" }}>
                <div className="sfk-skel sfk-skel--media" />
                <div className="sfk-skel sfk-skel--line" style={{ width: "42%" }} />
                <div className="sfk-skel sfk-skel--line" style={{ width: "68%" }} />
              </div>
            ))}
            <div className="sfk-note" style={{ gridColumn: "span 2", alignSelf: "stretch", display: "grid", alignContent: "center", gap: "var(--sfk-s-2)" }}>
              <p className="sfk-micro" style={{ color: "var(--sfk-ink)" }}>Nada encontrado</p>
              <p className="sfk-small">Ajuste os filtros ou volte ao catálogo. O vazio diz qual é o próximo passo — nunca uma tela em branco.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sfk-wrap sfk-section" style={{ paddingBottom: "var(--sfk-s-9)" }}>
        <p className="sfk-label" style={{ marginBottom: "var(--sfk-s-5)" }}><b>05</b><span>Movimento</span></p>
        <div className="sfk-note">
          140 / 220 / 420 ms, uma curva só. Zoom de 1,035 na foto, compra rápida sobe 6 px, entrada em cascata de 60 ms.
          Quem usa “reduzir movimento” no sistema recebe tudo estático.
        </div>
      </section>
    </main>
  );
}
