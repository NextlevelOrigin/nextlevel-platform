# Prompt de Teste — OS 2.0 Shell sobre Produção Atual

> **Objetivo:** Vestir a nova casca OS 2.0 (Header + Agent Bus + Shell) sobre o painel merchant atual (`/merchant/*`) **sem quebrar nada**. Módulos novos aparecem no menu mas podem ser placeholders. Flag `NEXT_PUBLIC_OS2=true` ativa.

---

## 1. Preparação (rode na aba de teste)

```bash
# 1. Cria worktree isolada para o teste
cd /home/nextlevelbr/workspace/default
./scripts/fazer-mudanca.ps1 -Nome "os2-shell-test"

# 2. Entra na worktree
cd ../os2-shell-test

# 3. Ativa flag no .env.local (não commita)
echo 'NEXT_PUBLIC_OS2=true' >> .env.local

# 4. Instala dependências (se necessário)
npm install

# 5. Sobe em porta diferente (ex: 3101)
npm run dev -- -p 3101
```

**Acesse:** `http://localhost:3101/merchant` (logado como lojista)

---

## 2. O que deve aparecer (Checklist Visual)

### **Header OS 2.0 (Topo)**
- [ ] Logo NextLevel + seletor **6 Cockpits** (dropdown animado)
- [ ] Badge **Plano** clicável (abre 4 vestimentas: Essencial/ Premium/ Ultra/ Enterprise)
- [ ] Toggle **2 Modos**: `Tradicional` | `Agentic` (sem Híbrido)
- [ ] **⌘K** Command Palette (abre modal 7 ações)
- [ ] **Pomodoro** 25:00 (play/pause, persiste)
- [ ] Cápsula **NLT | Energy** (dropdown 5 pacotes Pix)
- [ ] Toggle **Tema** Claro/Escuro
- [ ] **Aurora Glow** no dark mode (2 bolhas radiais)

### **Agent Bus (Barra abaixo do header)**
- [ ] 6 nós: `@Visão → @Catalog → Marina HITL → Lucas → @Checkout → Cliente Final`
- [ ] **Handoff Beam** pulse animado (clique "⚡ Simular Ao Vivo")
- [ ] Status pill: "● Enxame sincronizado · 38ms"

### **Shell Tradicional (Modo Padrão)**
- [ ] **Sidebar** colapsável (272px/78px) com módulos:
  - Hoje (Cockpit) ← **ativo**
  - Top 20 Módulos IA
  - Foto → Produto (IA)
  - Editor OS 2.0
  - Loja (12 Domínios)
  - Planos & Módulos
  - Agência · 30 Contas
  - Portal do Cliente
- [ ] **Slot principal** carrega `/merchant` atual (page.tsx) **sem alterações**
- [ ] **Mobile**: Bottom nav + botão "Chamar ORIGIN"

### **Modo Agentic (Toggle no header)**
- [ ] Chat central full-width
- [ ] Stream mensagens + artifacts placeholder
- [ ] Command Dock flutuante (chips + input + foto)
- [ ] Orbe Líquido no header do chat (canvas 60fps)

### **Split-View Drawer (Botão ⤢ nos artifacts)**
- [ ] Abre painel direito (46% lg)
- [ ] Renderiza mesmo conteúdo do slot
- [ ] Fecha ESC / overlay / ✕

### **Command Palette (⌘K)**
- [ ] Modal centralizado
- [ ] 7 ações: Foto→Produto, Cockpit Vivo, Loja 12, Agência Up Clics, Simulador D345, Portal Cliente, Top 20

---

## 3. O que NÃO precisa funcionar (Placeholders OK)

| Módulo | Comportamento Esperado |
|--------|------------------------|
| **Top 20** | Abre tela com seletor #01-#20 + bancada 3 colunas (textos mockados) |
| **Foto → Produto** | Upload preview + card HITL mockado (botão `.hitl-beam-btn` pulsa) |
| **Editor OS 2.0** | Split-view inspetor + preview 360px (título editável mock) |
| **Loja 12 Domínios** | Grid 12 cards navegáveis (click → toast "Em construção") |
| **Simulador D345** | 4 tiers + 10 módulos (toggle tier funciona, upgrade → toast) |
| **Portal Cliente** | Stepper 4 etapas + botão avançar (cicla mock) |
| **Agência Up Clics** | Matrix 6 contas mockadas + KPIs |

> **Regra:** Click em qualquer módulo novo → **não quebra** o painel atual. Mostra toast "Módulo OS 2.0 em construção" ou renderiza placeholder bonito.

---

## 4. O que NÃO PODE QUEBRAR (Crítico)

