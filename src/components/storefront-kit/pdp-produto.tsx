"use client";

import { useMemo, useState } from "react";
import { ACRESCIMO_BANHO, fotoJoia, type Banho, type Joia } from "@/lib/demos/joias";
import { useLoja } from "./shop-store";

const brl = (cents: number) => (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const VALOR_GRAVACAO = 2500;

const VISOES = [
  { id: "inteira", label: "Inteira", escala: 1, pos: "center" },
  { id: "detalhe", label: "Detalhe", escala: 1.9, pos: "center 35%" },
  { id: "fecho", label: "Fecho", escala: 2.2, pos: "center 70%" },
  { id: "conjunto", label: "Conjunto", escala: 1.4, pos: "center 20%" },
];

/** Bloco de compra da joia: banho, medida, gravação opcional, sacola e compartilhar. */
export function PdpJoia({ joia }: { joia: Joia }) {
  const foto = fotoJoia(joia.id);
  const { adicionar, favoritar, favoritos } = useLoja();
  const [visao, setVisao] = useState(VISOES[0]!.id);
  const [banho, setBanho] = useState<Banho>(joia.banhos[0]!);
  const [tamanho, setTamanho] = useState<string | null>(null);
  const [gravacao, setGravacao] = useState("");
  const [adicionado, setAdicionado] = useState(false);
  const [guia, setGuia] = useState(false);

  const preco = useMemo(() => joia.precoCents + ACRESCIMO_BANHO[banho] + (gravacao.trim() ? VALOR_GRAVACAO : 0), [joia.precoCents, banho, gravacao]);
  const parcelas = Math.max(2, joia.parcelas);
  const precisaTamanho = !!joia.tamanhos?.length;
  const v = VISOES.find((x) => x.id === visao) ?? VISOES[0]!;

  const adicionarNaSacola = () => {
    adicionar(
      { id: joia.id, name: joia.nome },
      { tamanho: tamanho ?? "Único", versao: banho, nome: gravacao, precoCents: preco, abrir: true },
    );
    setAdicionado(true);
  };

  const compartilhar = async () => {
    const dados = { title: joia.nome, text: `${joia.nome} — ${brl(preco)}`, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(dados);
      else await navigator.clipboard.writeText(dados.url);
    } catch { /* usuário cancelou */ }
  };

  return (
    <div className="pdp">
      <div className="pdp__gallery">
        <div className="pdp__main">
          {foto.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element -- mídia do kit com srcSet próprio
            <img src={foto.imageUrl} srcSet={foto.srcSet} sizes="(max-width: 960px) 100vw, 55vw" alt={`${joia.nome} — ${v.label}`} style={{ transform: `scale(${v.escala})`, objectPosition: v.pos }} />
          ) : (
            <span className="sfk-card__placeholder">Foto da peça</span>
          )}
          {joia.selo ? <span className="sfk-card__badge">{joia.selo}</span> : null}
        </div>
        <div className="pdp__thumbs">
          {VISOES.map((x) => (
            <button key={x.id} type="button" className="pdp__thumb" aria-current={x.id === visao} aria-label={`Ver ${x.label}`} onClick={() => setVisao(x.id)}>
              {/* eslint-disable-next-line @next/next/no-img-element -- mesma foto, recorte diferente */}
              <img src={foto.imageUrl} alt="" style={{ transform: `scale(${x.escala})`, objectPosition: x.pos }} />
            </button>
          ))}
        </div>
      </div>

      <div className="pdp__info">
        <p className="sfk-micro">{joia.categoria} · coleção 2026</p>
        <h1 className="pdp__title">{joia.nome}</h1>

        <div style={{ display: "flex", alignItems: "center", gap: "var(--sfk-s-3)", flexWrap: "wrap" }}>
          <span className="sfk-rating"><b>{joia.nota.toFixed(1)}</b> ★ · {joia.avaliacoes} avaliações</span>
          <button type="button" className="sfk-btn sfk-btn--ghost" style={{ minHeight: 38, paddingInline: "var(--sfk-s-3)" }} aria-pressed={favoritos.includes(joia.id)} onClick={() => favoritar(joia.id)}>
            {favoritos.includes(joia.id) ? "Nos favoritos" : "Favoritar"}
          </button>
          <button type="button" className="sfk-btn sfk-btn--ghost" style={{ minHeight: 38, paddingInline: "var(--sfk-s-3)" }} onClick={compartilhar}>Compartilhar</button>
        </div>

        <div className="pdp__price">
          <b>{brl(preco)}</b>
          {joia.precoAntigoCents ? <span className="sfk-price__old">{brl(joia.precoAntigoCents)}</span> : null}
          <span className="sfk-small">ou {parcelas}x de {brl(Math.round(preco / parcelas))} sem juros</span>
        </div>

        <div className="pdp__block">
          <p className="sfk-micro">Banho</p>
          <div className="pdp__opt">
            {joia.banhos.map((b) => (
              <button key={b} type="button" className="pdp__optbtn" aria-pressed={banho === b} onClick={() => { setBanho(b); setAdicionado(false); }}>
                {b}{ACRESCIMO_BANHO[b] ? ` · +${brl(ACRESCIMO_BANHO[b])}` : ""}
              </button>
            ))}
          </div>
        </div>

        {precisaTamanho ? (
          <div className="pdp__block">
            <p className="sfk-micro">Medida do anel{tamanho ? ` · ${tamanho}` : ""}</p>
            <div className="pdp__opt">
              {joia.tamanhos!.map((t) => (
                <button key={t} type="button" className="pdp__optbtn pdp__optbtn--size" aria-pressed={tamanho === t} onClick={() => setTamanho(t)}>{t}</button>
              ))}
            </div>
            <button type="button" className="shop-link" style={{ justifySelf: "start" }} onClick={() => setGuia(true)}>Como medir meu dedo</button>
          </div>
        ) : (
          <p className="sfk-small">Tamanho único · corrente com extensor</p>
        )}

        <div className="pdp__block">
          <p className="sfk-micro">Gravação (opcional)</p>
          <label className="pdp__field">
            <span className="sfk-small">Nome ou iniciais · +{brl(VALOR_GRAVACAO)}</span>
            <input
              className="pdp__input"
              value={gravacao}
              onChange={(e) => { setGravacao(e.target.value.replace(/[^A-Za-zÀ-ÿ ]/g, "").slice(0, 8)); setAdicionado(false); }}
              placeholder="Ex.: ANA"
              maxLength={8}
              autoComplete="off"
            />
          </label>
          <p className="sfk-small">Gravação a laser, feita após a confirmação do pedido.</p>
        </div>

        <div className="pdp__buy">
          <button type="button" className="sfk-btn" onClick={adicionarNaSacola} disabled={joia.esgotado || (precisaTamanho && !tamanho)}>
            {joia.esgotado ? "Esgotado" : adicionado ? "Adicionado à sacola" : "Adicionar à sacola"}
          </button>
          {precisaTamanho && !tamanho && !joia.esgotado ? <p className="sfk-small">Escolha a medida para continuar.</p> : null}
          {adicionado ? <p className="sfk-small" role="status">{banho} · {tamanho ?? "Único"} · {brl(preco)}</p> : null}
        </div>

        <ul className="pdp__facts">
          <li>{joia.descricao}</li>
          <li>Embalagem de presente e certificado da peça</li>
          <li>Troca em 30 dias · garantia de 12 meses no banho</li>
        </ul>
      </div>

      <div className="pdp__sticky">
        <span className="sfk-price__now">{brl(preco)}</span>
        <button type="button" className="sfk-btn" style={{ flex: 1 }} onClick={adicionarNaSacola} disabled={joia.esgotado || (precisaTamanho && !tamanho)}>
          {adicionado ? "Na sacola" : "Adicionar"}
        </button>
      </div>

      {guia ? (
        <div className="pdp__sheet" role="dialog" aria-modal="true" aria-label="Como medir o dedo">
          <button type="button" className="pdp__sheet-veil" aria-label="Fechar" onClick={() => setGuia(false)} />
          <div className="pdp__sheet-panel">
            <div className="shop-drawer__head">
              <p className="sfk-h3">Como medir o dedo</p>
              <button type="button" className="shop-link" onClick={() => setGuia(false)}>Fechar</button>
            </div>
            <div style={{ padding: "var(--sfk-s-5)", display: "grid", gap: "var(--sfk-s-3)" }}>
              <p className="sfk-small">1. Enrole um fio ou tira de papel na base do dedo, sem apertar.</p>
              <p className="sfk-small">2. Marque onde o fio fecha e meça o comprimento em milímetros.</p>
              <p className="sfk-small">3. Compare: 50 mm ≈ 16 · 54 mm ≈ 18 · 57 mm ≈ 20 · 60 mm ≈ 22.</p>
              <p className="sfk-small">Entre duas medidas, escolha a maior — à noite o dedo incha um pouco.</p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
