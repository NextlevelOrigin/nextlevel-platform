# NextLevel Commerce OS 2.0 — Plano Mestre (2 Meses / ~60 Dias Úteis)

> **Filosofia:** Um módulo por dia, alta qualidade, estuda a base atual antes de codificar, publica melhoria por melhoria.  
> **Cadência:** Máx 3 publicações de código/dia. QA visual (360px + AA) obrigatório. Testes em arquivos alterados.  
> **Decisão base (03/12/2026):** Apenas **Tradicional** ou **Agentic** (toggle no header), Energy visível, Heatmap sim, Canvas off mobile, ⌘K ativo.

---

## Visão Geral das 8 Fases

| Fase | Tema | Dias Estimados | Entrega Principal |
|------|------|----------------|-------------------|
| **1** | **Design System OS 2.0 Foundation** | 5 | Tokens, motion, Aurora, Canvas, Shimmer, HITL, acentos dinâmicos |
| **2** | **Shell OS 2.0 + Header + Agent Bus** | 7 | `Os2Shell`, `Os2Header` (6 cockpits, 2 modos, badge plano, ⌘K, NLT/Energy, Pomodoro), `Os2AgentBus` (Handoff Beam) |
| **3** | **Panes & Chat** | 8 | `Os2TraditionalPane` (sidebar + slot), `Os2AgenticPane` (chat central + artifacts), `Os2SplitViewDrawer`, `Os2CommandPalette` |
| **4** | **Cockpit Lojista Vivo** | 10 | KPIs, gráfico 14d, anel meta, Fila HITL, Equipe, Heatmap 7d×24h, Live Feed |
| **5** | **Estúdio Foto → Produto (Zod + Vision + HITL)** | 8 | Upload → Visão → JSON Zod → Aprovação HITL → Publicação + notificação |
| **6** | **Matriz Top 20 Executável** | 8 | 20 módulos navegáveis, Manual vs IA vs Artefato, execução com Energy |
| **7** | **Loja 12 Domínios + Editor OS 2.0 + Simulador D345 + Portal Cliente** | 10 | 4 módulos integrados (desktop/mobile 360px, plano, rastreio) |
| **8** | **Polimento, Acessibilidade, Performance, Docs** | 5 | AA completo, bundle size, docs de uso, handoff para produção |

**Total:** ~61 dias úteis (2 meses + 1 semana de folga)

---

## Fase 1 — Design System OS 2.0 Foundation (5 dias)

### Dia 1 — Tokens & Tipografia
- **Estuda:** `src/design-system/tokens.css`, `globals.css`, `themes.ts`, `layout.tsx` (fontes locais)
- **Entrega:**
  - `--ds-font-ui`: `Plus Jakarta Sans` 400-800 (já existe em `layout.tsx` como `--nl-font-display`)
  - `font-variant-numeric: tabular-nums` global (já em `tokens.css` linha 152)
  - Títulos `.nl-display/.nl-headline/.nl-title` → peso 800, tracking `-0.035em`, degradê via `--accent-1/2/3`
  - Variáveis CSS `--accent-1`, `--accent-2`, `--accent-3` no `:root` (default: indigo/purple/sky)
- **Teste:** Snapshot de títulos com degradê em light/dark
- **Publicação:** `feat: OS 2.0 tokens & tipografia ExtraBold com degradê dinâmico`

### Dia 2 — Curva de Mola & Motion Tokens
- **Estuda:** `src/design-system/movimento.css` (curva atual `--nl-sobe`), `tokens.css` (`--ds-ease`)
- **Entrega:**
  - `--ds-ease: cubic-bezier(0.22, 1, 0.36, 1)` (substitui `--ds-ease` e `--nl-sobe`)
  - `--ds-dur-micro: 180ms`, `--ds-dur-enter: 500ms` mantidos
  - Atualiza `@keyframes` em `movimento.css` para usar nova curva
  - Classes utilitárias: `.spring-card`, `.btn-spring`, `.animate-artifact`
- **Teste:** Animações de entrada/saída/card hover com nova curva
- **Publicação:** `feat: OS 2.0 curva de mola cubic-bezier(0.22,1,0.36,1) em todo motion system`

### Dia 3 — Aurora Glow + Canvas 60fps (Desktop)
- **Estuda:** `core.css` (`.ds-app::before` linhas 10-15), protótipo HTML linhas 158-160
- **Entrega:**
  - Duas bolhas radiais fixas no dark mode: `--aurora-1` (indigo 16%), `--aurora-2` (purple 12%)
  - Componente `Os2Background` (client-only):
    - `<canvas id="origin-orb">` — Orbe Líquido Morfogenético (3 camadas orgânicas + núcleo)
    - `<canvas id="neural-constellation">` — Constelação Neural (46 nós, linhas <125px)
    - `requestAnimationFrame` loop 60fps, `prefers-reduced-motion` para, `width < 640` desliga canvas
  - Injeta no `Os2Shell` (root layout)
- **Teste:** 60fps no desktop, 0 canvas no mobile, Aurora estática no mobile dark
- **Publicação:** `feat: OS 2.0 Aurora Glow + Orbe Líquido + Constelação Neural 60fps (desktop only)`

### Dia 4 — Shimmer Gemini + HITL Conic Border
- **Estuda:** `movimento.css` (`.nl-degraus`, `.nl-barra-nav`), protótipo linhas 67-112
- **Entrega:**
  - `.shimmer-bar`: `background-size: 200%`, `animation: gemini-shimmer 1.6s linear infinite`
  - `.hitl-beam-btn`: `@property --beam-angle`, `conic-gradient(from var(--beam-angle), ...)`, `animation: spin-beam 2.6s linear infinite`
  - `@keyframes` em `movimento.css`
  - Botão HITL usado em: aprovação produto, execução Top 20, publicação vitrine
