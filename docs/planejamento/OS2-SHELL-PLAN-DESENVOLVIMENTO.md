# Plano de Desenvolvimento — OS 2.0 Command Shell

> Documento de planejamento. Nenhum arquivo de produção foi alterado.
> Criado em: 2026-12-03
> Autor: Chefe de Gabinete (Kilo)

---

## Visão geral

O protótipo `nextlevel_commerce_os_2_0_command_shell.html` demonstra a visão do OS 2.0. O objetivo agora é evoluí-lo de **demonstração estática** para **experiência de produto vivo**, em 4 fases incrementais, sem tocar em código de produção.

**Regra zero:** toda publicação exige autorização explícita do dono. Cada fase termina com print real e commit separado.

---

## Fase 0 — Validação & Baseline (1 dia)

### Objetivo
Confirmar que o protótipo atual atende aos requisitos mínimos e estabelecer baseline de testes.

### Tarefas

| # | Tarefa | Detalhe | Critério de Aceite |
|---|--------|---------|-------------------|
| 0.1 | Abrir protótipo no navegador | Carregar em Chrome/Firefox/Safari | Sem erros no console |
| 0.2 | Testar todos os 6 cockpits | Clicar em cada um e verificar troca de módulo | Módulo correspondente aparece |
| 0.3 | Testar toggle Tradicional/Agentic | Alternar e verificar layout | Layout muda sem quebrar |
| 0.4 | Testar Command Palette | ⌘K, navegação, execução de 7 ações | Modal abre/fecha, ações funcionam |
| 0.5 | Testar canvas em mobile | Redimensionar para 360px | Canvas desliga, sem rolagem horizontal |
| 0.6 | Testar HITL modal | Clicar em Marina HITL | Modal abre com conic border animado |
| 0.7 | Verificar acessibilidade AA | axe DevTools ou Lighthouse | Zero violações graves |
| 0.8 | Documentar bugs encontrados | Lista de issues em `docs/relatorios/` | Arquivo criado |

### Entregável
- Relatório de validação em `docs/relatorios/OS2-SHELL-VALIDACAO.md`
- Lista de bugs priorizados

### Estimativa: 1 dia

---

## Fase 1 — Polish & Reatividade (2-3 dias)

### Objetivo
Transformar o protótipo em algo que **pareça vivo**: números mudando, chat em streaming, animações suaves.

### Tarefas

#### 1.1 — Busca ao vivo no Command Palette
- **Arquivo:** `nextlevel_commerce_os_2_0_command_shell.html`
- **O que fazer:** Filtrar as 7 ações ao digitar; highlight de match; navegação ↑↓ + Enter.
- **Critério:** Digitar "top" mostra apenas Top 20; Enter executa; ESC fecha.
- **Estimativa:** 2h

#### 1.2 — Streaming no chat Agentic
- **Arquivo:** `nextlevel_commerce_os_2_0_command_shell.html`
- **O que fazer:** Resposta da IA aparece caractere por caractere com cursor piscante (efeito máquina de escrever).
- **Critério:** Texto aparece gradualmente em ~1.5s; cursor some ao final.
- **Estimativa:** 2h

#### 1.3 — Atalhos de teclado (Gmail-style)
- **Arquivo:** `nextlevel_commerce_os_2_0_command_shell.html`
- **O que fazer:** `G` + `D` = Dashboard, `G` + `T` = Top 20, `G` + `F` = Foto→Produto, `G` + `E` = Editor, `G` + `S` = Simulador, `G` + `P` = Portal, `G` + `A` = Agência.
- **Critério:** Sequência de teclas funciona; tooltip mostra atalho ao hover.
- **Estimativa:** 3h

#### 1.4 — Animação de entrada nos módulos
- **Arquivo:** `nextlevel_commerce_os_2_0_command_shell.html`
- **O que fazer:** Fade-in + slide-up com stagger nos cards ao trocar de módulo.
- **Critério:** Transição suave em 300ms; sem jitter.
- **Estimativa:** 2h

#### 1.5 — Telemetria ao vivo
- **Arquivo:** `nextlevel_commerce_os_2_0_command_shell.html`
- **O que fazer:** Números atualizam a cada 5s com micro-animação de flash quando muda.
- **Critério:** Visitantes, faturamento, NLT, latência atualizam; flash visual ao mudar.
- **Estimativa:** 3h

