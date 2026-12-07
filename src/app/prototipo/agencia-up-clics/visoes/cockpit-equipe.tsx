"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, RefreshCw, ArrowRight, MessageSquare } from "lucide-react";
import { BadgeDepartamento, ChipStatus } from "@/components/prototipo/up-clics/layout";
import { PECAS, EQUIPE } from "@/lib/prototipo/up-clics/dados";
import { type EtapaPeca } from "@/lib/prototipo/up-clics/dados";
import { ShopifyEmptyState } from "../components/shopify-empty-state";
import { ShopifyToast } from "../components/shopify-toast";

const ETAPAS_ORDEM: string[] = ["PLANEJAMENTO", "ROTEIRO", "CAPTACAO", "EDICAO", "REVISAO", "APROVACAO", "FINALIZADA", "PUBLICADA"];

export function CockpitEquipe() {
  const [filtroDepartamento, setFiltroDepartamento] = useState<string>("TODOS");
  const [pecas, setPecas] = useState<typeof PECAS>(PECAS);
  const [toast, setToast] = useState<{ id: string; texto: string; tipo: "sucesso" | "aviso" | "erro" } | null>(null);

  const departamentos = ["TODOS", ...EQUIPE.map((m) => m.departamento)].filter(
    (v, i, arr) => arr.indexOf(v) === i
  );

  const pecasFiltradas = filtroDepartamento === "TODOS" ? pecas : pecas.filter((p) => p.departamento === filtroDepartamento);

  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(t);
    }
  }, [toast]);

  const avancarEtapa = (peca: typeof PECAS[number]) => {
    const idx = ETAPAS_ORDEM.indexOf(peca.etapa);
    if (idx < ETAPAS_ORDEM.length - 1) {
      const novaEtapa = ETAPAS_ORDEM[idx + 1] as EtapaPeca;
      setPecas((prev) =>
        prev.map((p) => (p.id === peca.id ? { ...p, etapa: novaEtapa, status: "EM_PRODUCAO" } : p))
      );
      setToast({ id: `av-${peca.id}`, texto: `${peca.titulo} avançou para ${novaEtapa}.`, tipo: "sucesso" });
    }
  };

  const pedirAjuste = (peca: typeof PECAS[number]) => {
    setPecas((prev) =>
      prev.map((p) => (p.id === peca.id ? { ...p, status: "REQUER_AJUSTE" } : p))
    );
    setToast({ id: `aj-${peca.id}`, texto: `Ajuste solicitado para ${peca.titulo}.`, tipo: "aviso" });
  };

  const concluir = (peca: typeof PECAS[number]) => {
    setPecas((prev) =>
      prev.map((p) => (p.id === peca.id ? { ...p, status: "CONCLUIDA", etapa: "FINALIZADA" } : p))
    );
    setToast({ id: `cc-${peca.id}`, texto: `${peca.titulo} concluída.`, tipo: "sucesso" });
  };

  const atrasadas = pecasFiltradas.filter((p) => p.atrasada).length;
  const emProducao = pecasFiltradas.filter((p) => p.status === "EM_PRODUCAO").length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {toast && (
        <ShopifyToast
          title={toast.tipo === "sucesso" ? "Sucesso" : toast.tipo === "aviso" ? "Aviso" : "Erro"}
          message={toast.texto}
          type={toast.tipo === "sucesso" ? "success" : toast.tipo === "aviso" ? "warning" : "danger"}
        />
      )}

      <div className="shop-kpi-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        <div className="shop-kpi-card">
          <div className="shop-kpi-header">
            <span className="shop-kpi-title">Total</span>
          </div>
          <div className="shop-kpi-value">{pecasFiltradas.length}</div>
          <div className="shop-kpi-change neutral">Demandas filtradas</div>
        </div>
        <div className="shop-kpi-card">
          <div className="shop-kpi-header">
            <span className="shop-kpi-title">Em Produção</span>
          </div>
          <div className="shop-kpi-value">{emProducao}</div>
          <div className="shop-kpi-change neutral">Peças em andamento</div>
        </div>
        <div className="shop-kpi-card">
          <div className="shop-kpi-header">
            <span className="shop-kpi-title">Atrasadas</span>
          </div>
          <div className="shop-kpi-value">{atrasadas}</div>
          <div className="shop-kpi-change" style={{ color: atrasadas > 0 ? "var(--shop-danger)" : "var(--shop-muted)" }}>
            {atrasadas > 0 ? "↓ Precisam de atenção" : "→ Tudo em dia"}
          </div>
        </div>
      </div>

      <div className="shop-card">
        <div className="shop-card-header">
          <div>
            <h2 className="shop-card-title">Demandas da equipe</h2>
            <p className="shop-card-subtitle">Filtre por departamento e avance cada peça com um clique.</p>
          </div>
          <button
            onClick={() => setPecas([...PECAS])}
            className="shop-btn shop-btn-secondary shop-btn-sm"
          >
            <RefreshCw size={14} /> Resetar
          </button>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
          {departamentos.map((depto) => {
            const ativo = filtroDepartamento === depto;
            const membro = EQUIPE.find((m) => m.departamento === depto);
            const qtd = depto === "TODOS" ? pecasFiltradas.length : pecasFiltradas.filter((p) => p.departamento === depto).length;
            return (
              <button
                key={depto}
                onClick={() => setFiltroDepartamento(depto)}
                className={`shop-btn ${ativo ? "shop-btn-primary" : "shop-btn-secondary"} shop-btn-sm`}
              >
                {depto === "TODOS" ? "Todas" : membro?.funcao} ({qtd})
              </button>
            );
          })}
        </div>
      </div>

      {pecasFiltradas.length === 0 ? (
        <ShopifyEmptyState
          icon="📋"
          title="Sem demandas neste departamento"
          description="Quando uma peça chegar na sua etapa, ela aparece aqui."
        />
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "16px" }}>
          {pecasFiltradas.map((p) => {
            const membro = EQUIPE.find((m) => m.id === p.responsavelId);
            const podeAvancar = p.status !== "CONCLUIDA" && p.status !== "REQUER_AJUSTE";
            const podeConcluir = p.etapa === "FINALIZADA" || p.etapa === "PUBLICADA";
            const podeAjuste = p.status === "EM_PRODUCAO" || p.status === "REVISAO" || p.status === "REQUER_AJUSTE";

            return (
              <div key={p.id} className="shop-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: "14px", color: "var(--shop-text)", marginBottom: "2px" }}>{p.titulo}</div>
                    <div style={{ fontSize: "12px", color: "var(--shop-muted)" }}>{p.clienteNome} · {p.tipo}</div>
                  </div>
                  <ChipStatus status={p.status} />
                </div>

                <div style={{ display: "grid", gap: "6px", fontSize: "13px", marginBottom: "12px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--shop-muted)" }}>Etapa</span>
                    <BadgeDepartamento departamento={p.departamento} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--shop-muted)" }}>Responsável</span>
                    <span style={{ color: "var(--shop-text)", fontWeight: 500 }}>{membro?.nome ?? "—"}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--shop-muted)" }}>Prazo</span>
                    <span style={{ color: p.atrasada ? "var(--shop-danger)" : "var(--shop-muted)", fontWeight: p.atrasada ? 600 : 400 }}>
                      {p.prazo}{p.atrasada ? " · atrasada" : ""}
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--shop-muted)" }}>Versão</span>
                    <span style={{ color: "var(--shop-text)" }}>{p.versao}</span>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {podeAvancar && (
                    <button
                      onClick={() => avancarEtapa(p)}
                      className="shop-btn shop-btn-primary shop-btn-sm"
                    >
                      <ArrowRight size={14} /> Avançar
                    </button>
                  )}
                  {podeAjuste && (
                    <button
                      onClick={() => pedirAjuste(p)}
                      className="shop-btn shop-btn-secondary shop-btn-sm"
                    >
                      <MessageSquare size={14} /> Ajuste
                    </button>
                  )}
                  {podeConcluir && (
                    <button
                      onClick={() => concluir(p)}
                      className="shop-btn shop-btn-secondary shop-btn-sm"
                      style={{ background: "var(--shop-success-bg)", color: "var(--shop-success)", borderColor: "var(--shop-success)" }}
                    >
                      <CheckCircle2 size={14} /> Concluir
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
