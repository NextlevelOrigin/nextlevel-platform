"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ProductCard } from "./product-card";
import { useLoja } from "./shop-store";
import type { ShowcaseItem } from "./showcase-tabs";

const ABAS = [
  { id: "novidades", label: "Novidades", ids: null as string[] | null },
  { id: "destaques", label: "Destaques", ids: ["08", "03", "01", "06"] },
  { id: "vendidos", label: "Mais vendidos", ids: ["09", "05", "08", "02"] },
];

const CATEGORIAS = ["Todas", "Torcedor", "Jogador", "Retrô", "Edição"];

/** Vitrine funcional: busca, categoria, ordenação, abas e favoritos — tudo ligado. */
export function Vitrine({ produtos, categorias = CATEGORIAS }: { produtos: ShowcaseItem[]; categorias?: string[] }) {
  const router = useRouter();
  const { favoritar, favoritos } = useLoja();
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [ordem, setOrdem] = useState("relevancia");
  const [aba, setAba] = useState("novidades");
  const [soFavoritos, setSoFavoritos] = useState(false);

  useEffect(() => {
    const alternar = () => setSoFavoritos((v) => !v);
    window.addEventListener("nl:favoritos", alternar);
    return () => window.removeEventListener("nl:favoritos", alternar);
  }, []);

  const lista = useMemo(() => {
    const ids = ABAS.find((a) => a.id === aba)?.ids;
    const base = ids ? (ids.map((id) => produtos.find((p) => p.id === id)).filter(Boolean) as ShowcaseItem[]) : produtos;
    const termo = busca.trim().toLowerCase();
    let out = base.filter((p) =>
      (categoria === "Todas" || p.category === categoria) &&
      (!soFavoritos || favoritos.includes(p.id)) &&
      (!termo || p.name.toLowerCase().includes(termo)),
    );
    if (ordem === "menor") out = [...out].sort((a, b) => a.priceCents - b.priceCents);
    if (ordem === "maior") out = [...out].sort((a, b) => b.priceCents - a.priceCents);
    if (ordem === "nome") out = [...out].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    return out;
  }, [produtos, aba, categoria, soFavoritos, favoritos, busca, ordem]);

  return (
    <div>
      <div role="tablist" aria-label="Vitrines" className="sfk-tabs">
        {ABAS.map((a) => (
          <button key={a.id} type="button" role="tab" id={`tab-${a.id}`} aria-selected={aba === a.id} aria-controls="painel-vitrine" className="sfk-tab" onClick={() => setAba(a.id)}>
            {a.label}
          </button>
        ))}
      </div>

      <div className="shop-toolbar">
        <label className="shop-toolbar__search">
          <span className="sfk-micro" style={{ whiteSpace: "nowrap" }}>Buscar</span>
          <input id="busca" type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Camisa, cor, time…" aria-label="Buscar produto" />
        </label>
        <label className="sfk-micro" style={{ display: "flex", alignItems: "center", gap: "var(--sfk-s-2)" }}>
          Ordenar
          <select value={ordem} onChange={(e) => setOrdem(e.target.value)} aria-label="Ordenar produtos">
            <option value="relevancia">Relevância</option>
            <option value="menor">Menor preço</option>
            <option value="maior">Maior preço</option>
            <option value="nome">Nome (A–Z)</option>
          </select>
        </label>
      </div>

      <div className="sfk-chips" style={{ marginBottom: "var(--sfk-s-5)" }}>
        {categorias.map((c) => (
          <button key={c} type="button" className="sfk-chip" aria-pressed={categoria === c} onClick={() => setCategoria(c)}>{c}</button>
        ))}
        <button type="button" className="sfk-chip" aria-pressed={soFavoritos} onClick={() => setSoFavoritos((v) => !v)}>
          Favoritos{favoritos.length ? ` · ${favoritos.length}` : ""}
        </button>
      </div>

      <p className="sfk-small" aria-live="polite" style={{ marginBottom: "var(--sfk-s-4)" }}>
        {lista.length} {lista.length === 1 ? "peça" : "peças"}{soFavoritos ? " nos favoritos" : ""}{busca ? ` para “${busca}”` : ""}
      </p>

      <div role="tabpanel" id="painel-vitrine" aria-labelledby={`tab-${aba}`} className="sfk-grid">
        {lista.map((p) => (
          <ProductCard
            key={p.id}
            {...p}
            favorited={favoritos.includes(p.id)}
            onFavorite={() => favoritar(p.id)}
            onAdd={() => router.push(`/lab/camisas/produto/${p.id}`)}
            quickLabel={p.soldOut ? undefined : "Escolher tamanho"}
          />
        ))}
      </div>

      {lista.length === 0 ? (
        <div className="sfk-note" style={{ marginTop: "var(--sfk-s-5)", display: "grid", gap: "var(--sfk-s-2)" }}>
          <p className="sfk-micro" style={{ color: "var(--sfk-ink)" }}>Nada encontrado</p>
          <p className="sfk-small">Ajuste a busca ou volte para “Todas” as categorias.</p>
          <button type="button" className="sfk-btn sfk-btn--ghost" style={{ justifySelf: "start", marginTop: "var(--sfk-s-2)" }} onClick={() => { setBusca(""); setCategoria("Todas"); setSoFavoritos(false); }}>
            Limpar filtros
          </button>
        </div>
      ) : null}
    </div>
  );
}