- **Teste:** Shimmer em skeleton/loading, HITL border pulsa no hover
- **Publicação:** `feat: OS 2.0 shimmer Gemini + borda cônica animada HITL`

### Dia 5 — Variáveis de Acento Dinâmicas + Hook
- **Estuda:** `themes.ts` (como cores vêm da marca), protótipo linhas 1731-1742 (`applyPlanSkin`)
- **Entrega:**
  - Hook `useCockpitTheme(cockpit, plan)` → `style.setProperty('--accent-1', c1)` etc.
  - Mapeamento 6 cockpits × 4 planos = 24 combinações (cores no protótipo)
  - Persiste em `localStorage` (`os2-cockpit`, `os2-plan`)
  - Sincroniza entre abas via `storage` event
- **Teste:** Troca cockpit/plano → cores mudam instantaneamente em títulos, botões, Aurora, Orbe
- **Publicação:** `feat: OS 2.0 acentos dinâmicos por Cockpit/Plano (24 combinações)`

---

## Fase 2 — Shell OS 2.0 + Header + Agent Bus (7 dias)

### Dia 6 — `Os2Shell` (Root Client)
- **Estuda:** `src/components/app/app-shell.tsx`, `src/components/app/role-layout.tsx`, `OperationalShell`
- **Entrega:**
  - `Os2Shell` substitui `AppShell` para `STORE_OWNER` (feature flag `NEXT_PUBLIC_OS2=true`)
  - State global: `workspaceMode` (`traditional` | `agentic`), `activeCockpit`, `activePlan`
  - Telemetria viva: `nlt`, `energy`, `visitors`, `latency`, `pomodoro` (polling 2.2s)
  - `localStorage` persist + sync cross-tab
  - Provider `Os2Context` para consumir em filhos
- **Teste:** Toggle modo persiste no reload, telemetria atualiza
- **Publicação:** `feat: OS 2.0 Os2Shell root com estado global + telemetria viva`

### Dia 7 — `Os2Header` (Top Bar)
- **Estuda:** `app-shell.tsx` (header linhas 48-54, 116-190), protótipo linhas 165-354
- **Entrega:**
  - Logo + seletor 6 cockpits (dropdown animado `.animate-artifact`)
  - Badge plano clicável → abre vestimenta 4 planos (grid 4 colunas)
  - Seletor 2 modos (Tradicional / Agentic) — **sem Híbrido**
  - Command Palette trigger (⌘K)
  - Pomodoro (25:00, play/pause, persist)
  - Cápsula NLT | Energy (dropdown com recarga Pix 5 pacotes)
  - Toggle tema claro/escuro
  - Animações `.spring-card`, `.animate-artifact`
- **Teste:** Todos dropdowns abrem/fecham, keyboard nav, mobile responsivo
- **Publicação:** `feat: OS 2.0 Header com 6 cockpits, 2 modos, ⌘K, Pomodoro, NLT/Energy`

### Dia 8 — `Os2AgentBus` (Barramento Vivo)
- **Estuda:** `app-shell.tsx` (linhas 360-386), protótipo linhas 360-386
- **Entrega:**
  - 6 nós: `@Visão → @Catalog → Marina HITL → Lucas → @Checkout → Cliente Final`
  - `.beam-packet` pulse animado (`.beam-packet` keyframes)
  - Status pill: "● Enxame sincronizado · 38ms"
  - Botão "⚡ Simular Ao Vivo" (dispara evento teste)
  - `fireHandoffBeam(targetNode, label)` exposto via context
- **Teste:** Beam pulsa ao simular, nodes ganham ring cyan
- **Publicação:** `feat: OS 2.0 Agent Bus com Handoff Beam animado + 6 nós`

### Dia 9 — Integração Header + Bus no Shell
- **Estuda:** `role-layout.tsx` (como `RoleLayout` monta `AppShell`)
- **Entrega:**
  - `Os2Shell` renderiza `Os2Header` + `Os2AgentBus` + children
  - Substitui `RoleLayout` para `STORE_OWNER` quando `NEXT_PUBLIC_OS2=true`
  - Mantém `RoleLayout` atual para outros roles (Master, Agência, etc.)
- **Teste:** Lojista vê OS 2.0, Master vê atual, flag desliga OS 2.0
- **Publicação:** `feat: OS 2.0 Shell ativo para STORE_OWNER (flag NEXT_PUBLIC_OS2)`

### Dia 10 — Persistência Cross-Tab + Hydration
- **Estuda:** `app-shell.tsx` (linhas 76-80, 44-45 `localStorage` sidebar)
- **Entrega:**
  - `localStorage`: `os2-mode`, `os2-cockpit`, `os2-plan`, `os2-pomodoro`
  - `storage` event listener → sincroniza abas abertas
  - Hydration client-side sem flash (CSS vars aplicadas antes do paint)
  - `prefers-color-scheme` respeitado como fallback
- **Teste:** Abre 2 abas, troca cockpit em uma → outra atualiza
- **Publicação:** `feat: OS 2.0 persistência cross-tab + hydration sem flash`

