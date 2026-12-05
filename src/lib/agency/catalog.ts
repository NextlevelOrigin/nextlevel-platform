import type { AgencyRole } from '@/lib/auth/login-action';
import type { DepartmentKey } from '@/design-system/tokens';

export type AvailabilityLayer = 'Ativo' | 'Beta' | 'Dez' | 'Jan';
export type PriorityLevel = 'P1' | 'P2' | 'P3' | 'P4';
export type AiMode = 'Híbrido' | 'End-to-End AI' | 'Data-Fusion';

export interface RoleProfile {
  id: AgencyRole;
  name: string;
  roleTitle: string;
  levelBadge: string;
  gradient: string;
  allowedViews: readonly string[];
}

export const ROLE_PROFILES: readonly RoleProfile[] = [
  {
    id: 'owner',
    name: 'Henrique Valença',
    roleTitle: 'Dono / CEO • Up Clips',
    levelBadge: 'DONO / CEO',
    gradient: 'from-amber-500 via-orange-600 to-rose-600',
    allowedViews: [
      'office', 'agents', 'actions-20', 'shopify-hub', 'modules',
      'boss-numbers', 'billing', 'funnels', 'client-portal', 'audit-demo',
    ],
  },
  {
    id: 'finance',
    name: 'Helena Castro',
    roleTitle: 'Financeiro / FinOps',
    levelBadge: 'FINANCEIRO / FINOPS',
    gradient: 'from-emerald-500 via-teal-600 to-cyan-700',
    allowedViews: ['office', 'actions-20', 'boss-numbers', 'billing', 'modules', 'shopify-hub'],
  },
  {
    id: 'team',
    name: 'Rafael Duarte',
    roleTitle: 'Time Up Clips • Operação',
    levelBadge: 'EQUIPE / OPERAÇÃO',
    gradient: 'from-indigo-600 via-violet-600 to-purple-700',
    allowedViews: ['office', 'agents', 'actions-20', 'shopify-hub', 'modules', 'funnels'],
  },
  {
    id: 'client',
    name: 'Dr. Marcos Andrade',
    roleTitle: 'Cliente • Clínica Vitale',
    levelBadge: 'PORTAL DO CLIENTE',
    gradient: 'from-sky-500 via-blue-600 to-indigo-700',
    allowedViews: ['client-portal', 'actions-20', 'funnels', 'shopify-hub'],
  },
  {
    id: 'nextlevel_master',
    name: 'Maurício • Backstage',
    roleTitle: 'Comando Central NextLevel',
    levelBadge: 'BACKSTAGE NEXTLEVEL',
    gradient: 'from-fuchsia-600 via-purple-700 to-slate-900',
    allowedViews: [
      'backstage', 'office', 'agents', 'actions-20', 'shopify-hub',
      'modules', 'boss-numbers', 'billing', 'funnels', 'client-portal', 'audit-demo',
    ],
  },
];

export interface DepartmentItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  tag: string;
  layer: AvailabilityLayer;
  aiMode: AiMode;
  tokenKey: DepartmentKey;
  metricLabel: string;
  metricValue: string;
  energyCost: string;
  owner: string;
  summary: string;
  subTabs: readonly string[];
  autonomousNote: string;
}

