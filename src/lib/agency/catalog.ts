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
    id: 'nextlevel_master',
    name: 'Maurício • NextLevel Master',
    roleTitle: 'Backstage & Governança Global',
    levelBadge: 'MASTER',
    gradient: 'from-violet-600 via-indigo-600 to-slate-900',
    allowedViews: [
      'backstage', 'office', 'agents', 'actions-20', 'shopify-hub', 'modules',
      'boss-numbers', 'billing', 'funnels', 'client-portal', 'audit-demo',
    ],
  },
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
    allowedViews: ['office', 'actions-20', 'boss-numbers', 'billing', 'modules', 'shopify-hub', 'audit-demo'],
  },
  {
    id: 'team',
    name: 'Rafael Duarte',
    roleTitle: 'Time Up Clips • Operação',
    levelBadge: 'EQUIPE / OPERAÇÃO',
    gradient: 'from-indigo-600 via-violet-600 to-purple-700',
    allowedViews: ['office', 'agents', 'actions-20', 'shopify-hub', 'modules', 'funnels', 'audit-demo'],
  },
  {
    id: 'client',
    name: 'Dr. Marcos Andrade',
    roleTitle: 'Cliente • Clínica Vitale',
    levelBadge: 'CLIENTE PORTAL',
    gradient: 'from-sky-500 via-blue-600 to-indigo-700',
    allowedViews: ['client-portal', 'actions-20', 'funnels', 'shopify-hub'],
  },
];

export interface DepartmentTaskItem {
  title: string;
  status: string;
  energy: string;
  costEN: number;
}

export interface DepartmentItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  tag: string;
  layer: AvailabilityLayer;
  aiMode: AiMode;
  tokenKey: DepartmentKey;
  gradient: string;
  accentText: string;
  metricLabel: string;
  metricValue: string;
  energyCost: string;
  costEN: number;
  owner: string;
  summary: string;
  subTabs: readonly string[];
  autonomousNote: string;
  tasks: readonly DepartmentTaskItem[];
}

