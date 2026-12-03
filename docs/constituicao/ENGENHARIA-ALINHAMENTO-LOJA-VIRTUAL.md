# Engenharia — Alinhamento Técnico: Loja Virtual + Origin + Temas

> **Status:** Documento de engenharia — Etapa 1 (Alinhamento)  
> **Autoridade:** Subordinado a `00-CONSTITUICAO-ECOMMERCE.md`, `02-COMMERCE-CORE.md`, `03-PLATFORM-CORE.md`, `07-THEMES-TEMPLATES-SEGMENTS.md`  
> **Escopo:** Definição de contratos, fronteiras, dependências e inventário para reconstrução end-to-end do módulo Lojas Virtuais com Origin e Motor de Temas  
> **Prioridade:** 4 clientes ativos em produção — zero regressão permitida  

---

## 1. Produto em Produção — Inventário Exato (Dez/2026)

### 1.1 Loja Pública (Storefront) — Twig Engine

| Arquivo / Módulo | Responsabilidade | Estado |
|------------------|------------------|--------|
| `src/app/store/[slug]/page.tsx` | Entry point — redireciona para Twig se tema existe | ✅ Funciona |
| `src/lib/twig/store-render.ts` | Render home, product, catalog, cart via `createThemeRuntime` | ✅ Funciona |
| `src/lib/twig/theme.ts` | `ThemeRuntime` — executa JSON templates + `.tpl` | ✅ Funciona |
| `src/lib/twig/engine.ts` | `TwigEngine` — wrapper do motor Twig (Node) | ✅ Funciona |
| `src/lib/twig/storefront-context.ts` | Constrói vars para templates (store, categories, products) | ✅ Funciona |
| `themes/essencial/`, `premium/`, `tech/`, `imperio-maia/` | 4 temas instalados com templates/sections/blocks | ✅ Funciona |

**Fluxo atual:** Request → `store-render.ts` → `resolveThemeKey` → `createThemeRuntime` → `renderWithLayout` → HTML.

---

### 1.2 Catálogo e Produto

| Arquivo | Responsabilidade |
|---------|------------------|
| `src/app/store/[slug]/product/[productSlug]/page.tsx` | Página de produto (Twig) |
| `src/app/store/[slug]/catalog/page.tsx` | Catálogo com categorias (Twig) |
| `src/lib/queries/storefront.ts` | `getStorefront`, `getStorefrontCatalog`, `toPublicProduct` |

---

### 1.3 Carrinho

| Arquivo | Responsabilidade |
|---------|------------------|
| `src/components/storefront/cart-context.tsx` | Context React — linhas, subtotal, frete, cupom |
| `src/app/store/[slug]/cart/page.tsx` | Página do carrinho (React) |
| `src/app/store/[slug]/twig/cart/route.ts` | Carrinho via Twig (paralelo) |

---

### 1.4 Checkout e Pagamentos

| Arquivo | Responsabilidade |
|---------|------------------|
| `src/app/store/[slug]/checkout/page.tsx` | Página — escolhe Demo vs real |
| `src/app/store/[slug]/checkout/checkout-form.tsx` | Form completo: dados, frete, pagamento, cupom |
| `src/app/actions/storefront.ts` | `placeStorefrontOrderAction`, `quoteShippingAction`, `previewDiscountAction` |
| `src/lib/payments/checkout-loja.ts` | `iniciarPagamentoDaLoja` (Checkout Pro), `iniciarPixDaLoja` (Pix transparente) |
| `src/lib/payments/mercadopago.ts` | Baixo nível: `createPreference`, `createPixPayment`, `getPixCharge` |
| `src/lib/payments/service.ts` | `syncOrderPayment` — webhook polling |

---

### 1.5 Domínio de Pedidos (Commerce Core)

| Arquivo | Responsabilidade |
|---------|------------------|
| `src/lib/domain/orders.ts` | `createOrder`, `advanceOrder`, `cancelOrder`, `markCustomerPaidBySystem`, `expireStaleReservations` |
| `src/lib/domain/inventory.ts` | `reserveStock`, `consumeReservation`, `releaseStock` |
| `src/lib/domain/discounts.ts` | `priceDiscount`, `redeemDiscount`, `releaseDiscount` |
| `src/lib/domain/atacado.ts` | `linhaDoCatalogo`, `regrasDeAtacado`, `precoDoCarrinho` |
| `src/lib/domain/order-policy.ts` | `storeModality`, `assertCanFulfilOrder`, `isIndependentStore` |

---

### 1.6 Editor de Temas (Merchant Experience)

