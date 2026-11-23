"use client";

import { useState } from "react";
import Link from "next/link";
import { fotoJoia } from "@/lib/demos/joias";
import { useLoja } from "./shop-store";
import { useAparencia } from "./aparencia";
import { precoBR } from "@/lib/themes/nextlevel";

/** Sacola em página cheia, no padrão Nextlevel. */
export function CarrinhoNextlevel() {
  const { itens, alterarQtd, remover, limpar, totalCents, qtd } = useLoja();
  const { aparencia } = useAparencia();
  const [aviso, setAviso] = useState("");

  const falta = Math.max(0, aparencia.freteGratisCents - totalCents);
  const progresso = Math.min(100, Math.round((totalCents / Math.max(aparencia.freteGratisCents, 1)) * 100));
  const pix = Math.round(totalCents * (1 - aparencia.pixOffPercent / 100));

  if (!itens.length) {
    return (
      <div className="nl-carrinho__vazio">
        <h1 className="nl-carrinho__titulo">Sua sacola está vazia</h1>
        <p>Escolha uma peça e ela aparece aqui, com frete grátis acima de {precoBR(aparencia.freteGratisCents)}.</p>
        <Link className="nl-btn-buy" href="/lab/nextlevel#vitrine">Ver produtos</Link>
      </div>
    );
  }

  return (
    <div className="nl-carrinho">
      <header className="nl-carrinho__topo">
        <h1 className="nl-carrinho__titulo">Sua sacola <span>({qtd} {qtd === 1 ? "peça" : "peças"})</span></h1>
        <button type="button" className="nl-carrinho__limpar" onClick={() => { limpar(); setAviso("Sacola esvaziada."); }}>Esvaziar</button>
      </header>

      <div className="nl-carrinho__grade">
        <ul className="nl-carrinho__lista">
          {itens.map((i) => {
            const foto = fotoJoia(i.id);
            return (
              <li key={i.key} className="nl-carrinho__item">
                <Link className="nl-carrinho__foto" href={`/lab/nextlevel/produto/${i.id}`}>
                  {foto.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element -- miniatura do produto
                    <img src={foto.imageUrl} srcSet={foto.srcSet} sizes="96px" alt={i.name} />
                  ) : null}
                </Link>
                <div className="nl-carrinho__dados">
                  <Link className="nl-carrinho__nome" href={`/lab/nextlevel/produto/${i.id}`}>{i.name}</Link>
                  <p className="nl-carrinho__var">{i.versao}{i.tamanho ? ` · tam. ${i.tamanho}` : ""}</p>
                  <div className="nl-carrinho__acoes">
                    <div className="nl-pdp__qtd" role="group" aria-label={`Quantidade de ${i.name}`}>
                      <button type="button" onClick={() => alterarQtd(i.key, -1)} aria-label="Diminuir">−</button>
                      <span>{i.qtd}</span>
                      <button type="button" onClick={() => alterarQtd(i.key, 1)} aria-label="Aumentar">+</button>
                    </div>
                    <button type="button" className="nl-carrinho__remover" onClick={() => remover(i.key)}>Remover</button>
                  </div>
                </div>
                <strong className="nl-carrinho__preco">{precoBR(i.priceCents * i.qtd)}</strong>
              </li>
            );
          })}
        </ul>

        <aside className="nl-carrinho__resumo" aria-label="Resumo do pedido">
          <div className="nl-carrinho__frete">
            {falta > 0 ? <p>Faltam <b>{precoBR(falta)}</b> para o frete grátis</p> : <p><b>Frete grátis</b> liberado</p>}
            <div className="nl-carrinho__barra" aria-hidden><span style={{ width: `${progresso}%` }} /></div>
          </div>

          <dl className="nl-carrinho__linhas">
            <div><dt>Subtotal</dt><dd>{precoBR(totalCents)}</dd></div>
            <div><dt>Frete</dt><dd>{falta > 0 ? "calculado no checkout" : "grátis"}</dd></div>
            <div className="nl-carrinho__pix"><dt>No PIX ({aparencia.pixOffPercent}% off)</dt><dd>{precoBR(pix)}</dd></div>
          </dl>

          <button type="button" className="nl-pdp__comprar" onClick={() => setAviso("Checkout de demonstração: aqui entra o pagamento real da loja.")}>Finalizar compra</button>
          {aviso ? <p className="nl-carrinho__aviso" role="status">{aviso}</p> : null}
          <Link className="nl-btn-outline nl-carrinho__continuar" href="/lab/nextlevel#vitrine">Continuar comprando</Link>

          <ul className="nl-carrinho__selos">
            <li>Compra segura</li>
            <li>Troca em 30 dias</li>
            <li>Embalagem de presente</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