export const DEPARTMENTS: readonly DepartmentItem[] = [
  {
    id: 'trafego-pago',
    code: 'DEPT-01',
    title: 'Tráfego Pago & Mídia',
    subtitle: 'Trilha Prioritária • 30 Contas Up Clips',
    tag: 'PRIORIDADE #1',
    layer: 'Ativo',
    aiMode: 'Híbrido',
    tokenKey: 'trafego',
    gradient: 'from-indigo-600 via-blue-600 to-cyan-600',
    accentText: 'text-indigo-500',
    metricLabel: 'ROAS Médio Carteira',
    metricValue: '6.4x',
    energyCost: '120 EN / ciclo',
    costEN: 120,
    owner: 'Rafael Duarte',
    summary: 'Gestão unificada de Meta Ads, Google Ads e TikTok Ads nas 30 contas ativas da Up Clips com escala automatizada pelo Origin.',
    subTabs: ['Fila de Campanhas (30)', 'Otimização Origin', 'Criativos & Fadiga'],
    autonomousNote: 'Auto-Bid monitora CPA a cada 15 min e realoca até +15% nos conjuntos vencedores.',
    tasks: [
      { title: 'Escalar verba +20% Grupo Solaris (ROAS 7.1x)', status: 'Pronto p/ Aprovar', energy: '80 EN', costEN: 80 },
      { title: 'Pausar 4 conjuntos com CPA > R$ 28 na Clínica Vitale', status: 'Em Execução', energy: '40 EN', costEN: 40 },
      { title: 'Subir campanha Black Antecipada Rede OdontoPrime', status: 'Aguardando Bastão', energy: '110 EN', costEN: 110 },
    ],
  },
  {
    id: 'funis-cro',
    code: 'DEPT-02',
    title: 'Funis & Landing Pages',
    subtitle: 'Conversão CRO & Páginas de Alta Velocidade',
    tag: 'ALTA CONVERSÃO',
    layer: 'Ativo',
    aiMode: 'End-to-End AI',
    tokenKey: 'funis',
    gradient: 'from-violet-600 via-purple-600 to-fuchsia-600',
    accentText: 'text-violet-500',
    metricLabel: 'Conversão Média LPs',
    metricValue: '19.4%',
    energyCost: '90 EN / variação',
    costEN: 90,
    owner: 'Camila Torres',
    summary: 'Construção, testes A/B e publicação instantânea de funis de captura, VSL e checkout NextLevel Commerce.',
    subTabs: ['Funis Ativos', 'Testes A/B Headline', 'Eventos & Pixel'],
    autonomousNote: 'M29 detecta quedas de conversão e ativa split 70/30 na variação vencedora.',
    tasks: [
      { title: 'LP Plano D397 All-in-One — Variante B (Hero Interativa)', status: 'Ativo • 24.8%', energy: '90 EN', costEN: 90 },
      { title: 'Funil Diagnóstico Gratuito Up Clips (30 leads/dia)', status: 'Ativo • 18.2%', energy: '65 EN', costEN: 65 },
      { title: 'Checkout Express PIX 1-Clique NextLevel', status: 'Validado', energy: '50 EN', costEN: 50 },
    ],
  },
  {
    id: 'finops-cobranca',
    code: 'DEPT-03',
    title: 'FinOps & Cobrança Auto',
    subtitle: 'Recorrência MRR, PIX/Boleto & Margem 10x',
    tag: 'CAIXA VIVO',
    layer: 'Ativo',
    aiMode: 'Data-Fusion',
    tokenKey: 'finops',
    gradient: 'from-emerald-600 via-teal-600 to-green-700',
    accentText: 'text-emerald-500',
    metricLabel: 'MRR Consolidado',
    metricValue: 'R$ 184k',
    energyCost: '40 EN / régua',
    costEN: 40,
    owner: 'Helena Castro',
    summary: 'Régua automática de cobrança D-3, D+0 e D+3 via PIX/Boleto com conciliação em tempo real e controle de margem 10x.',
    subTabs: ['Régua PIX / Boleto', 'Receita 30 Clientes', 'Margem Tokens 10x'],
    autonomousNote: 'Conciliação automática aciona lembretes D+0 preservando margem 10.4x.',
    tasks: [
      { title: 'Disparo automático 12 faturas vencendo hoje (D+0)', status: 'Enviado 08:00', energy: '40 EN', costEN: 40 },
      { title: 'Conciliação recargas Energy EN + Tokens NextLevel', status: 'Margem 10.4x', energy: '30 EN', costEN: 30 },
      { title: 'Relatório fechamento Up Clips → All-in-One D397', status: 'Pronto', energy: '50 EN', costEN: 50 },
    ],
  },
  {
    id: 'operacao-campo',
    code: 'DEPT-04',
    title: 'Captação & Campo 📍',
    subtitle: 'Operação Presencial & Check-in Geolocalizado',
    tag: 'EM CAMPO',
    layer: 'Ativo',
    aiMode: 'Híbrido',
    tokenKey: 'operacaoCampo',
    gradient: 'from-amber-500 via-orange-600 to-red-600',
    accentText: 'text-amber-500',
    metricLabel: 'Equipes Externas',
    metricValue: '3 Ativas',
    energyCost: '30 EN / check-in',
    costEN: 30,
    owner: 'Lucas Moura',
    summary: 'Coordenação de visitas técnicas, gravações in-loco e check-in obrigatório com checklist de equipamento e entrega de bastão.',
    subTabs: ['Agenda de Campo', 'Checklist Ativo', 'Sincronia Nuvem'],
    autonomousNote: 'Check-in 📍 dispara upload 4K e transfere bastão para edição automaticamente.',
    tasks: [
      { title: 'Captação Reels + Depoimentos — Clínica Vitale Jardins', status: 'Em Campo 📍', energy: '30 EN', costEN: 30 },
      { title: 'Upload bruto 4K para edição na Sala Operações', status: '72% Sincronizado', energy: '60 EN', costEN: 60 },
      { title: 'Visita onboarding novo cliente Plano D397', status: 'Amanhã 10h', energy: '30 EN', costEN: 30 },
    ],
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
    gradient: 'from-sky-500 via-blue-600 to-indigo-700',
    accentText: 'text-sky-500',
    metricLabel: 'SLA Médio Resposta',
    metricValue: '14 min',
    energyCost: '35 EN / ticket',
    costEN: 35,
    owner: 'Bruna Almeida',
    summary: 'Substitui áudios soltos no WhatsApp por solicitações estruturadas com SLA, aprovação em 1 clique e histórico auditável.',
    subTabs: ['Fila Estruturada', 'Aprovações Cliente', 'SLAs em Risco'],
    autonomousNote: 'Classificação automática de tickets encaminha urgências para o especialista em < 1 min.',
    tasks: [
      { title: 'Pedido #409 — Troca de oferta banner Clínica Vitale', status: 'SLA 11m restantes', energy: '35 EN', costEN: 35 },
      { title: 'Aprovação 1-clique pacote 8 criativos Grupo Solaris', status: 'Aguardando Cliente', energy: '20 EN', costEN: 20 },
      { title: 'Onboarding automático cliente #31 Up Clips', status: 'Pronto', energy: '45 EN', costEN: 45 },
    ],
  },
  {
    id: 'expansao-allinone',
    code: 'DEPT-06',
    title: 'Plano D397 & Expansão',
    subtitle: 'NextLevel Commerce • Escala & Recargas',
    tag: 'PLANO D397',
    layer: 'Beta',
    aiMode: 'End-to-End AI',
    tokenKey: 'expansaoAllInOne',
    gradient: 'from-rose-600 via-pink-600 to-purple-700',
    accentText: 'text-rose-500',
    metricLabel: 'Adesão Plano D397',
    metricValue: '18 / 30',
    energyCost: '150 EN / ciclo',
    costEN: 150,
    owner: 'Henrique Valença',
    summary: 'Migração nativa dos clientes Up Clips para o ecossistema NextLevel All-in-One (D397) com automações Origin e recarga própria.',
    subTabs: ['Funil Upgrade D397', 'Estúdio Criativo', 'Benefícios EN'],
    autonomousNote: 'M39 ranqueia contas com ROAS > 6.5x e prepara proposta D397 personalizada.',
    tasks: [
      { title: 'Converter 4 clientes Up Clips em fase de proposta D397', status: 'Pipeline R$ 15.8k', energy: '90 EN', costEN: 90 },
      { title: 'Ativar fluxo criativo de campanhas para Clínica Vitale', status: 'Beta Interno', energy: '150 EN', costEN: 150 },
      { title: 'Pacote recarga recorrente +5.000 EN', status: 'Configurado', energy: '50 EN', costEN: 50 },
    ],
  },
  {
    id: 'atribuicao-capi-dez',
    code: 'DEPT-07',
    title: 'Atribuição CAPI & Split Test',
    subtitle: 'Casca em Desenvolvimento • Rollout Dezembro/26',
    tag: 'EM DESENVOLVIMENTO • DEZ',
    layer: 'Dez',
    aiMode: 'Híbrido',
    tokenKey: 'atribuicaoCapi',
    gradient: 'from-slate-600 via-slate-700 to-zinc-800',
    accentText: 'text-slate-400',
    metricLabel: 'Previsão Rollout',
    metricValue: 'Dez / 26',
    energyCost: '70 EN / lote',
    costEN: 70,
    owner: 'Camila Torres',
    summary: 'Casca prevista para Dezembro: atribuição server-side (M06), split test automático de headlines (M29) e cronista de turno (M41).',
    subTabs: ['Atribuição CAPI (Dez)', 'Split Test A/B (Dez)', 'Cronista Turno (Dez)'],
    autonomousNote: 'Bloqueio preventivo até rollout de Dezembro/26 — zero consumo de Energy EN.',
    tasks: [
      { title: 'M06 • UTM & Atribuição Server-Side', status: 'Em Desenvolvimento • DEZ', energy: '45 EN', costEN: 45 },
      { title: 'M29 • Split Test de Headline & Oferta', status: 'Em Desenvolvimento • DEZ', energy: '70 EN', costEN: 70 },
      { title: 'M41 • Cronista Turno & Detetive SLA', status: 'Em Desenvolvimento • DEZ', energy: '35 EN', costEN: 35 },
    ],
  },
  {
    id: 'expansao-ciclo-jan',
    code: 'DEPT-08',
    title: 'Fechamento & Ultrawide Jan',
    subtitle: 'Casca em Desenvolvimento • Rollout Janeiro/27',
    tag: 'EM DESENVOLVIMENTO • JAN',
    layer: 'Jan',
    aiMode: 'Data-Fusion',
    tokenKey: 'expansaoCiclo',
    gradient: 'from-zinc-700 via-slate-800 to-neutral-900',
    accentText: 'text-slate-400',
    metricLabel: 'Previsão Rollout',
    metricValue: 'Jan / 27',
    energyCost: '50 EN / ciclo',
    costEN: 50,
    owner: 'Helena Castro',
    summary: 'Casca prevista para Janeiro: fechamento executivo de ciclo (M24), assinaturas D397 (M18) e modo tela curva ultrawide (M36).',
    subTabs: ['Fechamento Ciclo (Jan)', 'Assinaturas D397 (Jan)', 'Ultrawide 21:9 (Jan)'],
    autonomousNote: 'Bloqueio preventivo até rollout de Janeiro/27 — zero consumo de Energy EN.',
    tasks: [
      { title: 'M24 • Fechamento Executivo de Ciclo', status: 'Em Desenvolvimento • JAN', energy: '50 EN', costEN: 50 },
      { title: 'M18 • Assinaturas & Clube D397', status: 'Em Desenvolvimento • JAN', energy: '110 EN', costEN: 110 },
      { title: 'M36 • Modo Tela Curva / Ultrawide', status: 'Em Desenvolvimento • JAN', energy: '10 EN', costEN: 10 },
    ],
  },
];