### Dia 11 — QA Visual Header + Bus (360px + AA)
- **Estuda:** `COMMERCE_VISUAL_QA.md`, `revisor-visual` skill
- **Entrega:**
  - Playwright: 360px, 375px, 390px, 1280px, 1440px
  - `axe-core` zero violações graves
  - Prints: light/dark, traditional/agentic, 6 cockpits, 4 planos
  - Checklist: touch targets 48px, contraste AA, sem scroll horizontal
- **Aprovação:** Dono aprova prints antes/depois
- **Publicação:** `chore: OS 2.0 QA visual Header + Agent Bus aprovado`

### Dia 12 — Buffer / Refinamento
- Ajustes finos baseados no QA
- Documentação de uso do `Os2Context` para próximas fases
- Prepara Fase 3

---

## Fase 3 — Panes & Chat (8 dias)

### Dia 13 — `Os2TraditionalPane` (Sidebar + Slot)
- **Estuda:** `merchant/page.tsx` (sidebar módulos), `role-layout.tsx` (nav items), `side-nav.tsx`
- **Entrega:**
  - Sidebar colapsável (272px/78px) — reusa `OperationalShell` + `SideNav`
  - Módulos: Hoje, Top 20, Foto IA, Editor, Loja 12, Planos, Agência, Cliente
  - Slot principal (`traditional-content-slot`) recebe artefatos
  - Mobile: bottom nav (reusa `.ds-bottom`) + botão "Chamar ORIGIN"
- **Teste:** Navegação entre módulos, sidebar colapsa, mobile bottom nav
- **Publicação:** `feat: OS 2.0 Traditional Pane com sidebar + slot + mobile bottom nav`

### Dia 14 — `Os2AgenticPane` (Chat Central)
- **Estuda:** `movimento.css` (`.ia-dock`, `.ia-painel`), protótipo linhas 458-535
- **Entrega:**
  - Chat central full-width (modo `agentic`)
  - Stream de mensagens + artefatos Generative UI (`.animate-artifact`)
  - Thought chain streaming (shimmer bar + steps)
  - Command Dock flutuante (chips guiados + input magnético + foto upload)
  - Orbe Líquido no header do chat (reusa canvas do Dia 3)
- **Teste:** Chat streaming simulado, artifacts renderizam, dock fixo no bottom
- **Publicação:** `feat: OS 2.0 Agentic Pane chat central + artifacts + command dock`

### Dia 15 — `Os2OriginSidebar` (Chat Lateral - preparado para futuro)
- **Estuda:** Protótipo linhas 458-535 (coluna lateral), `ia-dock` CSS
- **Entrega:**
  - Sidebar direita (440px lg) — **oculta na Fase 1** (flag `NEXT_PUBLIC_OS2_HYBRID=false`)
  - Mesmo componente do chat central, adaptado para largura fixa
  - Sincronização bidirecional com pane tradicional (preparado)
- **Teste:** Flag liga/desliga, sincronia mockada
- **Publicação:** `feat: OS 2.0 Origin Sidebar preparado (oculto na Fase 1)`

### Dia 16 — `Os2SplitViewDrawer` (Drawer Direito)
- **Estuda:** `app-shell.tsx` (Dialog/drawer), protótipo linhas 538-549
- **Entrega:**
  - Drawer direito expansível (46% lg) — Radix Dialog
  - Título dinâmico por artefato
  - Corpo renderiza mesmo HTML do slot/artifact (Split-View)
  - Fecha com ESC, click overlay, botão ✕
  - Animação `.animate-slide-in-right`
- **Teste:** Abre/fecha, mobile full-width, foco preso
- **Publicação:** `feat: OS 2.0 Split-View Drawer direito expansível`

### Dia 17 — `Os2CommandPalette` (⌘K Modal)
- **Estuda:** `app-shell.tsx` (`CommandPalette` linhas 216, 556-584), protótipo linhas 556-584
- **Entrega:**
  - Modal centralizado (`.animate-artifact`)
  - Input + 7 ações: Foto→Produto, Cockpit Vivo, Loja 12, Agência Up Clics, Simulador D345, Portal Cliente, Top 20
  - Atalho ⌘K global (já no `AppShell` linha 77)
  - Fecha ESC, click overlay
  - Navegação teclado (setas, Enter)
- **Teste:** ⌘K abre, teclado navega, ações disparam `triggerAgentPrompt`
- **Publicação:** `feat: OS 2.0 Command Palette ⌘K com 7 ações principais`

### Dia 18 — Sincronização Tradicional ↔ Agentic
- **Estuda:** Protótipo `switchTradView`, `setWorkspaceMode`, `openSplitView`
- **Entrega:**
  - `triggerAgentPrompt(prompt, type)` → abre artifact no chat + sincroniza pane tradicional
  - `switchTradView(view, silent)` → atualiza slot + abre Split-View se drawer aberto
  - `setWorkspaceMode(mode)` → toggle UI + persiste + anima transição `.workspace-pane`
  - Estado compartilhado via `Os2Context`
- **Teste:** Prompt no chat → abre no tradicional; troca modo → mantém contexto
- **Publicação:** `feat: OS 2.0 sincronização bidirecional Traditional ↔ Agentic`

### Dia 19 — QA Visual Panes + Chat (360px + AA)
- **Estuda:** `COMMERCE_VISUAL_QA.md`
- **Entrega:**
  - Prints: Traditional (desktop/mobile), Agentic (desktop/mobile), Split-View aberto/fechado, Command Palette
  - `axe-core` AA, 360px sem scroll horizontal
  - Touch targets, contraste, foco visível
- **Aprovação:** Dono aprova
- **Publicação:** `chore: OS 2.0 QA visual Panes + Chat aprovado`

