import * as React from "react";
import { cn } from "@/lib/utils";

const brl = (cents: number) => (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export type ProductCardProps = {
  name: string;
  category?: string;
  priceCents: number;
  oldPriceCents?: number;
  /** Em quantas vezes sem juros (não inventa: só mostra se a loja informar). */
  installments?: number;
  badge?: string;
  /** Nota (0–5) e quantidade de avaliações reais da loja. */
  rating?: number;
  reviews?: number;
  imageUrl?: string;
  /** Versões para telas diferentes (o pipeline de mídia gera). */
  srcSet?: string;
  sizes?: string;
  imageAlt?: string;
  href?: string;
  soldOut?: boolean;
  className?: string;
  /** Ações reais: quando existem, os botões fazem algo (sacola e favoritos). */
  onAdd?: () => void;
  onFavorite?: () => void;
  favorited?: boolean;
  /** Texto do botão de ação rápida (ex.: "Escolher tamanho"). */
  quickLabel?: string;
};

const IconHeart = ({ filled }: { filled?: boolean }) => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.7" aria-hidden><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z" /></svg>
);
const IconEye = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
);

/**
 * Cartão de produto do Storefront Kit.
 *
 * - Só tokens (`sfk-*`): nenhuma cor, espaço ou duração escrita aqui.
 * - Sem foto, mostra o espaço honesto ("Foto do produto") — nunca imagem de outro segmento.
 * - Ações reais quando recebem `onAdd`/`onFavorite` (sacola e favoritos ligados).
 */
export function ProductCard({ name, category, priceCents, oldPriceCents, installments, badge, rating, reviews, imageUrl, srcSet, sizes = "(max-width: 720px) 50vw, (max-width: 1024px) 33vw, 25vw", imageAlt, href = "#", soldOut, className, onAdd, onFavorite, favorited, quickLabel }: ProductCardProps) {
  return (
    <article className={cn("sfk-card", className)}>
      <div className="sfk-card__media">
        <a className="sfk-card__media-link" href={href} aria-label={`Ver ${name}`} />
        {badge ? <span className="sfk-card__badge">{badge}</span> : null}
        <div className="sfk-card__actions">
          <button type="button" className="sfk-iconbtn" aria-label={`Favoritar ${name}`} aria-pressed={!!favorited} onClick={onFavorite} data-favorito={favorited ? "" : undefined}><IconHeart filled={favorited} /></button>
          <a className="sfk-iconbtn" href={href} aria-label={`Espiar ${name}`}><IconEye /></a>
        </div>
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- mídia do kit: o pipeline próprio gera srcSet/AVIF
          <img src={imageUrl} srcSet={srcSet} sizes={srcSet ? sizes : undefined} alt={imageAlt ?? name} loading="lazy" decoding="async" />
        ) : (
          <span className="sfk-card__placeholder" aria-hidden>Foto do produto</span>
        )}
        <button type="button" className="sfk-card__quick" disabled={soldOut} onClick={onAdd} aria-label={soldOut ? `${name} esgotado` : `Adicionar ${name} à sacola`}>
          {soldOut ? "Esgotado" : quickLabel ?? "Adicionar"}
        </button>
      </div>
      <div className="sfk-card__body">
        {category ? <span className="sfk-card__cat">{category}</span> : null}
        <h3 className="sfk-card__name"><a href={href}>{name}</a></h3>
        {typeof rating === "number" ? (
          <span className="sfk-rating"><b>{rating.toFixed(1)}</b> ★{typeof reviews === "number" ? ` · ${reviews} avaliações` : ""}</span>
        ) : null}
        <div className="sfk-price">
          <span className="sfk-price__now">{brl(priceCents)}</span>
          {oldPriceCents && oldPriceCents > priceCents ? <span className="sfk-price__old">{brl(oldPriceCents)}</span> : null}
          {installments && installments > 1 ? <span className="sfk-price__inst">ou {installments}x de {brl(Math.round(priceCents / installments))}</span> : null}
        </div>
      </div>
    </article>
  );
}


