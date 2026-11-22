# Plano de Expansão — Paridade com Shopify Online Store 2.0

**Base analisada:** branch `claude/wonderful-cannon-5o38v5` (commit local limpo).
**Data da análise:** 22/11/2026.
**Escopo:** evoluir o motor de temas existente (`src/lib/themes/*`) para o padrão arquitetural da Shopify Online Store 2.0, **sem reescrever** o que já está maduro e auditado.

---

## 0. Sumário executivo (veredito)

O `bras-digital-business-hub` **não está no começo**. O motor atual já implementa a espinha dorsal do modelo Shopify OS 2.0 — seções, blocos, schema de ajustes, presets, grupos globais (cabeçalho/rodapé), rascunho → publicação, versionamento com restauração e editor com desfazer/refazer. Em **licenciamento e empacotamento comercial** ele é mais avançado que a Shopify: níveis N1–N4, famílias de tema, catálogo com preço/liberação e licença por loja.

O que falta para a paridade não é "motor": são **capacidades de plataforma** que a Shopify tem há anos e que hoje limitam o teto comercial e o teto visual:

1. **Templates alternativos por entidade** (produto/coleção/categoria usando um modelo diferente do padrão).
2. **Seções em todas as rotas** (hoje só `home`, `product`, `collection`, `cart` + páginas livres).
3. **Fontes dinâmicas de conteúdo** (metafields/metaobjects) nos ajustes, em vez de campos fixos.
4. **Section Rendering API** (recarregar uma seção por AJAX sem recarregar a página).
5. **App blocks / extensões de terceiros** (seções que não vêm do nosso código).
6. **Mídia de verdade** (armazenamento, `srcset`, foco e mobile — hoje base64 no banco).
7. **i18n do tema** (textos de seção traduzíveis).

Recomendação: **plano incremental de 7 fases**, cada fase entregando valor isolado, com testes de contrato e rollback por migração aditiva — o mesmo padrão que a auditoria E0 já usou (`docs/temas-modulares/AUDITORIA.md`).

---

## 1. Inventário verificado (o que já existe, com números)

| Item | Número | Evidência (arquivo/função) |
|---|---|---|
| Tipos de seção no catálogo | **45** | `SECTION_SCHEMAS` em `src/lib/themes/sections.ts` |
| Renderers registrados | **45** | `SECTION_COMPONENTS` em `src/components/storefront/sections/index.tsx` |
| Tipos de ajuste (setting) | **15** | `SETTING_TYPES` em `src/lib/themes/types.ts` |
| Páginas de tema | **4 fixas** + páginas livres (`p:<id>`) | `PAGE_KINDS` em `types.ts`; `editor-state.ts` |
| Limites estruturais | 40 seções · 24 blocos · id ≤ 40 | `LIMITS` em `types.ts` |
| Temas no catálogo | **26** (7 famílias × 4 níveis) | `docs/temas-modulares/CATALOGO.md` |
| Pacotes de tema (JSON) | **7** | `src/lib/themes/pacotes/*.json` |
| Níveis/capacidades | N1–N4, `CAPABILITY_LEVEL` | `levels.ts` |
| Política única de permissão | `policy.ts` (seção, bloco, ajuste, estilo, publicação) | `checkTemplateChange`, `checkPublishable` |
| Rascunho/publicação/revisão | `revision` + `DRAFT_CONFLICT` | `store.ts` (`saveTemplateDraft`, `publishAllDrafts`, `assertRevision`) |
| Versionamento | **20 versões** por documento + restauração | `saveSnapshot`, `listVersions`, `restoreVersion` |
| Editor | desfazer/refazer **100** passos, coalescência **1200 ms** | `editor-state.ts` |
| Concorrência | conflito entre abas recusado, não sobrescrito | `assertRevision` |
| Testes de tema (baseline desta análise) | **92 passando** em 4 arquivos | `npx vitest run tests/theme-*` → 13,8 s |

**Conclusão do inventário:** a fundação está pronta e testada. Qualquer plano que proponha "criar um novo motor do zero" joga fora 92 testes verdes e um modelo comercial já precificado.

---

## 2. Matriz de paridade: Shopify OS 2.0 × NextLevel hoje

Legenda: ✅ existe e é equivalente · 🟡 existe parcialmente · ❌ não existe.

