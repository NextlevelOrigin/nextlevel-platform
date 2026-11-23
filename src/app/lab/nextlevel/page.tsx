import type { Metadata } from "next";
import Link from "next/link";
import { fotoJoia, joiaPorId } from "@/lib/demos/joias";
import { LojaProvider } from "@/components/storefront-kit/shop-store";
import { AparenciaProvider } from "@/components/storefront-kit/aparencia";
import { CartDrawer } from "@/components/storefront-kit/cart-drawer";
import { CardNextlevel } from "@/components/storefront-kit/card-nextlevel";
import { Carrossel, ConfiancaNextlevel, HeaderNextlevel, HeroNextlevel, NewsletterNextlevel } from "@/components/storefront-kit/nextlevel-ui";

export const metadata: Metadata = {
  title: "Tema Nextlevel — joias (demonstração)",
  description: "Tema Nextlevel: vitrine completa, editável por marca, banners e regras de negócio.",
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

export default function TemaNextlevel() {
  const destaque = por("j08");
  const slide = fotoJoia("j01");

  return (
    <LojaProvider>
      <AparenciaProvider>
        <CartDrawer />

        <div className="nl-topbar">
          <div className="nl-wrap nl-topbar__in">
            <div className="nl-topbar__l">
              <span className="nl-topbar__item">📞 (11) 99999-0000</span>
              <span className="nl-topbar__item">✉️ contato@aureajoias.com.br</span>
            </div>
            <div className="nl-topbar__r">
              <Link href="#">Blog</Link>
              <Link href="#">Contato</Link>
              <span aria-hidden>◎</span>
              <span aria-hidden>▷</span>
            </div>
          </div>
        </div>

        <HeaderNextlevel />

        <nav className="nl-nav" aria-label="Categorias">
          <div className="nl-wrap nl-nav__in">
            {MENU.map((m) => (
              <Link key={m.label} href={m.href}>{m.label}{m.seta ? " ⌄" : ""}</Link>
            ))}
          </div>
        </nav>
        <HeroNextlevel />



        <div className="nl-wrap">
          <ConfiancaNextlevel />

          <div id="categorias" className="nl-circles">
            {CIRCULOS.map((c) => {
              const f = fotoJoia(c.id);
              return (
                <Link key={c.nome} className="nl-circle" href="/lab/joias#vitrine">
                  <span className="nl-circle__img">
                    {f.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element -- mídia do kit com srcSet próprio
                      <img src={f.imageUrl} srcSet={f.srcSet} sizes="12vw" alt="" />
                    ) : null}
                  </span>
                  <span className="nl-circle__name">{c.nome}</span>
                </Link>
              );
            })}
          </div>
        </div>
        <section id="vitrine" className="nl-wrap">
          <div className="nl-title">
            <h2>Mais vendidos</h2>
            <p>Ver tudo em Mais Vendidos</p>
          </div>

          <Carrossel
            itens={[
              <div key="slide" style={{ position: "relative", aspectRatio: "1 / 1", overflow: "hidden", background: "var(--nl-cream)" }}>
                {slide.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={slide.imageUrl} alt="Campanha" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : null}
                <div style={{ position: "absolute", inset: "10% 10% auto", color: "#fff" }}>
                  <p style={{ fontFamily: "var(--nl-serif)", fontStyle: "italic", fontSize: "2rem", lineHeight: 1.1, textShadow: "0 2px 12px rgba(0,0,0,.35)" }}>Perfection</p>
                  <p style={{ fontSize: ".6875rem", letterSpacing: ".16em", textTransform: "uppercase", marginTop: 6 }}>produtos selecionados</p>
                </div>
              </div>,
              <CardNextlevel key="a" joia={destaque} />,
              <CardNextlevel key="b" joia={por("j09")} />,
              <CardNextlevel key="c" joia={por("j10")} />,
            ]}
          />

          <div className="nl-mais">
            <Link className="nl-btn-outline" href="/lab/joias#vitrine">Ver todos os produtos</Link>
          </div>
        </section>

        <section className="nl-wrap" style={{ paddingBlock: "46px" }}>
          <div className="nl-duo">
            <div className="nl-promo">
              <span className="nl-promo__off">20% OFF</span>
              <div className="nl-promo__img">
                {fotoJoia("j07").imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={fotoJoia("j07").imageUrl} alt={por("j07").nome} />
                ) : null}
              </div>
              <div className="nl-promo__txt">
                <h3>Pingente Coração<br />com Zircônias</h3>
                <div className="nl-preco">
                  <s>R$ 399,00</s>
                  <strong>R$ {((por("j07").precoCents) / 100).toFixed(2).replace(".", ",")}</strong>
                  <small>+5% OFF no PIX</small>
                </div>
                <Link className="nl-btn-black" href={`/lab/joias/produto/j07`}>Eu quero</Link>
              </div>
            </div>

            <div className="nl-promo--stack">
              {["j10", "j08"].map((id) => {
                const j = por(id);
                const f = fotoJoia(id);
                return (
                  <div key={id} className="nl-promo">
                    <span className="nl-promo__off">20% OFF</span>
                    <div className="nl-promo__img" style={{ minHeight: 150 }}>
                      {f.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={f.imageUrl} alt={j.nome} style={{ maxHeight: 170 }} />
                      ) : null}
                    </div>
                    <div className="nl-promo__txt">
                      <h3>{j.nome}</h3>
                      <div className="nl-preco">
                        <s>R$ {((j.precoAntigoCents ?? j.precoCents) / 100).toFixed(2).replace(".", ",")}</s>
                        <strong>R$ {(j.precoCents / 100).toFixed(2).replace(".", ",")}</strong>
                        <small>+5% OFF no PIX</small>
                      </div>
                      <Link className="nl-btn-black" href={`/lab/joias/produto/${id}`}>Eu quero</Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="nl-wrap" style={{ paddingBottom: "46px" }}>
          <div className="nl-strips">
            {[
              { id: "j08", titulo: "Anel de Prata", nome: "Sophie", cor: "nl-strip--sage" },
              { id: "j09", titulo: "Pulseiras", nome: "Squama", cor: "nl-strip--cream" },
              { id: "j10", titulo: "Brincos Live", nome: "London", cor: "nl-strip--gray" },
            ].map((s) => {
              const f = fotoJoia(s.id);
              return (
                <div key={s.nome} className={`nl-strip ${s.cor}`}>
                  <div className="nl-strip__txt">
                    <p>{s.titulo}</p>
                    <h3>{s.nome}</h3>
                    <Link className="nl-btn-black" href={`/lab/joias/produto/${s.id}`} style={{ marginTop: 6 }}>Aproveite</Link>
                  </div>
                  <span className="nl-strip__off">10% OFF</span>
                  <div className="nl-strip__img">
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

        <section className="nl-wrap">
          <div className="nl-title">
            <h2>Promoções</h2>
          </div>
          <div className="nl-grid">
            {["j06", "j11", "j12", "j13"].map((id) => <CardNextlevel key={id} joia={por(id)} />)}
          </div>
        </section>

        <section className="nl-wrap" style={{ paddingBlock: "46px" }}>
          <div className="nl-frete">
            <div className="nl-frete__txt">
              <h2>Frete<br /><b>GRÁTIS*</b></h2>
              <p>* Consulte o regulamento na página de políticas de frete</p>
            </div>
            <div className="nl-frete__img">
              {fotoJoia("j08").imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={fotoJoia("j08").imageUrl} alt="Anel em destaque" />
              ) : null}
            </div>
            <div className="nl-frete__preco">
              <p>Em compras acima de</p>
              <strong>R$ 249,00</strong>
              <Link className="nl-btn-black" href="#vitrine">Ver regras</Link>
            </div>
          </div>
        </section>

        <section className="nl-wrap">
          <div className="nl-title">
            <h2>O que dizem sobre nós</h2>
            <p>Confira alguns depoimentos</p>
          </div>
          <div className="nl-reviews" style={{ paddingTop: 32 }}>
            {[
              { nome: "Camila S.", t: "A peça é linda, de qualidade impecável e chegou rápido. Recebi muitos elogios!" },
              { nome: "Juliana M.", t: "Amei minha pulseira! Veio exatamente como imaginei. Ganhou uma cliente fiel." },
              { nome: "Renata L.", t: "O atendimento foi incrível e a entrega rápida. Meu colar é perfeito." },
              { nome: "Fernanda T.", t: "Sempre quis uma peça sofisticada e acessível. Estou encantada com meu brinco novo." },
            ].map((r) => (
              <div key={r.nome} className="nl-review">
                <span className="nl-review__av" aria-hidden>{r.nome.slice(0, 1)}</span>
                <p className="nl-review__stars" aria-label="5 de 5 estrelas">★★★★★</p>
                <p className="nl-review__text">{r.t}</p>
                <p className="nl-review__name">{r.nome}</p>
              </div>
            ))}
          </div>
          <p className="nl-small" style={{ textAlign: "center", color: "var(--nl-muted)", fontSize: ".75rem", paddingBottom: 34 }}>
            Depoimentos ilustrativos de demonstração — em produção, só avaliação de compra verificada.
          </p>
        </section>

        <div className="nl-insta">
          <span aria-hidden style={{ fontSize: 24 }}>◎</span>
          <p>Siga-nos no Instagram</p>
          <strong>@aureajoias</strong>
        </div>

        <div className="nl-wrap">
          <div className="nl-news">
            <div className="nl-foot__marca"><span className="nl-logo__mark" aria-hidden>◆</span> Áurea Joias</div>
            <NewsletterNextlevel />
          </div>

          <div className="nl-foot">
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

          <div className="nl-foot" style={{ paddingTop: 0 }}>
            <div>
              <h4>Formas de pagamento</h4>
              <div className="nl-selos"><span className="nl-selo">Visa</span><span className="nl-selo">Master</span><span className="nl-selo">Elo</span><span className="nl-selo">Amex</span><span className="nl-selo">Pix</span><span className="nl-selo">Boleto</span></div>
            </div>
            <div>
              <h4>Meios de envio</h4>
              <div className="nl-selos"><span className="nl-selo">Correios</span><span className="nl-selo">Transportadora</span><span className="nl-selo">Retirada</span></div>
            </div>
            <div>
              <h4>Segurança</h4>
              <div className="nl-selos"><span className="nl-selo">Site seguro</span><span className="nl-selo">SSL 256 bits</span><span className="nl-selo">Compra protegida</span></div>
            </div>
          </div>

          <div className="nl-base">
            <span>© 2026 Áurea Joias · demonstração de tema</span>
            <span>Nextlevel Commerce · tema Nextlevel</span>
          </div>
        </div>

      </AparenciaProvider>
    </LojaProvider>
  );
}
