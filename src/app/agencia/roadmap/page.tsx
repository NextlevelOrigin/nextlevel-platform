"use client";
import * as React from "react";
import Link from "next/link";

/**
 * Roadmap NextLevel Business / Agências — casca shell para apresentação.
 *
 * Exibe todas as funções das Fases 2, 3 e 4 como cards visuais com data,
 * ícone, título, descrição e botão "Em breve". Cada card representa uma
 * função real do plano de ação. Nada aqui está implementado; é a casca
 * visual para o dono validar e para bater prints de apresentação.
 */
type Card = {
  fase: "🔜 Dez/2026" | "📅 Jan/2027" | "🗓️ Fev/2027";
  cor: string;
  titulo: string;
  descricao: string;
  badge?: string;
  href?: string;
};

const CARDS: Record<string, Card[]> = {
  "Portal do Cliente": [
    { fase: "🔜 Dez/2026", cor: "var(--ds-link)", titulo: "Aprovação de peças", descricao: "O cliente vê a peça e aprova ou pede ajuste com 1 clique.", badge: "Portal" },
    { fase: "🔜 Dez/2026", cor: "var(--ds-link)", titulo: "Pagamento de faturas", descricao: "Link Mercado Pago direto na fatura do portal.", badge: "Portal" },
    { fase: "📅 Jan/2027", cor: "amber", titulo: "Chat com a agência", descricao: "Mensagens com anexos entre cliente e agência.", badge: "Portal" },
    { fase: "📅 Jan/2027", cor: "amber", titulo: "Relatório mensal PDF", descricao: "Relatório automático do mês para o cliente baixar.", badge: "Portal" },
  ],
  "Financeiro Avançado": [
    { fase: "🔜 Dez/2026", cor: "var(--ds-link)", titulo: "Cobrança automática", descricao: "WhatsApp 3 dias antes, no vencimento e 3 dias depois.", badge: "Financeiro" },
    { fase: "🔜 Dez/2026", cor: "var(--ds-link)", titulo: "Conciliação automática", descricao: "Webhook Mercado Pago marca fatura paga sozinha.", badge: "Financeiro" },
    { fase: "📅 Jan/2027", cor: "amber", titulo: "DRE mensal", descricao: "Receita, custo, despesa, margem e lucro por mês.", badge: "Financeiro" },
  ],
  "Comercial Avançado": [
    { fase: "🔜 Dez/2026", cor: "var(--ds-link)", titulo: "Follow-up automático", descricao: "Lembrete por WhatsApp/e-mail quando atividade vence.", badge: "Comercial" },
    { fase: "📅 Jan/2027", cor: "amber", titulo: "Lead scoring", descricao: "Prioridade por origem, segmento e valor estimado.", badge: "Comercial" },
    { fase: "🗓️ Fev/2027", cor: "slate", titulo: "Relatório de conversão", descricao: "Taxa por etapa, executivo e mês. Compare períodos.", badge: "Comercial" },
  ],
  "Contratos Inteligentes": [
    { fase: "🔜 Dez/2026", cor: "var(--ds-link)", titulo: "Assinatura digital", descricao: "Nome, e-mail, IP e hash do aceite como prova.", badge: "Contratos" },
    { fase: "📅 Jan/2027", cor: "amber", titulo: "Editor de modelos", descricao: "Seções arrastáveis, campos variáveis e prévia em tempo real.", badge: "Contratos" },
    { fase: "🗓️ Fev/2027", cor: "slate", titulo: "Renovação automática", descricao: "Aviso 30 dias antes; novo contrato com mesmos termos.", badge: "Contratos" },
  ],
  "Produção Inteligente": [
    { fase: "🔜 Dez/2026", cor: "var(--ds-link)", titulo: "Aprovação pelo cliente", descricao: "Cliente aprova peça no portal sem ida e volta no WhatsApp.", badge: "Produção" },
    { fase: "📅 Jan/2027", cor: "amber", titulo: "Calendário editorial", descricao: "Visão semanal de posts por cliente e rede social.", badge: "Produção" },
    { fase: "🗓️ Fev/2027", cor: "slate", titulo: "Previsão de atraso", descricao: "Alerta baseado na velocidade média de cada etapa.", badge: "Produção" },
  ],
  "Captação Avançada": [
    { fase: "🔜 Dez/2026", cor: "var(--ds-link)", titulo: "Múltiplas páginas", descricao: "Criar, editar, duplicar e desativar páginas de captação.", badge: "Captação" },
    { fase: "📅 Jan/2027", cor: "amber", titulo: "Pixel de rastreamento", descricao: "Meta Pixel e Google Analytics nas páginas.", badge: "Captação" },
    { fase: "🗓️ Fev/2027", cor: "slate", titulo: "Teste A/B", descricao: "Duas versões, tráfego 50/50, medição de resultado.", badge: "Captação" },
  ],
  "Dashboard Executivo": [
    { fase: "🔜 Dez/2026", cor: "var(--ds-link)", titulo: "Previsão de receita 3 meses", descricao: "Cálculo puro baseado em contratos ativos.", badge: "Dashboard" },
    { fase: "🔜 Dez/2026", cor: "var(--ds-link)", titulo: "Comparativo mês anterior", descricao: "Variação % em cada KPI vs. mês anterior.", badge: "Dashboard" },
    { fase: "📅 Jan/2027", cor: "amber", titulo: "Alertas inteligentes", descricao: "Contratos vencendo, peças atrasadas por responsável.", badge: "Dashboard" },
  ],
  "Soluções NextLevel": [
    { fase: "🔜 Dez/2026", cor: "var(--ds-link)", titulo: "Site em 1 clique", descricao: "Site do cliente ligado ao seu login, sem novo cadastro.", badge: "Soluções" },
    { fase: "🔜 Dez/2026", cor: "var(--ds-link)", titulo: "Loja virtual em 1 clique", descricao: "Catálogo, carrinho e checkout Pix/cartão.", badge: "Soluções" },
    { fase: "🗓️ Fev/2027", cor: "slate", titulo: "Comissão automatizada", descricao: "Comissão calculada na hora com regra configurável.", badge: "Soluções" },
  ],
  "IA e Automação (Fase 3)": [
    { fase: "📅 Jan/2027", cor: "amber", titulo: "Lead scoring com IA simples", descricao: "Pontuação automática de leads com base em dados históricos.", badge: "IA" },
    { fase: "📅 Jan/2027", cor: "amber", titulo: "Formulários externos", descricao: "Facebook/Google Forms entram no kanban automaticamente.", badge: "IA" },
    { fase: "🗓️ Fev/2027", cor: "slate", titulo: "Teste A/B com significância", descricao: "Teste estatístico com nível de confiança.", badge: "IA" },
  ],
  "Marketing e Anúncios (Fase 3)": [
    { fase: "📅 Jan/2027", cor: "amber", titulo: "Landing page completa", descricao: "Portfólio, serviços e captação da agência.", badge: "Marketing" },
    { fase: "📅 Jan/2027", cor: "amber", titulo: "Meta Ads API", descricao: "Métricas reais das campanhas do Facebook.", badge: "Marketing" },
    { fase: "🗓️ Fev/2027", cor: "slate", titulo: "Relatório de performance PDF", descricao: "PDF automático para o cliente com resultados do mês.", badge: "Marketing" },
  ],
  "Gerenciador do Negócio (Fase 3)": [
    { fase: "📅 Jan/2027", cor: "amber", titulo: "Gerenciador NextLevel Business", descricao: "Cliente espelho antes da liberação geral.", badge: "Negócio" },
    { fase: "🗓️ Fev/2027", cor: "slate", titulo: "Comissão automatizada com regras", descricao: "Regras configuráveis de comissão por parceiro.", badge: "Negócio" },
  ],
  "Expansão (Fase 4)": [
    { fase: "🗓️ Fev/2027", cor: "slate", titulo: "Simulador de investimento", descricao: "Calcule alcance estimado para cada valor de anúncios.", badge: "Expansão" },
    { fase: "🗓️ Fev/2027", cor: "slate", titulo: "Marketplace entre agências", descricao: "Troca de serviços entre agências NextLevel.", badge: "Expansão" },
    { fase: "🗓️ Fev/2027", cor: "slate", titulo: "White label básico", descricao: "Logo e domínio da agência na vitrine do cliente.", badge: "Expansão" },
    { fase: "🗓️ Fev/2027", cor: "slate", titulo: "App mobile PWA", descricao: "Aplicativo mobile da agência.", badge: "Expansão" },
    { fase: "🗓️ Fev/2027", cor: "slate", titulo: "Google Meu Negócio", descricao: "Integração com o perfil da agência no Google.", badge: "Expansão" },
    { fase: "🗓️ Fev/2027", cor: "slate", titulo: "Programa de fidelidade", descricao: "Pontos e benefícios para clientes da agência.", badge: "Expansão" },
  ],
};

