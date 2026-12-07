"use client";

import { CheckCircle2, Clapperboard, ExternalLink } from "lucide-react";
import { ChipStatus } from "@/components/prototipo/up-clics/layout";
import { PECAS, COBRANCAS, SOLICITACOES, CLIENTES, formatBRL } from "@/lib/prototipo/up-clics/dados";
import { ShopifyEmptyState } from "../components/shopify-empty-state";

const clienteAtual = CLIENTES[0];
const pecasCliente = PECAS.filter((p) => p.clienteId === clienteAtual!.id);
const cobrancasCliente = COBRANCAS.filter((b) => b.clienteId === clienteAtual!.id);
const solicitacoesCliente = SOLICITACOES.filter((s) => s.clienteId === clienteAtual!.id);

const contratado = pecasCliente.length;
const publicadas = pecasCliente.filter((p) => p.status === "CONCLUIDA").length;
const percentualPublicado = contratado > 0 ? Math.round((publicadas / contratado) * 100) : 0;
const paraAprovar = pecasCliente.filter((p) => p.status === "AGUARDANDO").length;
const emProducao = pecasCliente.filter((p) => p.status === "EM_PRODUCAO" || p.status === "REVISAO").length;

const dm = (iso: string) => iso;

export function PortalCliente() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div className="shop-kpi-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        <div className="shop-kpi-card">
          <div className="shop-kpi-header">
            <span className="shop-kpi-title">Contratados no Mês</span>
          </div>
          <div className="shop-kpi-value">{contratado}</div>
          <div className="shop-kpi-change neutral">{pecasCliente.filter((p) => p.status === "EM_PRODUCAO").length} em produção</div>
        </div>
        <div className="shop-kpi-card">
          <div className="shop-kpi-header">
            <span className="shop-kpi-title">Publicados</span>
          </div>
          <div className="shop-kpi-value" style={{ color: "var(--shop-success)" }}>{percentualPublicado}%</div>
          <div className="shop-kpi-change" style={{ color: "var(--shop-success)" }}>{publicadas} publicados</div>
        </div>
        <div className="shop-kpi-card">
          <div className="shop-kpi-header">
            <span className="shop-kpi-title">Esperando Você</span>
          </div>
          <div className="shop-kpi-value" style={{ color: "var(--shop-warning)" }}>{paraAprovar}</div>
          <div className="shop-kpi-change" style={{ color: "var(--shop-warning)" }}>para aprovar</div>
        </div>
      </div>

      <div className="shop-card">
        <div className="shop-card-header">
          <div>
            <h2 className="shop-card-title">Progresso do mês · Dez/2026</h2>
            <p className="shop-card-subtitle">{publicadas} de {contratado} publicados ({percentualPublicado}%)</p>
          </div>
          <span className="shop-badge shop-badge.success">
            <span className="ponto-vivo" style={{ width: "6px", height: "6px" }}></span> Ao vivo
          </span>
        </div>
        <div style={{ display: "flex", height: "12px", overflow: "hidden", borderRadius: "999px", background: "var(--shop-card-hover)" }}>
          <span style={{ width: `${Math.min(100, percentualPublicado)}%`, background: "var(--shop-success)", transition: "width 0.5s" }} title={`Publicados: ${publicadas}`}></span>
          <span style={{ width: `${Math.min(100 - percentualPublicado, Math.round((paraAprovar / Math.max(1, contratado)) * 100))}%`, background: "var(--shop-accent)", transition: "width 0.5s" }} title={`Para aprovar: ${paraAprovar}`}></span>
          <span style={{ width: `${Math.min(100 - percentualPublicado, Math.round((emProducao / Math.max(1, contratado)) * 100))}%`, background: "var(--shop-warning)", transition: "width 0.5s" }} title={`Em produção: ${emProducao}`}></span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "8px", fontSize: "12px", color: "var(--shop-muted)" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--shop-success)" }}></span> Publicados ({publicadas})</span>
          <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--shop-accent)" }}></span> Para aprovar ({paraAprovar})</span>
          <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--shop-warning)" }}></span> Em produção ({emProducao})</span>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        {paraAprovar > 0 && (
          <div className="shop-card">
            <div className="shop-card-header">
              <div>
                <h2 className="shop-card-title">Para você aprovar</h2>
                <p className="shop-card-subtitle">Assista, aprove ou peça um ajuste</p>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {pecasCliente.filter((p) => p.status === "AGUARDANDO").map((x) => (
                <div key={x.id} style={{ background: "var(--shop-card-hover)", border: "1px solid var(--shop-border)", borderRadius: "var(--shop-radius)", padding: "12px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px", marginBottom: "8px" }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "14px", color: "var(--shop-text)" }}>{x.titulo}</div>
                      <div style={{ fontSize: "12px", color: "var(--shop-muted)" }}>{x.tipo} · versão {x.versao}</div>
                    </div>
                    {x.linkPreview && (
                      <a href={x.linkPreview} target="_blank" rel="noreferrer" className="shop-btn shop-btn-secondary shop-btn-sm">
                        Assistir <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button className="shop-btn shop-btn-primary shop-btn-sm">
                      <CheckCircle2 size={14} /> Aprovar
                    </button>
                    <button className="shop-btn shop-btn-secondary shop-btn-sm">
                      <Clapperboard size={14} /> Pedir ajuste
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="shop-card">
          <div className="shop-card-header">
            <div>
              <h2 className="shop-card-title">Central financeira</h2>
              <p className="shop-card-subtitle">Veja suas cobranças e pague com Pix</p>
            </div>
          </div>
          {cobrancasCliente.length ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {cobrancasCliente.map((f) => (
                <div key={f.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--shop-border-subtle)", gap: "8px" }}>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: "13px", fontWeight: 500, color: "var(--shop-text)" }}>{f.descricao}</div>
                    <div style={{ fontSize: "12px", color: "var(--shop-muted)" }}>Vence {dm(f.vencimento)}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontWeight: 700, fontFamily: "var(--shop-mono)", fontSize: "13px" }}>{formatBRL(f.valorCents)}</span>
                    {f.status === "PAGA" ? (
                      <span className="shop-badge shop-badge.success">Pago</span>
                    ) : f.checkoutUrl ? (
                      <a href={f.checkoutUrl} target="_blank" rel="noreferrer" className="shop-btn shop-btn-primary shop-btn-sm">
                        Pagar
                      </a>
                    ) : (
                      <span className={`shop-badge ${f.status === "VENCIDA" || f.status === "ATRASADA" ? "shop-badge.danger" : "shop-badge.info"}`}>
                        {f.status === "VENCIDA" ? "Vencida" : f.status === "ATRASADA" ? "Atrasada" : "Em aberto"}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <ShopifyEmptyState
              icon="💳"
              title="Nenhuma cobrança"
              description="Nenhuma cobrança neste mês."
            />
          )}
        </div>
      </div>

      <div className="shop-card">
        <div className="shop-card-header">
          <div>
            <h2 className="shop-card-title">Em produção pela equipe</h2>
            <p className="shop-card-subtitle">Acompanhe o andamento dos seus conteúdos</p>
          </div>
        </div>
        {pecasCliente.filter((p) => p.status === "EM_PRODUCAO" || p.status === "REVISAO").length ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {pecasCliente.filter((p) => p.status === "EM_PRODUCAO" || p.status === "REVISAO").map((x) => (
              <div key={x.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--shop-border-subtle)", gap: "8px" }}>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: "13px", fontWeight: 500, color: "var(--shop-text)" }}>{x.titulo}</div>
                  <div style={{ fontSize: "12px", color: "var(--shop-muted)" }}>{x.tipo} · {x.departamento}</div>
                </div>
                <ChipStatus status={x.status} />
              </div>
            ))}
          </div>
        ) : (
          <ShopifyEmptyState
            icon="🎬"
            title="Nada em produção"
            description="Nada em produção agora."
          />
        )}
      </div>

      <div className="shop-card">
        <div className="shop-card-header">
          <div>
            <h2 className="shop-card-title">Publicações</h2>
            <p className="shop-card-subtitle">Conteúdos publicados neste mês</p>
          </div>
        </div>
        {pecasCliente.filter((p) => p.status === "CONCLUIDA").length ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {pecasCliente.filter((p) => p.status === "CONCLUIDA").map((x) => (
              <div key={x.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--shop-border-subtle)", gap: "8px" }}>
                <span style={{ fontSize: "13px", fontWeight: 500, color: "var(--shop-text)" }}>{x.titulo}</span>
                {x.linkPreview ? (
                  <a href={x.linkPreview} target="_blank" rel="noreferrer" className="shop-btn shop-btn-secondary shop-btn-sm">
                    Ver <ExternalLink size={12} />
                  </a>
                ) : (
                  <span className="shop-text-muted" style={{ fontSize: "12px" }}>Sem link de prévia</span>
                )}
              </div>
            ))}
          </div>
        ) : (
          <ShopifyEmptyState
            icon="📰"
            title="Nenhuma publicação"
            description="Nenhuma publicada neste mês ainda."
          />
        )}
      </div>

      <div className="shop-card">
        <div className="shop-card-header">
          <div>
            <h2 className="shop-card-title">Falar com a agência</h2>
            <p className="shop-card-subtitle">Mande pedidos, ideias e dúvidas</p>
          </div>
        </div>
        {solicitacoesCliente.length ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {solicitacoesCliente.map((s) => (
              <div key={s.id} style={{ background: "var(--shop-card-hover)", border: "1px solid var(--shop-border)", borderRadius: "var(--shop-radius)", padding: "12px" }}>
                <div style={{ fontSize: "12px", color: "var(--shop-muted)", marginBottom: "4px" }}>
                  {s.tipo} · {dm(s.createdAt)} · <b>{s.situacao}</b>
                </div>
                <p style={{ fontSize: "13px", color: "var(--shop-text)" }}>{s.texto}</p>
                {s.resposta && (
                  <p style={{ marginTop: "8px", borderLeft: "2px solid var(--shop-accent)", paddingLeft: "8px", fontSize: "12px", color: "var(--shop-muted)" }}>
                    {s.resposta}
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <ShopifyEmptyState
            icon="💬"
            title="Nenhuma conversa"
            description="Nenhuma conversa ainda."
          />
        )}
      </div>

      <p style={{ textAlign: "center", fontSize: "12px", color: "var(--shop-muted)" }}>
        {clienteAtual!.nome} · com tecnologia NextLevel · Protótipo isolado
      </p>
    </div>
  );
}
