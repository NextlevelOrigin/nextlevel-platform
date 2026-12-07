"use client";

import { useState } from "react";
import { Smartphone, Link as LinkIcon, RefreshCw } from "lucide-react";
import { COBRANCAS, CLIENTES, formatBRL } from "@/lib/prototipo/up-clics/dados";
import { ShopifyEmptyState } from "../components/shopify-empty-state";

type FiltroCobranca = "TODAS" | "ABERTA" | "VENCIDA" | "PAGA" | "ATRASADA";

const STATUS_LABEL: Record<string, string> = {
  ABERTA: "Em aberto",
  VENCIDA: "Vencida",
  PAGA: "Paga",
  ATRASADA: "Atrasada",
};

export function FinanceiroAvancado() {
  const [filtro, setFiltro] = useState<FiltroCobranca>("TODAS");

  const cobrancasFiltradas = filtro === "TODAS" ? COBRANCAS : COBRANCAS.filter((b) => b.status === filtro);

  const totalAberto = COBRANCAS.filter((b) => b.status === "ABERTA").reduce((a, b) => a + b.valorCents, 0);
  const totalVencido = COBRANCAS.filter((b) => b.status === "VENCIDA").reduce((a, b) => a + b.valorCents, 0);
  const totalPago = COBRANCAS.filter((b) => b.status === "PAGA").reduce((a, b) => a + b.valorCents, 0);
  const totalAtrasado = COBRANCAS.filter((b) => b.status === "ATRASADA").reduce((a, b) => a + b.valorCents, 0);

  const clientesMap = Object.fromEntries(CLIENTES.map((c) => [c.id, c]));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div className="shop-kpi-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
        <div className="shop-kpi-card">
          <div className="shop-kpi-header">
            <span className="shop-kpi-title">A Receber</span>
          </div>
          <div className="shop-kpi-value">{formatBRL(totalAberto)}</div>
          <div className="shop-kpi-change neutral">{COBRANCAS.filter((b) => b.status === "ABERTA").length} cobrança(s) em aberto</div>
        </div>
        <div className="shop-kpi-card">
          <div className="shop-kpi-header">
            <span className="shop-kpi-title">Vencido</span>
          </div>
          <div className="shop-kpi-value" style={{ color: "var(--shop-danger)" }}>{formatBRL(totalVencido)}</div>
          <div className="shop-kpi-change" style={{ color: "var(--shop-danger)" }}>{COBRANCAS.filter((b) => b.status === "VENCIDA").length} cobrança(s) vencida(s)</div>
        </div>
        <div className="shop-kpi-card">
          <div className="shop-kpi-header">
            <span className="shop-kpi-title">Recebido</span>
          </div>
          <div className="shop-kpi-value" style={{ color: "var(--shop-success)" }}>{formatBRL(totalPago)}</div>
          <div className="shop-kpi-change" style={{ color: "var(--shop-success)" }}>{COBRANCAS.filter((b) => b.status === "PAGA").length} cobrança(s) paga(s)</div>
        </div>
        <div className="shop-kpi-card">
          <div className="shop-kpi-header">
            <span className="shop-kpi-title">Atrasado</span>
          </div>
          <div className="shop-kpi-value" style={{ color: "var(--shop-danger)" }}>{formatBRL(totalAtrasado)}</div>
          <div className="shop-kpi-change" style={{ color: "var(--shop-danger)" }}>{COBRANCAS.filter((b) => b.status === "ATRASADA").length} cobrança(s) atrasada(s)</div>
        </div>
      </div>

      <div className="shop-card">
        <div className="shop-card-header">
          <div>
            <h2 className="shop-card-title">Filtros</h2>
            <p className="shop-card-subtitle">Selecione o status das cobranças</p>
          </div>
          <button onClick={() => setFiltro("TODAS")} className="shop-btn shop-btn-secondary shop-btn-sm">
            <RefreshCw size={14} /> Atualizar
          </button>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {[
            { chave: "TODAS" as FiltroCobranca, label: "Todas" },
            { chave: "ABERTA" as FiltroCobranca, label: "Em aberto" },
            { chave: "VENCIDA" as FiltroCobranca, label: "Vencidas" },
            { chave: "PAGA" as FiltroCobranca, label: "Pagas" },
            { chave: "ATRASADA" as FiltroCobranca, label: "Atrasadas" },
          ].map((f) => {
            const ativo = filtro === f.chave;
            return (
              <button
                key={f.chave}
                onClick={() => setFiltro(f.chave)}
                className={`shop-btn ${ativo ? "shop-btn-primary" : "shop-btn-secondary"} shop-btn-sm`}
              >
                {f.label} ({COBRANCAS.filter((b) => f.chave === "TODAS" || b.status === f.chave).length})
              </button>
            );
          })}
        </div>
      </div>

      {cobrancasFiltradas.length === 0 ? (
        <ShopifyEmptyState
          icon="💳"
          title="Nenhuma cobrança encontrada"
          description="Ajuste o filtro para ver todas as cobranças."
        />
      ) : (
        <div className="shop-table-container">
          <table className="shop-table">
            <thead>
              <tr>
                <th>Descrição</th>
                <th>Cliente</th>
                <th>Valor</th>
                <th>Vencimento</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {cobrancasFiltradas.map((b) => {
                const cliente = clientesMap[b.clienteId];
                const podePagar = b.status === "ABERTA" || b.status === "VENCIDA" || b.status === "ATRASADA";
                const pixVisivel = !!b.pixCopiaCola;

                return (
                  <tr key={b.id}>
                    <td style={{ fontWeight: 500 }}>{b.descricao}</td>
                    <td style={{ color: "var(--shop-muted)" }}>{cliente?.nome ?? "Cliente"}</td>
                    <td style={{ fontWeight: 700, fontFamily: "var(--shop-mono)" }}>{formatBRL(b.valorCents)}</td>
                    <td style={{ color: b.status === "VENCIDA" || b.status === "ATRASADA" ? "var(--shop-danger)" : "var(--shop-muted)" }}>
                      {b.vencimento}
                    </td>
                    <td>
                      <span className={`shop-badge ${b.status === "PAGA" ? "shop-badge.success" : b.status === "VENCIDA" || b.status === "ATRASADA" ? "shop-badge.danger" : "shop-badge.info"}`}>
                        {STATUS_LABEL[b.status]}
                      </span>
                    </td>
                    <td>
                      <div className="shop-table-row-actions">
                        {b.checkoutUrl && podePagar && (
                          <a
                            href={b.checkoutUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="shop-table-action"
                          >
                            <LinkIcon size={14} /> Pagar
                          </a>
                        )}
                        {pixVisivel && podePagar && (
                          <button className="shop-table-action">
                            <Smartphone size={14} /> Pix
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <p style={{ textAlign: "center", fontSize: "12px", color: "var(--shop-muted)" }}>
        O status de cada cobrança é sincronizado com o portal do cliente em tempo real.
      </p>
    </div>
  );
}