#### 1.6 — Canvas reativo ao Agent Bus
- **Arquivo:** `nextlevel_commerce_os_2_0_command_shell.html`
- **O que fazer:** Partículas "pulsam" quando um agente processa; cor muda por agente ativo.
- **Critério:** Clicar em Marina HITL → partículas roxas se agrupam; ao fechar → voltam ao normal.
- **Estimativa:** 4h

#### 1.7 — Pomodoro com notificação
- **Arquivo:** `nextlevel_commerce_os_2_0_command_shell.html`
- **O que fazer:** Som de campainha ao fim; animação de confete; próximo ciclo (5 min pausa) automático.
- **Critério:** Ao chegar a 0:00, toca som + confete + inicia pausa.
- **Estimativa:** 2h

### Entregável
- Protótipo v2 em `nextlevel_commerce_os_2_0_command_shell_v2.html`
- Print antes/depois de cada mudança
- Relatório de mudanças em `docs/relatorios/OS2-SHELL-V2-CHANGELOG.md`

### Estimativa total: 2-3 dias

---

## Fase 2 — Funcionalidade de Produto (3-5 dias)

### Objetivo
Adicionar funcionalidades que transformam o protótipo em ferramenta de trabalho real.

### Tarefas

#### 2.1 — Estado reativo (mini-framework)
- **O que fazer:** Criar objeto `state` central + função `renderModule(mod, state)` que re-renderiza o slot.
- **Critério:** Ações do chat atualizam a tela; dados persistem entre trocas de módulo.
- **Estimativa:** 4h

#### 2.2 — Handoff Log no Agent Bus
- **O que fazer:** Painel colapsável mostrando cada transferência entre agentes com timestamp e payload.
- **Critério:** Cada ação gera log; clicável para expandir detalhes.
- **Estimativa:** 3h

#### 2.3 — Notificações HITL
- **O que fazer:** Badge pulsante no header + toast quando ação fica >30s pendente.
- **Critério:** Toast aparece automaticamente; badge mostra contador.
- **Estimativa:** 2h

#### 2.4 — Tour de onboarding
- **O que fazer:** Tour guiado (steps) na primeira visita; salva em `localStorage`.
- **Critério:** Tour aparece só na primeira vez; pode ser reativado via ⌘K.
- **Estimativa:** 4h

#### 2.5 — Exportação de dados
- **O que fazer:** Botão "Exportar" em cada módulo (CSV/PDF simulado com download).
- **Critério:** Clicar gera arquivo e baixa.
- **Estimativa:** 3h

#### 2.6 — Modo offline / degradado
- **O que fazer:** Banner amarelo + cache local de última visualização se API falhar.
- **Critério:** Simular falha → banner aparece; dados antigos permanecem.
- **Estimativa:** 3h

#### 2.7 — Histórico de versões (undo)
- **O que fazer:** Botão "Desfazer última ação" com toast de confirmação.
- **Critério:** Última ação pode ser desfeita; toast confirma.
- **Estimativa:** 3h

### Entregável
- Protótipo v3 em `nextlevel_commerce_os_2_0_command_shell_v3.html`
- Testes Playwright smoke (5 cenários)
- Relatório de funcionalidades

### Estimativa total: 3-5 dias

---

## Fase 3 — Diferenciação & Surpresa (2-3 dias)

### Objetivo
Adicionar elementos que tornam o OS 2.0 **memorável** e único no mercado.

### Tarefas

#### 3.1 — Easter egg: Konami Code
- **O que fazer:** ↑↑↓↓←→←→BA ativa modo "Chaos Monkey" (partículas aceleradas + tema neon).
- **Critério:** Código ativa; ESC desativa.
- **Estimativa:** 2h

#### 3.2 — Cursor customizado com trailing glow
- **O que fazer:** Cursor com glow que muda de cor conforme agente ativo.
- **Critério:** Desktop only; desligado em mobile.
- **Estimativa:** 3h

#### 3.3 — Parallax no canvas
- **O que fazer:** Partículas se movem levemente com movimento do mouse.
- **Critério:** Movimento suave; sem lag em 60fps.
- **Estimativa:** 2h