| Capacidade Shopify OS 2.0 | Hoje | Evidência / Lacuna |
|---|---|---|
| Seções reordenáveis com blocos aninhados | ✅ | `Template` = `sections` + `order`; blocos com `blockOrder` |
| Schema de ajustes por seção (`{% schema %}`) | ✅ (centralizado) | `SectionSchema` em `sections.ts` — 15 tipos, grupos, `minLevel` |
| Presets ("Adicionar seção" já preenchida) | ✅ | `SectionSchema.presets` + `addSection(preset)` |
| Limite de blocos por seção | ✅ (por nível) | `BlockDef.maxByLevel` + `blockLimit()` |
| Section groups (header/footer globais) | ✅ | `ThemeGlobals.header/footer` |
| Rascunho, publicação, histórico e rollback | ✅ | `store.ts` (20 versões, restauração) |
| Editor visual com prévia ao vivo | ✅ | `theme-editor/*`, `preview-bridge.tsx`, `isPreviewMode` |
| "Testar tema com meus produtos" | ✅ (além da Shopify) | `tryingTheme` em `try.ts` |
| Loja de temas, licença, instalação | ✅ (além da Shopify) | `catalog.ts`, `install.ts`, `license.ts`, `entitlements` |
| Níveis de recurso por tema (N1–N4) | ✅ (além da Shopify) | `levels.ts`, `policy.ts` |
| Seções em **todas** as rotas (blog, busca, 404, listas) | ❌ | `PAGE_KINDS` = 4; sem rota de busca/404 próprias |
| **Templates alternativos por entidade** | ❌ | Não há `product.<modelo>` / `collection.<modelo>` |
| **Dynamic sources (metafields/metaobjects)** | ❌ | Ajustes são campos fixos; refs `product`/`collection` só por id |
| **Section Rendering API (AJAX por seção)** | ❌ | Nenhuma ocorrência de `sections=` / `renderSection` |
| **App blocks / extensões de terceiros** | ❌ | `SectionSchema.module` é módulo interno, não extensão externa |
| **Theme settings ampliado** (tipografia, espaçamento, largura) | 🟡 | `ThemeStyle` tem 8 campos (`DEFAULT_STYLE`) |
| Mídia com transformação (`?width=`, srcset, mobile) | 🟡 | Existe `avif.ts`/`shots.ts`, mas auditoria aponta `background-image` e base64 (A08, A10) |
| i18n / locales do tema | ❌ | Textos pt-BR fixos nos schemas e componentes |
| Empacotamento com versão + migração de ajustes | 🟡 | `pacotes/*.json` sem `version`/`changelog`/`migrations` |
| Gate de acessibilidade automatizado | 🟡 | `axe-core` instalado, sem teste de a11y dedicado |
| Gate de performance no CI | 🟡 | Evidência Lighthouse em `evidencias/e6/`, sem script no `package.json` |

---

## 3. Gaps priorizados

Critério: **P0** destrava receita ou corrige limitação visível ao cliente final; **P1** amplia o teto de customização (aproxima da Shopify); **P2** dívida estrutural que cresce sozinha se não for paga agora.

### P0 — Templates alternativos por entidade

**Hoje:** a loja tem exatamente um modelo de página de produto e um de coleção. Um lojista com 5 linhas de produto não consegue ter uma página "lançamento" diferente da "promoção".
**Shopify:** `product.<handle>.json`, `collection.<handle>.json`, e o seletor "Modelo de tema" no admin do produto/categoria.
**Impacto:** é a capacidade que mais vende tema premium; sem ela, N3/N4 competem com N2 só por enfeite.
**Solução:**
- Modelo de dados: `templates` passa a ter `variants: Record<PageKind, Record<slug, Template>>` para `product` e `collection` (chave = id da categoria/produto, não slug, para sobreviver a renomear).
- Resolução: `resolveTemplate(db, store, page, { entityId })` — 1º variante da entidade, 2º modelo padrão da página, 3º tema convertido (`templateFromLegacy`).
- Política: criar variante é capacidade `appearance.advanced` (N3+); **usar** variante já publicada nunca é bloqueado (compatibilidade, `policy.ts` §4).
- Editor: seletor de "modelo desta categoria" no editor de coleção, com "herdar do padrão".
**Aceite:**
- Teste: publicar variante de coleção e verificar que `/store/x/catalog?category=a` usa a variante e `?category=b` usa o padrão.
- Teste: apagar a variante volta a loja ao padrão sem erro de render.
- Migração aditiva, sem alterar a tabela existente.