export interface HybridActionItem {
  id: string;
  audience: 'owner' | 'team' | 'client';
  audienceLabel: string;
  dept: string;
  aiMode: AiMode;
  title: string;
  nonAiTrigger: string;
  originAction: string;
  energy: number;
  tokens: number;
  layer: AvailabilityLayer;
  executedCount: number;
}

export const HYBRID_ACTIONS: readonly HybridActionItem[] = [
  { id: 'ACT-01', audience: 'owner', audienceLabel: 'Dono / CEO', dept: 'Tráfego Pago', aiMode: 'Híbrido', title: 'Escalar Orçamento nas Contas ROAS > 5.5x', nonAiTrigger: 'Regra CPA < R$ 24 + Saldo verba disponível (30 contas Up Clips)', originAction: 'Realocar +18% de budget nos conjuntos vencedores e gerar log executivo', energy: 90, tokens: 360, layer: 'Ativo', executedCount: 14 },
  { id: 'ACT-02', audience: 'owner', audienceLabel: 'Dono / CEO', dept: 'FinOps & Caixa', aiMode: 'Híbrido', title: 'Disparar Régua Automática PIX/Boleto D+0', nonAiTrigger: 'Conciliação bancária detecta vencimentos do dia e D-3', originAction: 'Emitir cobranças personalizadas e atualizar projeção de margem 10x', energy: 40, tokens: 160, layer: 'Ativo', executedCount: 22 },
  { id: 'ACT-03', audience: 'owner', audienceLabel: 'Dono / CEO', dept: 'Expansão All-in-One', aiMode: 'Híbrido', title: 'Acionar Proposta Upgrade → Plano All-in-One D397', nonAiTrigger: 'Cliente atinge >85% de uso de pacote ou ROAS acima da meta', originAction: 'Montar proposta NextLevel All-in-One (D397) com bônus de Energy EN', energy: 75, tokens: 300, layer: 'Ativo', executedCount: 9 },
  { id: 'ACT-04', audience: 'owner', audienceLabel: 'Dono / CEO', dept: 'Diretoria', aiMode: 'End-to-End AI', title: 'Compilar Boletim Executivo Consolidado do Turno', nonAiTrigger: 'Agregação de check-ins ☁️/📍, SLAs e entregas concluídas', originAction: 'Sintetizar gargalos, destaques de caixa e prioridades para sócios', energy: 30, tokens: 120, layer: 'Ativo', executedCount: 31 },
  { id: 'ACT-05', audience: 'owner', audienceLabel: 'Dono / CEO', dept: 'FinOps & Caixa', aiMode: 'Data-Fusion', title: 'Auditar Margem Operacional 10x por Conta', nonAiTrigger: 'Cruzamento receita recorrente vs. consumo Energy EN / Tokens TK', originAction: 'Sinalizar contas com alta rentabilidade e ajustar pacotes de recarga', energy: 50, tokens: 200, layer: 'Ativo', executedCount: 11 },
  { id: 'ACT-06', audience: 'owner', audienceLabel: 'Dono / CEO', dept: 'Retenção', aiMode: 'Híbrido', title: 'Ativar Escudo Preventivo de Churn (NPS & SLA)', nonAiTrigger: 'Queda de CTR ou atraso >2h em fila de aprovação', originAction: 'Abrir plano de ação imediato e notificar gestor da conta', energy: 60, tokens: 240, layer: 'Beta', executedCount: 6 },
  { id: 'ACT-07', audience: 'owner', audienceLabel: 'Dono / CEO', dept: 'NextLevel Commerce', aiMode: 'Data-Fusion', title: 'Liberar Lote de Recarga Corporativa Energy EN', nonAiTrigger: 'Reserva estratégica abaixo de 2.000 EN na carteira mestra', originAction: 'Provisionar pacote corporativo mantendo margem operacional 10x', energy: 25, tokens: 100, layer: 'Ativo', executedCount: 8 },
  { id: 'ACT-08', audience: 'team', audienceLabel: 'Equipe / Operação', dept: 'Tráfego Pago', aiMode: 'Híbrido', title: 'Pausar Criativos Fadigados & Rotacionar Peças', nonAiTrigger: 'Frequência > 3.2 e queda de 25% no CTR em 48h', originAction: 'Substituir por variações aprovadas sem resetar aprendizado', energy: 80, tokens: 320, layer: 'Ativo', executedCount: 47 },
  { id: 'ACT-09', audience: 'team', audienceLabel: 'Equipe / Operação', dept: 'Funis & LPs', aiMode: 'End-to-End AI', title: 'Publicar Variante A/B de Headline na LP Principal', nonAiTrigger: 'Taxa de conversão < 12% nos últimos 500 cliques', originAction: 'Gerar nova dobra hero otimizada e ativar split 50/50', energy: 85, tokens: 340, layer: 'Ativo', executedCount: 19 },
  { id: 'ACT-10', audience: 'team', audienceLabel: 'Equipe / Operação', dept: 'Operação Campo', aiMode: 'Híbrido', title: 'Sincronizar Evidências 📍 Em Campo + Passar Bastão', nonAiTrigger: 'Checklist de campo 100% marcado no cliente presencial', originAction: 'Anexar ativos na nuvem e transferir bastão para edição/tráfego', energy: 30, tokens: 120, layer: 'Ativo', executedCount: 28 },
  { id: 'ACT-11', audience: 'team', audienceLabel: 'Equipe / Operação', dept: 'Suporte SLA', aiMode: 'Híbrido', title: 'Triar Pedido Anti-WhatsApp & Gerar Tarefa com SLA', nonAiTrigger: 'Nova solicitação estruturada recebida no portal do cliente', originAction: 'Classificar urgência, estimar Energy EN e alocar responsável', energy: 35, tokens: 140, layer: 'Ativo', executedCount: 53 },
  { id: 'ACT-12', audience: 'team', audienceLabel: 'Equipe / Operação', dept: 'Estúdio Criativo', aiMode: 'End-to-End AI', title: 'Gerar Roteiros & Gancho de 3s para Reels/Ads', nonAiTrigger: 'Briefing de oferta semanal cadastrado na fila criativa', originAction: 'Estruturar 3 ganchos visuais, legenda e CTA orientados a ROAS', energy: 60, tokens: 240, layer: 'Beta', executedCount: 24 },
  { id: 'ACT-13', audience: 'team', audienceLabel: 'Equipe / Operação', dept: 'Campanhas & Mídia', aiMode: 'End-to-End AI', title: 'Gerar Variações Criativas de Alta Retenção', nonAiTrigger: 'Peças da semana aprovadas na fila do departamento', originAction: 'Montar variações de copy, gancho e chamada para teste', energy: 55, tokens: 220, layer: 'Ativo', executedCount: 16 },
  { id: 'ACT-14', audience: 'team', audienceLabel: 'Equipe / Operação', dept: 'Dados & CAPI', aiMode: 'Híbrido', title: 'Validar Eventos Server-Side & Pixel de Conversão', nonAiTrigger: 'Monitor de eventos detecta latência ou perda de parâmetro', originAction: 'Revalidar deduplicação CAPI e confirmar atribuição limpa', energy: 45, tokens: 180, layer: 'Dez', executedCount: 15 },
  { id: 'ACT-15', audience: 'client', audienceLabel: 'Cliente / Portal', dept: 'Aprovação 1-Clique', aiMode: 'Híbrido', title: 'Aprovar Pacote Criativo & Liberar Veiculação', nonAiTrigger: 'Peças finalizadas aguardando aceite no Portal', originAction: 'Publicar imediatamente nas campanhas ativas sem troca de mensagens', energy: 20, tokens: 80, layer: 'Ativo', executedCount: 64 },
  { id: 'ACT-16', audience: 'client', audienceLabel: 'Cliente / Portal', dept: 'Campanhas VIP', aiMode: 'End-to-End AI', title: 'Solicitar Nova Série de Ganchos & Criativos', nonAiTrigger: 'Briefing rápido enviado no Portal do Cliente', originAction: 'Gerar roteiros e variações com foco em conversão e SLA', energy: 50, tokens: 200, layer: 'Ativo', executedCount: 39 },
  { id: 'ACT-17', audience: 'client', audienceLabel: 'Cliente / Portal', dept: 'Tráfego Pago', aiMode: 'Híbrido', title: 'Aprovar Reforço de Verba +20% na Campanha Top', nonAiTrigger: 'Oportunidade de demanda identificada com ROAS > 5x', originAction: 'Aplicar teto de investimento autorizado com proteção de CPA', energy: 40, tokens: 160, layer: 'Ativo', executedCount: 17 },
  { id: 'ACT-18', audience: 'client', audienceLabel: 'Cliente / Portal', dept: 'NextLevel All-in-One', aiMode: 'Híbrido', title: 'Ativar Assinatura Suíte Completa + Bônus Energy', nonAiTrigger: 'Cliente solicita unificação em plataforma integrada', originAction: 'Habilitar suíte completa, automações Origin e +3.000 EN na carteira', energy: 0, tokens: 0, layer: 'Ativo', executedCount: 18 },
  { id: 'ACT-19', audience: 'client', audienceLabel: 'Cliente / Portal', dept: 'Atendimento', aiMode: 'Híbrido', title: 'Abrir Chamado Estruturado com SLA Garantido', nonAiTrigger: 'Seleção rápida de departamento e objetivo no portal', originAction: 'Direcionar direto ao especialista responsável com prazo visível', energy: 15, tokens: 60, layer: 'Ativo', executedCount: 41 },
  { id: 'ACT-20', audience: 'client', audienceLabel: 'Cliente / Portal', dept: 'FinOps Cliente', aiMode: 'Data-Fusion', title: 'Recarregar Saldo Energy EN na Carteira', nonAiTrigger: 'Saldo operacional abaixo do patamar recomendado', originAction: 'Creditar pacote instantâneo via PIX para automações contínuas', energy: 0, tokens: 0, layer: 'Ativo', executedCount: 29 },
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
  { id: 'M01', name: 'Radar 30 Contas Up Clips', cat: 'Tráfego', priority: 'P1', layer: 'Ativo', aiMode: 'Híbrido', en: 80, desc: 'Painel consolidado de saúde, ROAS e oportunidades nas 30 contas ativas.' },
  { id: 'M02', name: 'Gestor Tráfego Meta/Google', cat: 'Tráfego', priority: 'P2', layer: 'Ativo', aiMode: 'Híbrido', en: 120, desc: 'Monitoramento 24/7 de ROAS, CPA e realocação automática de orçamento.' },
  { id: 'M03', name: 'Detector Fadiga de Criativo', cat: 'Tráfego', priority: 'P2', layer: 'Ativo', aiMode: 'Híbrido', en: 60, desc: 'Alerta precoce de queda de CTR e saturação de frequência.' },
  { id: 'M04', name: 'Matriz de Palavras & Públicos', cat: 'Tráfego', priority: 'P3', layer: 'Ativo', aiMode: 'Data-Fusion', en: 55, desc: 'Segmentação inteligente de intenções compradoras em Meta e Google.' },
  { id: 'M05', name: 'Simulador de Verba & Retorno', cat: 'Tráfego', priority: 'P3', layer: 'Ativo', aiMode: 'Data-Fusion', en: 45, desc: 'Projeção de CPA e volume de leads antes de aprovar escala.' },
  { id: 'M06', name: 'UTM & Atribuição Server-Side', cat: 'Dados', priority: 'P3', layer: 'Dez', aiMode: 'Híbrido', en: 45, desc: 'Rastreamento ponta a ponta sem perda de eventos iOS/Cookies.' },
  { id: 'M07', name: 'Escritório na Nuvem Vivo', cat: 'Escritório', priority: 'P3', layer: 'Ativo', aiMode: 'Híbrido', en: 20, desc: 'Salas ao vivo com presença da equipe e acionamentos instantâneos.' },
  { id: 'M08', name: 'Check-in Nuvem vs. Campo', cat: 'Escritório', priority: 'P1', layer: 'Ativo', aiMode: 'Híbrido', en: 15, desc: 'Presença geolocalizada com checklist obrigatório de operação externa.' },
  { id: 'M09', name: 'Checklist Obrigatório de Campo', cat: 'Campo', priority: 'P3', layer: 'Ativo', aiMode: 'Híbrido', en: 20, desc: 'Validação de equipamento, 5G e roteiro antes da captação presencial.' },
  { id: 'M10', name: 'Central do Meu Turno & Bastão', cat: 'Escritório', priority: 'P1', layer: 'Ativo', aiMode: 'Híbrido', en: 15, desc: 'Transferência rastreável de demandas críticas entre especialistas.' },
  { id: 'M11', name: 'Suporte Estruturado Anti-Zap', cat: 'Atendimento', priority: 'P1', layer: 'Ativo', aiMode: 'Híbrido', en: 35, desc: 'Tickets guiados com SLA e zero ruído de áudios soltos.' },
  { id: 'M12', name: 'Boletim Executivo Turno', cat: 'Gestão', priority: 'P3', layer: 'Ativo', aiMode: 'End-to-End AI', en: 25, desc: 'Compilação automática de entregas, bloqueios e status da equipe.' },
  { id: 'M13', name: 'Automação Operacional D397', cat: 'Expansão', priority: 'P2', layer: 'Beta', aiMode: 'End-to-End AI', en: 130, desc: 'Orquestração unificada do Plano All-in-One D397 com automações contínuas.' },
  { id: 'M14', name: 'Estúdio Criativo de Campanhas', cat: 'Criativo', priority: 'P2', layer: 'Beta', aiMode: 'End-to-End AI', en: 150, desc: 'Geração de ganchos, copies e variantes criativas prontas para veiculação.' },
  { id: 'M15', name: 'Funil Upgrade Plano D397', cat: 'Expansão', priority: 'P2', layer: 'Beta', aiMode: 'Híbrido', en: 75, desc: 'Automação de upsell da base Up Clips para NextLevel All-in-One D397.' },
  { id: 'M16', name: 'Carteira Energy EN & Tokens', cat: 'Economia', priority: 'P2', layer: 'Ativo', aiMode: 'Data-Fusion', en: 10, desc: 'Telemetria transparente de consumo com margem operacional 10x.' },
  { id: 'M17', name: 'Portal Aprovação 1-Clique', cat: 'Cliente', priority: 'P1', layer: 'Ativo', aiMode: 'Híbrido', en: 20, desc: 'Aceite rápido de criativos, copies e campanhas pelo cliente.' },
  { id: 'M18', name: 'Assinaturas & Clube D397', cat: 'Expansão', priority: 'P3', layer: 'Jan', aiMode: 'Híbrido', en: 110, desc: 'Gestão de planos recorrentes para clientes NextLevel All-in-One D397.' },
  { id: 'M19', name: 'Números Vivos do Dono / CEO', cat: 'Gestão', priority: 'P1', layer: 'Ativo', aiMode: 'Data-Fusion', en: 25, desc: 'MRR consolidado, saúde das 30 contas Up Clips e conversão D397.' },
  { id: 'M20', name: 'Régua Cobrança PIX/Boleto', cat: 'FinOps', priority: 'P1', layer: 'Ativo', aiMode: 'Híbrido', en: 40, desc: 'Disparo automático D-3, D+0 e D+3 com baixa bancária instantânea.' },
  { id: 'M21', name: 'Auditoria Margem 10x', cat: 'FinOps', priority: 'P2', layer: 'Ativo', aiMode: 'Data-Fusion', en: 30, desc: 'Cálculo de rentabilidade líquida por cliente e por fluxo executado.' },
  { id: 'M22', name: 'Previsão de Caixa 90 Dias', cat: 'FinOps', priority: 'P3', layer: 'Ativo', aiMode: 'Data-Fusion', en: 45, desc: 'Projeção de entradas recorrentes, inadimplência e recargas EN.' },
  { id: 'M23', name: 'Alertas Inadimplência & Risco', cat: 'FinOps', priority: 'P3', layer: 'Ativo', aiMode: 'Híbrido', en: 30, desc: 'Monitoramento preventivo de atrasos e bloqueio inteligente.' },
  { id: 'M24', name: 'Fechamento Executivo de Ciclo', cat: 'FinOps', priority: 'P4', layer: 'Jan', aiMode: 'End-to-End AI', en: 50, desc: 'Consolidação mensal de DRE gerencial e emissão fiscal.' },
  { id: 'M25', name: 'Construtor de Funis CRO', cat: 'Funis', priority: 'P2', layer: 'Ativo', aiMode: 'End-to-End AI', en: 90, desc: 'Arquitetura visual de etapas de captura, VSL e conversão.' },
  { id: 'M26', name: 'Gerador de Landing Pages CRO', cat: 'Funis', priority: 'P2', layer: 'Ativo', aiMode: 'End-to-End AI', en: 90, desc: 'Criação e publicação rápida de LPs de alta conversão com tracking.' },
  { id: 'M27', name: 'Ativação 1-Clique Funil + Mídia', cat: 'Funis', priority: 'P3', layer: 'Ativo', aiMode: 'Híbrido', en: 75, desc: 'Conecta URL publicada direto nos conjuntos vencedores de tráfego.' },
  { id: 'M28', name: 'Diagnóstico Gargalo de Funil', cat: 'Funis', priority: 'P3', layer: 'Ativo', aiMode: 'Data-Fusion', en: 45, desc: 'Identifica quedas entre clique, carregamento, lead e conversão.' },
  { id: 'M29', name: 'Split Test de Headline & Oferta', cat: 'Funis', priority: 'P3', layer: 'Dez', aiMode: 'Híbrido', en: 70, desc: 'Distribuição automática de tráfego para a variação vencedora.' },
  { id: 'M30', name: 'Biblioteca de LPs por Nicho', cat: 'Funis', priority: 'P4', layer: 'Beta', aiMode: 'End-to-End AI', en: 60, desc: 'Templates validados para clínicas, energia solar, odontologia e varejo.' },
  { id: 'M31', name: 'Orquestrador Origin Core', cat: 'Agêntico', priority: 'P3', layer: 'Ativo', aiMode: 'End-to-End AI', en: 50, desc: 'Cérebro central de roteamento, memória contextual e execução multi-agente.' },
  { id: 'M32', name: 'Copiloto de Sala Contextual', cat: 'Agêntico', priority: 'P3', layer: 'Ativo', aiMode: 'End-to-End AI', en: 40, desc: 'Assistente acoplado ao modo Na Nuvem ou Em Campo do usuário.' },
  { id: 'M33', name: 'Matriz 20 Ações Híbridas', cat: 'Agêntico', priority: 'P1', layer: 'Ativo', aiMode: 'Híbrido', en: 30, desc: 'Dados não-IA + Orquestração Origin com aprovação em 1 clique.' },
  { id: 'M34', name: 'Governança de Camadas & Demo', cat: 'Governança', priority: 'P4', layer: 'Ativo', aiMode: 'Data-Fusion', en: 10, desc: 'Controle de visibilidade Ativo/Beta/Dez/Jan e modo apresentação.' },
  { id: 'M35', name: 'Exportação Spec Kilo Code WSL', cat: 'Engenharia', priority: 'P4', layer: 'Ativo', aiMode: 'Data-Fusion', en: 10, desc: 'Exporta arquitetura JSON consolidada para VS Code no WSL.' },
  { id: 'M36', name: 'Modo Tela Curva / Ultrawide', cat: 'Workspace', priority: 'P4', layer: 'Jan', aiMode: 'Data-Fusion', en: 10, desc: 'Adaptação panorâmica 21:9 para war rooms e múltiplos painéis.' },
  { id: 'M37', name: 'Motor de Cruzamento Contextual', cat: 'IA Cruzada', priority: 'P2', layer: 'Ativo', aiMode: 'Data-Fusion', en: 65, desc: 'Cruza ROAS, tickets Anti-Zap, aprovações e Energy EN para gerar insights acionáveis.' },
  { id: 'M38', name: 'Lab Criativo de Hipóteses', cat: 'IA Cruzada', priority: 'P2', layer: 'Beta', aiMode: 'End-to-End AI', en: 85, desc: 'Gera ganchos, dores e CTAs a partir dos sinais reais dos clientes.' },
  { id: 'M39', name: 'Radar Oportunidade D397', cat: 'IA Cruzada', priority: 'P2', layer: 'Ativo', aiMode: 'Data-Fusion', en: 55, desc: 'Ranqueia clientes Up Clips prontos para migração ao Plano D397.' },
  { id: 'M40', name: 'Simulador Cascata & Margem 10x', cat: 'IA Cruzada', priority: 'P2', layer: 'Ativo', aiMode: 'Data-Fusion', en: 40, desc: 'Simula impacto de escala (+10%/+20%/+35%) no consumo EN/TK e margem 10x.' },
  { id: 'M41', name: 'Cronista Turno & Detetive SLA', cat: 'IA Cruzada', priority: 'P3', layer: 'Dez', aiMode: 'Híbrido', en: 35, desc: 'Detecta gargalos de bastão e compila narrativa inteligente do turno.' },
  { id: 'M42', name: 'Arquiteto Ofertas & Campanhas', cat: 'IA Cruzada', priority: 'P3', layer: 'Dez', aiMode: 'End-to-End AI', en: 90, desc: 'Monta campanhas e ofertas combinadas entre funis e tráfego pago.' },
];

