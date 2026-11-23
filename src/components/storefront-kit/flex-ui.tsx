"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useLoja } from "./shop-store";

const IconUser = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden><circle cx="12" cy="12" r="9" /><circle cx="12" cy="10" r="3" /><path d="M6.5 18.5c1.4-2.2 3.3-3.3 5.5-3.3s4.1 1.1 5.5 3.3" /></svg>);
const IconBag = () => (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden><path d="M5 7h14l-1 14H6L5 7z" /><path d="M9 7a3 3 0 0 1 6 0" /></svg>);
const IconSearch = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>);

export const MENU_FX = [
  { label: "Mais vendidos", href: "/lab/flex#vitrine", seta: true },
  { label: "Novidades", href: "/lab/flex#vitrine", seta: true },
  { label: "Alianças", href: "/lab/flex#categorias", seta: false },
  { label: "Anéis", href: "/lab/flex#categorias", seta: false },
  { label: "Brincos", href: "/lab/flex#categorias", seta: false },
  { label: "Colares", href: "/lab/flex#categorias", seta: false },
  { label: "Pulseiras", href: "/lab/flex#categorias", seta: false },
  { label: "Tornozeleiras", href: "/lab/flex#categorias", seta: false },
  { label: "Berloques", href: "/lab/flex#categorias", seta: false },
  { label: "Piercings", href: "/lab/flex#categorias", seta: true },
];

/** Cabeçalho no padrão Flex: no celular vira menu + logo central + busca e sacola. */
export function HeaderFx({ marca = "Áurea Joias" }: { marca?: string }) {
  const { qtd, abrirSacola } = useLoja();
  const [menu, setMenu] = useState(false);
  const [busca, setBusca] = useState(false);

  return (
    <header className="fx-header">
      <div className="fx-wrap fx-header__in">
        <div className="fx-header__left">
          <button type="button" className="fx-menu-btn" aria-label="Abrir menu" aria-expanded={menu} onClick={() => setMenu(true)}>
            <span /><span /><span />
          </button>
          <label className="fx-search">
            <input type="search" placeholder="Buscar Produtos" aria-label="Buscar produtos" />
            <IconSearch />
          </label>
        </div>

        <Link className="fx-logo" href="/lab/flex">
          <span className="fx-logo__mark" aria-hidden>◆</span>
          <span><b>{marca.split(" ")[0]}</b>{marca.split(" ").slice(1).join(" ") ? ` ${marca.split(" ").slice(1).join(" ")}` : ""}</span>
        </Link>

        <div className="fx-actions">
          <span className="fx-actions__acc">
            <IconUser />
            <span>Cadastre-se</span>
            <span>|</span>
            <span>Fazer login</span>
          </span>
          <button type="button" className="fx-icon-btn fx-only-mobile" aria-label="Buscar" onClick={() => setBusca((v) => !v)}><IconSearch /></button>
          <button type="button" className="fx-bag" onClick={() => abrirSacola(true)} aria-label={`Sacola (${qtd})`}>
            <IconBag />
            {qtd ? <span className="fx-bag__count">{qtd}</span> : null}
          </button>
        </div>
      </div>

      {busca ? (
        <div className="fx-wrap fx-busca-mobile">
          <input type="search" placeholder="Buscar Produtos" aria-label="Buscar produtos" autoFocus />
        </div>
      ) : null}

      {menu ? (
        <div className="fx-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className="fx-menu__veil" aria-label="Fechar menu" onClick={() => setMenu(false)} />
          <nav className="fx-menu__panel">
            <div className="fx-menu__top">
              <span className="fx-logo"><span className="fx-logo__mark" aria-hidden>◆</span><b>{marca}</b></span>
              <button type="button" className="fx-menu__close" aria-label="Fechar menu" onClick={() => setMenu(false)}>×</button>
            </div>
            <ul>
              {MENU_FX.map((m) => (
                <li key={m.label}>
                  <Link href={m.href} onClick={() => setMenu(false)}>{m.label}{m.seta ? " ⌄" : ""}</Link>
                </li>
              ))}
            </ul>
            <div className="fx-menu__foot">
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
    <div className="fx-carrossel">
      <button type="button" className="fx-seta fx-seta--prev" aria-label="Anterior" onClick={() => andar(-1)}>‹</button>
      <div className="fx-carrossel__trilho" ref={trilho}>
        {itens.map((item, i) => <div className="fx-carrossel__item" key={i}>{item}</div>)}
      </div>
      <button type="button" className="fx-seta fx-seta--next" aria-label="Próximo" onClick={() => andar(1)}>›</button>
      <div className="fx-pontos">
        {itens.map((_, i) => (
          <button key={i} type="button" className="fx-ponto" aria-current={ativo === i} aria-label={`Ir para a parte ${i + 1}`} onClick={() => irPara(i)} />
        ))}
      </div>
    </div>
  );
}

/** Newsletter de demonstração: confirma na tela, sem enviar para lugar nenhum. */
export function NewsletterFx() {
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);
  return (
    <form className="fx-news__form" onSubmit={(e) => { e.preventDefault(); setOk(true); setEmail(""); }}>
      <input type="text" placeholder="Nome completo" aria-label="Nome completo" autoComplete="name" />
      <input type="tel" placeholder="Fone/WhatsApp" aria-label="Telefone" autoComplete="tel" />
      <input type="email" required value={email} onChange={(e) => { setEmail(e.target.value); setOk(false); }} placeholder="E-mail" aria-label="E-mail" autoComplete="email" />
      <button type="submit" className="fx-btn-black">{ok ? "Cadastrado" : "Cadastrar"}</button>
    </form>
  );
}