### P0 — Seções em todas as rotas

**Hoje:** `PAGE_KINDS = ["home","product","collection","cart"]`.
**Shopify:** todas as rotas são templates (`search`, `404`, `list-collections`, `blog`, `article`, `page`).
**Impacto:** busca e 404 são as duas páginas com maior potencial de recuperação de venda e hoje são código fixo.
**Solução:** estender `PAGE_KINDS` com `search`, `not-found`, `page` (páginas livres já existem como `p:<id>`, mas usam o modelo de `home`). Cada nova página entra com `defaultTemplate()` próprio e seções permitidas por `pages: [...]`.
**Aceite:**
- `SECTION_SCHEMAS` de `search` só aceitam seções declaradas para `search`.
- Loja sem modelo de busca continua funcionando pela página atual (fallback obrigatório, sem quebra).

### P1 — Dynamic sources (metafields / metaobjects)

**Hoje:** ajustes são valores literais. Uma seção "banner" repete texto em 8 páginas manualmente.
**Shopify:** qualquer ajuste aceita "fonte dinâmica" (metafield de produto, coleção, loja; metaobject).
**Solução mínima viável (sem construir metaobjects agora):**
- Novo valor possível de ajuste: `{ $source: "store.name" | "product.title" | "product.price" | "collection.title" | "store.logo" }`.
- `resolveSettingValue(value, ctx)` puro, no domínio, chamado no `SectionList` antes de entregar ao componente.
- Editor: botão "conectar dado" nos campos `text`, `image` e `url`.
**Aceite:**
- Teste unitário: `{ $source: "product.title" }` renderiza o título do produto aberto e cai no `default` quando não há contexto.
- Teste: valor desconhecido não quebra a página (degrada para o default).

### P1 — Section Rendering API

**Hoje:** toda interação que muda conteúdo exige navegação.
**Shopify:** `GET /?sections=<ids>` devolve só o HTML das seções pedidas.
**Solução:** rota `src/app/store/[slug]/sections/route.ts` que resolve o template e devolve JSON `{ "<id>": "<html>" }`, com a mesma `policy` e o mesmo `SectionCtx`. Uso imediato: carrinho lateral, filtros de coleção, "carregar mais".
**Aceite:**
- Resposta idêntica ao HTML renderizado no servidor para a mesma seção (teste de contrato comparando com `renderToStaticMarkup`).
- Seção oculta/inexistente retorna vazio, nunca 500.

### P1 — Mídia de verdade

**Hoje (auditoria A06–A08, A10):** base64 no banco, validação só por assinatura, sem biblioteca, sem `srcset`, banner como `background-image`.
**Impacto:** trava o lojista em 80 imagens, piora LCP no celular (Core Web Vitals) e é o item que mais aparece em Lighthouse.
**Solução:**
- Interface `Storage` (`put/get/delete/url`) com adaptador local hoje e S3-compatível depois.
- `sharp` já é dependência: gerar `sm/md/lg` + AVIF/WebP na entrada (`avif.ts` já existe).
- Componente único `<StoreImage>` (foco, mobile, `srcset`, `sizes`, `priority` só no primeiro).
**Aceite:**
- Lighthouse mobile ≥ 90 em home e produto das 7 lojas de demonstração.
- Nenhum `<img>` de seção sem `alt` ou marcado `decorative` (teste de lint próprio).

### P2 — Co-localização de seções (dívida estrutural)

**Hoje:** `sections.ts` tem **54 KB** num arquivo só; os componentes estão em 6 arquivos (`sections.tsx`, `premium.tsx`, `banners.tsx`, `navigation.tsx`, `trust.tsx`, `negocio.tsx`).
**Shopify:** cada seção é uma pasta com schema + template + CSS.
**Solução:** `src/components/storefront/sections/<type>/` com `schema.ts`, `Section.tsx`, `index.ts` gerado; `sections.ts` passa a reexportar (compatibilidade total de import).
**Aceite:** zero mudança de comportamento; 92 testes continuam passando; um único arquivo de índice gerado.

### P2 — i18n do tema

**Solução:** extrair rótulos dos schemas para `src/lib/themes/i18n/pt-BR.ts` com chaves estáveis, e permitir `locale` na loja. Não traduzir conteúdo do lojista — só o vocabulário do tema ("Comprar agora", "Adicionar ao carrinho").
**Aceite:** trocar `locale` muda rótulos do tema e não muda textos digitados pelo lojista.

