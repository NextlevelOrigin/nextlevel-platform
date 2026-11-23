"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Joia } from "@/lib/demos/joias";
import { fotoJoia } from "@/lib/demos/joias";
import { useLoja } from "./shop-store";
import { useAparencia } from "./aparencia";
import { precoBR } from "@/lib/themes/nextlevel";

const GRAVACAO_CENTS = 3900;

/** Página do produto no padrão Nextlevel: duas colunas, título serifado, CTA preto. */
export function PdpNextlevel({ joia }: { joia: Joia }) {
  const { adicionar } = useLoja();
  const { aparencia } = useAparencia();
  const router = useRouter();
  const foto = fotoJoia(joia.id);

  const [banho, setBanho] = useState(joia.banhos[0] ?? "Ouro");
  const [tamanho, setTamanho] = useState<string | null>(joia.tamanhos ? joia.tamanhos[1] ?? joia.tamanhos[0] ?? null : null);
  const [gravacao, setGravacao] = useState("");
  const [qtd, setQtd] = useState(1);

  const preco = joia.precoCents + (gravacao.trim() ? GRAVACAO_CENTS : 0);
  const pix = Math.round(preco * (1 - aparencia.pixOffPercent / 100));
  const parcela = preco / Math.max(joia.parcelas, 1);
  const desconto = joia.precoAntigoCents ? Math.round((1 - joia.precoCents / joia.precoAntigoCents) * 100) : 0;
  const variacao = `${banho}${gravacao.trim() ? ` · gravação "${gravacao.trim()}"` : ""}`;

  const colocar = (irParaCarrinho: boolean) => {
    for (let i = 0; i < qtd; i += 1) {
      adicionar({ id: joia.id, name: joia.nome }, { tamanho, versao: variacao, precoCents: preco, abrir: !irParaCarrinho });
    }
    if (irParaCarrinho) router.push("/lab/nextlevel/carrinho");
  };

  return (
    <div className="nl-pdp">
      <nav className="nl-pdp__migalhas" aria-label="Você está em">
        <Link href="/lab/nextlevel">Início</Link>
        <span aria-hidden>/</span>
        <Link href="/lab/nextlevel#categorias">{joia.categoria}</Link>
        <span aria-hidden>/</span>
        <span aria-current="page">{joia.nome}</span>
      </nav>

      <div className="nl-pdp__grade">
        <div className="nl-pdp__foto">
          {desconto > 0 ? <span className="nl-card__off">{desconto}% OFF</span> : null}
          {foto.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element -- mídia do kit com srcSet próprio
            <img src={foto.imageUrl} srcSet={foto.srcSet} sizes="(max-width: 900px) 92vw, 46vw" alt={joia.nome} />
          ) : null}
        </div>

        <div className="nl-pdp__info">
          <p className="nl-pdp__cat">{joia.categoria}{joia.selo ? ` · ${joia.selo}` : ""}</p>
          <h1 className="nl-pdp__nome">{joia.nome}</h1>
          <p className="nl-pdp__nota">
            <span aria-hidden>★★★★★</span> {joia.nota.toFixed(1)} · {joia.avaliacoes} avaliações
            <em> (demonstração)</em>
          </p>

          <div className="nl-pdp__preco">
            {joia.precoAntigoCents ? <s>{precoBR(joia.precoAntigoCents)}</s> : null}
            <strong>{precoBR(preco)}</strong>
            <span>ou {joia.parcelas}× de {precoBR(Math.round(parcela))} sem juros</span>
            <span className="nl-pdp__pix">{precoBR(pix)} no PIX ({aparencia.pixOffPercent}% off)</span>
          </div>
          <fieldset className="nl-pdp__campo">
            <legend>Banho</legend>
            <div className="nl-pdp__chips">
              {joia.banhos.map((b) => (
                <button key={b} type="button" className="nl-chip" aria-pressed={banho === b} onClick={() => setBanho(b)}>{b}</button>
              ))}
            </div>
          </fieldset>

          {joia.tamanhos ? (
            <fieldset className="nl-pdp__campo">
              <legend>Medida do aro</legend>
              <div className="nl-pdp__chips">
                {joia.tamanhos.map((t) => (
                  <button key={t} type="button" className="nl-chip" aria-pressed={tamanho === t} onClick={() => setTamanho(t)}>{t}</button>
                ))}
              </div>
              <p className="nl-pdp__dica">Na dúvida, meça o aro de um anel que já serve e compare com a tabela.</p>
            </fieldset>
          ) : null}

          <label className="nl-pdp__campo nl-pdp__campo--texto">
            <span>Gravação (opcional · +{precoBR(GRAVACAO_CENTS)})</span>
            <input value={gravacao} maxLength={12} onChange={(e) => setGravacao(e.target.value)} placeholder="Ex.: A & M" aria-describedby="nl-gravacao-dica" />
            <small id="nl-gravacao-dica">{gravacao.trim().length}/12 caracteres · produzimos em até 3 dias úteis</small>
          </label>

          <div className="nl-pdp__compra">
            <div className="nl-pdp__qtd" role="group" aria-label="Quantidade">
              <button type="button" onClick={() => setQtd((q) => Math.max(1, q - 1))} aria-label="Diminuir">−</button>
              <span aria-live="polite">{qtd}</span>
              <button type="button" onClick={() => setQtd((q) => Math.min(10, q + 1))} aria-label="Aumentar">+</button>
            </div>
            <button type="button" className="nl-pdp__add" onClick={() => colocar(false)} disabled={joia.esgotado}>
              {joia.esgotado ? "Esgotado" : "Adicionar à sacola"}
            </button>
          </div>
          <button type="button" className="nl-pdp__comprar" onClick={() => colocar(true)} disabled={joia.esgotado}>Comprar agora</button>

          <ul className="nl-pdp__beneficios">
            <li>Frete grátis acima de {precoBR(aparencia.freteGratisCents)}</li>
            <li>Troca em até 30 dias</li>
            <li>Garantia de 12 meses no banho</li>
            <li>Embalagem de presente inclusa</li>
          </ul>

          <details className="nl-pdp__acordeao">
            <summary>Descrição</summary>
            <p>{joia.descricao}</p>
          </details>
          <details className="nl-pdp__acordeao">
            <summary>Envio e prazo</summary>
            <p>Postamos em até 2 dias úteis. Correios e transportadora, com rastreio enviado por e-mail e WhatsApp.</p>
          </details>
          <details className="nl-pdp__acordeao">
            <summary>Trocas e garantia</summary>
            <p>Você tem 30 dias para trocar sem custo. O banho tem garantia de 12 meses contra defeito de fabricação.</p>
          </details>

          <button
            type="button"
            className="nl-pdp__compartilhar"
            onClick={() => {
              const url = typeof window !== "undefined" ? window.location.href : "";
              if (navigator.share) void navigator.share({ title: joia.nome, url });
              else void navigator.clipboard.writeText(url);
            }}
          >
            Compartilhar esta peça
          </button>
        </div>
      </div>

      <div className="nl-pdp__barra" role="region" aria-label="Compra rápida">
        <div>
          <strong>{precoBR(preco)}</strong>
          <span>{aparencia.pixOffPercent}% off no PIX</span>
        </div>
        <button type="button" className="nl-pdp__add" onClick={() => colocar(false)} disabled={joia.esgotado}>Adicionar</button>
      </div>
    </div>
  );
}