### Dia 20 — Buffer / Refinamento Fase 3
- Ajustes, docs de arquitetura `Os2Context` API
- Prepara Fase 4

---

## Fase 4 — Cockpit Lojista Vivo (10 dias)

### Dia 21 — `Os2CockpitHeader` (Saudação + KPIs)
- **Estuda:** `merchant/page.tsx` (linhas 45-48 greeting, 117-122 KPIs), `components/app/metric-card.tsx`
- **Entrega:**
  - Saudação executiva: "Bom dia, Ana. Sua equipe está a 3h 25m de foco."
  - 4 KPIs: Vendas hoje (+%), A receber (D+0 Pix), Pedidos hoje, Foco equipe
  - `ds-kpi` com `data-tone` (success/warning/danger)
  - Dados: `getMerchantOverview` + `pulsoDaLoja` (já existem)
- **Teste:** KPIs atualizam com polling, num-tick animation
- **Publicação:** `feat: OS 2.0 Cockpit Header saudação + 4 KPIs vivos`

### Dia 22 — Gráfico 14 Dias + Anel Meta do Mês
- **Estuda:** `components/app/sales-chart.tsx`, `merchant/page.tsx` (linhas 1130-1146 anel), `SalesChart`
- **Entrega:**
  - Gráfico barras 14d (reusa `SalesChart` + adapta estilo OS 2.0)
  - Anel SVG conic-gradient: `%` meta + projeção "meta batida em DD/MM"
  - Cores: `--accent-1/2/3` do cockpit/plano ativo
- **Teste:** Anel anima na entrada, gráfico responsivo 360px
- **Publicação:** `feat: OS 2.0 Gráfico 14d + Anel Meta Mês com acentos dinâmicos`

### Dia 23 — Fila do Dia (HITL Checkboxes)
- **Estuda:** `merchant/page.tsx` (linhas 1150-1160 `filaDoLojista`), `lib/domain/fila-do-dia.ts`
- **Entrega:**
  - Lista checkboxes: "Separar pedidos #1041", "Confirmar Pix #1039", etc.
  - Checked → `line-through` + cor muted
  - Unchecked → ação HITL (botão `.hitl-beam-btn` para aprovar)
  - Integra com `filaDoLojista` + `filaExtraDaLoja` + `produtosQuePrecisamDeVoce`
- **Teste:** Checkbox marca/conclui, action dispara toast + beam
- **Publicação:** `feat: OS 2.0 Fila do Dia HITL com checkboxes + ações`

### Dia 24 — Equipe Agora + Barras de Foco
- **Estuda:** `merchant/page.tsx` (linhas 1163-1184), `pulsoDaLoja`, `components/app/pulso-loja.tsx`
- **Entrega:**
  - 4 pessoas: Ana (gestora), Marina (catálogo), Lucas (vitrine), Carlos (expedição)
  - Barras de foco (3 barras por pessoa, altura proporcional)
  - Status: "em foco há 42 min", "revisando JSON Zod", "livre p/ lote"
  - Pulso vivo: polling 2.2s atualiza tempos
- **Teste:** Barras animam, tempos atualizam, cores por role
- **Publicação:** `feat: OS 2.0 Equipe Agora com barras de foco vivas`

### Dia 25 — Heatmap 7d × 24h (Query Nova)
- **Estuda:** `lib/domain/visitas.ts` (`resumoDeVisitas`), protótipo linhas 1203-1218
- **Entrega:**
  - Nova tabela/materialized view: `atividade_por_hora_semana(store_id, dia_semana, hora, intensidade)`
  - Cron job 15min refresca (pg_cron ou worker)
  - Componente `Os2Heatmap`: grid 7×8 (Seg-Dom × 8h-20h), 5 níveis de cor
  - Cores: `bg-slate-200/60` → `bg-indigo-500/20` → `bg-indigo-500/45` → `bg-indigo-500/75` → `bg-emerald-400`
- **Teste:** Heatmap renderiza, cores corretas, mobile scroll horizontal interno
- **Publicação:** `feat: OS 2.0 Heatmap 7d×24h + materialized view + cron 15min`

### Dia 26 — Feed Atividade ao Vivo
- **Estuda:** `merchant/page.tsx` (linhas 1186-1199 `liveFeed`), `components/shared/activity-feed.tsx`
- **Entrega:**
  - 4 itens visíveis: Pix confirmado, Novo pedido, Estoque baixo, Visita campanha
  - Polling 2.2s adiciona no topo (`.nl-chega` animation)
  - Cores por tipo: emerald (sucesso), indigo (novo), amber (alerta), cyan (info)
  - Timestamp relativo: "agora", "há 8m", "há 21m"
- **Teste:** Novos itens sobem com animação, cores corretas
- **Publicação:** `feat: OS 2.0 Live Feed atividade ao vivo com polling 2.2s`

### Dia 27 — Integração Completa Cockpit no Traditional Slot
- **Estuda:** `Os2TraditionalPane` slot, `switchTradView('cockpit')`
- **Entrega:**
  - `Os2CockpitLojista` compõe: Header + KPIs + Gráfico+Anel + Fila+Equipe+Heatmap+Feed
  - Layout `ds-grid ds-grid--main` (1.4fr + 1fr) + `ds-grid--3` (KPIs) + `ds-grid--3` (Fila/Equipe/Feed)
  - Responsivo: 360px → stack vertical, heatmap scroll horizontal
