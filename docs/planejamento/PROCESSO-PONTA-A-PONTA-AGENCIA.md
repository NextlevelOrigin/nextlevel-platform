# Processo Ponta a Ponta — Transformação do Painel da Agência

**Objetivo:** Gerar TODO o frontend do painel da agência no Gemini canvas, em um único .zip, e trazer para cá para integrar no Next.js, validar e publicar.

**Quem faz o quê:**

| Passo | Quem faz | O que acontece |
|-------|----------|----------------|
| 1 | **Você (dono)** | Aprova a pauta deste processo |
| 2 | **Você (dono)** | Cola o prompt no Gemini canvas e gera o .zip |
| 3 | **Você (dono)** | Baixa o .zip e me traz aqui |
| 4 | **Eu (gabinete)** | Extraio o .zip no WSL, valido estrutura, nomes de arquivos e pastas |
| 5 | **Eu (gabinete)** | Amarro com imports existentes (`@/db`, sessão, `requireRole`, `runAction`) |
| 6 | **Eu (gabinete)** | Rode `npx tsc --noEmit` e `npx eslint src e2e tests` |
| 7 | **Eu (gabinete)** | Rode `npm run test:rapido` nos arquivos mexidos |
| 8 | **Eu (gabinete)** | Comito as mudanças em português |
| 9 | **Eu (gabinete)** | Mostro o antes e o depois para você (print real via Playwright) |
| 10 | **Você (dono)** | Aprova o visual (ou pede ajustes) |
| 11 | **Você (dono)** | Autoriza a publicação no Render (separada da pauta) |
| 12 | **Eu (gabinete)** | Publico com `scripts/publicar-seguro.ps1` (ou push manual se Powershell não estiver disponível) |

---

## O que você deve fazer agora

### Passo 1: Aprovar a pauta

Este processo cobre **todas as telas de uma vez** (login, escritório, orquestrador, 20 ações, departamentos, módulos, números do chefe, cobrança, funis, portal cliente, backstage, auditoria).

**Você aprova esta pauta?** Se sim, vamos ao passo 2.

---

### Passo 2: Gerar o .zip no Gemini

Cole este prompt em uma **nova aba do Gemini canvas**:

> (prompt completo detalhado — veja abaixo)

Ele vai gerar um arquivo `.zip` para download com a árvore exata de pastas.

**Você baixa o .zip e me traz aqui.** Eu faço o resto.

---

## O prompt completo para o Gemini

Copie e cole este texto na nova aba do Gemini:

```
Você está reconstruindo do zero um painel de agência Next.js 16 + React 19 + TypeScript estrito + Tailwind CSS. O visual de referência é o HTML em public/static/painel-agencia.html (modelo Hydrogen).

Entregue um único arquivo .zip com a árvore exata de pastas abaixo, pronta para ser extraída no repositório Next.js existente.

Estrutura de pastas obrigatória:

design-system/
  tokens.ts        (já existe — não regere, apenas cite como referência)
  index.ts

components/
  login/
    LoginGroupCard.tsx
    ConstellationCanvas.tsx
    AccordionAuth.tsx
    LoginForm.tsx
  office/
    HeroMarquee.tsx
    BentoCards.tsx
    LivingCardsShowcase.tsx
    TelemetryBar.tsx
  agents/
    Orchestrator.tsx
    ReasoningSteps.tsx
    CopilotChat.tsx
    AgentOutputLog.tsx
  actions/
    HybridActionCard.tsx
    ActionMatrix.tsx
  departments/
    DepartmentGrid.tsx
    DepartmentCard.tsx
    SubTabs.tsx
  modules/
    ModuleGrid.tsx
    ModulePriorityFilter.tsx
  boss-numbers/
    MRRCard.tsx
    MarginSimulator.tsx
  billing/
    PixRule.tsx
    Inadimplencia.tsx
  funnels/
    FunnelGrid.tsx
    ABTestPanel.tsx
  client-portal/
    ApprovalOneClick.tsx
    EnergyCredits.tsx
  backstage/
    ApiKeys.tsx
    Domains.tsx
    PricingTKEN.tsx
  audit-demo/
    ChecklistEntrega.tsx
    ResetDemo.tsx
    ExportKiloCode.tsx
  shared/
    Sidebar.tsx
    Topbar.tsx
    Toast.tsx
    Modal.tsx
    DominoDeck.tsx
    Marquee.tsx

app/
  login/
    page.tsx
    login-form.tsx
  agencia/
    layout.tsx
    page.tsx           (redirect para /agencia/office)
    office/page.tsx
    agents/page.tsx
    actions-20/page.tsx
    shopify-hub/page.tsx
    modules/page.tsx
    boss-numbers/page.tsx
    billing/page.tsx
    funnels/page.tsx
    client-portal/page.tsx
    backstage/page.tsx
    audit-demo/page.tsx

lib/auth/
  login-action.ts

Requisitos técnicos obrigatórios:

1. Next.js App Router — page.tsx e layout.tsx seguem convenções do Next.js 16.
2. Server Components por padrão — "use client" apenas onde há estado, eventos ou browser APIs.
3. TypeScript estrito — compatível com noUncheckedIndexedAccess: true. Nenhum any.
4. Exports nomeados — export function, export const. Nunca export default.
5. Zero <script> inline, zero HTML monolítico. Tudo é componente React/Tailwind.
6. Usar os tokens do design system existentes em src/design-system/tokens.ts (cores, gradientes, bordas, sombras, tipografia, animações).
7. Login real — lib/auth/login-action.ts chama POST /api/auth/login (rota já existente no repositório, configurada com NEON_DATABASE_URL). Não gere rota de API nova.
8. Tratamento de erro — mostrar "E-mail ou senha inválidos." quando a API retornar 401.
9. Estado de carregamento — botão desabilitado durante requisição.
10. Redirecionamento — após login bem-sucedido, ir para /agencia/office.
11. Navegação por papel — sidebar mostra apenas telas permitidas pelo allowedViews do usuário (perfis: dono/CEO, financeiro, equipe, cliente, nextlevel_master).

Referência visual: o HTML em public/static/painel-agencia.html (tela 1: login com constelação, 3 cards com expansão; tela 2: shell principal com sidebar, topbar, hero, bento cards, domino deck, marquee).

Não gere: rotas de API (já existem), conexão direta ao banco (usa a rota existente), HTML estático solto, <script> inline.

Formato: arquivo .zip para download com a árvore exata acima.

Confirme que entendeu e gere o zip agora.
```

---

## O que eu faço quando você trouxer o .zip

| Minha ação | O que verifico |
|------------|----------------|
| Extrair o .zip | Verifica se a árvore de pastas confere com o solicitado |
| Revisar nomes de arquivos | Confere se são `.tsx`, se exports são nomeados |
| Revisar imports | Confere se não há imports de arquivos que não existem |
| Amarra com `@/db` | Conecta as ações de servidor com as rotas existentes |
| Amarra com sessão | Confere que `requireRole` e `assertCanAccess` estão nas rotas protegidas |
| `npx tsc --noEmit` | Sem erros de tipo |
| `npx eslint src e2e tests` | Sem erros de estilo |
| `npm run test:rapido` | Testes dos arquivos mexidos passam |
| Commit | Mensagem em português |
| Print Playwright | Antes e depois de cada tela |
| Propor publicação | Aguarda sua autorização explícita |

---

## Regras que não quebram (lembrete)

- **Regra zero:** sem pauta aprovada, nada avança
- **Publicar exige autorização separada e explícita** — mesmo com pauta aprovada, eu não dou `git push` sem você dizer "pode publicar"
- **Máximo 3 publicações de código por dia** — respeitar o limite do Render
- **Commit só de documentos leva `[skip render]`** — código leva publicação normal
- **Nunca `git push --force`** na branch `claude/wonderful-cannon-5o38v5`
- **Nunca criar pull request** sem você pedir

---

## Cronograma estimado

| Etapa | Quem | Tempo estimado |
|-------|------|----------------|
| Aprovar pauta | Você | Agora |
| Gerar .zip no Gemini | Você | 5-10 min |
| Extrair e validar | Eu | 15-30 min |
| Amarra com imports internos | Eu | 30-60 min |
| tsc + eslint + testes | Eu | 10-20 min |
| Print antes/depois | Eu | 5 min |
| Você aprova visual | Você | Quando quiser |
| Você autoriza publicação | Você | Quando quiser |
| Publicar no Render | Eu | 3-6 min de build |

---

## Próximo passo imediato

**Aprova esta pauta de ponta a ponta?** Se sim, você vai ao Gemini, gera o .zip e me traz aqui.

Sem pauta aprovada, não toco em código.
