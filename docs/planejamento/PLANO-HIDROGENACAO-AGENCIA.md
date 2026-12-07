# Plano Hidrogenação — Painel da Agência do Zero

**Objetivo:** Reconstruir o painel da agência (`painel.nextlevelcommerce.com.br`) do zero, usando o modelo Hydrogen (HTML estático gerado pelo Gemini) como referência visual, transformando-o em Next.js 16 + React 19 + TypeScript estrito + Tailwind CSS.

**Método:** Tela por tela, sem pressa. Primeiro o design system, depois cada tela. Nada começa sem a pauta do dia aprovada pelo dono.

---

## 1. Filosofia do plano

| Princípio | Significado na prática |
|-----------|------------------------|
| Um só painel | Não haverá HTML estático solto + Next.js separado. Tudo será Next.js, um único ponto de entrada, um único login, um único banco (Neon). |
| Design system primeiro | Antes de qualquer tela, extraímos cores, gradientes, bordas, fontes e componentes base para um arquivo compartilhado. |
| Tela por tela | Cada tela do Hydrogen vira um componente React. Nenhuma tela avança sem a anterior estar aprovada e publicada (quando for o caso). |
| Login real | Nada de login simulado. Toda autenticação passa pelo Neon via `POST /api/auth/login` com sessão no servidor. |
| Regras do dono | Publicar exige autorização separada e explícita. Máximo 3 publicações de código por dia. |

---

## 2. Papéis

| Papel | Quem faz | O que não faz |
|-------|----------|---------------|
| **Gemini (canvas)** | Gera o pacote frontend completo em .zip: `design-system/tokens.ts`, componentes `.tsx`, páginas Next.js, tipos, utilitários. Organizado em árvore de pastas. | Não acessa arquivos locais do WSL, não faz `git push`, não conecta ao Neon, não roda `tsc`/`eslint`/`build`. |
| **Kilo (chefe de gabinete)** | Extrai o zip no WSL, amarra imports internos existentes (`@/db`, sessão, `requireRole`, `runAction`), roda verificações (tsc, eslint, testes), commita e propõe publicação. | Não desenha visual, não decide regra de negócio, não publica sem autorização do dono. |
| **Dono (Mauricio)** | Aprova a pauta, aprova o visual de cada tela, autoriza publicação, decide mudanças de regra de negócio. | Não escreve código, não roda comando de deploy. |

---

## 3. Fases do plano

### Fase 0 — Design System (semana 1)

**O que vem do Gemini (zip):**
- `src/design-system/tokens.ts` — cores, gradientes, bordas, raios, sombras, espaçamentos, fontes
- `src/design-system/index.ts` — reexportação dos tokens
- Exemplo de uso em classes Tailwind alinhadas aos tokens

**O que o Kilo faz:**
1. Extrai o zip na pasta correta do WSL
2. Verifica se `tokens.ts` compila com TypeScript estrito
3. Cria um componente de exemplo (ex: `BotaoPrimario.tsx`) usando os tokens para validar consistência
4. Roda `npx tsc --noEmit` e `npx eslint src/design-system`
5. Commit com `[skip render]` se for só documento/config, ou publicação normal se houver código de componente

**Critério de aceite:** O design system pode ser importado em qualquer componente sem quebrar o build. As cores do painel HTML original (indigo→violet→emerald, gradientes por departamento) estão preservadas.

---

### Fase 1 — Login da Agência (semana 1-2)

**O que vem do Gemini (zip):**
- `src/app/login/page.tsx` — página de servidor
- `src/app/login/login-form.tsx` — componente cliente com formulário
- `src/components/login/LoginGroupCard.tsx` — os 3 cards (Gestor, Time, Cliente)
- `src/components/login/AccordionAuth.tsx` — painel deslizante de senha
- `src/components/login/ConstellationCanvas.tsx` — canvas de fundo (estrelas)
- `src/lib/auth/login-action.ts` — ação de servidor que chama `POST /api/auth/login`

**O que o Kilo faz:**
1. Extrai o zip
2. Amarra o `login-action.ts` com a rota existente `src/app/api/auth/login/route.ts` (já configurada com `NEON_DATABASE_URL`)
3. Garante que `requireRole` e `assertCanAccess` estejam presentes nas rotas protegidas
4. Roda `npx tsc --noEmit`, `npx eslint src/app/login src/components/login`
5. Testa manualmente: `nextlevelorigin@gmail.com` + senha do Neon
6. Commit e propõe publicação (precisa da autorização explícita do dono)

