import type { Metadata } from "next";
import Link from "next/link";
import { fotoJoia, joiaPorId } from "@/lib/demos/joias";
import { LojaProvider } from "@/components/storefront-kit/shop-store";
import { CartDrawer } from "@/components/storefront-kit/cart-drawer";
import { CardFlex } from "@/components/storefront-kit/card-flex";
import { Carrossel, HeaderFx, NewsletterFx } from "@/components/storefront-kit/flex-ui";

export const metadata: Metadata = {
  title: "Tema Flex — joias (réplica)",
  description: "Primeiro tema do motor: layout de joias no padrão Flex.",
  robots: { index: false, follow: false },
};

const por = (id: string) => joiaPorId(id)!;

const MENU = [
  { label: "Mais vendidos", href: "#vitrine", seta: true },
  { label: "Novidades", href: "#vitrine", seta: true },
  { label: "Alianças", href: "#categorias", seta: false },
  { label: "Anéis", href: "#categorias", seta: false },
  { label: "Brincos", href: "#categorias", seta: false },
  { label: "Colares", href: "#categorias", seta: false },
  { label: "Pulseiras", href: "#categorias", seta: false },
  { label: "Tornozeleiras", href: "#categorias", seta: false },
  { label: "Berloques", href: "#categorias", seta: false },
  { label: "Piercings", href: "#categorias", seta: true },
];

const CONFIANCA = [
  { t: "Ganhe Frete Grátis", d: "nas compras acima de R$249" },
  { t: "Pague em até 6x", d: "no cartão ou com 5% off no PIX" },
  { t: "Site 100% Seguro", d: "Seus dados protegidos" },
  { t: "Peças Exclusivas", d: "Produtos 100% autorais" },
];

const CIRCULOS = [
  { nome: "Alianças", id: "j08" },
  { nome: "Anéis", id: "j12" },
  { nome: "Brincos", id: "j10" },
  { nome: "Colares", id: "j07" },
  { nome: "Pulseiras", id: "j09" },
  { nome: "Tornozeleiras", id: "j13" },
  { nome: "Piercings", id: "j06" },
  { nome: "Berloques", id: "j11" },
];

const Icone = ({ nome }: { nome: string }) => {
  const comum = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.4, "aria-hidden": true } as const;
  if (nome === "Ganhe Frete Grátis") return (<svg {...comum}><rect x="3" y="8" width="18" height="13" rx="2" /><path d="M12 8v13M3 12h18" /><path d="M12 8a3 3 0 1 0-3-3c0 2 3 3 3 3zM12 8a3 3 0 1 1 3-3c0 2-3 3-3 3z" /></svg>);
  if (nome === "Pague em até 6x") return (<svg {...comum}><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></svg>);
  if (nome === "Site 100% Seguro") return (<svg {...comum}><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>);
  return (<svg {...comum}><polygon points="12 2 15 9 22 9.5 17 14 18.5 21 12 17.5 5.5 21 7 14 2 9.5 9 9" /></svg>);
};

