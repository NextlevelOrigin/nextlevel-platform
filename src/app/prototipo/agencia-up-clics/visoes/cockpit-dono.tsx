"use client";

import { Clapperboard, CheckCircle2, Scissors, AlarmClock, Sparkles, UsersRound, DollarSign, Clock } from "lucide-react";
import { DespachoRapidoCard, BotaoOriginEnigmatico } from "@/components/agencia/despacho-rapido";
import { CLIENTES, PECAS, EQUIPE, COBRANCAS, formatBRL, clientesAtivos, receitaMensalCents } from "@/lib/prototipo/up-clics/dados";
import { ShopifyKpiCard } from "../components/shopify-kpi-card";

const clientesAtiva = clientesAtivos();
const receita = receitaMensalCents();
const totalPecas = PECAS.length;
const pecasAtrasadas = PECAS.filter((p) => p.atrasada).length;
const pecasAguardandoAprovacao = PECAS.filter((p) => p.status === "AGUARDANDO").length;
const cobrancasVencidas = COBRANCAS.filter((b) => b.status === "VENCIDA").length;
const cobrancasAbertas = COBRANCAS.filter((b) => b.status === "ABERTA").length;

const esteira = [
  { etapa: "Planejamento", quantidade: PECAS.filter((p) => p.etapa === "PLANEJAMENTO").length },
  { etapa: "Roteiro", quantidade: PECAS.filter((p) => p.etapa === "ROTEIRO").length },
  { etapa: "Gravação", quantidade: PECAS.filter((p) => p.etapa === "CAPTACAO").length },
  { etapa: "Edição", quantidade: PECAS.filter((p) => p.etapa === "EDICAO").length },
  { etapa: "Revisão", quantidade: PECAS.filter((p) => p.etapa === "REVISAO").length },
  { etapa: "Aprovação", quantidade: PECAS.filter((p) => p.etapa === "APROVACAO").length },
  { etapa: "Publicado", quantidade: PECAS.filter((p) => p.etapa === "PUBLICADA").length },
];

