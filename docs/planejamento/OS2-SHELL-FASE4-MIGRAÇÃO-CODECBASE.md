# Plano de Desenvolvimento — OS 2.0 Command Shell (Fase 4)

> Documento de planejamento. Nenhum arquivo de produção foi alterado.
> Criado em: 2026-12-03
> Autor: Chefe de Gabinete (Kilo)

---

## Visão geral

O protótipo `nextlevel_commerce_os_2_0_command_shell_v4.html` demonstra a visão do OS 2.0 com 95% funcionalidade validada. A Fase 4 migrará esse protótipo para o codebase real (`src/components/os2/CommandShell.tsx`), integrando com API real (Agent Bus, NLT, Pomodoro), testes unitários/E2E, verificação AA e publicação segura.

**Regra zero:** toda publicação exige autorização explícita do dono. Cada push vai para branch `claude/wonderful-cannon-5o38v5`. Nunca `git push --force`. Nunca criar pull request sem aprovação do dono.

---

## Fase 0–3 (Concluídas)

| Fase | Duração | Entregável |
|------|---------|------------|
| 0 — Validação | 1 dia | Relatório de bugs |
| 1 — Polish & Reatividade | 2-3 dias | Protótipo v2 |
| 2 — Funcionalidade de Produto | 3-5 dias | Protótipo v3 |
| 3 — Diferenciação & Surpresa | 2-3 dias | Protótipo v4 ✅ |

**Protótipos existentes:**
- `nextlevel_commerce_os_2_0_command_shell.html` (60 KB)
- `..._v2.html` (66 KB)
- `..._v3.html` (76 KB)
- `..._v4.html` (85 KB) ← **Atual**

### Resultados da Fase 3
- Konami Code + Chaos Monkey ✅
- Cursor trailing glow ✅
- Parallax canvas ✅
- Demo mode auto-play ✅
- NEW badge (fotoproduto/editor) ✅
- Export PNG ✅
- Ambient sound ✅
- ARIA labels ✅
- focus-visible ✅
- prefers-reduced-motion ✅
- Skip link ✅
- Mobile 360px sem scroll ✅

### Erros corrigidos (Fase 3)
- Duplicate `mouseX` declaration
- Tour overlay bloqueando clicks (pointer-events)
- Main element duplicado

---

## Fase 4 — Produção (migrar para codebase)

### Objetivo
Migrar `nextlevel_commerce_os_2_0_command_shell_v4.html` para componentes React reais em `src/components/os2/CommandShell.tsx`, integrando com API real (Agent Bus, NLT, Pomodoro), testes unitários/E2E, verificação AA e publicação segura.

### Tarefas

| # | Tarefa | Detalhe | Estimativa |
|---|--------|--------|------------|
| 4.1 | Criar componente React `CommandShell` | `src/components/os2/CommandShell.tsx` com estado reativo, handoff log, modal HITL, telemetria, export PNG | 2 dias |
| 4.2 | Migrar Agent Bus para componente | `src/components/os2/AgentBus.tsx` com nodes 6, handoff beam, log | 1 dia |
| 4.3 | Integrar com API real | Callbacks `runAction()`, `requireRole()`, `assertCanAccess()`, domínio `src/lib/domain/*` | 2 dias |
| 4.4 | Testes unitários + E2E | Vitest + Playwright, cobertura ≥80% | 1 dia |
| 4.5 | Verificação AA (axe) | Lighthouse + axe audit, zero violações graves | 0.5 dia |
| 4.6 | Publicação segura | `scripts/publicar-seguro.ps1` → verifica cota, tipos, estilo, testes | 0.5 dia |

### Cronograma

| Fase | Duração | Entregável |
|------|---------|------------|
| Fase 0–3 | 15-19 dias | Protótipos v1→v4 |
| **Fase 4** | **7 dias** | **Componente React no codebase** |

### Dependências
- Branch atualizado: `git pull --rebase origin claude/wonderful-cannon-5o38v5`
- Commits pequenos com mensagem em português
- `npx tsc --noEmit`, `npx eslint src e2e tests`, `npx vitest run`, `npm run build` só no fim da rodada/ mudança grande
- Máx 3 publicações de código por dia (Render)
- Publicação exige autorização separada e explícita do dono

### Riscos
- **Custo:** cada push publica no Render consome ~3-6 min. Limitar a 3/dia.
- **Sem pauta:** Fase 4 requer pauta do dono explícita antes de qualquer push.
- **Segurança:** Nunca `git push --force`. Nunca criar PR sem aprovação do dono.

### Critérios de aceite (Fase 4)
- [ ] `tsc --noEmit` limpo
- [ ] `eslint` sem erros
- [ ] `vitest run` passa
- [ ] `npm run build` succeceita
- [ ] `axe` AA zero violações
- [ ] Publicação segura via `scripts/publicar-seguro.ps1` (após aprovação do dono)

### Registro de decisão (a ser preenchido após aprovação do dono)

> **Pauta da Fase 4:** [Aprovar / Cortar / Trocar] — [Dono]
> **Donor:** [Nome do dono]
> **Cronograma:** [Data/Data]

---

## Próximo passo

**Solicito aprovação do dono:**
1. Aprovar a transição para Fase 4?
2. Qual pauta do dia (se houver)? Se não houver pauta, aguardo a aprovação do dono para iniciar a Fase 4.

**Se aprovar, começo pela Fase 4 hoje:** crio `src/components/os2/CommandShell.tsx`, migro Agent Bus, integra APIs, testa, prepara publicação segura.