export default function TemaFlex() {
  const destaque = por("j08");
  const slide = fotoJoia("j01");

  return (
    <LojaProvider>
      <div className="fx">
        <CartDrawer />

        <div className="fx-topbar">
          <div className="fx-wrap fx-topbar__in">
            <div className="fx-topbar__l">
              <span className="fx-topbar__item">📞 (11) 99999-0000</span>
              <span className="fx-topbar__item">✉️ contato@aureajoias.com.br</span>
            </div>
            <div className="fx-topbar__r">
              <Link href="#">Blog</Link>
              <Link href="#">Contato</Link>
              <span aria-hidden>◎</span>
              <span aria-hidden>▷</span>
            </div>
          </div>
        </div>

        <HeaderFx marca="Áurea Joias" />

        <nav className="fx-nav" aria-label="Categorias">
          <div className="fx-wrap fx-nav__in">
            {MENU.map((m) => (
              <Link key={m.label} href={m.href}>{m.label}{m.seta ? " ⌄" : ""}</Link>
            ))}
          </div>
        </nav>
        {/* Banner de abertura: imagem 1696x930 no desktop e 4:5 no celular */}
        <section className="fx-hero fx-hero--desktop fx-md-hide" aria-label="Destaque da coleção">
          {/* eslint-disable-next-line @next/next/no-img-element -- banner do tema com srcSet real */}
          <img className="fx-hero__img" src={fotoJoia("j21").imageUrl} srcSet={fotoJoia("j21").srcSet} sizes="100vw" width={1696} height={930} alt="Coleção Spiral: brincos de ouro com detalhes" />
          <div className="fx-hero__overlay">
            <span className="fx-hero__eyebrow">brincos</span>
            <h2 className="fx-hero__title">Spiral</h2>
            <p className="fx-hero__sub">Feita para quem valoriza todos os detalhes</p>
            <Link className="fx-hero__btn" href="#vitrine">Aproveite</Link>
          </div>
        </section>

        <section className="fx-hero fx-hero--mobile fx-md-show" aria-label="Destaque da coleção">
          {/* eslint-disable-next-line @next/next/no-img-element -- banner do tema com srcSet real */}
          <img className="fx-hero__img" src={fotoJoia("j01").imageUrl} srcSet={fotoJoia("j01").srcSet} sizes="100vw" width={1080} height={1500} alt="Modelo usando brincos de ouro da coleção Spiral" />
          <div className="fx-hero__overlay">
            <span className="fx-hero__eyebrow">brincos</span>
            <h2 className="fx-hero__title">Spiral</h2>
            <p className="fx-hero__sub">Feita para quem valoriza todos os detalhes</p>
            <Link className="fx-hero__btn" href="#vitrine">Aproveite</Link>
          </div>
          <div className="fx-hero__dots" aria-hidden>
            <span className="fx-hero__dot" aria-current="true" />
            <span className="fx-hero__dot" />
            <span className="fx-hero__dot" />
          </div>
        </section>



        <div className="fx-wrap">
          <div className="fx-trust">
            {CONFIANCA.map((c) => (
              <div key={c.t} className="fx-trust__item">
                <span className="fx-trust__icon"><Icone nome={c.t} /></span>
                <div>
                  <p className="fx-trust__t">{c.t}</p>
                  <p className="fx-trust__d">{c.d}</p>
                </div>
              </div>
            ))}
          </div>

          <div id="categorias" className="fx-circles">
            {CIRCULOS.map((c) => {
              const f = fotoJoia(c.id);
              return (
                <Link key={c.nome} className="fx-circle" href="/lab/joias#vitrine">
                  <span className="fx-circle__img">
                    {f.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element -- mídia do kit com srcSet próprio
                      <img src={f.imageUrl} srcSet={f.srcSet} sizes="12vw" alt="" />
                    ) : null}
                  </span>
                  <span className="fx-circle__name">{c.nome}</span>
                </Link>
              );
            })}
          </div>
        </div>
        <section id="vitrine" className="fx-wrap">
          <div className="fx-title">
            <h2>Mais vendidos</h2>
            <p>Ver tudo em Mais Vendidos</p>
          </div>

          <Carrossel
            itens={[
              <div key="slide" style={{ position: "relative", aspectRatio: "1 / 1", overflow: "hidden", background: "var(--fx-cream)" }}>
                {slide.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={slide.imageUrl} alt="Campanha" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : null}
                <div style={{ position: "absolute", inset: "10% 10% auto", color: "#fff" }}>
                  <p style={{ fontFamily: "var(--fx-serif)", fontStyle: "italic", fontSize: "2rem", lineHeight: 1.1, textShadow: "0 2px 12px rgba(0,0,0,.35)" }}>Perfection</p>
                  <p style={{ fontSize: ".6875rem", letterSpacing: ".16em", textTransform: "uppercase", marginTop: 6 }}>produtos selecionados</p>
                </div>
              </div>,
              <CardFlex key="a" joia={destaque} />,
              <CardFlex key="b" joia={por("j09")} />,
              <CardFlex key="c" joia={por("j10")} />,
            ]}
          />

          <div className="fx-mais">
            <Link className="fx-btn-outline" href="/lab/joias#vitrine">Ver todos os produtos</Link>
          </div>
        </section>

        <section className="fx-wrap" style={{ paddingBlock: "46px" }}>
          <div className="fx-duo">
            <div className="fx-promo">
              <span className="fx-promo__off">20% OFF</span>
              <div className="fx-promo__img">
                {fotoJoia("j07").imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={fotoJoia("j07").imageUrl} alt={por("j07").nome} />
                ) : null}
              </div>
              <div className="fx-promo__txt">
                <h3>Pingente Coração<br />com Zircônias</h3>
                <div className="fx-preco">
                  <s>R$ 399,00</s>
                  <strong>R$ {((por("j07").precoCents) / 100).toFixed(2).replace(".", ",")}</strong>
                  <small>+5% OFF no PIX</small>
                </div>
                <Link className="fx-btn-black" href={`/lab/joias/produto/j07`}>Eu quero</Link>
              </div>
            </div>

            <div className="fx-promo--stack">
              {["j10", "j08"].map((id) => {
                const j = por(id);
                const f = fotoJoia(id);
                return (
                  <div key={id} className="fx-promo">
                    <span className="fx-promo__off">20% OFF</span>
                    <div className="fx-promo__img" style={{ minHeight: 150 }}>
                      {f.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={f.imageUrl} alt={j.nome} style={{ maxHeight: 170 }} />
                      ) : null}
                    </div>
                    <div className="fx-promo__txt">
                      <h3>{j.nome}</h3>
                      <div className="fx-preco">
                        <s>R$ {((j.precoAntigoCents ?? j.precoCents) / 100).toFixed(2).replace(".", ",")}</s>
                        <strong>R$ {(j.precoCents / 100).toFixed(2).replace(".", ",")}</strong>
                        <small>+5% OFF no PIX</small>
                      </div>
                      <Link className="fx-btn-black" href={`/lab/joias/produto/${id}`}>Eu quero</Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="fx-wrap" style={{ paddingBottom: "46px" }}>
          <div className="fx-strips">
            {[
              { id: "j08", titulo: "Anel de Prata", nome: "Sophie", cor: "fx-strip--sage" },
              { id: "j09", titulo: "Pulseiras", nome: "Squama", cor: "fx-strip--cream" },
              { id: "j10", titulo: "Brincos Live", nome: "London", cor: "fx-strip--gray" },
            ].map((s) => {
              const f = fotoJoia(s.id);
              return (
                <div key={s.nome} className={`fx-strip ${s.cor}`}>
                  <div className="fx-strip__txt">
                    <p>{s.titulo}</p>
                    <h3>{s.nome}</h3>
                    <Link className="fx-btn-black" href={`/lab/joias/produto/${s.id}`} style={{ marginTop: 6 }}>Aproveite</Link>
                  </div>
                  <span className="fx-strip__off">10% OFF</span>
                  <div className="fx-strip__img">
                    {f.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={f.imageUrl} alt={s.nome} />
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="fx-wrap">
          <div className="fx-title">
            <h2>Promoções</h2>
          </div>
          <div className="fx-grid">
            {["j06", "j11", "j12", "j13"].map((id) => <CardFlex key={id} joia={por(id)} />)}
          </div>
        </section>

        <section className="fx-wrap" style={{ paddingBlock: "46px" }}>
          <div className="fx-frete">
            <div className="fx-frete__txt">
              <h2>Frete<br /><b>GRÁTIS*</b></h2>
              <p>* Consulte o regulamento na página de políticas de frete</p>
            </div>
            <div className="fx-frete__img">
              {fotoJoia("j08").imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={fotoJoia("j08").imageUrl} alt="Anel em destaque" />
              ) : null}
            </div>
            <div className="fx-frete__preco">
              <p>Em compras acima de</p>
              <strong>R$ 249,00</strong>
              <Link className="fx-btn-black" href="#vitrine">Ver regras</Link>
            </div>
          </div>
        </section>

        <section className="fx-wrap">
          <div className="fx-title">
            <h2>O que dizem sobre nós</h2>
            <p>Confira alguns depoimentos</p>
          </div>
          <div className="fx-reviews" style={{ paddingTop: 32 }}>
            {[
              { nome: "Camila S.", t: "A peça é linda, de qualidade impecável e chegou rápido. Recebi muitos elogios!" },
              { nome: "Juliana M.", t: "Amei minha pulseira! Veio exatamente como imaginei. Ganhou uma cliente fiel." },
              { nome: "Renata L.", t: "O atendimento foi incrível e a entrega rápida. Meu colar é perfeito." },
              { nome: "Fernanda T.", t: "Sempre quis uma peça sofisticada e acessível. Estou encantada com meu brinco novo." },
            ].map((r) => (
              <div key={r.nome} className="fx-review">
                <span className="fx-review__av" aria-hidden>{r.nome.slice(0, 1)}</span>
                <p className="fx-review__stars" aria-label="5 de 5 estrelas">★★★★★</p>
                <p className="fx-review__text">{r.t}</p>
                <p className="fx-review__name">{r.nome}</p>
              </div>
            ))}
          </div>
          <p className="fx-small" style={{ textAlign: "center", color: "var(--fx-muted)", fontSize: ".75rem", paddingBottom: 34 }}>
            Depoimentos ilustrativos de demonstração — em produção, só avaliação de compra verificada.
          </p>
        </section>

        <div className="fx-insta">
          <span aria-hidden style={{ fontSize: 24 }}>◎</span>
          <p>Siga-nos no Instagram</p>
          <strong>@aureajoias</strong>
        </div>

        <div className="fx-wrap">
          <div className="fx-news">
            <div className="fx-foot__marca"><span className="fx-logo__mark" aria-hidden>◆</span> Áurea Joias</div>
            <NewsletterFx />
          </div>

          <div className="fx-foot">
            <div>
              <h4>Áurea Joias, a sua loja de joias!</h4>
              <p>Peças autorais em prata 925 e banho de ouro 18k, com garantia de 12 meses no banho e embalagem de presente.</p>
            </div>
            <div>
              <h4>Categorias</h4>
              <ul>
                <li><Link href="#categorias">Alianças</Link></li>
                <li><Link href="#categorias">Anéis</Link></li>
                <li><Link href="#categorias">Brincos</Link></li>
                <li><Link href="#categorias">Colares</Link></li>
                <li><Link href="#categorias">Pulseiras</Link></li>
              </ul>
            </div>
            <div>
              <h4>Ajuda e Suporte</h4>
              <ul>
                <li><Link href="#">Quem Somos</Link></li>
                <li><Link href="#">Trocas e Devoluções</Link></li>
                <li><Link href="#">Política de Privacidade</Link></li>
                <li><Link href="#">Perguntas Frequentes</Link></li>
                <li><Link href="#">Contato</Link></li>
              </ul>
            </div>
            <div>
              <h4>Entre em contato</h4>
              <ul>
                <li>📞 (11) 99999-0000</li>
                <li>✉️ contato@aureajoias.com.br</li>
                <li>🏬 Cidade | Estado</li>
                <li>🕘 Seg a Sex das 9h às 18h</li>
              </ul>
            </div>
          </div>

          <div className="fx-foot" style={{ paddingTop: 0 }}>
            <div>
              <h4>Formas de pagamento</h4>
              <div className="fx-selos"><span className="fx-selo">Visa</span><span className="fx-selo">Master</span><span className="fx-selo">Elo</span><span className="fx-selo">Amex</span><span className="fx-selo">Pix</span><span className="fx-selo">Boleto</span></div>
            </div>
            <div>
              <h4>Meios de envio</h4>
              <div className="fx-selos"><span className="fx-selo">Correios</span><span className="fx-selo">Transportadora</span><span className="fx-selo">Retirada</span></div>
            </div>
            <div>
              <h4>Segurança</h4>
              <div className="fx-selos"><span className="fx-selo">Site seguro</span><span className="fx-selo">SSL 256 bits</span><span className="fx-selo">Compra protegida</span></div>
            </div>
          </div>

          <div className="fx-base">
            <span>© 2026 Áurea Joias · demonstração de tema</span>
            <span>Layout de referência: Flex Joias</span>
          </div>
        </div>

      </div>
    </LojaProvider>
  );
}