export const DEPARTMENTS: readonly DepartmentItem[] = [
  {
    id: 'trafego-pago',
    code: 'DEPT-01',
    title: 'Tráfego Pago & Mídia',
    subtitle: 'Trilha Prioritária • 30 Contas',
    tag: 'PRIORIDADE #1',
    layer: 'Ativo',
    aiMode: 'Híbrido',
    tokenKey: 'trafego',
    metricLabel: 'ROAS Médio',
    metricValue: '6.4x',
    energyCost: '120 EN',
    owner: 'Rafael Duarte',
    summary: 'Gestão unificada de Meta Ads e Google Ads com escala automatizada pelo Origin.',
    subTabs: ['Fila de Campanhas', 'Otimização Origin', 'Criativos & Fadiga'],
    autonomousNote: 'Auto-Bid monitora CPA a cada 15 min e realoca até +15% nos conjuntos vencedores.',
  },
  {
    id: 'funis-cro',
    code: 'DEPT-02',
    title: 'Funis & Landing Pages',
    subtitle: 'Conversão CRO & Componedor UTM',
    tag: 'ALTA CONVERSÃO',
    layer: 'Ativo',
    aiMode: 'End-to-End AI',
    tokenKey: 'funis',
    metricLabel: 'Conversão Média',
    metricValue: '19.4%',
    energyCost: '90 EN',
    owner: 'Camila Torres',
    summary: 'Construção, testes A/B e publicação instantânea de funis de captura.',
    subTabs: ['Funis Ativos', 'Testes A/B Headline', 'Eventos & Pixel'],
    autonomousNote: 'M29 detecta quedas de conversão e ativa split 70/30 na variação vencedora.',
  },
  {
    id: 'finops-cobranca',
    code: 'DEPT-03',
    title: 'FinOps & Cobrança Auto',
    subtitle: 'Recorrência MRR, PIX/Boleto & Margem',
    tag: 'CAIXA VIVO',
    layer: 'Ativo',
    aiMode: 'Data-Fusion',
    tokenKey: 'finops',
    metricLabel: 'MRR Consolidado',
    metricValue: 'R$ 184k',
    energyCost: '40 EN',
    owner: 'Helena Castro',
    summary: 'Régua automática D-3, D+0 e D+3 via PIX/Boleto com conciliação em tempo real.',
    subTabs: ['Régua PIX / Boleto', 'Receita Clientes', 'Margem Tokens'],
    autonomousNote: 'Conciliação bancária automática conectada ao consumo Energy EN.',
  },
  {
    id: 'operacao-campo',
    code: 'DEPT-04',
    title: 'Captação & Campo',
    subtitle: 'Operação Presencial & Check-in',
    tag: 'EM CAMPO',
    layer: 'Ativo',
    aiMode: 'Híbrido',
    tokenKey: 'operacaoCampo',
    metricLabel: 'Equipes Externas',
    metricValue: '3 Ativas',
    energyCost: '30 EN',
    owner: 'Lucas Moura',
    summary: 'Coordenação de visitas técnicas, gravações in-loco e passagem de bastão.',
    subTabs: ['Agenda de Campo', 'Checklist Ativo', 'Sincronia Nuvem'],
    autonomousNote: 'M41 transfere o bastão automaticamente após upload de ativos em campo.',
  },
  {
    id: 'portal-suporte',
    code: 'DEPT-05',
    title: 'Suporte Anti-WhatsApp',
    subtitle: 'Triagem Estruturada & Aprovação 1-Clique',
    tag: 'SLA 14 MIN',
    layer: 'Beta',
    aiMode: 'Híbrido',
    tokenKey: 'portalSuporte',
    metricLabel: 'SLA Médio',
    metricValue: '14 min',
    energyCost: '35 EN',
    owner: 'Bruna Almeida',
    summary: 'Substitui áudios soltos por tickets estruturados com SLA e aprovação em 1 clique.',
    subTabs: ['Fila Estruturada', 'Aprovações Cliente', 'SLAs em Risco'],
    autonomousNote: 'Triagem automática roteia chamados para o especialista com menor fila.',
  },
  {
    id: 'expansao-allinone',
    code: 'DEPT-06',
    title: 'NextLevel All-in-One',
    subtitle: 'Ecossistema & Recargas Energy',
    tag: 'ALL-IN-ONE',
    layer: 'Beta',
    aiMode: 'End-to-End AI',
    tokenKey: 'expansaoAllInOne',
    metricLabel: 'Adesão',
    metricValue: '18 / 30',
    energyCost: '150 EN',
    owner: 'Henrique Valença',
    summary: 'Expansão para o ecossistema NextLevel All-in-One com automações Origin.',
    subTabs: ['Funil Upgrade', 'Estúdio Criativo', 'Benefícios EN'],
    autonomousNote: 'Identifica contas maduras para ativação automática do ecossistema completo.',
  },
  {
    id: 'atribuicao-capi-dez',
    code: 'DEPT-07',
    title: 'Atribuição CAPI & Split Test',
    subtitle: 'Previsão Rollout Dezembro',
    tag: 'EM DESENVOLVIMENTO • DEZ',
    layer: 'Dez',
    aiMode: 'Híbrido',
    tokenKey: 'atribuicaoCapi',
    metricLabel: 'Previsão',
    metricValue: 'Dez / 26',
    energyCost: '70 EN',
    owner: 'Camila Torres',
    summary: 'Atribuição server-side (M06), split test de headlines (M29) e cronista de turno (M41).',
    subTabs: ['CAPI (Dez)', 'Split Test (Dez)', 'Cronista SLA (Dez)'],
    autonomousNote: 'Auto-cura de UTMs e reenvio de eventos server-side com Match Rate > 92%.',
  },
  {
    id: 'expansao-ciclo-jan',
    code: 'DEPT-08',
    title: 'Fechamento & Ultrawide Jan',
    subtitle: 'Previsão Rollout Janeiro',
    tag: 'EM DESENVOLVIMENTO • JAN',
    layer: 'Jan',
    aiMode: 'Data-Fusion',
    tokenKey: 'expansaoCiclo',
    metricLabel: 'Previsão',
    metricValue: 'Jan / 27',
    energyCost: '50 EN',
    owner: 'Helena Castro',
    summary: 'Fechamento executivo de ciclo (M24) e modo tela curva ultrawide (M36).',
    subTabs: ['Fechamento (Jan)', 'Assinaturas (Jan)', 'Ultrawide (Jan)'],
    autonomousNote: 'Consolidação automática de DRE gerencial no último dia útil.',
  },
];