export interface PriorityAccountItem {
  id: string;
  name: string;
  niche: string;
  roas: string;
  cpa: string;
  plan: string;
  status: string;
}

export const PRIORITY_ACCOUNTS: readonly PriorityAccountItem[] = [
  { id: 'ACC-01', name: 'Grupo Solaris Energia', niche: 'Energia Solar', roas: '7.1x', cpa: 'R$ 19,40', plan: 'Upgrade D397 Pronto', status: 'Escalando +20%' },
  { id: 'ACC-02', name: 'Clínica Vitale Jardins', niche: 'Estética & Saúde', roas: '6.8x', cpa: 'R$ 22,10', plan: 'Up Clips + D397', status: 'Em Campo 📍' },
  { id: 'ACC-03', name: 'Rede OdontoPrime', niche: 'Odontologia', roas: '6.2x', cpa: 'R$ 24,80', plan: 'All-in-One Ativo D397', status: 'Campanha Ativa' },
  { id: 'ACC-04', name: 'Instituto BellaForma', niche: 'Dermatologia', roas: '5.9x', cpa: 'R$ 26,00', plan: 'Up Clips Performance', status: 'Aguardando Aprovação' },
  { id: 'ACC-05', name: 'Casa & Forma Decor', niche: 'Arquitetura & Casa', roas: '6.5x', cpa: 'R$ 21,50', plan: 'Upgrade D397 Pronto', status: 'Campanha em Escala' },
  { id: 'ACC-06', name: 'AutoCenter Veloce', niche: 'Automotivo Premium', roas: '5.7x', cpa: 'R$ 27,30', plan: 'Up Clics Performance', status: 'Revisão Criativos' },
];