**Critério de aceite:** Login funciona com usuário real do Neon. Erro de senha mostra mensagem clara. Redireciona para a tela apropriada após login.

---

### Fase 2 — Escritório na Nuvem (semana 2-3)

**O que vem do Gemini (zip):**
- `src/app/agencia/office/page.tsx`
- `src/components/office/HeroMarquee.tsx`
- `src/components/office/BentoCards.tsx` (CARD-A, CARD-B, CARD-C, CARD-D)
- `src/components/office/LivingCardsShowcase.tsx`
- `src/components/office/TelemetryBar.tsx` (saldos EN e TK)

**O que o Kilo faz:**
1. Extrai o zip
2. Amarra com estado de sessão existente (usuário logado, `allowedViews`)
3. Implementa navegação lateral (sidebar) filtrada por `allowedViews` do usuário
4. Roda verificações e testes
5. Commit e propõe publicação

**Critério de aceite:** Usuário logado vê apenas as telas permitidas pelo seu perfil. Hero em movimento funciona. Saldo EN/TK aparece no topbar.

---

### Fase 3 — Orquestrador Origin (semana 3-4)

**O que vem do Gemini (zip):**
- `src/app/agencia/agents/page.tsx`
- `src/components/agents/Orchestrator.tsx`
- `src/components/agents/ReasoningSteps.tsx` (4 etapas de raciocínio)
- `src/components/agents/CopilotChat.tsx`
- `src/components/agents/AgentOutputLog.tsx`

**Critério de aceite:** O orquestrador mostra raciocínio em 4 etapas. Copiloto responde. Log de execução do agente é exibido.

---

### Fase 4 — 20 Ações Híbridas (semana 4-5)

**O que vem do Gemini (zip):**
- `src/app/agencia/actions-20/page.tsx`
- `src/components/actions/HybridActionCard.tsx`
- `src/components/actions/ActionMatrix.tsx`
- `src/lib/actions/hybrid-actions.ts` (lista das 20 ações com gatilhos, custo EN/TK, camada)

**Critério de aceite:** Cada ação mostra gatilho determinístico + orquestração Origin. Custo em EN/TK é exibido. Botão "Aprovar & Executar em 1 Clique" chama a ação via `runAction`.

---

### Fase 5 — Departamentos & Assuntos (efeito dominó) (semana 5-6)

**O que vem do Gemini (zip):**
- `src/app/agencia/shopify-hub/page.tsx`
- `src/components/departments/DepartmentGrid.tsx`
- `src/components/departments/DepartmentCard.tsx` (com gradiente próprio)
- `src/components/departments/SubTabs.tsx`

**Critério de aceite:** Cada departamento mostra métrica própria (ROAS, conversão, MRR, etc.). Sub-abas funcionam. Efeito dominó visual entre departamentos.

---

### Fase 6 — 48 Módulos (P1–P4) (semana 6-7)

**O que vem do Gemini (zip):**
- `src/app/agencia/modules/page.tsx`
- `src/components/modules/ModuleGrid.tsx`
- `src/components/modules/ModulePriorityFilter.tsx`

**Critério de aceite:** Módulos ordenados dinamicamente por perfil do usuário. Esteira dupla em sentidos opostos. Filtro por camada (Ativo / Beta / Dez / Jan).

---

### Fase 7 — Números Vivos do Chefe (semana 7-8)

**O que vem do Gemini (zip):**
- `src/app/agencia/boss-numbers/page.tsx`
- `src/components/boss/MRRCard.tsx`
- `src/components/boss/MarginSimulator.tsx` (simulador de margem 10x)

**Critério de aceite:** MRR, 30 clientes Up Clics, adesão Plano D397, margem 10x visíveis. Simulador de margem funciona.

---

### Fase 8 — Cobrança Automática / FinOps (semana 8-9)

**O que vem do Gemini (zip):**
- `src/app/agencia/billing/page.tsx`
- `src/components/billing/PixRule.tsx` (régua PIX/Boleto D+0)
- `src/components/billing/Inadimplencia.tsx`

**Critério de aceite:** Régua de cobrança funciona. Inadimplência exibida. Disparo automático visível.

---

### Fase 9 — Funis & Landing Pages CRO (semana 9-10)