| Arquivo | Responsabilidade |
|---------|------------------|
| `src/app/theme-editor/page.tsx` | Página do editor — carrega draft + published + globals |
| `src/components/theme-editor/editor.tsx` | Editor visual (seções, blocos, preview) |
| `src/lib/themes/store.ts` | `resolveTemplate`, `resolveGlobals`, `draftRevisions` |
| `src/lib/themes/license.ts` | `editingContextFor` — capabilities por nível |
| `src/lib/themes/policy.ts` | `serializeContext` — o que o editor pode editar |

---

### 1.7 IA do Lojista (Maurício) — Beta

| Arquivo | Responsabilidade |
|---------|------------------|
| `src/app/merchant/ia/page.tsx` | Página "Pede pro Maurício" |
| `src/components/ia/central.tsx` | Chat interface |
| `src/lib/domain/ia.ts` | `mauricioDaLoja`, `getIaConfig`, `testarConexaoIa` |
| `src/lib/ia/provedor.ts` | `conversar` — chamada OpenAI |
| `src/lib/ia/ferramentas.ts` | `FERRAMENTAS_IA`, `estadoDaFerramenta` — tools por plano |

**Limitação atual:** IA só responde texto. **Não gera blocos, não publica tema, não constrói loja.**

---

### 1.8 Catálogo de Temas (Visual Commerce)

| Arquivo | Responsabilidade |
|---------|------------------|
| `src/lib/themes/catalog.ts` | `THEME_CATALOG` — 74 temas, níveis N1–N4, preços |
| `src/lib/themes/levels.ts` | `FAMILY_INFO`, `Capability`, níveis e grants |
| `src/lib/themes/sections.ts` | Definição de sections e blocks disponíveis |
| `src/lib/themes/runtime.ts` | `createThemeRuntime` — factory para storefront |
| `src/lib/themes/install.ts` | Instalação de tema na loja |

---

## 2. Cinco Camadas Constitucionais — Mapeamento Atual

| Camada Constitucional | Código Atual | Gaps para Origin |
|----------------------|--------------|------------------|
| **Commerce Core** | `src/lib/domain/orders.ts`, `inventory.ts`, `discounts.ts`, `atacado.ts` | ✅ Sólido — reaproveitar |
| **Platform Core** | `src/lib/auth/`, `src/db/schema.ts`, `src/lib/require-session.ts` | ✅ Sólido — reaproveitar |
| **Visual Commerce** | `src/lib/themes/`, `themes/`, `src/app/theme-editor/` | ⚠️ Editor existe; **Origin não existe** |
| **Merchant Experience** | `src/app/merchant/`, `src/components/app/`, `src/components/storefront/` | ⚠️ Painel funciona; **Chat não constrói** |
| **Commerce Intelligence** | `src/lib/domain/analytics.ts`, `funil.ts`, `qualidade.ts` | ✅ Básico — evoluir depois |

---

## 3. Fronteiras de Domínio (Regras Rígidas)

Baseado em `docs/FRONTEIRAS-DE-DOMINIO.md` e Constituição Art. 7:

### 3.1 Domínio do Motor (Temas/Storefront) — **NÃO MEXER SEM APROVAÇÃO**

```
src/app/store/**
src/lib/themes/**
src/lib/host-routing.ts
src/app/theme-editor/**
brand-system-v2/**
src/app/master/templates/**
src/app/commerce/temas/**
```

### 3.2 Domínio dos Painéis (Negócio) — **NÃO MEXER SEM APROVAÇÃO**

```
src/app/{master,business,cliente,agencia,merchant,supplier,commerce}/**
src/app/{login,account,partner}/**
src/lib/{auth,nav,business,agencias,contratos,finance,queries}/**
src/components/{app,ui}/**
src/design-system/**
```

### 3.3 Compartilhado (Ambos mexem com cuidado)

```
src/db/schema.ts  ← cada domínio só nas SUAS tabelas
src/db/client.ts
```

---

## 4. Mapa de Dependências entre Módulos

```
┌─────────────────────────────────────────────────────────────────────┐
│                      LOJA VIRTUAL (PRODUTO FINAL)                   │
└─────────────────────────────────────────────────────────────────────┘
                                    │
        ┌───────────────────────────┼───────────────────────────┐
        ▼                           ▼                           ▼
┌───────────────┐           ┌───────────────┐           ┌───────────────┐
│  STOREFRONT   │           │   CHECKOUT    │           │   ORIGIN      │
│  (Twig Engine)│           │  (Mercado Pago)│          │  (IA → Blocos)│
└───────┬───────┘           └───────┬───────┘           └───────┬───────┘
        │                           │                           │
        │         ┌─────────────────┼─────────────────┐         │
        │         ▼                 ▼                 ▼         │
        │  ┌──────────┐      ┌──────────┐      ┌──────────┐    │
        │  │ CATÁLOGO │      │ PEDIDOS  │      │ ESTOQUE  │    │
        │  │ PRODUTOS │      │ PAGAMENTO│      │ RESERVA  │    │
        │  └──────────┘      └──────────┘      └──────────┘    │
        │                           │                           │
        └───────────────────────────┼───────────────────────────┘
                                    ▼
                         ┌───────────────────────┐
                         │   MOTOR DE TEMAS      │
                         │  (Sections/Blocks/    │
                         │   Templates/Globals)  │
                         └───────────┬───────────┘
                                     │
                    ┌────────────────┼────────────────┐
                    ▼                ▼                ▼
             ┌────────────┐   ┌────────────┐   ┌────────────┐
             │   EDITOR   │   │  PREVIEW   │   │  PUBLISH   │
             │  (Merchant)│   │  (Store)   │   │  (Deploy)  │
             └────────────┘   └────────────┘   └────────────┘
```