---

## 4. Arquitetura-alvo

Princípio: **um dono por decisão**. Nada de regra duplicada entre editor, servidor e render — o que já é a marca do `policy.ts`.

```
src/lib/themes/
  types.ts          (contratos: SettingValue ganha DynamicValue; Template ganha variants)
  sections/         (NOVO: um schema por arquivo, co-localizado)
    index.ts        (gerado: SECTION_SCHEMAS + sectionSchema())
    hero.ts
    product-main.ts
    ...
  dynamic.ts        (NOVO: resolveSettingValue puro)
  variants.ts       (NOVO: resolução de modelo alternativo por entidade)
  sections-api.ts  (NOVO: payload do Section Rendering)
  i18n/pt-BR.ts     (NOVO)
src/components/storefront/sections/
  <type>/Section.tsx  (NOVO padrão; migração incremental)
  index.tsx           (SECTION_COMPONENTS — continua sendo o registro)
src/app/store/[slug]/sections/route.ts  (NOVO)
```

### 4.1 Contrato de fonte dinâmica (`dynamic.ts`)

```ts
export type DynamicSource =
  | "store.name" | "store.logo" | "store.phone"
  | "product.title" | "product.price" | "product.image" | "product.url"
  | "collection.title" | "collection.image" | "collection.url";

export type DynamicValue = { $source: DynamicSource };
export const isDynamic = (v: unknown): v is DynamicValue =>
  typeof v === "object" && v !== null && "$source" in (v as Record<string, unknown>);

/** Resolve no servidor, antes do componente. Nunca lança: fonte inválida cai no default do schema. */
export function resolveSettingValue(
  value: unknown,
  fallback: string | number | boolean,
  ctx: { store?: { name?: string | null; logo?: string | null; phone?: string | null };
         product?: { name: string; priceCents: number; slug: string };
         collection?: { name: string; slug: string } }
): string | number | boolean;
```

Regra de ouro: **o componente de seção nunca sabe que existe fonte dinâmica.** Ele continua recebendo `string | number | boolean`.

### 4.2 Modelo alternativo (`variants.ts`)

```ts
/** Chave da variante: id da entidade (não slug). Sobrevive a renomear endereço. */
export type VariantKey = string;

export function resolveVariant(
  base: Template,
  variants: Record<VariantKey, Template> | undefined,
  entityId: string | null | undefined
): { template: Template; source: "variant" | "base" };

/** Direitos: criar/editar variante exige a capacidade; usar variante publicada, nunca. */
export function canEditVariant(ctx: EditingContext): Verdict; // delega a policy.ts
```

Persistência: nova tabela `theme_variants` (`store_id`, `page`, `entity_id`, `draft`, `published`, `revision`) — **aditiva**, no mesmo padrão de `0040_temas_modulares`. Nada é alterado nas tabelas atuais.

### 4.3 Section Rendering (`sections-api.ts` + rota)

```ts
export type SectionsPayload = Record<string, string>;

/** Mesma resolução de StorePage, reaproveitada — não uma segunda implementação. */
export async function renderSections(
  input: { slug: string; page: PageKind; ids: string[]; entityId?: string; draft?: boolean }
): Promise<SectionsPayload>;
```

Contrato: a rota **reutiliza** `getStorefront` + `resolveTemplate` + `SectionList`. Se a lógica for copiada, os dois caminhos divergem em 3 meses (foi o que a auditoria A13 pegou em preços duplicados). Aceite inclui teste comparando HTML.

### 4.4 app blocks (fase final, opcional)

Sem abrir marketplace agora. O caminho barato: permitir que um **módulo interno** registre seções fora do bundle (`SECTION_COMPONENTS[type] = lazy(...)`) e que `SectionSchema.requires` aceite `ext:<id>`. A `policy.ts` já tem o gancho `module` para isso; a mudança é de nomenclatura e de resolução de componente, não de arquitetura.

---

## 5. Execução em fases

Cada fase é independente, reversível e verificável. Nenhuma fase começa antes da anterior estar verde em `npm run verificar` (types + lint + testes).

