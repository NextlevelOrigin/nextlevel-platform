"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { fotoJoia } from "@/lib/demos/joias";
import Link from "next/link";
import { useLoja } from "./shop-store";

const brl = (cents: number) => (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/** Sacola lateral funcional: quantidade, remoção e fechamento de pedido de teste. */
export function CartDrawer() {
  const { sacolaAberta, abrirSacola, itens, alterarQtd, remover, totalCents, limpar } = useLoja();
  const [pedido, setPedido] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") abrirSacola(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [abrirSacola]);

  if (!sacolaAberta) return null;

  const fechar = () => { abrirSacola(false); setPedido(null); };
  const finalizar = () => {
    const numero = Math.random().toString(36).slice(2, 6).toUpperCase();
    setPedido(numero);
    limpar();
  };

  return (
    <div className="shop-drawer" role="dialog" aria-modal="true" aria-label="Sacola">
      <button type="button" className="shop-drawer__veil" aria-label="Fechar sacola" onClick={fechar} />
      <aside className="shop-drawer__panel">
        <header className="shop-drawer__head">
          <p className="sfk-h3">Sacola {itens.length ? `· ${itens.length}` : ""}</p>
          <button type="button" className="sfk-btn sfk-btn--ghost" style={{ minHeight: 38, paddingInline: "var(--sfk-s-3)" }} onClick={fechar}>Fechar</button>
        </header>

        <div className="shop-drawer__body">
          {pedido ? (
            <div className="sfk-note" style={{ display: "grid", gap: "var(--sfk-s-2)" }}>
              <p className="sfk-micro" style={{ color: "var(--sfk-ink)" }}>Pedido de teste {pedido}</p>
              <p className="sfk-small">Registrado só neste navegador. Sem pagamento, sem estoque, sem e-mail — é ambiente de teste.</p>
            </div>
          ) : null}

          {itens.length === 0 && !pedido ? (
            <div className="sfk-note" style={{ display: "grid", gap: "var(--sfk-s-2)" }}>
              <p className="sfk-micro" style={{ color: "var(--sfk-ink)" }}>Sua sacola está vazia</p>
              <p className="sfk-small">Escolha uma camisa na vitrine para começar.</p>
            </div>
          ) : null}

          {itens.map((i) => {
            const f = fotoJoia(i.id);
            return (
              <div key={i.key} className="shop-item">
                {f.imageUrl ? (
                  <Image className="shop-item__img" src={f.imageUrl} alt="" width={64} height={80} />
                ) : (
                  <span className="shop-item__img" aria-hidden />
                )}
                <div style={{ display: "grid", gap: 2 }}>
                  <div className="shop-item__line">
                    <p className="sfk-h3" style={{ fontSize: ".9375rem" }}>{i.name}</p>
                    <p className="sfk-price__now">{brl(i.priceCents * i.qtd)}</p>
                  </div>
                  <p className="shop-item__meta">
                    {i.tamanho ? `Tam. ${i.tamanho}` : "Tam. a definir"} · {i.versao}
                    {i.nome || i.numero ? ` · ${i.nome ?? ""} ${i.numero ?? ""}`.trimEnd() : ""}
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--sfk-s-3)", marginTop: 4 }}>
                    <span className="shop-qty">
                      <button type="button" aria-label={`Diminuir ${i.name}`} onClick={() => alterarQtd(i.key, -1)}>−</button>
                      <span aria-live="polite">{i.qtd}</span>
                      <button type="button" aria-label={`Aumentar ${i.name}`} onClick={() => alterarQtd(i.key, 1)}>+</button>
                    </span>
                    <button type="button" className="shop-link" onClick={() => remover(i.key)}>Remover</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <footer className="shop-drawer__foot">
          <div className="shop-item__line">
            <span className="sfk-small">Subtotal</span>
            <span className="sfk-price__now">{brl(totalCents)}</span>
          </div>
          <Link href="/lab/nextlevel/carrinho" className="sfk-small sfk-link" style={{ textAlign: "center", display: "block", marginBottom: 8, textDecoration: "underline" }}>Ver sacola completa</Link>
          <button type="button" className="sfk-btn" onClick={finalizar} disabled={itens.length === 0}>
            Fechar pedido de teste
          </button>
          <p className="sfk-small">Frete e prazo entram no fechamento real (CEP).</p>
        </footer>
      </aside>
    </div>
  );
}