| Fluxo Atual | Deve Continuar Funcionando Igual |
|-------------|----------------------------------|
| `/merchant` (Home lojista) | KPIs, fila, gráfico, pedidos, pulso — **exato** |
| `/merchant/orders` | Lista, detalhe, ações, etiquetas |
| `/merchant/products` / `/merchant/catalogo` | CRUD produtos, variações, imagens |
| `/merchant/finance` | Pix, faturas, saldo, recarga |
| `/merchant/storefront` | Temas, editor visual, preview 360px |
| `/merchant/analytics` | Gráficos, métricas, export |
| `/merchant/settings` | Domínios, equipe, integrações, webhooks |
| `/merchant/atendimento` | Conversas, WhatsApp, respostas prontas |
| **Sidebar atual** | Se flag `NEXT_PUBLIC_OS2=false` → layout **idêntico** ao produção |

---

## 5. Como Testar (Roteiro 10 min)

### **A. Flag Ligada (`NEXT_PUBLIC_OS2=true`)**
1. Acesse `http://localhost:3101/merchant`
2. Verifique **Header OS 2.0** completo
3. Abra dropdown **6 Cockpits** → troque para "Master" → cores mudam (amber/red)
4. Clique **Badge Plano** → escolha "Ultra" → cores mudam (emerald/cyan)
5. Toggle **Modo Agentic** → chat central abre
6. Volte **Modo Tradicional** → sidebar + slot atual
7. **⌘K** → Command Palette abre
8. **Agent Bus** → clique "⚡ Simular Ao Vivo" → beam pulsa
9. Navegue menu lateral → **Hoje** carrega `/merchant` atual perfeito
10. Click **Top 20** → placeholder bonito (não erro)
11. Mobile (DevTools 360px) → bottom nav + sem scroll horizontal

### **B. Flag Desligada (`NEXT_PUBLIC_OS2=false`)**
1. Remova `NEXT_PUBLIC_OS2=true` do `.env.local`
2. Refresh → **layout idêntico ao produção atual** (RoleLayout + AppShell)
3. Todos fluxos merchant funcionam 100%

### **C. Cross-tab Sync**
1. Aba 1: `localhost:3101/merchant` (OS 2.0 on)
2. Aba 2: mesma URL
3. Aba 1: troca Cockpit → Aba 2 atualiza instantaneamente
4. Aba 1: troca Modo → Aba 2 atualiza

---

## 6. Arquivos que Precisam Existir (Mínimo Viável)

```
src/components/app/
├── os2-shell.tsx           # Root provider + estado global + telemetria
├── os2-header.tsx          # Header completo (6 cockpits, plano, modos, ⌘K, NLT, Pomodoro, tema)
├── os2-agent-bus.tsx       # 6 nós + handoff beam + simular
├── os2-traditional-pane.tsx # Sidebar OS 2.0 + slot (renderiza children atuais)
├── os2-agentic-pane.tsx    # Chat central placeholder
├── os2-split-view.tsx      # Drawer direito
├── os2-command-palette.tsx # Modal ⌘K 7 ações
├── os2-cockpit-placeholder.tsx # Placeholder bonito para módulos novos
└── os2-background.tsx      # Aurora + Canvas (Orbe + Constelação) - desktop only

src/hooks/
├── useCockpitTheme.ts      # 6 cockpits × 4 planos → CSS vars
├── useOs2State.ts          # localStorage + cross-tab sync
└── useTelemetry.ts         # Polling 2.2s (NLT, Energy, visitors, latency)

src/app/merchant/
├── layout.tsx              # Detecta flag → Os2Shell OU RoleLayout (atual)
└── page.tsx                # INALTERADO (slot recebe este componente)
```

---

## 7. CSS Necessário (Adicionar em `globals.css` ou `core.css`)