| Fase | Entrega | Arquivos principais | Testes | Gate |
|---|---|---|---|---|
| **E1** | Fontes dinâmicas | `src/lib/themes/dynamic.ts`, ajuste em `SectionList` | `tests/themes-dynamic.test.ts` | 100% puro, sem React; fallback provado |
| **E2** | Templates alternativos por entidade | `variants.ts`, migração aditiva, `resolveTemplate`, editor de coleção | `tests/themes-variants.test.ts` | variante publicada nunca bloqueada; rollback de migração |
| **E3** | Seções em `search` e `not-found` | `PAGE_KINDS`, `defaultTemplate`, `sectionAvailability` | `tests/themes-pages.test.ts` | loja antiga continua igual (fallback) |
| **E4** | Section Rendering API | `sections-api.ts`, `src/app/store/[slug]/sections/route.ts` | `tests/themes-sections-api.test.ts` | HTML idêntico ao SSR |
| **E5** | Mídia: storage + `<StoreImage>` | `lib/media/*`, adaptador local, `sharp` na entrada | `tests/themes-media.test.ts`, e2e de imagem | Lighthouse mobile ≥ 90 nas 7 demos |
| **E6** | Co-localização de seções | `lib/themes/sections/*` + índice gerado | testes existentes (92) sem alteração | zero diff de comportamento |
| **E7** | i18n do tema | `lib/themes/i18n/*`, `locale` na loja | `tests/themes-i18n.test.ts` | conteúdo do lojista intacto |

### E1 — Fontes dinâmicas (começar por aqui)

Por que primeiro: é **código puro**, sem banco, sem UI, sem risco de migração — e destrava uma percepção imediata de "tema inteligente".
Passos:
1. Criar `dynamic.ts` com `isDynamic` + `resolveSettingValue` + tabela `SOURCES`.
2. Tipar `SettingValue` para aceitar `DynamicValue` (mudança localizada em `types.ts`).
3. Resolver em `SectionList` (um único ponto de entrada, antes de `Comp(...)`).
4. Testes: produto, coleção, loja, fonte inexistente, valor nulo, `default` do schema.
5. Editor: só depois, com botão "conectar dado" (mesma fase, passo opcional).

### E2 — Variantes (dinheiro)

Passos:
1. Migração `theme_variants` aditiva (só `CREATE TABLE`).
2. `variants.ts` puro + `resolveVariant`.
3. `resolveTemplate(..., { entityId })` com 3 níveis de fallback.
4. `policy.canEditVariant` delegando a `CAPABILITY_LEVEL` (reaproveitar `appearance.advanced`, sem inventar capacidade nova).
5. Editor: seletor "modelo desta categoria" com opção "herdar do padrão" (default).
6. Testes: variante por categoria, fallback, remoção, concorrência por `revision`.

### E3 — Rotas novas

Passos: `search` primeiro (a rota de catálogo já aceita `q`, então é reaproveitamento); `not-found` depois (mais sensível a SEO). `PAGE_LABEL` e `WRAP` (em `store-page.tsx`) precisam de entrada para cada nova página — esquecer `WRAP` quebra o layout, então o teste deve cobrir o mapa completo.

### E4 — Section Rendering

Passos: extrair a resolução de `StorePage` para uma função reutilizável (refatoração mínima, sem mudar comportamento), expor a rota, consumir no carrinho lateral. O teste de contrato compara `renderToStaticMarkup(<SectionList .../>)` com o HTML devolvido pela rota.

### E5 — Mídia

Passos: `Storage` + adaptador local (arquivo em disco hoje, S3 amanhã); geração de tamanhos com `sharp`; `<StoreImage>` com `srcset`/`sizes`/foco/mobile; migrar banners de `background-image` para `<picture>` com overlay por CSS. Só depois, migrar base64 existente em lote (script idempotente).

### E6 — Co-localização

Passos: mover schema para `lib/themes/sections/<type>.ts`; mover componente para `sections/<type>/Section.tsx`; gerar índice; manter `sections.ts` e `SECTION_COMPONENTS` reexportando. Fazer por família (7 lotes), não tudo de uma vez.

### E7 — i18n

Passos: catálogo de chaves `theme.*`; substituir literais nos schemas; `locale` na loja; fallback pt-BR.

---

## 6. Riscos e mitigação