- **Teste:** Cockpit carrega no slot, todos blocos funcionam, mobile OK
- **Publicação:** `feat: OS 2.0 Cockpit Lojista Vivo integrado no Traditional Pane`

### Dia 28 — Empty States + Loading Skeletons
- **Estuda:** `core.css` (`.ds-skeleton`, `.ds-empty`), `components/app/empty-state.tsx`
- **Entrega:**
  - Skeletons `.ds-skeleton` para KPIs, gráfico, anel, heatmap, feed
  - Empty states: "Nenhuma venda hoje", "Equipe offline", "Sem atividade"
  - Shimmer Gemini (`.shimmer-bar`) nos skeletons
- **Teste:** Loading → skeleton → dados; sem dados → empty state
- **Publicação:** `feat: OS 2.0 Cockpit loading skeletons + empty states`

### Dia 29 — QA Visual Cockpit Completo (360px + AA)
- **Estuda:** `COMMERCE_VISUAL_QA.md`
- **Entrega:**
  - Prints: Cockpit completo light/dark, 360px/375px/1280px/1440px
  - Heatmap scroll 360px, KPIs stack, gráfico responsivo
  - `axe-core` AA, touch targets, contraste
- **Aprovação:** Dono aprova
- **Publicação:** `chore: OS 2.0 QA visual Cockpit Lojista aprovado`

### Dia 30 — Buffer / Refinamento Fase 4
- Ajustes finos, performance heatmap query
- Prepara Fase 5

---

## Fase 5 — Estúdio Foto → Produto (Zod + Vision + HITL) (8 dias)

### Dia 31 — Schema Zod + Tipos
- **Estuda:** `src/lib/nextlevel-origin/schemas.ts` (Department Registry), protótipo linhas 1280-1313
- **Entrega:**
  - `ProductFromPhotoSchema` (Zod): `name`, `seoTitle`, `description`, `category`, `variations[]`, `sku`, `priceCents`, `weightGrams`, `images[]`, `tags[]`
  - Tipos TypeScript exportados
  - Validação server-side em action
- **Teste:** Schema valida payloads válidos/inválidos
- **Publicação:** `feat: OS 2.0 Zod schema Produto a partir de Foto`

### Dia 32 — Upload + Vision Mock (Stub)
- **Estuda:** `Os2OriginSidebar` command dock (foto input), `movimento.css` `.nl-chega`
- **Entrega:**
  - `handleDockPhotoUpload` → `FileReader` → preview imediato (`.nl-chega`)
  - Stub `analyzePhotoWithVision(file)` retorna mock `ProductFromPhotoSchema`
  - Loading: shimmer Gemini no card de preview
  - Erro: toast + empty state
- **Teste:** Upload foto → preview → mock payload renderiza
- **Publicação:** `feat: OS 2.0 Upload foto + Vision stub + preview animado`

### Dia 33 — Artifact HITL (Aprovação)
- **Estuda:** Protótipo linhas 1280-1313 (card HITL), `.hitl-beam-btn`
- **Entrega:**
  - Artifact Generative UI: imagem + ficha extraída + botão HITL `.hitl-beam-btn`
  - Botão: "✓ Aprovar (HITL) e Publicar na Loja WBuy"
  - Click → `publishGeneratedProduct()` → beam → toast success
  - Estado: `pending` → `approved` → `published`
- **Teste:** HITL aprova → beam dispara → toast → artifact atualiza
- **Publicação:** `feat: OS 2.0 Artifact HITL aprovação produto com borda cônica`

### Dia 34 — Integração Real Vision (Placeholder API)
- **Estuda:** `/api/origin/plan` (já existe), `engine.ts` (normalização)
- **Entrega:**
  - Substitui stub por chamada real: `POST /api/vision/analyze` (nova rota)
  - Rota aceita `multipart/form-data` (imagem) → retorna `ProductFromPhotoSchema`
  - Fallback determinístico se IA falhar (segmento loja = moda → campos padrão)
  - Energy -5 debitado no header
- **Teste:** Foto real → IA retorna payload → HITL aprova → publica
- **Publicação:** `feat: OS 2.0 Vision API real + fallback determinístico + Energy`

### Dia 35 — Publicação no Catálogo + Notificação
- **Estuda:** `lib/domain/produtos-agora.ts`, `app/actions/catalogo.ts`
- **Entrega:**
  - `publishGeneratedProduct` → cria produto no catálogo (Drizzle `products` + `product_variants`)
  - SKU único (`NLC-AI-XXX`), status `ACTIVE`, publicado na loja
  - Notificação: `recentNotices` + `liveFeed` unshift (activity feed)
  - Webhook opcional: `order.created` payload para ERP
- **Teste:** Produto aparece no catálogo, loja pública, feed atualiza
- **Publicação:** `feat: OS 2.0 Publicação catálogo + notificação feed + webhook`

### Dia 36 — Fluxo Completo End-to-End + Testes
- **Estuda:** `tests/` (vitest), `e2e/` (Playwright)
- **Entrega:**
  - Teste unitário: schema Zod, vision stub, action publicação
  - Teste e2e: upload → vision → HITL → catálogo → feed
  - Cobertura: 100% novos arquivos
- **Teste:** `npm run test:rapido` + `npx vitest run` + `npx playwright test`
- **Publicação:** `test: OS 2.0 Foto→Produto cobertura completa + e2e`

### Dia 37 — QA Visual Foto→Produto (360px + AA)
- **Estuda:** `COMMERCE_VISUAL_QA.md`
- **Entrega:**
  - Prints: upload, preview, vision loading, HITL card, sucesso
  - Mobile 360px: input file, preview full-width, botão HITL touch 48px
  - `axe-core` AA
