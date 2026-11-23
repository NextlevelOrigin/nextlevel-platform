"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLoja } from "./shop-store";

const IconSearch = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>);
const IconHeart = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z" /></svg>);
const IconBag = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="M5 7h14l-1 14H6L5 7z" /><path d="M9 7a3 3 0 0 1 6 0" /></svg>);

/** Cabeçalho funcional: busca, favoritos e sacola ligados. */
export function HeaderShop({ marca = "Loja", links = [] }: { marca?: string; links?: { label: string; href: string }[] }) {
  const { qtd, abrirSacola, favoritos } = useLoja();
  const router = useRouter();

  const irParaBusca = () => {
    const campo = document.getElementById("busca") as HTMLInputElement | null;
    if (campo) { campo.scrollIntoView({ block: "center", behavior: "smooth" }); campo.focus(); }
    else router.push(links[0]?.href ?? "/");
  };
  const mostrarFavoritos = () => {
    window.dispatchEvent(new CustomEvent("nl:favoritos"));
    const alvo = document.getElementById("vitrine");
    if (alvo) alvo.scrollIntoView({ behavior: "smooth", block: "start" });
    else router.push(links[0]?.href ?? "/");
  };

  return (
    <header className="sfk-header">
      <div className="sfk-wrap sfk-header__in">
        <Link className="sfk-brand" href={links[0]?.href ?? "/"}>{marca}</Link>
        <nav className="sfk-nav" aria-label="Categorias">
          {links.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}
        </nav>
        <div className="sfk-icons">
          <button type="button" aria-label="Buscar" onClick={irParaBusca}><IconSearch /></button>
          <button type="button" aria-label={`Favoritos (${favoritos.length})`} onClick={mostrarFavoritos}>
            <IconHeart />
            {favoritos.length ? <span className="shop-badge">{favoritos.length}</span> : null}
          </button>
          <button type="button" aria-label={`Sacola (${qtd})`} onClick={() => abrirSacola(true)}>
            <IconBag />
            {qtd ? <span className="shop-badge">{qtd}</span> : null}
          </button>
        </div>
      </div>
    </header>
  );
}
