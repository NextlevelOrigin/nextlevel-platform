import { BarChart3, Users, ShieldCheck } from "lucide-react";

/** Configuração escalável dos módulos da apresentação.
 *  Para adicionar/remover um módulo, basta editar este array.
 *  As imagens ficam em public/apresentacao/ e são referenciadas pelo caminho relativo.
 */
export const MODULOS = [
  {
    id: "dashboard",
    title: "Dashboard da agência",
    subtitle: "Visão unificada de carteira, receita e desempenho",
    images: ["/apresentacao/agencia-01-dashboard.png"],
    tags: ["ROI", "Oversight", "Eficiência"],
    valueProps: {
      gestor:
        "Acompanhe receita, churn e pipeline por cliente num único painel. Decisão baseada em dados, não em planilha.",
      equipe:
        "Menos abas abertas. Tarefas do dia e métricas de cada cliente num clique.",
      cliente:
        "Transparência total: métricas combinadas do seu negócio em tempo real.",
    },
  },
  {
    id: "comercial",
    title: "Comercial",
    subtitle: "Funil padronizado e previsibilidade de MRR",
    images: ["/apresentacao/agencia-02-comercial.png"],
    tags: ["Vendas", "Proposta", "Conversão"],
    valueProps: {
      gestor:
        "Funil de vendas padronizado = previsibilidade de receita recorrente.",
      equipe:
        "Templates de proposta e follow-up automático: vende mais em menos tempo.",
      cliente: "Propostas claras e aprovação digital em 1 clique.",
    },
  },
  {
    id: "producao",
    title: "Produção",
    subtitle: "Capacidade real vs. comprometida por squad",
    images: ["/apresentacao/agencia-03-producao.png"],
    tags: ["Operação", "Kanban", "Entregas"],
    valueProps: {
      gestor:
        "Veja a carga de trabalho real de cada equipe e evite gargalos.",
      equipe:
        "Kanban sincronizado com contratos: sabe o que entregar e quando.",
      cliente: "Entregas com data, responsável e status visíveis.",
    },
  },
  {
    id: "financeiro",
    title: "Financeiro",
    subtitle: "Faturamento automático e conciliação bancária",
    images: ["/apresentacao/agencia-04-financeiro.png"],
    tags: ["Faturamento", "NFe", "Fluxo de caixa"],
    valueProps: {
      gestor:
        "Faturamento automático e conciliação bancária: fecha o mês mais rápido.",
      equipe: "Emissão de NFe e recibos sem sair do painel.",
      cliente: "Faturas, pagamentos e histórico num só lugar.",
    },
  },
  {
    id: "contratos",
    title: "Contratos",
    subtitle: "Renovações alertadas e assinatura digital",
    images: ["/apresentacao/agencia-05-contratos.png"],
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
    images: ["/apresentacao/agencia-06-solucoes.png"],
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
    images: ["/apresentacao/agencia-07-trafego.png"],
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
    images: ["/apresentacao/agencia-08-roadmap.png"],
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
    images: ["/apresentacao/agencia-10-cliente-portal.png"],
    tags: ["Suporte", "Transparência", "Retenção"],
    valueProps: {
      gestor: "Menos tickets de suporte: o cliente se serve sozinho.",
      equipe: "Foco na estratégia, não em responder e-mail básico.",
      cliente:
        "Todo o seu negócio num login só: contratos, faturas, resultados.",
    },
  },
] as const;

export type Modulo = (typeof MODULOS)[number];
export type PersonaId = "gestor" | "equipe" | "cliente";

/** Personas da apresentação. */
export const PERSONAS = [
  {
    id: "gestor" as const,
    label: "Gestor da Agência",
    short: "Gestor",
    icon: BarChart3,
    description: "Foco em ROI, oversight e eficiência.",
  },
  {
    id: "equipe" as const,
    label: "Equipe da Agência",
    short: "Equipe",
    icon: Users,
    description: "Foco em fluxo de trabalho e facilidade de uso.",
  },
  {
    id: "cliente" as const,
    label: "Cliente Final",
    short: "Cliente",
    icon: ShieldCheck,
    description: "Foco em transparência, resultados e relatórios.",
  },
] as const;