---

## 5. Contratos de Dados — Fonte de Verdade

### 5.1 Store (Tenant)

| Campo | Tipo | Fonte | Invariante |
|-------|------|-------|------------|
| `id` | `text` PK | `stores` | Imutável — identidade do tenant |
| `slug` | `text` UK | `stores` | Único — URL pública |
| `name` | `text` | `stores` | Nome comercial |
| `themeKey` | `text` FK | `stores` → `themes.key` | Tema ativo publicado |
| `publishedAt` | `timestamp` | `stores` | `null` = não publicada |
| `minOrderCents` | `integer` | `stores` | Pedido mínimo (atacado) |
| `offer` | `enum` | `stores` | `DROP_MANUAL`, `STORE_SUBDOMAIN`, `STORE_OWN` |

### 5.2 Theme (Visual Commerce)

| Campo | Tipo | Fonte | Invariante |
|-------|------|-------|------------|
| `key` | `text` PK | `themes` | Identificador estável (`essencial`, `premium`, etc) |
| `family` | `text` | `themes` | Segmento: `moda`, `casa`, `sport`, `beauty`, `conecta`, `atacado`, `base` |
| `level` | `integer` | `themes` | N1–N4 (grátis → signature) |
| `release` | `enum` | `themes` | `released`, `review`, `draft` |
| `priceCents` | `integer` | `themes` | Preço de licença (0 = grátis) |

### 5.3 Template JSON (Estrutura da Página)

```typescript
// src/lib/twig/theme.ts — ThemeTemplateJson
interface ThemeTemplateJson {
  type?: string;
  name?: string;
  sections: Record<string, ThemeSectionJson>;
  order: string[];
}

interface ThemeSectionJson extends ThemeBlockJson {
  blocks?: Record<string, ThemeBlockJson>;
}

interface ThemeBlockJson {
  type: string;
  settings?: Record<string, unknown>;
  blocks?: Record<string, ThemeBlockJson>;
  block_order?: string[];
  disabled?: boolean;
}
```

### 5.4 Order (Commerce Core)

| Campo | Tipo | Fonte | Invariante |
|-------|------|-------|------------|
| `id` | `text` PK | `orders` | `newId("ord")` |
| `number` | `integer` | `orders` | Sequencial por loja (começa em 1001) |
| `storeId` | `text` FK | `orders` → `stores` | Isolamento de tenant |
| `supplierId` | `text` FK | `orders` → `networks.supplierId` | `null` se loja própria |
| `status` | `enum` | `orders` | `PENDING` → `AWAITING_CENTRAL_PAYMENT` → `AWAITING_LABEL` → `READY_TO_PICK` → `PICKING` → `READY_TO_SHIP` → `SHIPPED` → `DELIVERED` / `CANCELED` |
| `customerPaymentStatus` | `enum` | `orders` | `PENDING`, `PAID`, `REFUNDED` |
| `totalCents` | `integer` | `orders` | Valor final em centavos |
| `idempotencyKey` | `text` | `orders` | Chave única por tentativa de compra |

---

## 6. O que Origin Precisa Entregar (Novo Contrato)

### 6.1 Departamentos do Origin (Por Página)

| Departamento | Páginas | Blocks Permitidos | Validações |
|--------------|---------|-------------------|------------|
| `home` | `/` | `hero`, `banner`, `vitrine`, `categoria`, `depoimento`, `newsletter`, `marcas` | Obrigatório: 1 hero, max 3 banners |
| `catalogo` | `/catalog`, `/catalog/[categoria]` | `vitrine`, `categoria`, `filtro`, `ordenacao`, `banner` | Filtro obrigatório se > 20 produtos |
| `produto` | `/product/[slug]` | `galeria`, `buy-box`, `abas`, `produtos-relacionados`, `avaliacoes`, `selos` | Buy-box obrigatório, galeria min 1 imagem |
| `carrinho` | `/cart` | `resumo`, `frete`, `cupom`, `upsell`, `garantias` | Resumo + frete + cupom obrigatórios |

