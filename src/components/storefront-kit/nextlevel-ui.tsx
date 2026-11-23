"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useLoja } from "./shop-store";
import { useAparencia } from "./aparencia";
import { APARENCIA_PADRAO, precoBR } from "@/lib/themes/nextlevel";

const IconUser = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden><circle cx="12" cy="12" r="9" /><circle cx="12" cy="10" r="3" /><path d="M6.5 18.5c1.4-2.2 3.3-3.3 5.5-3.3s4.1 1.1 5.5 3.3" /></svg>);
const IconBag = () => (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden><path d="M5 7h14l-1 14H6L5 7z" /><path d="M9 7a3 3 0 0 1 6 0" /></svg>);
const IconSearch = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>);

export const MENU_NL = [
  { label: "Mais vendidos", href: "/lab/nextlevel#vitrine", seta: true },
  { label: "Novidades", href: "/lab/nextlevel#vitrine", seta: true },
  { label: "Alianças", href: "/lab/nextlevel#categorias", seta: false },
  { label: "Anéis", href: "/lab/nextlevel#categorias", seta: false },
  { label: "Brincos", href: "/lab/nextlevel#categorias", seta: false },
  { label: "Colares", href: "/lab/nextlevel#categorias", seta: false },
  { label: "Pulseiras", href: "/lab/nextlevel#categorias", seta: false },
  { label: "Tornozeleiras", href: "/lab/nextlevel#categorias", seta: false },
  { label: "Berloques", href: "/lab/nextlevel#categorias", seta: false },
  { label: "Piercings", href: "/lab/nextlevel#categorias", seta: true },
];