| Risco | Prob. | Impacto | Mitigação |
|---|---|---|---|
| Duplicar regra entre editor, servidor e render | Alta | Alto | Toda regra nova nasce em módulo puro + `policy.ts`; render só consome |
| Migração quebrar lojas ativas | Média | Alto | Migração aditiva; testes de "loja antiga continua igual" (padrão da auditoria) |
| Variante órfã após apagar categoria | Média | Médio | Chave por id + limpeza no `onDelete` da categoria + fallback silencioso |
| `sections.ts` (54 KB) gerar conflito de merge | Alta | Médio | Fase E6 por família; índice gerado (não editado à mão) |
| Fonte dinâmica em campo que não aceita (ex.: `range`) | Média | Baixo | `SOURCES` declara os tipos de campo compatíveis; validação no save |
| Lighthouse piorar com `<StoreImage>` | Baixa | Médio | `priority` só no primeiro; e2e medindo LCP antes/depois |
| Escopo crescer para "marketplace de apps" | Média | Alto | App blocks ficam fora do plano (4.4 é só desenho, não compromisso) |

---

## 7. Invariantes que o plano respeita (normas já vigentes no repo)

1. **Domínio puro**: regra em `src/lib/**` sem React/Next (como `policy.ts`, `template.ts`).
2. **Política única**: permissão só em `policy.ts`; nada de `if (level >= 3)` espalhado.
3. **Design system**: componente não conhece marca; lê `--ds-*` (`docs/design-system`). Cor de tema vem de `ThemeStyle`, não de hex no componente.
4. **Sem promessa falsa** (auditoria A11/A12): preset não escreve "frete grátis" nem depoimento de exemplo como se fosse real.
5. **Compatibilidade**: direito já vendido nunca é retirado (`ESPECIFICACAO.md` §4).
6. **Rollback**: migração aditiva + restauração pelo histórico.
7. **Acessibilidade**: contraste WCAG AA (testes de design system) e `alt` obrigatório.
8. **Liberação comercial**: a skill `tema-pago` continua valendo para `release: "released"` — este plano desenvolve, não libera.

---

## 8. Checklist de aceite — "paridade Shopify OS 2.0"

- [ ] Loja consegue escolher um modelo diferente para uma categoria (`collection.<modelo>`).
- [ ] Loja consegue escolher um modelo diferente para um produto (`product.<modelo>`).
- [ ] Busca e 404 têm modelo editável, com fallback para lojas antigas.
- [ ] Ajuste de texto/imagem/link aceita fonte dinâmica (loja, produto, coleção).
- [ ] Uma seção pode ser recarregada por AJAX sem refresh (carrinho lateral).
- [ ] Toda imagem de seção tem `srcset` + mobile + `alt`, com LCP ≥ 90 no celular.
- [ ] Cada seção tem schema e componente na mesma pasta, com índice gerado.
- [ ] Rótulos do tema traduzíveis sem tocar no conteúdo do lojista.
- [ ] `npm run verificar` verde, com os 92 testes atuais intactos.
- [ ] Nenhuma loja ativa perde configuração em nenhuma fase.

---

## 9. Ordem recomendada (próximos 3 passos)

1. **E1** — `dynamic.ts` + testes (puro, rápido, sem risco).
2. **E2** — migração `theme_variants` + `resolveVariant` + teste de fallback.
3. **E4** — Section Rendering (habilita carrinho lateral e filtros; depende de E1 para o contexto, não de E2).

> Documento vivo: cada fase concluída deve acrescentar aqui a evidência (comando + resultado), no mesmo formato de `AUDITORIA.md`.

---

## 10. Registro de execução

### E1 — Fontes dinâmicas — concluída em 22/11/2026

**Entregue**

| Arquivo | Conteúdo |
|---|---|
| `src/lib/themes/dynamic.ts` | 11 fontes (`DYNAMIC_SOURCES`), `isDynamic`, `isDynamicSource`, `sourcesForKind`, `resolveSettingValue`, `resolveSettings`. Puro: sem React/Next. |
| `tests/themes-dynamic.test.ts` | 9 testes: literal, loja, produto (preço formatado e número), categoria, ausência de contexto, fonte desconhecida, mapa sem mutação, compatibilidade de tipos de campo. |
| `src/components/storefront/sections/index.tsx` | Resolução ligada no ponto único (`SectionList`), antes de `Comp(...)`. Componente continua recebendo `string \| number \| boolean`. |

**Verificação**