#### 3.4 — Modo demo (auto-play)
- **O que fazer:** Auto-play que troca de módulo a cada 8s com narração visual.
- **Critério:** Toggle on/off; pausa ao interagir.
- **Estimativa:** 3h

#### 3.5 — Badge "NOVO" em módulos atualizados
- **O que fazer:** Módulos recém-atualizados ganham badge pulsante por 24h.
- **Critério:** Badge aparece; desaparece após 24h (simulado).
- **Estimativa:** 1h

#### 3.6 — Exportar como imagem
- **O que fazer:** Botão "Capturar tela" que gera PNG do dashboard.
- **Critério:** Clicar → download PNG.
- **Estimativa:** 2h

#### 3.7 — Som ambiente (toggle)
- **O que fazer:** Loop de white noise suave quando Pomodoro roda.
- **Critério:** Toggle on/off; volume controlável.
- **Estimativa:** 2h

### Entregável
- Protótipo v4 (final) em `nextlevel_commerce_os_2_0_command_shell_v4.html`
- Vídeo demo (screen recording) de 2 min
- Relatório de diferenciação

### Estimativa total: 2-3 dias

---

## Fase 4 — Produção (futuro, só com autorização)

### Objetivo
Migrar o protótipo para o codebase real (`src/`, `app/`, `components/`).

### Pré-requisitos
- Autorização explícita do dono
- Pauta do dia aprovada
- Branch `claude/wonderful-cannon-5o38v5` atualizada

### Tarefas (resumo)

| # | Tarefa | Área | Estimativa |
|---|--------|------|------------|
| 4.1 | Criar componente React `CommandShell` | `src/components/os2/` | 2 dias |
| 4.2 | Migrar Agent Bus para componente | `src/components/os2/AgentBus.tsx` | 1 dia |
| 4.3 | Integrar com API real (Agent Bus, NLT, Pomodoro) | `src/app/api/` | 2 dias |
| 4.4 | Testes unitários + E2E | `tests/` e `e2e/` | 1 dia |
| 4.5 | Verificação de acessibilidade AA | axe + Lighthouse | 0.5 dia |
| 4.6 | Publicação segura | `scripts/publicar-seguro.ps1` | 0.5 dia |

### Estimativa total: 7 dias

---

## Resumo de cronograma

| Fase | Duração | Entregável |
|------|---------|------------|
| Fase 0 — Validação | 1 dia | Relatório de bugs |
| Fase 1 — Polish | 2-3 dias | Protótipo v2 |
| Fase 2 — Funcionalidade | 3-5 dias | Protótipo v3 + testes |
| Fase 3 — Diferenciação | 2-3 dias | Protótipo v4 (final) |
| Fase 4 — Produção | 7 dias | Componente React no codebase |
| **Total** | **15-19 dias** | **OS 2.0 em produção** |

---

## Riscos e mitigações

| Risco | Probabilidade | Impacto | Mitigação |
|-------|---------------|---------|-----------|
| Protótipo diverge do produto real | Alta | Médio | Revisar com dono a cada fase; manter prints de comparação |
| Canvas 60fps causa lag em mobile | Média | Alto | Desligar em mobile; usar `requestIdleCallback` |
| Escopo cresce além do planejado | Alta | Alto | Regra zero: só o que está na pauta do dia |
| Testes não cobrem edge cases | Média | Médio | Adicionar E2E smoke tests na Fase 2 |
| Publicação sem autorização | Baixa | Crítico | `scripts/publicar-seguro.ps1` bloqueia; dono aprova cada push |

---

## Decisões necessárias do dono

1. **Aprovar Fase 0 (validação)?** — Sim/Não
2. **Aprovar Fase 1 (polish)?** — Sim/Não
3. **Priorizar quais itens da Fase 1?** — (sugestão: 1.1, 1.2, 1.4, 1.5)
4. **Aprovar Fase 4 (produção) agora ou depois?** — Recomendo depois da Fase 3
5. **Limite de publicações:** manter 3/dia ou aumentar para 5?

---

## Próximo passo imediato

Se o dono aprovar, começo pela **Fase 0 (validação)** hoje mesmo: abro o protótipo, testo todos os 6 cockpits, ⌘K, canvas mobile e acessibilidade. Entrego relatório de bugs em 1 dia.

**Sem aprovação da pauta, não avanço.**
