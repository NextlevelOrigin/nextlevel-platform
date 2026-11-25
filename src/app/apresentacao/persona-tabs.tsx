"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, Sparkles, Rocket, ShieldCheck, BarChart3, Users, Mail, Phone, ArrowUpRight } from "lucide-react";
import Image from "next/image";

export const MODULOS = [
  {
    id: "dashboard",
    title: "Dashboard da agência",
    subtitle: "Visão unificada de carteira, receita e desempenho",
    image: "/apresentacao/agencia-01-dashboard.png",
    tags: ["ROI", "Oversight", "Eficiência"],
    valueProps: {
      gestor: "Acompanhe receita, churn e pipeline por cliente num único painel. Decisão baseada em dados, não em planilha.",
      equipe: "Menos abas abertas. Tarefas do dia e métricas de cada cliente num clique.",
      cliente: "Transparência total: métricas combinadas do seu negócio em tempo real.",
    },
  },
  {
    id: "comercial",
    title: "Comercial",
    subtitle: "Funil padronizado e previsibilidade de MRR",
    image: "/apresentacao/agencia-02-comercial.png",
    tags: ["Vendas", "Proposta", "Conversão"],
    valueProps: {
      gestor: "Funil de vendas padronizado = previsibilidade de receita recorrente.",
      equipe: "Templates de proposta e follow-up automático: vende mais em menos tempo.",
      cliente: "Propostas claras e aprovação digital em 1 clique.",
    },
  },
  {
    id: "producao",
    title: "Produção",
    subtitle: "Capacidade real vs. comprometida por squad",
    image: "/apresentacao/agencia-03-producao.png",
    tags: ["Operação", "Kanban", "Entregas"],
    valueProps: {
      gestor: "Veja a carga de trabalho real de cada equipe e evite gargalos.",
      equipe: "Kanban sincronizado com contratos: sabe o que entregar e quando.",
      cliente: "Entregas com data, responsável e status visíveis.",
    },
  },
  {
    id: "financeiro",
    title: "Financeiro",
    subtitle: "Faturamento automático e conciliação bancária",
    image: "/apresentacao/agencia-04-financeiro.png",
    tags: ["Faturamento", "NFe", "Fluxo de caixa"],
    valueProps: {
      gestor: "Faturamento automático e conciliação bancária: fecha o mês mais rápido.",
      equipe: "Emissão de NFe e recibos sem sair do painel.",
      cliente: "Faturas, pagamentos e histórico num só lugar.",
    },
  },
  {
    id: "contratos",
    title: "Contratos",
    subtitle: "Renovações alertadas e assinatura digital",
    image: "/apresentacao/agencia-05-contratos.png",
    tags: ["Jurídico", "Upsell", "Renovação"],
    valueProps: {
      gestor: "Alertas de renovação e mapa de upsell por cliente.",
      equipe: "Contrato gerado do template aprovado, sem retrabalho.",
      cliente: "Assinatura digital e versão única do contrato.",
    },
  },
  {
    id: "solucoes",
    title: "Soluções",
    subtitle: "Catálogo padronizado com margem controlada",
    image: "/apresentacao/agencia-06-solucoes.png",
    tags: ["Catálogo", "Pacotes", "Preço"],
    valueProps: {
      gestor: "Catálogo de soluções padronizado = margem previsível.",
      equipe: "Montar proposta é arrastar blocos pré-aprovados.",
      cliente: "Escolha pacotes com preço transparente, sem surpresa.",
    },
  },
  {
    id: "trafego",
    title: "Tráfego e anúncios",
    subtitle: "ROAS por cliente e relatórios automáticos",
    image: "/apresentacao/agencia-07-trafego.png",
    tags: ["Mídia", "ROAS", "Relatórios"],
    valueProps: {
      gestor: "Alocação de orçamento otimizada por cliente.",
      equipe: "Relatório de campanha gerado automaticamente.",
      cliente: "Gasto, cliques e vendas — sem planilha anexada.",
    },
  },
  {
    id: "roadmap",
    title: "Roadmap",
    subtitle: "Lançamentos alinhados à meta de receita",
    image: "/apresentacao/agencia-08-roadmap.png",
    tags: ["Estratégia", "Lançamentos", "Priorização"],
    valueProps: {
      gestor: "Funcionalidades futuras alinhadas à receita projetada.",
      equipe: "Backlog priorizado com dono e data de entrega.",
      cliente: "Veja as próximas melhorias antes de chegarem.",
    },
  },
  {
    id: "clientes",
    title: "Portal do cliente",
    subtitle: "Autoatendimento e carteira num lugar só",
    image: "/apresentacao/agencia-10-cliente-portal.png",
    tags: ["Suporte", "Transparência", "Retenção"],
    valueProps: {
      gestor: "Menos tickets de suporte: o cliente se serve sozinho.",
      equipe: "Foco na estratégia, não em responder e-mail básico.",
      cliente: "Todo o seu negócio num login só: contratos, faturas, resultados.",
    },
  },
] as const;

export const PERSONAS = [
  { id: "gestor", label: "Gestor da Agência", icon: BarChart3, description: "Foco em ROI, oversight e eficiência." },
  { id: "equipe", label: "Equipe da Agência", icon: Users, description: "Foco em fluxo de trabalho e facilidade de uso." },
  { id: "cliente", label: "Cliente Final", icon: ShieldCheck, description: "Foco em transparência, resultados e relatórios." },
] as const;

const PERSONA_LABELS = { gestor: "Gestor", equipe: "Equipe", cliente: "Cliente" };

export default function PersonaTabs() {
  const [ativa, setAtiva] = useState<"gestor" | "equipe" | "cliente">("gestor");

  return (
    <section className="py-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">O mesmo módulo, três olhares diferentes</h2>
            <p className="text-slate-600 mt-2">Cada pessoa da operação enxerga um valor distinto. A NextLevel entrega para todas.</p>
          </div>
          <div className="flex gap-2 mt-6 md:mt-0">
            {PERSONAS.map((p) => (
              <button
                key={p.id}
                onClick={() => setAtiva(p.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-all ${
                  ativa === p.id
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                <p.icon className="w-4 h-4" />
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PERSONAS.map((p) => (
            <div key={p.id} className={`p-6 rounded-2xl border transition-opacity duration-300 ${
              ativa === p.id ? "opacity-100 border-blue-200 bg-white/50" : "opacity-0 pointer-events-none absolute inset-0"
            }`}>
              <div className="flex items-center gap-2 mb-4">
                <p.icon className="w-5 h-5 text-blue-600" />
                <span className="font-bold text-slate-900">{p.label}</span>
              </div>
              <p className="text-sm text-slate-600 mb-4">{p.description}</p>
              <ul className="space-y-3">
                {MODULOS.map((m) => (
                  <li key={m.id} className="flex gap-3 items-start">
                    <div className="mt-1 h-2 w-2 rounded-full bg-blue-100" />
                    <div>
                      <span className="text-sm font-semibold text-slate-900">{m.title}</span>
                      <br />
                      <span className="text-xs text-slate-500">{m.valueProps[p.id]}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}