/** Cabeçalho do tema Nextlevel: no celular vira menu + logo central + busca e sacola. */
export function HeaderNextlevel({ marca }: { marca?: string }) {
  const { aparencia } = useAparencia();
  const nome = marca ?? aparencia.marca;
  const { qtd, abrirSacola } = useLoja();
  const [menu, setMenu] = useState(false);
  const [busca, setBusca] = useState(false);
  const [rolado, setRolado] = useState(false);

  useEffect(() => {
    const aoRolar = () => setRolado(window.scrollY > 8);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  return (
    <header className={`nl-header nl-header--fixo${rolado ? " nl-header--rolado" : ""}`}>
      <div className="nl-wrap nl-header__in">
        <div className="nl-header__left">
          <button type="button" className="nl-menu-btn" aria-label="Abrir menu" aria-expanded={menu} onClick={() => setMenu(true)}>
            <span /><span /><span />
          </button>
          <label className="nl-search">
            <input type="search" placeholder="Buscar Produtos" aria-label="Buscar produtos" />
            <IconSearch />
          </label>
        </div>

        <Link className="nl-logo" href="/lab/nextlevel">
          <span className="nl-logo__mark" aria-hidden>◆</span>
          <span><b>{nome.split(" ")[0]}</b>{nome.split(" ").slice(1).join(" ") ? ` ${nome.split(" ").slice(1).join(" ")}` : ""}</span>
        </Link>

        <div className="nl-actions">
          <span className="nl-actions__acc">
            <IconUser />
            <span>Cadastre-se</span>
            <span>|</span>
            <span>Fazer login</span>
          </span>
          <button type="button" className="nl-icon-btn nl-only-mobile" aria-label="Buscar" onClick={() => setBusca((v) => !v)}><IconSearch /></button>
          <button type="button" className="nl-bag" onClick={() => abrirSacola(true)} aria-label={`Sacola (${qtd})`}>
            <IconBag />
            {qtd ? <span className="nl-bag__count">{qtd}</span> : null}
          </button>
        </div>
      </div>

      {busca ? (
        <div className="nl-wrap nl-busca-mobile">
          <input type="search" placeholder="Buscar Produtos" aria-label="Buscar produtos" autoFocus />
        </div>
      ) : null}

      {menu ? (
        <div className="nl-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className="nl-menu__veil" aria-label="Fechar menu" onClick={() => setMenu(false)} />
          <nav className="nl-menu__panel">
            <div className="nl-menu__top">
              <span className="nl-logo"><span className="nl-logo__mark" aria-hidden>◆</span><b>{nome}</b></span>
              <button type="button" className="nl-menu__close" aria-label="Fechar menu" onClick={() => setMenu(false)}>×</button>
            </div>
            <ul>
              {MENU_NL.map((m) => (
                <li key={m.label}>
                  <Link href={m.href} onClick={() => setMenu(false)}>{m.label}{m.seta ? " ⌄" : ""}</Link>
                </li>
              ))}
            </ul>
            <div className="nl-menu__foot">
              <Link href="#" onClick={() => setMenu(false)}>Minha conta</Link>
              <Link href="#" onClick={() => setMenu(false)}>Acompanhar pedido</Link>
              <Link href="#" onClick={() => setMenu(false)}>Falar no WhatsApp</Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

/** Carrossel com setas e pontos (scroll-snap real). */
export function Carrossel({ itens }: { itens: ReactNode[] }) {
  const trilho = useRef<HTMLDivElement>(null);
  const [ativo, setAtivo] = useState(0);
  const irPara = (indice: number) => {
    const el = trilho.current; if (!el) return;
    const alvo = el.children[indice] as HTMLElement | undefined;
    el.scrollTo({ left: alvo ? alvo.offsetLeft - el.offsetLeft : 0, behavior: "smooth" });
    setAtivo(indice);
  };
  const andar = (dir: number) => {
    const el = trilho.current; if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };
  return (
    <div className="nl-carrossel">
      <button type="button" className="nl-seta nl-seta--prev" aria-label="Anterior" onClick={() => andar(-1)}>‹</button>
      <div className="nl-carrossel__trilho" ref={trilho}>
        {itens.map((item, i) => <div className="nl-carrossel__item" key={i}>{item}</div>)}
      </div>
      <button type="button" className="nl-seta nl-seta--next" aria-label="Próximo" onClick={() => andar(1)}>›</button>
      <div className="nl-pontos">
        {itens.map((_, i) => (
          <button key={i} type="button" className="nl-ponto" aria-current={ativo === i} aria-label={`Ir para a parte ${i + 1}`} onClick={() => irPara(i)} />
        ))}
      </div>
    </div>
  );
}

/** Newsletter de demonstração: confirma na tela, sem enviar para lugar nenhum. */
export function NewsletterNextlevel() {
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);
  return (
    <form className="nl-news__form" onSubmit={(e) => { e.preventDefault(); setOk(true); setEmail(""); }}>
      <input type="text" placeholder="Nome completo" aria-label="Nome completo" autoComplete="name" />
      <input type="tel" placeholder="Fone/WhatsApp" aria-label="Telefone" autoComplete="tel" />
      <input type="email" required value={email} onChange={(e) => { setEmail(e.target.value); setOk(false); }} placeholder="E-mail" aria-label="E-mail" autoComplete="email" />
      <button type="submit" className="nl-btn-black">{ok ? "Cadastrado" : "Cadastrar"}</button>
    </form>
  );
}

/* ---------- Peças que obedecem à marca do cliente ---------- */

const IconeSelo = ({ tipo }: { tipo: "presente" | "cartao" | "cadeado" | "estrela" }) => {
  const comum = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.4, "aria-hidden": true } as const;
  if (tipo === "presente") return (<svg {...comum}><rect x="3" y="8" width="18" height="13" rx="2" /><path d="M12 8v13M3 12h18" /><path d="M12 8a3 3 0 1 0-3-3c0 2 3 3 3 3zM12 8a3 3 0 1 1 3-3c0 2-3 3-3 3z" /></svg>);
  if (tipo === "cartao") return (<svg {...comum}><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></svg>);
  if (tipo === "cadeado") return (<svg {...comum}><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>);
  return (<svg {...comum}><polygon points="12 2 15 9 22 9.5 17 14 18.5 21 12 17.5 5.5 21 7 14 2 9.5 9 9" /></svg>);
};

/** Topo da loja: os três banners do lojista em carrossel (setas no PC, pontos no celular). */
export function HeroNextlevel() {
  const { aparencia } = useAparencia();
  const slides = aparencia.slides.length ? aparencia.slides : APARENCIA_PADRAO.slides;
  const trilho = useRef<HTMLDivElement>(null);
  const [ativo, setAtivo] = useState(0);

  const irPara = (indice: number) => {
    const el = trilho.current; if (!el) return;
    el.scrollTo({ left: el.clientWidth * indice, behavior: "smooth" });
    setAtivo(indice);
  };

  const aoRolar = () => {
    const el = trilho.current; if (!el) return;
    setAtivo(Math.round(el.scrollLeft / Math.max(el.clientWidth, 1)));
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => irPara((ativo + 1) % slides.length), 7000);
    return () => window.clearTimeout(t);
  }, [ativo, slides.length]);

  return (
    <section className="nl-hero-carrossel" aria-roledescription="carrossel" aria-label="Destaques da loja">
      <div className="nl-hero-carrossel__trilho" ref={trilho} onScroll={aoRolar}>
        {slides.map((s, i) => (
          <Link key={`${s.desktop}-${i}`} className="nl-hero-carrossel__slide" href={s.link || "#vitrine"}>
            {/* eslint-disable-next-line @next/next/no-img-element -- banner do lojista, arte final */}
            <img className="nl-md-hide" src={s.desktop} alt={s.alt} />
            {/* eslint-disable-next-line @next/next/no-img-element -- banner do lojista, arte final */}
            <img className="nl-md-show" src={s.mobile} alt="" />
          </Link>
        ))}
      </div>
      {slides.length > 1 ? (
        <>
          <button type="button" className="nl-hero-seta nl-hero-seta--prev" aria-label="Banner anterior" onClick={() => irPara((ativo - 1 + slides.length) % slides.length)}>‹</button>
          <button type="button" className="nl-hero-seta nl-hero-seta--next" aria-label="Próximo banner" onClick={() => irPara((ativo + 1) % slides.length)}>›</button>
          <div className="nl-hero-pontos">
            {slides.map((s, i) => (
              <button key={i} type="button" className="nl-hero-ponto" aria-current={ativo === i} aria-label={`Ir para o banner ${i + 1}`} onClick={() => irPara(i)} />
            ))}
          </div>
        </>
      ) : null}
    </section>
  );
}

/** Faixa de confiança com as regras reais da loja (frete, parcelas, PIX). */
export function ConfiancaNextlevel() {
  const { aparencia } = useAparencia();
  const itens = [
    { t: "Ganhe Frete Grátis", d: `nas compras acima de ${precoBR(aparencia.freteGratisCents)}`, i: "presente" as const },
    { t: `Pague em até ${aparencia.parcelas}x`, d: `no cartão ou com ${aparencia.pixOffPercent}% off no PIX`, i: "cartao" as const },
    { t: "Site 100% Seguro", d: "Seus dados protegidos", i: "cadeado" as const },
    { t: "Peças Exclusivas", d: "Produtos 100% autorais", i: "estrela" as const },
  ];
  return (
    <div className="nl-trust">
      {itens.map((c) => (
        <div key={c.t} className="nl-trust__item">
          <span className="nl-trust__icon"><IconeSelo tipo={c.i} /></span>
          <div>
            <p className="nl-trust__t">{c.t}</p>
            <p className="nl-trust__d">{c.d}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