export interface HybridActionItem {
  id: string;
  audience: 'owner' | 'team' | 'client';
  dept: string;
  aiMode: AiMode;
  title: string;
  trigger: string;
  originAction: string;
  energy: number;
  layer: AvailabilityLayer;
}

export const HYBRID_ACTIONS: readonly HybridActionItem[] = [
  { id: 'ACT-01', audience: 'owner', dept: 'Tráfego Pago', aiMode: 'Híbrido', title: 'Escalar Orçamento ROAS > 5.5x', trigger: 'CPA < R$ 24 + Saldo disponível', originAction: 'Realocar +18% nos conjuntos vencedores', energy: 90, layer: 'Ativo' },
  { id: 'ACT-02', audience: 'owner', dept: 'FinOps', aiMode: 'Híbrido', title: 'Disparar Régua PIX/Boleto D+0', trigger: 'Conciliação detecta vencimentos do dia', originAction: 'Emitir cobranças e atualizar fluxo', energy: 40, layer: 'Ativo' },
  { id: 'ACT-03', audience: 'owner', dept: 'Expansão', aiMode: 'Híbrido', title: 'Acionar Proposta NextLevel All-in-One', trigger: 'ROAS acima da meta por 3 semanas', originAction: 'Gerar proposta com bônus Energy EN', energy: 75, layer: 'Ativo' },
  { id: 'ACT-04', audience: 'owner', dept: 'Diretoria', aiMode: 'End-to-End AI', title: 'Compilar Boletim Executivo do Turno', trigger: 'Agregação de check-ins e SLAs', originAction: 'Sintetizar gargalos e prioridades', energy: 30, layer: 'Ativo' },
  { id: 'ACT-08', audience: 'team', dept: 'Tráfego Pago', aiMode: 'Híbrido', title: 'Pausar Criativos Fadigados', trigger: 'Frequência > 3.2 e queda de CTR', originAction: 'Rotacionar peças aprovadas', energy: 80, layer: 'Ativo' },
  { id: 'ACT-09', audience: 'team', dept: 'Funis & LPs', aiMode: 'End-to-End AI', title: 'Publicar Variante A/B na LP', trigger: 'Conversão < 12% em 500 cliques', originAction: 'Ativar split 50/50 na dobra hero', energy: 85, layer: 'Ativo' },
  { id: 'ACT-11', audience: 'team', dept: 'Suporte SLA', aiMode: 'Híbrido', title: 'Triar Pedido Anti-WhatsApp', trigger: 'Nova solicitação estruturada no portal', originAction: 'Classificar urgência e alocar bastão', energy: 35, layer: 'Ativo' },
  { id: 'ACT-14', audience: 'team', dept: 'Dados & CAPI', aiMode: 'Híbrido', title: 'Validar Eventos Server-Side', trigger: 'Latência ou perda de UTM', originAction: 'Revalidar deduplicação CAPI', energy: 45, layer: 'Dez' },
  { id: 'ACT-15', audience: 'client', dept: 'Aprovação 1-Clique', aiMode: 'Híbrido', title: 'Aprovar Pacote Criativo', trigger: 'Peças aguardando aceite no portal', originAction: 'Liberar veiculação imediata', energy: 20, layer: 'Ativo' },
  { id: 'ACT-19', audience: 'client', dept: 'Atendimento', aiMode: 'Híbrido', title: 'Abrir Chamado com SLA Garantido', trigger: 'Seleção rápida no portal', originAction: 'Direcionar ao especialista responsável', energy: 15, layer: 'Ativo' },
];