- **Aprovação:** Dono aprova
- **Publicação:** `chore: OS 2.0 QA visual Foto→Produto aprovado`

### Dia 38 — Buffer / Refinamento Fase 5
- Ajustes, docs de uso do fluxo
- Prepara Fase 6

---

## Fase 6 — Matriz Top 20 Executável (8 dias)

### Dia 39 — Estrutura Base + Navegação 01-20
- **Estuda:** Protótipo linhas 635-656 (`TOP_20_MATRIX`), 1345-1454 (artifact `top20`)
- **Entrega:**
  - `TOP_20_MATRIX` como constante TypeScript (20 itens)
  - Componente `Os2Top20Matrix`: seletor numerado `#01` a `#20` (chips)
  - Navegação: botões Anterior/Próximo + click no chip
  - Estado: `activeTop20Id`, `executedTop20[id]`
- **Teste:** Navega entre módulos, estado persiste
- **Publicação:** `feat: OS 2.0 Top 20 Matrix navegação 01-20 + estado`

### Dia 40 — Bancada Interativa (Manual vs IA vs Artefato)
- **Estuda:** Protótipo linhas 1382-1422 (3 colunas), `ds-grid--3`
- **Entrega:**
  - 3 cards lado a lado: **Manual** (rose), **ORIGIN IA** (indigo), **Artefato** (emerald)
  - Métrica do módulo (label + valor) no topo direito
  - Texto completo de cada coluna (wrap, legível 360px)
- **Teste:** 3 colunas desktop, stack mobile 360px, cores corretas
- **Publicação:** `feat: OS 2.0 Bancada Top 20 Manual vs IA vs Artefato`

### Dia 41 — Execução com Energy + HITL
- **Estuda:** Protótipo linhas 1409-1421 (botões), `executeTop20Module`, `fireHandoffBeam`
- **Entrega:**
  - Botão "💬 Rodar no Chat ORIGIN" → dispara `triggerAgentPrompt`
  - Botão HITL "⚡ Executar Módulo #XX Agora" → debita Energy → `executedTop20[id]=true` → beam → toast → `liveFeed` unshift
  - Reexecutar: botão muda para "✓ Reexecutar"
  - Energy insuficiente → disabled + tooltip "Recarregue Energy (⌘K → NLT/Energy)"
- **Teste:** Executa → Energy desce → feed atualiza → beam pulsa
- **Publicação:** `feat: OS 2.0 Execução Top 20 com Energy + HITL + beam + feed`

### Dia 42 — Tabela Completa (Details)
- **Estuda:** Protótipo linhas 1424-1451 (`details` + `table`)
- **Entrega:**
  - `<details>` expansível: "Ver tabela completa das 20 ações"
  - Tabela responsiva: # | Módulo | Ação Manual | Ação ORIGIN IA | Resposta/Artefato
  - Click na linha → navega para módulo (`selectTop20Module`)
  - Linha ativa destacada (`bg-indigo-500/10`)
- **Teste:** Tabela abre/fecha, click navega, mobile scroll horizontal
- **Publicação:** `feat: OS 2.0 Tabela completa Top 20 clicável`

### Dia 43 — Integração no Traditional + Agentic
- **Estuda:** `Os2TraditionalPane` slot, `Os2AgenticPane` artifact
- **Entrega:**
  - `switchTradView('top20')` → renderiza `Os2Top20Matrix` no slot tradicional
  - `triggerAgentPrompt('Top 20')` → abre artifact no chat agentic
  - Split-View: abre drawer com mesma view
  - Estado sincronizado: módulo ativo + executados
- **Teste:** Tradicional ↔ Agentic ↔ Split-View sincronizados
- **Publicação:** `feat: OS 2.0 Top 20 integrado nos 3 panes sincronizados`

### Dia 44 — Persistência + Filtros
- **Estuda:** `localStorage` pattern Fase 2
- **Entrega:**
  - `localStorage`: `os2-top20-executed` (array IDs), `os2-top20-filter` (all/catalog/price/etc)
  - Filtro por módulo (dropdown no topo da bancada)
  - Contador: "12/20 executados · 48 Energy gasto"
- **Teste:** Recarrega → executados mantidos, filtro funciona
- **Publicação:** `feat: OS 2.0 Top 20 persistência + filtros + contador`

### Dia 45 — QA Visual Top 20 (360px + AA)
- **Estuda:** `COMMERCE_VISUAL_QA.md`
- **Entrega:**
  - Prints: seletor chips, bancada 3 colunas, execução, tabela, mobile 360px
  - `axe-core` AA, touch targets, contraste
- **Aprovação:** Dono aprova
- **Publicação:** `chore: OS 2.0 QA visual Top 20 Matrix aprovado`

### Dia 46 — Buffer / Refinamento Fase 6
- Ajustes, docs
- Prepara Fase 7

---

## Fase 7 — Loja 12 Domínios + Editor OS 2.0 + Simulador D345 + Portal Cliente (10 dias)

### Dia 47 — Loja Virtual Avançada (12 Domínios)
- **Estuda:** Protótipo linhas 1317-1342, `merchant/storefront/`, `components/storefront/`
- **Entrega:**
  - Grid 12 cards: Vitrine, Catálogo, Pedidos, PDV, Checkout, Frete, Clientes, Atendimento, Marketing, Analytics, Integrações, Confiança
  - Cada card: ícone, título, status (ativo/em breve/beta)
  - Click → navega para domínio (rota existente ou placeholder)
