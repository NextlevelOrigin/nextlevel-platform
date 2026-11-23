import Link from "next/link";
import type { Joia } from "@/lib/demos/joias";
import { fotoJoia } from "@/lib/demos/joias";

const brl = (cents: number) => (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const off = (j: Joia) => (j.precoAntigoCents ? Math.round((1 - j.precoCents / j.precoAntigoCents) * 100) : 0);

/** Cartão do tema Nextlevel: imagem contida, nome e preço centralizados, COMPRAR dourado + sacola. */
export function CardNextlevel({ joia }: { joia: Joia }) {
  const foto = fotoJoia(joia.id);
  const desconto = off(joia);
  const href = `/lab/nextlevel/produto/${joia.id}`;
  return (
    <article className="nl-card">
      <Link className="nl-card__img" href={href} aria-label={`Ver ${joia.nome}`}>
        {desconto > 0 ? <span className="nl-card__off">{desconto}% OFF</span> : null}
        {foto.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- mídia do kit com srcSet próprio
          <img src={foto.imageUrl} srcSet={foto.srcSet} sizes="(max-width: 1000px) 45vw, 22vw" alt={joia.nome} loading="lazy" decoding="async" />
        ) : null}
      </Link>
      <div className="nl-card__body">
        <h3 className="nl-card__name"><Link href={href}>{joia.nome}</Link></h3>
        <p className="nl-card__prices">
          {joia.precoAntigoCents ? <s className="nl-card__old">{brl(joia.precoAntigoCents)}</s> : null}
          <span className="nl-card__now">{brl(joia.precoCents)}</span>
        </p>
      </div>
      <div className="nl-card__buy">
        <Link className="nl-btn-buy" href={href}>{joia.esgotado ? "Esgotado" : "Comprar"}</Link>
        <Link className="nl-btn-bag" href={href} aria-label={`Escolher opções de ${joia.nome}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="M5 7h14l-1 14H6L5 7z" /><path d="M9 7a3 3 0 0 1 6 0" /></svg>
        </Link>
      </div>
    </article>
  );
}