export interface ModuleCatalogItem {
  id: string;
  name: string;
  cat: string;
  priority: PriorityLevel;
  layer: AvailabilityLayer;
  aiMode: AiMode;
  en: number;
  desc: string;
}

export const MODULES_CATALOG: readonly ModuleCatalogItem[] = [
  { id: 'M01', name: 'Radar 30 Contas', cat: 'Tráfego', priority: 'P1', layer: 'Ativo', aiMode: 'Híbrido', en: 80, desc: 'Saúde, ROAS e oportunidades em tempo real.' },
  { id: 'M06', name: 'UTM & Atribuição Server-Side', cat: 'Dados', priority: 'P3', layer: 'Dez', aiMode: 'Híbrido', en: 45, desc: 'Rastreamento ponta a ponta sem perda de eventos.' },
  { id: 'M08', name: 'Check-in Nuvem vs. Campo', cat: 'Escritório', priority: 'P1', layer: 'Ativo', aiMode: 'Híbrido', en: 15, desc: 'Presença geolocalizada com checklist.' },
  { id: 'M11', name: 'Suporte Estruturado Anti-Zap', cat: 'Atendimento', priority: 'P1', layer: 'Ativo', aiMode: 'Híbrido', en: 35, desc: 'Tickets guiados com SLA visível.' },
  { id: 'M20', name: 'Régua Cobrança PIX/Boleto', cat: 'FinOps', priority: 'P1', layer: 'Ativo', aiMode: 'Híbrido', en: 40, desc: 'Disparo automático D-3, D+0 e D+3.' },
  { id: 'M29', name: 'Split Test de Headline & Oferta', cat: 'Funis', priority: 'P3', layer: 'Dez', aiMode: 'Híbrido', en: 70, desc: 'Distribuição automática para variação vencedora.' },
  { id: 'M37', name: 'Motor de Cruzamento Contextual', cat: 'IA Cruzada', priority: 'P2', layer: 'Ativo', aiMode: 'Data-Fusion', en: 65, desc: 'Cruza ROAS, tickets e saldo Energy EN.' },
  { id: 'M41', name: 'Cronista Turno & Detetive SLA', cat: 'IA Cruzada', priority: 'P3', layer: 'Dez', aiMode: 'Híbrido', en: 35, desc: 'Detecta gargalos de bastão e SLA médio.' },
  { id: 'M44', name: 'Conciliação Open Finance', cat: 'FinOps', priority: 'P2', layer: 'Jan', aiMode: 'Data-Fusion', en: 45, desc: 'Baixa automática via extrato bancário.' },
  { id: 'M48', name: 'Portal White-Label Multi-Unidade', cat: 'Cliente', priority: 'P3', layer: 'Jan', aiMode: 'Híbrido', en: 55, desc: 'Múltiplas filiais em um único login.' },
];