function corDaFase(fase: Card["fase"]) {
  switch (fase) {
    case "🔜 Dez/2026": return { pill: "bg-[var(--ds-link)]/10 text-[var(--ds-link)]", border: "border-[var(--ds-link)]/20 bg-[var(--ds-link)]/[0.02]" };
    case "📅 Jan/2027": return { pill: "bg-amber-100 text-amber-700", border: "border-amber-200/30 bg-amber-50/[0.03]" };
    default: return { pill: "bg-slate-100 text-slate-600", border: "border-slate-200/30 bg-slate-50/[0.03]" };
  }
}

export default function RoadmapAgencias() {
  return (
    <div className="mx-auto max-w-[1400px] space-y-8 p-4 sm:p-6">
      <div className="space-y-3">
        <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-[var(--ds-link)]">NextLevel Business · Agências</p>
        <h1 className="text-[clamp(2rem,5vw,3rem)] font-bold tracking-[-.03em]">Todas as funções</h1>
        <p className="text-sm text-muted-foreground max-w-2xl">
          Casca shell de apresentação. Todas as funções das Fases 2 (🔜 Dez/2026),
          3 (📅 Jan/2027) e 4 (🗓️ Fev/2027) aparecem com ícone, título, descrição e
          badge de status. Nada está implementado — é a visual para validar com o
          dono e bater prints.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {Object.entries(CARDS).map(([grupo, cards]) => {
          const cores = { "Portal do Cliente": "var(--ds-link)", "Financeiro Avançado": "var(--ds-link)", "Comercial Avançado": "var(--ds-link)", "Contratos Inteligentes": "var(--ds-link)", "Produção Inteligente": "var(--ds-link)", "Captação Avançada": "var(--ds-link)", "Dashboard Executivo": "var(--ds-link)", "Soluções NextLevel": "var(--ds-link)", "IA e Automação (Fase 3)": "amber", "Marketing e Anúncios (Fase 3)": "amber", "Gerenciador do Negócio (Fase 3)": "amber", "Expansão (Fase 4)": "slate" };
          const cor = cores[grupo as keyof typeof cores] ?? "slate";
          return (
            <section key={grupo} className="rounded-xl border border-border bg-[var(--ds-surface)] p-5 sm:p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className={`inline-flex items-center gap-1 rounded-full ${cor === "var(--ds-link)" ? "bg-[var(--ds-link)]/10 text-[var(--ds-link)]" : cor === "amber" ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-600"} px-2 py-0.5 text-[10px] font-semibold`}>{grupo.includes("Fase 4") ? "🗓️ Fev/2027" : grupo.includes("Fase 3") ? "📅 Jan/2027" : "🔜 Dez/2026"}</span>
                <h2 className="text-base font-semibold">{grupo}</h2>
              </div>
              <div className="space-y-2.5">
                {cards.map((c) => {
                  const { pill, border } = corDaFase(c.fase);
                  return (
                    <div key={c.titulo} className={`${border} rounded-xl p-3.5 group transition-colors hover:border-[var(--ds-link)]/40`}>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className={`inline-flex items-center gap-1 rounded-full ${pill} px-2 py-0.5 text-[10px] font-semibold`}>{c.fase}</span>
                        <Link href={c.href ?? "#"} className="ml-auto text-xs font-medium text-[var(--ds-link)] hover:underline">
                          Abrir <span aria-hidden>→</span>
                        </Link>
                      </div>
                      <h3 className="text-sm font-semibold">{c.titulo}</h3>
                      <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{c.descricao}</p>
                      {c.badge ? (
                        <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-[var(--ds-link)]/20 bg-[var(--ds-link)]/5 px-2 py-0.5 text-[10px] font-medium text-[var(--ds-link)]/60">
                          {c.badge}
                        </span>
                      ) : null}
                      <button disabled className="mt-2 w-full rounded-md bg-[var(--ds-link)]/5 py-1.5 text-xs font-medium text-[var(--ds-link)]/40 cursor-not-allowed transition-colors">
                        Disponível em breve
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <section className="rounded-xl border border-border bg-[var(--ds-surface)] p-5 sm:p-6 mt-4">
        <h2 className="text-base font-semibold mb-3">Como usar esta casca</h2>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>• Cada card acima é uma função real do <code className="font-mono text-xs">PLANO-DE-ACAO-AGENCIAS.md</code>.</li>
          <li>• As funções da Fase 2 (🔜 Dez/2026) já aparecem nas páginas respectivas da agência com o mesmo padrão.</li>
          <li>• As Fases 3 (📅 Jan/2027) e 4 (🗓️ Fev/2027) ficam como casca visual até o dono autorar a implementação.</li>
          <li>• Para bater prints: abra cada página da agência e role até a seção {"Próximos lançamentos"}.</li>
        </ul>
      </section>
    </div>
  );
}