export function CockpitDono() {
  const clientesOpcoes = CLIENTES.map((c) => ({ id: c.id, nome: c.nome }));
  const membrosOpcoes = EQUIPE.map((m) => ({ userId: m.id, nome: m.nome, funcao: m.funcao }));
  const tiposOpcoes = [
    { chave: "VIDEO", rotulo: "Vídeo" },
    { chave: "IMAGEM", rotulo: "Imagem" },
    { chave: "FOTO", rotulo: "Foto" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* KPIs */}
      <div className="shop-kpi-grid">
        <ShopifyKpiCard
          title="Clientes Ativos"
          value={String(clientesAtiva.length)}
          change={`${CLIENTES.length - clientesAtiva.length} pausado(s)`}
          changeType="up"
          icon={<UsersRound size={16} />}
          iconBg="var(--shop-info-bg)"
          iconColor="var(--shop-info)"
        />
        <ShopifyKpiCard
          title="Receita Mensal"
          value={formatBRL(receita)}
          change="+12% vs mês anterior"
          changeType="up"
          icon={<DollarSign size={16} />}
          iconBg="var(--shop-success-bg)"
          iconColor="var(--shop-success)"
        />
        <ShopifyKpiCard
          title="Peças em Produção"
          value={String(totalPecas)}
          change={`${pecasAtrasadas} atrasada(s)`}
          changeType={pecasAtrasadas > 0 ? "down" : "up"}
          icon={<Clapperboard size={16} />}
          iconBg="var(--shop-purple-bg)"
          iconColor="var(--shop-purple)"
        />
        <ShopifyKpiCard
          title="Cobranças em Aberto"
          value={String(cobrancasAbertas + cobrancasVencidas)}
          change={`${cobrancasVencidas} vencida(s)`}
          changeType={cobrancasVencidas > 0 ? "down" : "neutral"}
          icon={<Clock size={16} />}
          iconBg="var(--shop-warning-bg)"
          iconColor="var(--shop-warning)"
        />
      </div>

      {/* Despacho rápido + Origin */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: "16px" }}>
        <DespachoRapidoCard
          clientes={clientesOpcoes}
          membros={membrosOpcoes}
          tipos={tiposOpcoes}
          entregaNome="Peça"
        />
        <div className="shop-card">
          <div className="shop-card-header">
            <div>
              <h2 className="shop-card-title">Portal Origin</h2>
              <p className="shop-card-subtitle">Acesso restrito ao plano atual</p>
            </div>
            <Sparkles size={20} style={{ color: "var(--shop-purple)" }} />
          </div>
          <div style={{ marginTop: "12px" }}>
            <BotaoOriginEnigmatico />
          </div>
          <p className="shop-card-subtitle" style={{ marginTop: "8px" }}>
            Mantido no canto visível do painel da agência. Sem link — indisponível no plano atual.
          </p>
        </div>
      </div>

      {/* Fila do dia */}
      <div className="shop-card">
        <div className="shop-card-header">
          <div>
            <h2 className="shop-card-title">Fila do dia</h2>
            <p className="shop-card-subtitle">O que precisa de sua atenção agora, do mais urgente ao menos urgente.</p>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {cobrancasVencidas > 0 && (
            <div className="shop-empty-state" style={{ padding: "12px", textAlign: "left", alignItems: "flex-start" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%" }}>
                <div className="shop-kpi-icon" style={{ background: "var(--shop-danger-bg)", color: "var(--shop-danger)", width: "32px", height: "32px" }}>
                  <AlarmClock size={16} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: "14px" }}>Cobranças vencidas</div>
                  <div style={{ fontSize: "13px", color: "var(--shop-muted)" }}>
                    {cobrancasVencidas} cobrança(s) vencida(s) · {formatBRL(COBRANCAS.filter((b) => b.status === "VENCIDA").reduce((a, b) => a + b.valorCents, 0))}
                  </div>
                </div>
                <span className="shop-badge shop-badge.danger">Urgente</span>
              </div>
            </div>
          )}
          {pecasAtrasadas > 0 && (
            <div className="shop-empty-state" style={{ padding: "12px", textAlign: "left", alignItems: "flex-start" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%" }}>
                <div className="shop-kpi-icon" style={{ background: "var(--shop-warning-bg)", color: "var(--shop-warning)", width: "32px", height: "32px" }}>
                  <Scissors size={16} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: "14px" }}>Peças atrasadas</div>
                  <div style={{ fontSize: "13px", color: "var(--shop-muted)" }}>
                    {pecasAtrasadas} peça(s) passaram do prazo · redistribuir se precisar
                  </div>
                </div>
                <span className="shop-badge shop-badge.warning">Atenção</span>
              </div>
            </div>
          )}
          {pecasAguardandoAprovacao > 0 && (
            <div className="shop-empty-state" style={{ padding: "12px", textAlign: "left", alignItems: "flex-start" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%" }}>
                <div className="shop-kpi-icon" style={{ background: "var(--shop-info-bg)", color: "var(--shop-info)", width: "32px", height: "32px" }}>
                  <CheckCircle2 size={16} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: "14px" }}>Aguardando aprovação do cliente</div>
                  <div style={{ fontSize: "13px", color: "var(--shop-muted)" }}>
                    {pecasAguardandoAprovacao} conteúdo(s) pronto(s) esperando aprovação
                  </div>
                </div>
                <span className="shop-badge shop-badge.info">Cliente</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Esteira de produção */}
      <div className="shop-card">
        <div className="shop-card-header">
          <div>
            <h2 className="shop-card-title">Esteira de produção · Dez/2026</h2>
            <p className="shop-card-subtitle">{totalPecas} peças · {pecasAtrasadas} atrasada(s)</p>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "8px", marginTop: "8px" }}>
          {esteira.map((e, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div
                style={{
                  height: "8px",
                  borderRadius: "4px",
                  background: e.quantidade > 0 ? "var(--shop-accent)" : "var(--shop-card-hover)",
                  marginBottom: "4px",
                }}
              />
              <div style={{ fontSize: "11px", color: "var(--shop-muted)", marginBottom: "2px" }}>{e.etapa}</div>
              <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--shop-text)" }}>{e.quantidade}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Equipe */}
      <div className="shop-card">
        <div className="shop-card-header">
          <div>
            <h2 className="shop-card-title">Equipe agora</h2>
            <p className="shop-card-subtitle">2 em foco · 1 em reunião · 1 livre</p>
          </div>
          <button className="shop-card-action">Ver equipe →</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {EQUIPE.slice(0, 4).map((m, i) => (
            <div key={m.id} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "8px", borderRadius: "var(--shop-radius)", background: "var(--shop-card-hover)" }}>
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--shop-accent), var(--shop-purple))",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: "12px",
                  flexShrink: 0,
                }}
              >
                {m.avatar}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: "14px", color: "var(--shop-text)" }}>{m.nome}</div>
                <div style={{ fontSize: "12px", color: "var(--shop-muted)" }}>{m.funcao}</div>
              </div>
              <span className={`shop-badge ${i === 0 ? "shop-badge.success" : i === 1 ? "shop-badge.success" : i === 2 ? "shop-badge.warning" : "shop-badge.gray"}`}>
                {i === 0 ? "Em foco" : i === 1 ? "Em foco" : i === 2 ? "Em reunião" : "Livre"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