| Comando | Resultado |
|---|---|
| `npx vitest run tests/themes-dynamic.test.ts` | **9/9 passando** (3,9 s) |
| `npx vitest run tests/theme-engine tests/theme-render tests/theme-store tests/theme-install tests/themes-dynamic` | **101/101 passando** (92 anteriores + 9 novos) |
| `npx eslint src/lib/themes/dynamic.ts tests/themes-dynamic.test.ts --max-warnings=0` | sem aviso |
| `npx tsc --noEmit` | sem erro |

**Decisão de sequenciamento (ajuste consciente ao plano)**

`SettingValue` **não** foi ampliado nesta fase. Ampliar o tipo agora obrigaria todos os componentes de seção a tratar `object`, sem nenhum ganho de comportamento — a resolução acontece antes do componente. O tipo armazenado será ampliado na fase do editor (E1.5), junto com a gravação real de `{ $source }` e a validação em `normalizeTemplate`. O contrato público já está pronto (`isDynamic` distingue os dois formatos).

**Pendências para fechar E1 no produto**

1. Editor: botão "conectar dado" nos campos `text`, `image`, `url` e `number` (usar `sourcesForKind`).
2. `normalizeTemplate`/`settings.ts`: aceitar e validar `{ $source }` ao salvar (hoje só valores literais passam).
3. Teste de integração: seção com fonte dinâmica renderizada via `SectionList` dentro de `theme-render.test.tsx`.

### E2.1 — Modelo alternativo por entidade (contrato, sem migração) — concluída em 22/11/2026

**Entregue**

| Arquivo | Conteúdo |
|---|---|
| `src/lib/themes/variants.ts` | `resolveVariant`, `isUsableTemplate`, `variantIds`, `setVariant`, `removeVariant`, `inheritsBase`. Chave = **id** da entidade (não slug). Variante vazia/inválida = herda o padrão (nunca deixa página em branco). |
| `src/lib/themes/store.ts` | `resolveTemplate` ganhou `entityId` e `variants` **opcionais**; retorno ganhou `variantOf`. Sem variante, retorno idêntico ao anterior. |
| `src/lib/themes/version.ts` | `THEME_ENGINE` (contrato `1.1.0` + capacidades), `hasEngineCapability`, `missingCapabilities` — base do caminho de atualização dos pacotes de tema. |
| `tests/themes-variants.test.ts` | 9 testes: herança, variante própria, variante vazia, órfã, set/remove sem mutação, lista, versão e capacidades. |

**Verificação:** 6 arquivos de tema → **110/110 testes**, `tsc --noEmit` sem erro, `eslint --max-warnings=0` limpo, `next build` concluído (62 páginas estáticas geradas).

**Por que sem migração:** publicar hoje exige risco zero. A tabela `theme_variants` e o seletor no editor entram na versão 1.1 (migração aditiva), com teste de fallback e concorrência.

### Direção visual verificada em navegador (22/11/2026)

Build de produção em `http://localhost:3100` (modo demonstração, PGlite em memória). Cinco verificações, **5/5 aprovadas**, 0 erros de console e 0 respostas 4xx/5xx. Evidências em `C:\ux-evidence\nextlevel\`.

| Tela | Resultado | Observação de direção |
|---|---|---|
| `/temas` | 26 cartões em 3 colunas, miniaturas carregadas (26/26), filtros por nível e família, preço legível | Vitrine comercial pronta; miniaturas abaixo da dobra são lazy (flash branco sem rolagem) |
| `/store/mantos-shop` | Header + carrinho, hero em 2 colunas, faixa de confiança, chips, 2 grades com preço | Fotos de produto são **ilustrações SVG** por cor de time — não fotografia real |
| `/store/mantos-shop/catalog` | 12 produtos, busca e 6 filtros funcionais, alvos ≥44 px | Falta controle de **ordenação**; busca só aplica no Enter |
| Produto | Galeria, preço, CTA acima da dobra | 4 miniaturas estáticas/repetidas; **sem seletor de cor** |
| Mobile 360 | Sem rolagem horizontal, sem texto cortado, alvos ≥44 px | Grade fica em 2 colunas; balão de chat cobre o link "Ver tudo" |

**Backlog visual que nasce desta verificação** (entra como P1/P2, sem bloquear o release): seletor de cor no produto · miniaturas reais por variação · ordenação no catálogo · busca com debounce · reposicionar o balão de chat · `loading="eager"` nas 3 primeiras linhas da galeria · decisão sobre foto real de produto.