**O que vem do Gemini (zip):**
- `src/app/agencia/funnels/page.tsx`
- `src/components/funnels/FunnelGrid.tsx`
- `src/components/funnels/ABTestPanel.tsx`

**Critério de aceite:** Funis ativos exibidos. Testes A/B de headline visíveis. Eventos Pixel/CAPI auditáveis.

---

### Fase 10 — Portal do Cliente (semana 10-11)

**O que vem do Gemini (zip):**
- `src/app/agencia/client-portal/page.tsx`
- `src/components/client/ApprovalOneClick.tsx`
- `src/components/client/EnergyCredits.tsx`

**Critério de aceite:** Cliente vê apenas suas telas permitidas. Aprovação em 1 clique funciona. Créditos Energy exibidos.

---

### Fase 11 — Backstage NextLevel (semana 11-12)

**O que vem do Gemini (zip):**
- `src/app/agencia/backstage/page.tsx`
- `src/components/backstage/ApiKeys.tsx`
- `src/components/backstage/Domains.tsx`
- `src/components/backstage/PricingTKEN.tsx`

**Critério de aceite:** Apenas `nextlevel_master` acessa. Chaves API, domínios, demandas e preços TK/EN gerenciáveis.

---

### Fase 12 — Auditoria & Demo (semana 12)

**O que vem do Gemini (zip):**
- `src/app/agencia/audit-demo/page.tsx`
- `src/components/audit/ChecklistEntrega.tsx`
- `src/components/audit/ResetDemo.tsx`
- `src/components/audit/ExportKiloCode.tsx`

**Critério de aceite:** Checklist de entrega consolidado. Reset de demonstração. Exportação para Kilo Code WSL.

---

## 4. Regras de publicação (não negociáveis)

| Regra | Significado |
|-------|-------------|
| Pauta do dia aprovada | Nada é codificado sem a pauta do dia aprovada pelo dono |
| Publicação separada | Mesmo com pauta aprovada, publicar exige autorização explícita e separada |
| Máximo 3 publicações/dia | Respeitar o limite do Render (3 publicações de código por dia) |
| Verificações antes de push | `npx tsc --noEmit`, `npx eslint src e2e tests`, testes dos arquivos mexidos |
| Build só no fim | `npm run build` só no fim da rodada ou em mudança grande |
| Commit em português | Mensagens de commit em português claro |
| Branch de publicação | `claude/wonderful-cannon-5o38v5`, nunca `git push --force` |

---

## 5. Fluxo de trabalho por tela

```
1. Dono aprova pauta do dia (qual tela vem agora)
2. Gemini gera zip com componentes .tsx daquela tela
3. Kilo extrai o zip no WSL
4. Kilo amarra imports internos existentes (@/db, sessão, requireRole)
5. Kilo roda tsc, eslint, testes dos arquivos mexidos
6. Kilo mostra o antes e o depois ao dono (print real via Playwright)
7. Dono aprova o visual
8. Kilo propõe publicação
9. Dono autoriza publicação (separado da pauta)
10. Kilo publica no Render
```

---

## 6. Riscos e mitigação

| Risco | Mitigação |
|-------|-----------|
| Gemini gera HTML monolítico em vez de componentes .tsx | Pedir explicitamente na prompt: "cada componente em arquivo .tsx separado, exports nomeados" |
| Inconsistência de cores entre telas | Usar sempre o mesmo `design-system/tokens.ts` como fonte da verdade |
| Imports internos quebrados (`@/db`, `@/lib/*`) | Kilo amarra manualmente após extrair o zip |
| Publicação acidental sem autorização | Kilo nunca faz `git push` sem o dono dizer "pode publicar" |
| Limite de 3 publicações/dia excedido | Controlar o contador diário; publicar só quando necessário |

---

## 7. Próximo passo imediato

**Você (dono) precisa aprovar:**
1. Este plano geral (fases 0 a 12)
2. A pauta do dia de hoje (sugestão: Fase 0 — Design System)

Se aprovado, eu envio o prompt cirúrgico para o Gemini gerar o design system em .zip, extraio aqui, valido e levo o resultado para você.

Sem pauta aprovada, nada avança.

---

**Assinado:** Chefe de Gabinete — NextLevel Commerce  
**Data:** 05/12/2026  
**Status:** Aguardando aprovação do dono