```css
/* OS 2.0 Motion Tokens */
:root {
  --ds-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --accent-1: #6366F1;
  --accent-2: #A855F7;
  --accent-3: #38BDF8;
  --aurora-1: rgba(99, 102, 241, 0.16);
  --aurora-2: rgba(168, 85, 247, 0.12);
}

/* Aurora Glow (dark only) */
.dark .ds-app::before {
  background:
    radial-gradient(900px 520px at 100% -6%, var(--aurora-1), transparent 60%),
    radial-gradient(800px 480px at -8% 4%, var(--aurora-2), transparent 55%);
}

/* Canvas container */
.os2-bg-canvas { position: fixed; inset: 0; z-index: 0; pointer-events: none; }
.dark .os2-bg-canvas { opacity: 0.65; }
@media (prefers-reduced-motion: reduce), (max-width: 639px) {
  .os2-bg-canvas { display: none; }
}

/* Shimmer Gemini */
.shimmer-bar {
  background: linear-gradient(90deg, rgba(99,102,241,0.08) 0%, var(--accent-1) 45%, var(--accent-3) 55%, rgba(99,102,241,0.08) 100%);
  background-size: 200% 100%;
  animation: gemini-shimmer 1.6s linear infinite;
}
@keyframes gemini-shimmer { to { background-position: 200% 0; } }

/* HITL Conic Border */
.hitl-beam-btn { position: relative; overflow: hidden; }
.hitl-beam-btn::before {
  content: ''; position: absolute; inset: -2px; border-radius: inherit;
  background: conic-gradient(from var(--beam-angle), transparent 20%, #34D399 50%, var(--accent-3) 75%, transparent 95%);
  animation: spin-beam 2.6s linear infinite; z-index: -2;
}
@property --beam-angle { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
@keyframes spin-beam { to { --beam-angle: 360deg; } }

/* Artifact Entry */
.animate-artifact { animation: artifact-reveal 0.45s var(--ds-ease) forwards; }
@keyframes artifact-reveal {
  from { opacity: 0; transform: translateY(14px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

/* Beam Packet (Handoff) */
.beam-packet { animation: beam-travel 1.15s var(--ds-ease) forwards; }
@keyframes beam-travel {
  0% { left: 0%; opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { left: 100%; opacity: 0; }
}

/* Title Gradient */
.title-gradient {
  font-weight: 800; letter-spacing: -0.035em;
  background: linear-gradient(125deg, var(--accent-1) 0%, var(--accent-2) 52%, var(--accent-3) 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}

/* Spring Cards/Buttons */
.spring-card { transition: transform 0.38s var(--ds-ease), border-color 0.28s ease, box-shadow 0.38s var(--ds-ease); }
.spring-card:hover { transform: translateY(-2px); }
.btn-spring { transition: transform 0.24s var(--ds-ease), background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.24s var(--ds-ease); }
.btn-spring:hover { transform: translateY(-1px); }
.btn-spring:active { transform: scale(0.96); }
```

---

## 8. Integração no `merchant/layout.tsx` (Ponto Único)

```tsx
// src/app/merchant/layout.tsx — TOPO DO ARQUIVO
const OS2_ENABLED = process.env.NEXT_PUBLIC_OS2 === 'true';

export default async function Layout({ children }: { children: React.ReactNode }) {
  const session = await requireRole("STORE_OWNER");
  // ... toda lógica atual de banner, access, etc. ...

  // BRANCH: OS 2.0 Shell vs RoleLayout atual
  if (OS2_ENABLED) {
    const { Os2Shell } = await import('@/components/app/os2-shell');
    return (
      <Os2Shell
        session={session}
        banner={banner}
        tenantName={store?.name}
        tenantSub="Painel da loja"
        userName={session.user.name}
        storefrontHref={storefrontHref}
        onLogout={logout}
        notices={commerceStore ? await recentNotices(session.actor) : []}
      >
        {children}
      </Os2Shell>
    );
  }

  // EXISTENTE: RoleLayout atual (inalterado)
  return <RoleLayout session={session} banner={banner}>{children}</RoleLayout>;
}
```

---

## 9. Comandos de Validação Rápida

```bash
# Tipos
npx tsc --noEmit

# Lint
npx eslint src/components/app/os2-*.tsx src/hooks/useOs2*.ts

# Build (deve passar)
npm run build

# Dev server teste
npm run dev -- -p 3101
```

---

## 10. Critérios de Aprovação (Para Dizer "OK, Publica")

| Critério | Como Verificar |
|----------|----------------|
| **Produção não quebrou** | Flag `false` → layout idêntico, todos fluxos merchant OK |
| **OS 2.0 carrega** | Flag `true` → Header + Bus + Sidebar + Slot atual perfeito |
| **Mobile 360px** | DevTools 360px → sem scroll horizontal, touch targets 48px |
| **Dark/Light** | Toggle tema → Aurora aparece no dark, cores certas |
| **Cross-tab** | 2 abas → troca cockpit/modo sincroniza |
| **Placeholders bonitos** | Click Top 20/Foto/Editor/Loja/Planos/Portal/Agência → UI bonita, sem erro console |
| **Performance** | Lighthouse > 90 Perf, 100 A11y, sem layout shift |
| **Console limpo** | Zero erros, zero warnings React |

---

## 11. Se Der Ruim (Rollback Imediato)

```bash
# 1. Remove flag
rm .env.local  # ou remove NEXT_PUBLIC_OS2=true

# 2. Refresh → volta layout atual 100%

# 3. Worktree isolada → delete quando quiser
cd /home/nextlevelbr/workspace/default
rm -rf ../os2-shell-test
```

---

## 12. Próximos Passos Após Aprovação

1. **Dia 2-3:** Implementar `Os2CockpitLojista` real no slot (substitui page.tsx por composição OS 2.0)
2. **Dia 4:** Conectar telemetria real (NLT/Energy do banco, visitantes reais)
3. **Dia 5:** QA visual completo + publica `feat: OS 2.0 Shell ativo para STORE_OWNER`

---

**Boa teste!** Qualquer erro no console ou comportamento estranho, me avisa com print do DevTools. O objetivo é **zero risco para produção** — a flag garante isso.