### 6.2 Fluxo Origin → Tema Publicado

```
Chat (Maurício) 
    │
    ▼
Gera PLANO (delta JSON por departamento)
    │
    ▼
PREVIEW ao vivo na loja (tema temporário)
    │
    ▼
APROVAÇÃO do lojista
    │
    ▼
PUBLICAÇÃO → resolveTemplate + draftRevisions → db.update(themes)
    │
    ▼
REVALIDAÇÃO → revalidatePath(`/store/${slug}`)
```

### 6.3 Chaves API que o Origin Consome

| Chave | Origem | Uso no Origin |
|-------|--------|---------------|
| `mpAccessTokenEnc` | `stores` (descriptografada) | Criar preferência Pix/Checkout Pro no pedido |
| `openaiApiKey` | `platform_settings.ia.chaveEnc` | Gerar copy, SEO, alt text, sugestões de bloco |
| `shippingProviders` | `platform_settings` / config | Calcular frete no buy-box / carrinho |

---

## 7. Regras de Engenharia (Constituição Art. 33, 34, 35)

1. **Simplicidade antes de complexidade especulativa** — escolher a solução mais simples que preserve invariantes
2. **Código existente tem valor** — inspecionar, compreender, preservar o que funciona
3. **Decisões reversíveis vs irreversíveis** — modelo multi-tenant, fonte de verdade, contratos centrais = alto custo de reversão
4. **Compatibilidade e evolução de contratos** — não quebrar consumidores dependentes
5. **Uma fonte de verdade** — pedido, produto, cliente, transação = uma única tabela/entidade

---

## 8. Plano de Transição (Zero Regressão)

### Fase 0 — Preparação (Esta Semana)
- [ ] Documentar arquitetura (este doc) ✅
- [ ] Criar branch isolada `origin/loja-virtual` (worktree)
- [ ] Mapear todos os testes existentes para Loja Virtual
- [ ] Definir suites de teste por módulo

### Fase 1 — Origin Engine (Motor de Blocos)
- [ ] `src/lib/nextlevel-origin/blocks/` — tipos por departamento
- [ ] `src/lib/nextlevel-origin/runtime.ts` — execução determinística
- [ ] `src/lib/nextlevel-origin/publish.ts` — publicação atômica
- [ ] API routes: `/api/origin/generate`, `/api/origin/plan`, `/api/origin/publish`

### Fase 2 — Chat Construtor (Maurício → Blocos)
- [ ] Conectar `mauricioDaLoja` ao `runAction` do domínio
- [ ] Tools: `criar_bloco`, `editar_bloco`, `remover_bloco`, `reordenar_secoes`
- [ ] Preview em tempo real (WebSocket ou polling)

### Fase 3 — Departamentos Especializados
- [ ] Home: hero + vitrine + categorias
- [ ] Catálogo: filtros + ordenação + grid
- [ ] Produto: galeria + buy-box + abas + relacionados
- [ ] Carrinho: resumo + frete + cupom + upsell

### Fase 4 — Integração Completa
- [ ] Instalação de tema via Origin
- [ ] Rollback automático
- [ ] Testes E2E: chat → bloco → preview → publica → loja no ar
- [ ] Documentação para os 4 clientes ativos

---

## 9. Critérios de Qualidade (Constituição Art. 43)

| Dimensão | Critério | Como Medir |
|----------|----------|------------|
| Correção | Zero regressão nos 4 clientes | Suite de testes + monitoramento produção |
| Integridade | Tenant isolation | `assertCanAccess` em toda action |
| UX | Mobile-first, AA | Playwright + axe em 360px |
| Visual | Consistência | Design system tokens |
| Performance | < 2s storefront | Lighthouse CI |
| Segurança | Server-side auth | `requireRole`, `encryptSecret` |
| Confiabilidade | Idempotência | `idempotencyKey` em pagamentos |
| Observabilidade | Logs estruturados | Health checks + eventos |

---

## 10. Próximos Passos Imediatos

1. **Aprovação deste documento** pelo dono (registrar decisão)
2. **Criar worktree** `origin/loja-virtual` com `scripts/fazer-mudanca.ps1 -Nome "origin-loja-virtual"`
3. **Inventário de testes** existentes em `tests/` para Loja Virtual
4. **Escrever primeiro teste** de integração: `placeStorefrontOrderAction` → pedido criado + estoque reservado

---

**Este documento é a base contratual para toda a engenharia seguinte.** Qualquer mudança estrutural deve ser discutida aqui primeiro, com trade-offs explícitos, antes de ir para código.