- **Teste:** Grid 4/3/2/1 colunas responsivo, navegação funciona
- **Publicação:** `feat: OS 2.0 Loja 12 Domínios grid navegável`

### Dia 48 — Editor OS 2.0 (Desktop / Mobile 360px)
- **Estuda:** Protótipo linhas 1223-1277, `theme-editor/`, `components/brand/`
- **Entrega:**
  - Split-view: Inspetor JSON (esquerda) + Preview vivo (direita)
  - Toggle Desktop / Mobile 360px (`.animate-artifact` transição)
  - Input título banner → atualiza preview em tempo real (`updateEditorHero`)
  - Blocos: Carrossel Principal, Vitrine Lançamentos (toggle ativo)
  - Botão "Publicar Alterações na Loja" → toast + revalidação
- **Teste:** 360px sem scroll horizontal, preview sincroniza, publica
- **Publicação:** `feat: OS 2.0 Editor OS 2.0 Desktop/Mobile 360px side-by-side`

### Dia 49 — Simulador Oficial Planos D345
- **Estuda:** Protótipo linhas 1540-1602, `PLANOS.md`, `lib/marcas/nextlevel-ecommerce.ts`
- **Entrega:**
  - 4 tiers: **Essencial** R$ 97, **Premium** R$ 297, **Ultra** R$ 897, Enterprise (R$ 2500+)
  - Seletor pills (ativo = indigo-600)
  - 10 módulos: cada um mostra "✓ Incluído" ou "Disponível no X" + botão Upgrade
  - Contador: "Plano X · Y incluídos · Z para upgrade"
  - Tags: Incluído / Novo / Beta / Em breve (data)
- **Teste:** Troca tier → módulos atualizam, upgrade navega para finance
- **Publicação:** `feat: OS 2.0 Simulador Planos D345 oficial 4 tiers 10 módulos`

### Dia 50 — Portal do Cliente Final (Rastreio + Assinatura + NLT)
- **Estuda:** Protótipo linhas 1605-1632, `portal/`, `cliente/`
- **Entrega:**
  - 4 etapas: Pix Aprovado → Separado → Em Rota → Entregue + Cashback NLT
  - Stepper visual: ativo = emerald, futuro = slate
  - Botão "Avançar Etapa de Entrega" (demo) → cicla etapas
  - Assinatura Clube VIP: saldo NLT visível
  - Mobile 360px: stepper horizontal scroll
- **Teste:** Avança etapas, NLT mostra, mobile OK
- **Publicação:** `feat: OS 2.0 Portal Cliente Final rastreio vivo + NLT + assinatura`

### Dia 51 — Integração dos 4 Módulos nos Panes
- **Estuda:** `switchTradView`, `triggerAgentPrompt`, `openSplitView`
- **Entrega:**
  - `traditional` views: `store`, `editor`, `plans`, `customer`
  - `agentic` artifacts: mesmo HTML nos 4
  - Command Palette: 4 ações disparam cada um
  - Split-View: abre cada um lado a lado
- **Teste:** Todos 4 acessíveis nos 3 panes + ⌘K + Split-View
- **Publicação:** `feat: OS 2.0 4 módulos integrados nos panes + ⌘K + Split-View`

### Dia 52 — QA Visual 4 Módulos (360px + AA)
- **Estuda:** `COMMERCE_VISUAL_QA.md`
- **Entrega:**
  - Prints: Loja 12 grid, Editor 360px/desktop, Simulador tiers, Portal stepper
  - Mobile 360px cada um
  - `axe-core` AA
- **Aprovação:** Dono aprova
- **Publicação:** `chore: OS 2.0 QA visual 4 módulos Fase 7 aprovado`

### Dia 53 — Buffer / Refinamento Fase 7
- Ajustes finos
- Prepara Fase 8

---

## Fase 8 — Polimento, A11y, Performance, Docs (5 dias)

### Dia 54 — Acessibilidade AA Completa
- **Estuda:** `COMMERCE_VISUAL_QA.md`, `qa-visual` skill, `axe-core`
- **Entrega:**
  - `npx playwright test --grep a11y` em todas as rotas OS 2.0
  - Corrige: contraste, foco visível, ARIA labels, landmarks, heading order
  - `prefers-reduced-motion` testado em todos os motion
  - Touch targets 48px em mobile
- **Teste:** `axe-core` zero violações graves em 100% páginas OS 2.0
- **Publicação:** `fix: OS 2.0 A11y AA completo zero violações graves`

### Dia 55 — Performance + Bundle Size
- **Estuda:** `next.config.ts`, `package.json`, `performance-auditor` skill
- **Entrega:**
  - Code splitting: `Os2Shell` lazy, panes lazy, artifacts lazy
  - Canvas só carrega no desktop (`width >= 640`)
  - Aurora CSS-only no mobile
  - Bundle analyzer: OS 2.0 < 50KB gzipped extra
  - `npm run build` → `next build` passa
- **Teste:** Lighthouse 90+ Performance, 100 A11y, 90+ Best Practices
- **Publicação:** `perf: OS 2.0 code splitting + canvas lazy + bundle <50KB`

### Dia 56 — Documentação de Uso + Handoff
- **Estuda:** `docs/nextlevel-commerce/`, `SKILLS-KIT-README.md`
- **Entrega:**
  - `docs/nextlevel-commerce/OS2-DEVELOPER-GUIDE.md`: arquitetura, hooks, componentes, como estender
  - `docs/nextlevel-commerce/OS2-USER-GUIDE.md`: 3 modos, 6 cockpits, 4 planos, Energy, Top 20, Foto→Produto
  - Storybook stories para componentes OS 2.0 principais
  - Checklist de handoff para produção
