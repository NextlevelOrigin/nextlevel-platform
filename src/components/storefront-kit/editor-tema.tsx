"use client";

import { useEffect, useMemo, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { JOIAS, fotoJoia } from "@/lib/demos/joias";
import { ProductCard } from "./product-card";

type Tema = {
  accent: string;
  bg: string;
  ink: string;
  raio: number;
  densidade: number;
  fonte: "jakarta" | "condensada" | "mono";
  animacoes: boolean;
};

const PADRAO: Tema = { accent: "#16150f", bg: "#f7f4ef", ink: "#16150f", raio: 4, densidade: 1, fonte: "jakarta", animacoes: true };
const CHAVE = "nl-lab-tema-v1";

const FONTES: Record<Tema["fonte"], { titulo: string; texto: string; rotulo: string }> = {
  jakarta: { titulo: "var(--nl-font-display), \"Plus Jakarta Sans\", sans-serif", texto: "var(--nl-font-text), Inter, sans-serif", rotulo: "Plus Jakarta + Inter" },
  condensada: { titulo: "\"Arial Narrow\", \"Roboto Condensed\", sans-serif", texto: "var(--nl-font-text), Inter, sans-serif", rotulo: "Condensada + Inter" },
  mono: { titulo: "var(--ec-font-mono), ui-monospace, monospace", texto: "var(--nl-font-text), Inter, sans-serif", rotulo: "Mono + Inter" },
};

/** Editor de aparência do tema: mexe nos tokens, não no componente. */
export function EditorTema() {
  const [tema, setTema] = useState<Tema>(PADRAO);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    // Lê depois da pintura: evita divergência entre servidor e cliente.
    const id = requestAnimationFrame(() => {
      try {
        const cru = localStorage.getItem(CHAVE);
        if (cru) setTema({ ...PADRAO, ...(JSON.parse(cru) as Partial<Tema>) });
      } catch { /* sem armazenamento */ }
      setCarregado(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!carregado) return;
    try { localStorage.setItem(CHAVE, JSON.stringify(tema)); } catch { /* sem armazenamento */ }
  }, [tema, carregado]);

  const estilo = useMemo<CSSProperties>(() => {
    const f = FONTES[tema.fonte];
    const d = tema.densidade;
    return {
      "--sfk-accent": tema.accent,
      "--sfk-bg": tema.bg,
      "--sfk-ink": tema.ink,
      "--sfk-r": `${tema.raio}px`,
      "--sfk-radius": `${tema.raio}px`,
      "--sfk-display": f.titulo,
      "--sfk-text": f.texto,
      "--sfk-s-5": `${Math.round(24 * d)}px`,
      "--sfk-s-6": `${Math.round(32 * d)}px`,
      "--sfk-s-7": `${Math.round(48 * d)}px`,
      "--sfk-s-8": `${Math.round(64 * d)}px`,
      "--sfk-s-9": `${Math.round(104 * d)}px`,
    } as CSSProperties;
  }, [tema]);

  const alterar = (parcial: Partial<Tema>) => setTema((t) => ({ ...t, ...parcial }));
  const campo = (rotulo: string, controle: ReactNode) => (
    <label style={{ display: "grid", gap: 6 }}>
      <span className="sfk-micro">{rotulo}</span>
      {controle}
    </label>
  );

  return (
    <div className="editor-tema">
      <aside className="editor-tema__painel" aria-label="Ajustes do tema">
        <div className="editor-tema__topo">
          <p className="sfk-h3">Aparência</p>
          <button type="button" className="shop-link" onClick={() => setTema(PADRAO)}>Restaurar padrão</button>
        </div>

        <div className="editor-tema__grupo">
          <p className="sfk-micro">Cor</p>
          {campo("Destaque (botões e foco)", <input type="color" value={tema.accent} onChange={(e) => alterar({ accent: e.target.value })} aria-label="Cor de destaque" />)}
          {campo("Fundo", <input type="color" value={tema.bg} onChange={(e) => alterar({ bg: e.target.value })} aria-label="Cor de fundo" />)}
          {campo("Texto", <input type="color" value={tema.ink} onChange={(e) => alterar({ ink: e.target.value })} aria-label="Cor do texto" />)}
        </div>

        <div className="editor-tema__grupo">
          <p className="sfk-micro">Forma</p>
          {campo(`Cantos · ${tema.raio}px`, <input type="range" min={0} max={16} step={1} value={tema.raio} onChange={(e) => alterar({ raio: Number(e.target.value) })} />)}
          {campo(`Densidade · ${tema.densidade.toFixed(2).replace(".", ",")}×`, <input type="range" min={0.8} max={1.25} step={0.05} value={tema.densidade} onChange={(e) => alterar({ densidade: Number(e.target.value) })} />)}
        </div>

        <div className="editor-tema__grupo">
          <p className="sfk-micro">Tipografia</p>
          <select value={tema.fonte} onChange={(e) => alterar({ fonte: e.target.value as Tema["fonte"] })} aria-label="Par de fontes">
            {Object.entries(FONTES).map(([id, f]) => <option key={id} value={id}>{f.rotulo}</option>)}
          </select>
        </div>

        <div className="editor-tema__grupo">
          <p className="sfk-micro">Movimento</p>
          <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: "var(--sfk-t-small)" }}>
            <input type="checkbox" checked={tema.animacoes} onChange={(e) => alterar({ animacoes: e.target.checked })} />
            Animações e transições
          </label>
        </div>

        <details className="editor-tema__json">
          <summary className="sfk-micro">Ver tema em JSON</summary>
          <pre>{JSON.stringify(tema, null, 2)}</pre>
        </details>
      </aside>

      <div className="editor-tema__previa">
        <div className="editor-tema__barra">
          <span className="sfk-micro">Prévia ao vivo</span>
          <span className="sfk-micro">iPhone Pro Max · 430 px</span>
        </div>
        <div className="editor-tema__tela">
          <div className="sfk" data-anim={tema.animacoes ? undefined : "off"} style={estilo}>
            <div className="editor-tema__conteudo">
              <p className="sfk-micro">Coleção 2025/26</p>
              <h2 className="sfk-hero" style={{ fontSize: "clamp(1.75rem, 1.2rem + 3vw, 2.75rem)", marginTop: 8 }}>O manto do seu time.</h2>
              <p className="sfk-lead" style={{ marginTop: 12 }}>Torcedor, jogador e retrô. Envio em 24h.</p>
              <div style={{ display: "flex", gap: "var(--sfk-s-3)", marginTop: "var(--sfk-s-5)", flexWrap: "wrap" }}>
                <button type="button" className="sfk-btn">Ver a coleção</button>
                <button type="button" className="sfk-btn sfk-btn--ghost">Filtrar</button>
              </div>
              <div className="sfk-grid" style={{ marginTop: "var(--sfk-s-6)", gridTemplateColumns: "repeat(2, minmax(0,1fr))" }}>
                {JOIAS.slice(0, 2).map((j) => (
                  <ProductCard key={j.id} name={j.nome} category={j.categoria} priceCents={j.precoCents} installments={j.parcelas} rating={j.nota} reviews={j.avaliacoes} href="#" {...fotoJoia(j.id)} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