- **Publicação:** `docs: OS 2.0 Developer + User Guide + Storybook`

### Dia 57 — Testes Finais + Smoke
- **Estuda:** `vitest.config.mts`, `e2e/`
- **Entrega:**
  - `npx vitest run` — 100% pass
  - `npx playwright test` — 100% pass (inclui visual regression)
  - Smoke test manual: lojista loga → vê OS 2.0 → troca cockpit → executa Top 20 → cria produto foto → publica
  - Flag `NEXT_PUBLIC_OS2=false` → volta layout atual sem erro
- **Publicação:** `test: OS 2.0 suite completa verde + smoke manual ok`

### Dia 58 — Aprovação Final do Dono + Go/No-Go
- **Entrega:**
  - Apresentação final (prints + métricas)
  - Dono aprova "Go para produção" ou "Ajustes"
  - Se Go: merge para `claude/wonderful-cannon-5o38v5` + deploy Render
- **Publicação:** `release: OS 2.0 v1.0 aprovado para produção` (ou ajustes)

---

## Dependências Críticas entre Fases

```mermaid
graph TD
    F1[Fase 1: Design System] --> F2[Fase 2: Shell + Header + Bus]
    F2 --> F3[Fase 3: Panes + Chat]
    F3 --> F4[Fase 4: Cockpit Lojista]
    F1 --> F5[Fase 5: Foto→Produto]
    F3 --> F5
    F3 --> F6[Fase 6: Top 20]
    F3 --> F7[Fase 7: 4 Módulos]
    F4 --> F8[Fase 8: Polimento]
    F5 --> F8
    F6 --> F8
    F7 --> F8
```

**Regra:** Não inicia fase seguinte sem QA visual aprovado da fase anterior.

---

## Riscos e Mitigações

| Risco | Probabilidade | Impacto | Mitigação |
|-------|---------------|---------|-----------|
| Canvas 60fps afeta performance mobile | Média | Alto | Desliga em `<640px` + `prefers-reduced-motion` (Dia 3) |
| Heatmap query lenta em lojas grandes | Média | Médio | Materialized view + índice + cron 15min (Dia 25) |
| Vision API falha / latência | Alta | Alto | Fallback determinístico por segmento (Dia 34) |
| Energy system confuso para lojista | Baixa | Médio | Tooltip + recarga Pix visível no header (Dia 7) |
| 3 modos (traditional/agentic) complexos | Média | Alto | Flag `NEXT_PUBLIC_OS2_HYBRID=false` oculta hybrid (Dia 15) |
| Bundle size explode com novos componentes | Média | Médio | Code splitting + lazy + bundle analyzer (Dia 55) |
| Dono muda escopo no meio | Média | Alto | Checkpoint semanal + pauta diária registrada |

---

## Critérios de Qualidade (Definition of Done por Dia)

1. **TypeScript strict**: `npx tsc --noEmit` passa
2. **ESLint**: `npx eslint src e2e tests` passa
3. **Testes**: `npm run test:rapido` nos arquivos alterados + `npx vitest run` se lógica
4. **QA Visual**: Playwright 360px/375px/1280px/1440px + `axe-core` AA + prints antes/depois
5. **Aprovação do Dono**: Prints revisados e aprovados antes de `publicar-seguro`
6. **Documentação**: README/TSDoc em novos hooks/componentes/utils
7. **Commits**: Mensagens em português, escopo claro (`feat: OS 2.0 ...`)

---

## Métricas de Sucesso (Painel 3+1 Final)

| Métrica | Baseline (atual) | Target Pós-OS 2.0 |
|---------|------------------|-------------------|
| Tempo para criar produto (foto→publicado) | ~15 min manual | <2 min (IA + HITL) |
| Ações manuais automatizadas (Top 20) | 0/20 | 20/20 executáveis |
| Visibilidade de custo IA (Energy) | Oculto | Header tempo real |
| Troca de contexto (cockpit/plano) | Recarrega página | Instantâneo (CSS vars) |
| Mobile 360px usabilidade | Parcial | 100% sem scroll horizontal |
| Acessibilidade | Parcial | AA zero violações graves |

---

## Próximos Passos Imediatos (Esta Semana)

| Dia | Ação | Responsável |
|-----|------|-------------|
| 03/12 | ✅ Pauta registrada, Plano Mestre criado | Chefe de Gabinete |
| 04/12 | Iniciar Fase 1 Dia 1 — Tokens & Tipografia | Engenheiro |
| 05/12 | Fase 1 Dia 2 — Curva de Mola | Engenheiro |
| 06/12 | Fase 1 Dia 3 — Aurora + Canvas | Engenheiro |
| 07/12 | Fase 1 Dia 4 — Shimmer + HITL Border | Engenheiro |
| 08/12 | Fase 1 Dia 5 — Acentos Dinâmicos + Hook | Engenheiro |
| 09/12 | QA Visual Fase 1 + Buffer | Chefe de Gabinete + Dono |

---

**Documento vivo:** Atualizado a cada checkpoint diário em `docs/relatorios/PAUTA-DO-DIA-<data>.md`  
**Decisões:** Registradas em `docs/design/DECISIONS.md` (número sequencial)  
**Inventário:** Citado em `docs/conhecimento/BC0-INVENTARIO.md` + `node scripts/gerar-novidades.mjs`