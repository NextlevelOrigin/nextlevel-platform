# Levantamento: visual system dos painéis — Frentes A e B

Leitura somente. Nenhum arquivo foi alterado, nenhum servidor ou build foi executado. Fonte: pasta `default` e worktree `.kilo/worktrees/origin-loja-virtual`.

## Relatório rápido (esqueleto)

| Item | Valor |
|---|---|
| Pasta | `/home/nextlevelbr/workspace/default` |
| Branch | `claude/wonderful-cannon-5o38v5` (branch de publicação no Render) |
| Último commit | `3285c5a6 docs: atualiza AGENTS.md com contrato do Origin Core` |
| Working tree | Há modificações não commitadas em `DECISIONS.md`, `kilo.jsonc`, `novidades.json` e arquivos novos não rastreados (reports, scripts hub, protótipos) |
| Verificação | Não rodada nesta sessão (pende de pauta aprovada pelo dono — regra 0) |
| Publicações hoje | Não mensurado ainda; conferir com `scripts/ver-estado.ps1` |

**O que estou fazendo agora:** levantamento de leitura do visual system dos painéis, com foco em (A) Loja Virtual + WBuy + Módulos + ORIGIN e (B) Portal da Agência Up Clics.

**O que depende de você:** nada para este levantamento. Para qualquer execução (criar tela, mudar cor, publicar), preciso da **pauta do dia aprovada** e, para publicar, **autorização separada e explícita** (regra do dono, 23/11/2026).

**Próximo passo:** você revisar este levantamento e dizer qual frente abre primeiro; então monto a pauta do dia com ordem, risco e custo.

---

## 1. Tokens e CSS base

Não existe `tailwind.config.*`. O Tailwind vem pelo plugin PostCSS.

### `postcss.config.mjs`
```js
const config = { plugins: { "@tailwindcss/postcss": {} } };
export default config;
```

### `next.config.ts`
Sem tema do Tailwind. Só `allowedDevOrigins`, `serverExternalPackages` (`pg`, `@electric-sql/pglite`) e cabeçalhos de segurança.

### `src/app/globals.css` (187 linhas)
- Importa camadas do design system: `tokens.css` (forma), `core.css`, `movimento.css`, `storefront.css`, `nextlevel.css`, `vida.css` (tudo em `src/design-system/`).
- `@theme inline` mapeia nomes antigos (`--background`, `--primary`, `--radius`, `--shadow`, `--font-sans`, etc.) para variáveis `--ds-*` do design system. **Cor e forma não vivem aqui; vivem em `src/design-system`.**
- Tokens de forma: `--radius-sm` (control-sm 10px), `--radius` (control 12px), `--radius-lg` (kpi 18px); sombras `--shadow-sm/md/lg` com cor `rgb(var(--ds-shadow-rgb) ...)`; fontes `--font-sans` / `--font-display` (ambas apontam para `--ds-font-ui` = Plus Jakarta Sans).
- Animações próprias: `nl-fade-in`, `nl-slide-in-right/left`, `nl-pop`, `nl-pulse-ring` (120–220 ms), desligadas com `prefers-reduced-motion`.
- `.sf-root` controla o tema da loja pública (variáveis `--sf-*` injetadas no layout da loja).
- Classes de utilidade: `.nl-scroll`, `.nl-touch`, `.nl-logo-dark/light`, `.ds-tema-escuro`, `.nl-display`, `.nl-headline`, `.nl-title`, `.nl-lead`, `.nl-caption`, `.nl-num`, `[data-density="compact"]`.
- Cabeçalho sobre herói escuro (`data-heroi-escuro`) com cores por marca: `--ec-*` (Commerce), `--nlg-*` (NextLevel grupo), `--bdc-*` (Brás).

### `src/design-system/tokens.css` (163 linhas)
- Fontes: `--ds-font-ui` = `var(--nl-font-display)`, "Plus Jakarta Sans", system-ui...; `--nl-font-display` e `--nl-font-text` (Inter) carregados via `localFont` no `src/app/layout.tsx` (pesos 200–800 e 400/700).
- Espaçamento: `--ds-space-1`..`--ds-space-10` (4px a 72px); `--ds-pad-content`, `--ds-pad-card`, `--ds-pad-section`.
- Dimensões: `--ds-side-w` 272px (colapsado 78px), `--ds-content-max` 1400px, `--ds-top-h` 64px, `--ds-public-w` 1200px, `--ds-public-header-h` 72px.
- Raios (família): `--ds-r-control` 12px, `--ds-r-control-sm` 10px, `--ds-r-field` 12px, `--ds-r-kpi` 18px, `--ds-r-card` 22px, `--ds-r-public-card` 24px, `--ds-r-dialog` 24px, `--ds-r-pill` 999px.
- Camadas z: `--ds-z-top` 40 … `--ds-z-toast` 140.
- Movimento: `--ds-ease`, durações fast/base/slow (120/200/250 ms), micro 180ms, enter 500ms; `--ds-rise` 14px, `--ds-lift-card` 3px, `--ds-lift-action` 2px, `--ds-stagger` 40ms; vidro `--ds-glass-blur` 16px.
- Sombras: `--ds-shadow-sm/md/lg` (forma fixa, cor `rgb(var(--ds-shadow-rgb) ...)`), `--ds-glass-shadow`.
- Ponte para nomes antigos: `--background`, `--surface`, `--primary`, `--border`, `--foreground`, `--sidebar-*`, `--radius`, `--shadow`, `--ease-standard`, `--dur-*`, `--viz-*`.
- Base do `body`: fonte `--ds-font-ui`, `--ds-fs-body` 1rem, linha 1.55, fundo `--ds-canvas`, texto `--ds-text`; foco visível 3px `--ds-ring`.

### `src/design-system/core.css` (492 linhas)
- Casca operacional: `.ds-app` (grid coluna lateral 272px + conteúdo), `.ds-side`, `.ds-item` (altura 42px), `.ds-top` (64px, vidro), `.ds-content` (máx. 1400px), `.ds-card` (raio 22px, sombra sm), `.ds-grid` (2/3/4 colunas), `.ds-kpis` / `.ds-kpi` (raio 18px, mín. 190px), `.ds-btn` (44px/12px, gradiente primária), `.ds-btn--ghost/--secondary/--danger/--sm`, `.ds-pill`, `.ds-empty`, `.ds-alert`, `.ds-field`/`.ds-input` (44px), `.ds-table`, `.ds-seg`, `.ds-hero`, `.ds-blade` (vidro com lâminas), `.ds-warm`, `.ds-enter`, `.ds-lift`.
- Diálogo `.ds-dialog` (raio 24px, sombra lg), gaveta `.ds-drawer`, scrim.
- Família pública: `.ds-pub`, `.ds-pub-header` (vidro, 72px), `.ds-pub-nav`, `.ds-pub-btn` (50px), `.ds-pub-section`, `.ds-pub-card` (raio 24px), `.ds-pub-footer`.
- Responsividade: sidebar some abaixo de 980px (aparece barra inferior móvel), grids se empilham em 640px/479px.
- **Capa (`.ds-app--capa`, D198):** faixa superior com degradê da cor de ação do tema, moldura de cantos 28px; usada pelo Master.
- **Faixa (`.ds-faixa`, D210):** controles em vidro, botão "Agente" com borda degradê rosa→lilas→violeta→azul e brilho animado (`--agente-*`), avatar com anel degradê, pílulas `--ds-negocio`.

### `src/design-system/movimento.css` (173 linhas)
- Assinatura "Subida" (D193): view transition da página (`nl-sobe`, 420 ms), barra de navegação no topo (`nl-barra-nav`), anel de carregamento (`nl-carga`, 112px), degraus (`nl-degraus`), linha de foco nos inputs, toast (`nl-toast-ok`).
- **IA/Maurício (D194–D197):** `.ia-botao` (flutuante 56px), `.ia-painel` (gaveta 420px), `.ia-dock` (coluna integrada 420px ao lado), `.crm-grade` (3 colunas), `.ia-destaque`, `.ia-grupo`, `.ia-balao`.
- **Vendedor 24h (D195):** `.vh-capsula` (pílula flutuante com brilho degradê igual ao botão Agente), `.vh-oferta`, `.vh-balao-cliente`.

### `src/design-system/nextlevel.css` (487 linhas)
- Tema `.nl` (réplica joias): serifada "Playfair Display" nos títulos, sans no corpo, dourado `#b08d57` como assinatura, fundo `#fffdfa`. Topbar, cabeçalho 92px, nav, trust-bar (4 colunas), categorias em círculo, cartão de produto, carrossel, banners dupla, faixas de categoria, frete, depoimentos, faixa Instagram, newsletter, rodapé, menu lateral móvel, hero, PDP completo, carrinho com barra resumo fixa. Raios de 2px (estilo joalheria), sombra `--nl-shadow`.

### `src/design-system/storefront.css` (378 linhas)
- Kit de vitrine `.sfk`: fontes display/texto/mono; escala editorial (`--sfk-t-hero` até 4.5rem); espaçamento 4px a 104px; raio 4px; sombra `--sfk-shadow`; cores derivadas de `--sf-*` (background #f7f4ef padrão, superfície branco, tinta #16150f).
- Componentes: `.sfk-hero-grid` (grade 12 colunas), `.sfk-marquee`, `.sfk-grid` (4→3→2 colunas), `.sfk-card` (produto, aspecto 3/4, ação rápida sobe no hover), `.sfk-btn` (mono, maiúsculo, 48px), `.sfk-tabs`, `.sfk-chips`, `.sfk-trust` (4 colunas), `.sfk-rating`, `.shop-toolbar`, `.shop-drawer` (sacola lateral), `.pdp` (grade 6/5, galeria fixa, barra de compra grudada no celular), `.editor-tema` (painel de editor de tema com tela de 430px).
- Editor de tema: seletor de cor, range, JSON prévia.

### `src/design-system/vida.css` (64 linhas)
- Painéis com vida (D331): `.vida-num` (cartão de número com família de cor `--vida-*`: dinheiro/pedidos/clientes/visitas/crescimento/festa), `.vida-linha/área/fatia/trecho/coluna/chega` (gráficos que se desenham), `.vida-aovivo` (ponto pulsante), `.vida-abas`, `.vida-abertura-img`. Cores vêm de `themes.ts` (`CORES_VIDA`).

### Contrato de tema: `src/design-system/themes.ts` (252 linhas)
- `THEME_KEYS`: `nextlevel`, `commerce`, `superdrop`, `bras`, `creators`, `china`, `play`, `cargas`.
- `THEME_INPUTS`: cada tema define `light`/`dark` com canvas, ink, surface, primary, link, accent, reflection, sideBg, ring. Cores das marcas vêm de `src/lib/marcas/nextlevel-ecommerce.ts` (EC) e `src/lib/marcas/bras-digital-club.ts` (BDC); o grupo NextLevel usa `CAPA` (roxo) e `NL` (turquesa).
- `deriveColors` calcula surface, surface2, text, muted, line, line2, soft, accentSoft, primaryContrast/hover, band, side roles, vidro (`glass`, `glassSolid`, `glassBorder`, `glassHighlight`, `ambient`), `shadowRgb`, `heroFrom/To`.
- `themeCss(key)` emite variáveis `--ds-*` no `<html data-ds-theme>`; `themeAreaCss` para áreas com seletor mais forte; `themePreviewCss` para galeria de temas (`[data-ds-preview]`).
- `READABLE_PAIRS`: pares garantidos WCAG AA (ex.: ink/canvas 7, link/surface 4.5, primaryContrast/primary 4.5).
- `CORES_VIDA` e `AGENTE_DEGRADE` (degradê Hostinger: rosa/lilas/violeta/azul, fundo `#0c0718`); `DATAVIZ_SERIES` (6 cores de gráfico).

### `brand-system-v2/` (sistema de cores v2, aprovado, ainda não adotado no código — depende de proposta)
- `tokens.css` (490 linhas): 7 marcas com escalas 50–950 (nextlevel #F5BC00, commerce #2F81F4, superdrop #2D9E3B, creators #D44790, play #A15EDD, chinahub #00979D, bras #D35C00); neutros claro/escuro (`--canvas` #F4F1E9 / #0B1427, `--surface`, `--text-primary`, `--border`...); papéis de marca `--brand-primary/on-primary/hover/active/soft/text/indicator/mark/focus-ring` para claro e escuro.
- `tokens.json` (1313 linhas): mesmos tokens em formato Design Tokens (`$value`, `$type`).
- `paletas.json`: hex + OKLCH de tudo, pares de contraste avaliados (ex.: commerce claro brand-text/surface 6.67:1 aprovado).
- `LEIA-ME.md`: como usar (`data-brand` + `data-theme`), quais arquivos de logo usar (assinatura-completa / compacta / monograma), integração HTML/CSS, nota: adotar v2 significa levar `paletas.json` para temas em `src/design-system/themes.ts` — **não feito ainda**.
- `ferramentas/prancha.html`: prancha de cores v2 (2400px, claro/escuro lado a lado).
- Pastas: `logos/<marca>/{claro,escuro,monocromatico}/`, `favicons/`, `comparativo.png`, `contrastes.csv` (244 pares).

---

## 2. Frente A — Loja Virtual (WBuy), Módulos e ORIGIN

### Loja virtual — rotas e páginas (`src/app/`)

| Arquivo | O que faz |
|---|---|
| `src/app/store/[slug]/page.tsx` | Home da loja pública; redireciona para `/twig` se o tema for legado. |
| `src/app/store/[slug]/layout.tsx` | Shell da loja: injetou variáveis `--sf-*` (cores do tema da loja), `SectionList` do cabeçalho e rodapé, `CartProvider`, `ChatDaLoja` (só Commerce), `ContadorDeVisitas`, `PixelMeta`, `ListaDeEspera`, `FaixaBlackLoja`, `NextLevelSignature` fixa no rodapé. |
| `src/app/store/[slug]/catalog/page.tsx` | Catálogo com busca, filtro de preço e ordenação. |
| `src/app/store/[slug]/product/[productSlug]/page.tsx` | Página do produto com relacionados ("compre junto"). |
| `src/app/store/[slug]/cart/page.tsx` | Carrinho. |
| `src/app/store/[slug]/checkout/page.tsx` | Checkout: `CheckoutForm` (ou `DemoCheckout` para vitrine de tema), verifica `lojaAceitaCartao`, lembrete de carrinho abandonado só em loja independente. |
| `src/app/store/[slug]/order/[id]/page.tsx` + print | Detalhe e impressão do pedido do cliente. |
| `src/app/store/[slug]/acompanhar/page.tsx` | Acompanhamento de pedido. |
| `src/app/store/[slug]/proposta/[token]/page.tsx` | Proposta/link de pagamento. |
| `src/app/store/[slug]/carrinho/voltar/[token]` e `sair/[token]` | Retornar/sair do carrinho via token. |
| `src/app/store/[slug]/[...resto]/page.tsx` | Páginas livres do site (NB2). |

### Loja virtual — componentes (`src/components/storefront/`)

`store-page.tsx` monta a página a partir do modelo JSON (publicado ou rascunho na prévia), carrega catálogo, globais, produtos relacionados e serviços públicos. Principais componentes:
- `sections/` — `sections.ts` (renderiza `SectionList`), `types.ts`, `banners.tsx`, `navigation.tsx`, `trust.tsx`, `premium.tsx`, `negocio.tsx`
- `product-card.tsx`, `product-gallery.tsx`, `buy-box.tsx`, `quick-view.tsx`, `hero-motion.tsx`, `countdown.tsx`, `welcome-coupon.tsx`, `pix-panel.tsx`, `calcular-frete.tsx`, `stock-alert-form.tsx`, `review-form.tsx`, `formulario-orcamento.tsx`, `contador-de-visitas.tsx`, `pixel-meta.tsx`, `lista-de-espera.tsx`, `chat-da-loja.tsx`, `atacado-no-card.tsx`, `faixa-black-loja.tsx`, `integracoes-loja.tsx`, `maioridade.tsx`, `barra-do-mix.tsx`, `matriz-do-modelo.tsx`, `order-journey.tsx`, `slideshow.tsx`, `banner-carousel.tsx`, `banner-video.tsx`, `sort-select.tsx`, `sf-button.tsx`, `preview-bridge.tsx`.

### Modelo de temas da loja (`src/lib/themes/`)

| Arquivo | Conteúdo |
|---|---|
| `sections.ts` | `SECTION_SCHEMAS`: ~40 tipos de seção (announcement-bar, header, hero, trust-bar, category-chips, product-showcase, product-grid, promo-banners, hero-banner, banner-duo, banner-strip, banner-mosaic, hero-layers, hero-immersive, nav-cards, image-tiles, category-banner, welcome-coupon, store-about, services-grid, contact-info, lead-form, work-gallery, product-main, product-tabs, product-related, collection-header, collection-grid, cart-main, security-seals, faq, testimonials, lookbook, countdown, cta-banner, image-with-text, rich-text, slideshow, video-hero, image-hero, header-plus, arena-hero, jersey-hero). Cada uma tem settings, blocos, presets, região (header/content/footer), página, nível mínimo (`requires`), família (ex.: arena-hero só família "sport"). |
| `types.ts` | `PageKind` = home/product/collection/cart; `SettingDef`, `BlockDef`, `SectionSchema`, `Template`, `ThemeStyle`, `ThemeGlobals`, `LIMITS` (40 seções, 24 blocos). |
| `template.ts` / `store.ts` / `policy.ts` | Normalização de templates, rascunhos, publicação e políticas do tema (referenciados por Origin). |

### ORIGIN — motor de blocos e IA (worktree `.kilo/worktrees/origin-loja-virtual/src/lib/nextlevel-origin/`)

#### `departments.ts` (365 linhas — lido na íntegra)
- `OriginDepartmentKey` = `"home"` \| `"collection"` \| `"product"` \| `"cart"` \| `"globals"`.
- `OriginLayoutKind`: `single-column`, `sidebar-grid`, `gallery-sidebar`, `form-summary`, `chrome`.
- `DEPARTMENT_REGISTRY`: contrato v1 travado para a Onda 1, alinhado 1:1 a `SECTION_SCHEMAS`:
  - `home`: rota `/`, layout single-column, até 12 seções, exige hero; permite hero, trust-bar, category-chips/grid, product-showcase/grid, promo-banners, banner-duo/strip/mosaic, nav-cards, image-tiles, welcome-coupon, image-with-text, rich-text, testimonials, faq, lookbook, countdown, cta-banner, security-seals, store-about, services-grid, contact-info, lead-form, work-gallery.
  - `collection`: `/catalog` e `/catalog/[categoria]`, sidebar-grid, exige collection-header + collection-grid.
  - `product`: `/product/[slug]`, gallery-sidebar, exige product-main.
  - `cart`: `/cart`, form-summary, exige cart-main.
  - `globals`: `*`, chrome, exige header/header-plus + footer; permite announcement-bar, header, header-plus, footer, whatsapp-float.
- `validateDepartmentTemplate(dept, sectionTypes)`: valida limite de seções, seções conhecidas/permitidas e grupos obrigatórios.
- `ECOSYSTEM_MODULES` (catálogo unificado de módulos, visibilidade total): sites, loja_virtual, pagamentos, frete, diagnostico_ia, origin (chat agêntico, "novo"), business, gestao, analytics, marketing (beta), atacado (beta), portal_cliente (em_breve Dez/2026), pdv, marketplaces (beta), api_webhooks, multiloja (em_breve Jan/2027), whitelabel (em_breve Jan/2027), implantacao. Cada um com `minPlan` (Começo/Crescer/Performance/Network/Sob medida) e `originReady` (sim/parcial/não).
- `SEGMENT_BLUEPRINTS` (8 segmentos: ecommerce, sport, moda, beauty, casa, conecta, atacado, servicos): cores primária/destaque, textos padrão de hero, módulos recomendados. `inferSegmentKey(text)` deduz segmento do prompt.
- `PLAN_RANK` / `PLAN_DISPLAY_NAME`: Começo R$ 97, Crescer R$ 297, Performance R$ 897, Network R$ 1.997, Sob medida R$ 2.500+.

#### `schemas.ts` (72 linhas — lido na íntegra)
- `originActionSchema` (discriminated union por `op`): `criar_bloco` (department, sectionType, index, settings, blocks), `editar_bloco` (sectionId, settings), `remover_bloco` (sectionId), `reordenar_secoes` (order), `ajustar_estilo` (style: primary, accent, radius 0–32, buttons "solid"\|"outline", quickView, animations).
- `originPlanSchema`: summary, segment, estimatedNlt, source ("llm"\|"deterministic"), actions (1–30), warnings.
- `originPlanRequestSchema`: prompt (3–1000), departments, segmentHint.

#### `engine.ts` (231 linhas)
- `applyOriginPlan(current, plan)`: aplica determinístico sobre páginas (home/collection/product/cart) e globais, valida cada departamento via `validateDepartmentTemplate`, normaliza com `normalizeTemplate` / `normalizeGlobals`. Devolve `next`, `changedDepartments`, `appliedCount`, `issues`. Nunca publica sozinho.

#### `planner.ts` (273 linhas)
- `generateOriginPlan(req, ctx)`: usa IA (`conversar`) quando `fonteIa` disponível, senão motor determinístico por segmento (`buildDeterministicActions`). Determinístico monta: globals (ajustar_estilo com cores do segmento, announcement-bar, whatsapp-float); home (hero ou arena-hero para sport, trust-bar, category-chips, product-showcase, welcome-coupon condicional, faq condicional, security-seals); collection (collection-header + collection-grid); product (product-main, product-tabs, product-related, security-seals); cart (cart-main, product-showcase "Complete seu pedido", security-seals). estimatedNlt = ≥5 ou actions×2.

#### `publish.ts` (100 linhas)
- `loadOriginDocumentState(db, storeId, {draft})`, `applyOriginPlanToDraft(...)` (aplica em rascunhos, nunca publica automaticamente, devolve `previewUrl` = `/store/${slug}`), `publishOriginDrafts(...)` (publica todos os rascunhos em transação atômica com `expected` revisions e `revalidatePath` de `/store/${slug}` e `/merchant`).

#### Rotas da API ORIGIN (worktree, só existem lá)
- `src/app/api/origin/plan/route.ts` (POST): `getSession` → `assertStoreAdmin` → `requireStoreId` → valida `originPlanRequestSchema` → `generateOriginPlan` → registra uso de IA se LLM. `export const dynamic = "force-dynamic"`.
- `src/app/api/origin/apply/route.ts` (POST): valida `originPlanSchema`, aplica ao rascunho via `applyOriginPlanToDraft`, define cookie `PREVIEW_COOKIE`.
- `src/app/api/origin/publish/route.ts` (POST): `publishOriginDrafts` com `label` e `expected` (home/collection/product/cart/globals).

> Nota: no `default` (branch de publicação) a pasta `src/app/api/origin/` **não existe**; o motor ORIGIN vive apenas na worktree `origin-loja-virtual`. Não há rotas Origin no ar.

### Referência WBuy (análiase de painel concorrente)
- `docs/referencias/wbuy-painel-notas.md` (356 linhas): 9 lotes de capturas do painel de parceiro oficial do dono. Entrada em 2 etapas, escolha de conta, visão geral personalizável, assistente de IA lateral, menu do usuário com "sair de todos os dispositivos", pedidos com status na linha e gaveta lateral, PDV com atalhos F2–F12 e leitor de código de barras, produtos com variações, categorias, clientes/grupos/aniversários, banners agendados, afiliados da loja, loja de aplicativos, calculadoras, configurações (loja em manutenção/lançamento), meu plano com anual e economia em reais, API/webhooks, comissão transparente, usuários com 2FA/IP, estatísticas (visitas, mais visitados, vendas por canal), "ver loja" com dois endereços. Cada item termina com "Nós hoje".
- `docs/prompts/racional-wbuy-ecommerce-superdrop.md` (408 linhas): 7 padrões (mesa de trabalho, loja de aplicativos, cobrança transparente, ferramentas, migrar sem medo, segurança visível, serviço dentro do painel); matriz item × nós hoje × lacuna × impacto × esforço; ondas W0 (confiança) → W1 (pedido na mesa) → W2 (medir a loja) → W3 (recuperar e vender mais) → W4 (migrar sem medo) → W5 (vitrine de módulos e ferramentas) → W6 (balcão, API, 2FA, afiliados, assistente). Estado: W0–W5 feitas/feitas em parte (D183–D188), W6a feita, W6b–W6e a fazer.
- `docs/prompts/melhorias-wbuy-prompt-engenheiro.md` (318 linhas): prompt mestre aprovado em D182 (27/10/2026); decisões do dono (ordem W0→W6, link de pagamento só com MP conectado, carrinho abandonado só e-mail, Pix direto/receber na entrega como módulo com baixa manual, calculadoras públicas = preço+margem e frete grátis, balcão sem impressora térmica v1, 2FA obrigatória para o Master na W0). Inclui schema do banco, domínio, telas, testes e e2e por onda.
- Provas de código da comparação: `src/lib/marcas/placar-seed.ts`, `src/lib/marcas/comparativo-ecommerce.ts`, `src/lib/finance/captacao-regras.ts` (WBuy listada como rival com planos Iniciante/Turbo/Expansão/Elite e taxas 1,5/1,25/1/0,7%).
- `docs/relatorios/COMPARATIVO-ECOMMERCE-X-WBUY-2026-10-27.md`: resultado da comparação.

### Protótipos/pranchas da Frente A (scripts/hub/public/prototipos/)
- `origin/index.html` — "Prancha — NextLevel Origin · Motor de Blocos e IA": mesa do Origin (blocos esquerda, tela centro, inspetor direita), camadas (Base/Segmento/Marca/Conteúdo/Campaign/Teste), tabela de consumo NLT (home 40–80, LP 30–60, produto 10–25, imagem 6), planos Essencial/Premium/Ultra/Enterprise, segurança (IA não escreve HTML/JS, não publica sozinha, não vaza tenant), roadmap 5 fases, legado (reaproveitar template/seções, congelar editor e Twig).
- `modulos-zero/index.html` — "Racional de módulos 0.1": 6 cockpits (internos, negócio/lojista, agência, parceiro, fornecedor, cliente final), módulo loja avançada (vitrine, catálogo, pedidos, PDV, checkout, frete, clientes, atendimento, marketing, analytics, integrações, confiança), 5 estados de lançamento (Novo/Beta/Em breve/Plano/Incluído), simulador de planos Launch/Momentum/Velocity/Enterprise, 6 regras do racional (todo módulo aparece, lançamento marcado, plano visível, sem dark pattern, beta com feedback, sem promessa falsa).
- `pranchas-zero/pranchas.css` (1220 linhas) — sistema de estilos dos protótipos `.nlp`: tema claro/escuro (`--bg`, `--card`, `--line`, `--text`, `--accent` #3b82f6), janela de aplicativo, lateral, menu, topo com busca e timer, KPIs com sparklines, grade de cartões, barras, donut, fila, tarefas, equipe, atividade, mapa, pedidos, dinheiro, toasts, paleta de comandos, abas móveis, gaveta IA (`.ia-sugestão`, `.ia-resposta`, `.ia-digitando`), seletor de aparência (cores e densidade), botão principal com brilho, assistente de IA (`.ia`), simulação de módulos (`.mod-card`, `.mod-lock`, `.plano-btn`), pranchas (`.nome-card`, `.plano-aio`, `.prancha-item`), estados (`.be-novo/beta/embreve/plano/incluído`).

---

## 3. Frente B — Portal da Agência Up Clics

**Achado importante:** a string "Up Clics" **não existe em nenhum arquivo** do repositório (grep retornou zero). Não há portal com esse nome. O que existe é o **painel da Agência** sob `/agencia/*`, com papel `AGENCY`, liberado pela chave `AGENCIAS_V1`. Se "Up Clics" for a marca/porta do cliente agência, ela ainda não está mapeada no código.

### Rotas da agência (`src/app/agencia/`)
| Arquivo | O que faz |
|---|---|
| `page.tsx` (280 linhas) | "Hoje na agência" (D313): cockpit do dono da agência com seção de abertura (`ds-hero`), números vivos (`NumeroVivo`), fila do dia (`filaDia` com ações: contatos sem resposta, pedidos do portal, cobranças atrasadas, atividades comerciais, peças atrasadas, aprovação de cliente), carga da equipe, vencimentos da semana, seus clientes, próximos lançamentos (visual de apresentação, Dez/2026–Fev/2027). Requer `requireRole("AGENCY")`. |
| `layout.tsx` (31 linhas) | `requireRole("AGENCY")`, `agenciasLigado()`, escopo da agência, modo demonstração, `RoleLayout` com banner de demo, ocultar itens por função, personalização de vocabulário (`vocabularioDaAgencia`), links "Pergunte ao Maurício" e "Aprender" no topo. |
| `agente/`, `aprender/` | Assistente/IA da agência e área de aprendizado. |
| `atendimento/` + `[id]/` | Pedidos de clientes pelo portal. |
| `clientes/` + `[id]/` | Carteira de clientes da agência. |
| `comercial/` + `[id]/` + `executivos/` | Funil comercial e oportunidades. |
| `contratos/` + `[id]/` + `novo/` | Contratos e propostas. |
| `crescimento/` | Crescimento da agência. |
| `equipe/` | Equipe. |
| `fila/` | Fila de produção. |
| `financeiro/` | Financeiro e cobrança. |
| `placar/` | Placar. |
| `producao/` + `[id]/` | Produção e prazos (esteira). |
| `roadmap/`, `semana/`, `solucoes/`, `trafego/` | Roadmap, semana, soluções, tráfego. |
| `personalizar/` | Personalização de nomes da agência (D340). |

### Lib da agência (`src/lib/agencias/`)
`producao.ts`, `fluxo.ts`, `comercial.ts`, `cobranca.ts`, `portal.ts` (`solicitacoesDaAgencia`), `captacao.ts` (`contatosSemResposta`), `acesso.ts` (`escopoDaAgencia`, `pode`, `agenciasLigado`), `clientes.ts` (`cockpitDaAgencia`, `hojeEmSaoPaulo`), `painel-vivo.ts` (`esteiraDoMes`, `fraseDaReceita`, `movimentoDaAgencia`), `gestao.ts` (`crescimentoDaAgencia`), `personalizacao.ts`/`personalizar.ts` (`vocabularioDaAgencia`), `demo.ts` (`movimentarDemo`).

### Componentes da agência (`src/components/agencia/`)
`producao` (`CartaoClienteMes`), `modo-demo` (`ChaveModoDemo`), `painel-vivo` (`EsteiraProducao`, `MovimentoAoVivo`, `ReceitaMeses`).

### Componentes compartilhados usados pela agência
- `src/components/vida/numero-vivo.tsx` (`NumeroVivo` — cartão de número com família de cor) e `src/components/vida/abertura.tsx` (`AnelMeta`, `FundoAbertura`).
- `src/components/app/role-layout.tsx` (203 linhas, lido na íntegra): shell dos painéis. Define `panelFor(session)` (master/supplier/dispatch/partner/lite/pro), `MERCHANT_GATES` (cadeados por recurso), monta `AppShell` com brand, itens de menu por função/papel, banner (suporte, barra ecossistema, faixa black), capa Master/parceiro/agência, botão Maurício (`BotaoMauricio`), `PainelTech`, `AreaTheme`, seletor de negócios, aviso de 2FA do Master. A agência usa a **mesma casca** da NextLevel Commerce (faixa roxa, marca do cliente no menu), sem visual novo próprio ainda (comentário no código: "Sem visual novo: faixa roxa e marca do cliente no menu").

### Outros layouts/shells dos painéis (hierarquia)
| Caminho | Papel |
|---|---|
| `src/app/layout.tsx` (59 linhas) | Layout raiz: `getBrand()`, `generateMetadata`/`generateViewport`, fontes Jakarta+Inter, `THEME_PREPAINT_SCRIPT` + `themeCss(themeKey)` + `brandCssVars(brand.code)` no `<head>`; `<body>` com `{children}` e `<Toaster />`. |
| `src/components/app/role-layout.tsx` | Shell compartilhado de todos os painéis autenticados (veio acima). |
| `src/app/master/layout.tsx` | Master do grupo (`NEXTLEVEL_MASTER`); aviso de 2FA obrigatória. |
| `src/app/merchant/layout.tsx` | Lojista da loja (STORE_OWNER): termos de uso, teste grátis, fatura, bloqueio por fatura, loja própria do fornecedor. |
| `src/app/commerce/layout.tsx` | Console administrativo Commerce (`scope="commerce-admin"`). |
| `src/app/agencia/layout.tsx` | Agência (mesma casca Commerce; links Maurício/Aprender). |
| `src/app/supplier/layout.tsx` | Fornecedor. |
| `src/app/business/layout.tsx` | Business. |
| `src/app/cliente/layout.tsx` | Portal cliente. |
| `src/app/partner/layout.tsx` | Parceiro. |
| `src/app/store/[slug]/layout.tsx` | Loja pública (`.sf-root`, `--sf-*`, cart, chat). |
| `src/app/theme-editor/layout.tsx` | Editor de tema. |
| `src/app/apresentacao/layout.tsx` | Apresentações. |
| `src/app/(portal)/layout.tsx` | Portal público institucional. |

### Dados/referências de agência multi-loja
- `src/lib/domain/entitlements.ts` — liga/desliga funções por loja (base da vitrine de módulos).
- `src/lib/domain/commerce-plans.ts` — planos e assinaturas.
- `src/lib/agencias/acesso.ts` — `agenciasLigado()` (chave AGENCIAS_V1), escopo da agência, permissões por função (`pode.editarClientes`, `pode.editarContrato`, `pode.trafego`, `pode.verValores`).
- `docs/prompts/serie-youtube-apresentacoes-comerciais.md` (linha 233) e `parceiros-regra-unica.md` — WBuy listada como parceiro/comparativo de planos (não é o portal Up Clics).

---

## 4. Hierarquia atual dos painéis (Shells/Layouts) e pranchas

### Árvore de shells/layouts
```
src/app/layout.tsx                          <- raiz (marca, fontes, temas, toaster)
  ├─ src/components/app/role-layout.tsx     <- shell compartilhado dos painéis autenticados
  │     ├─ src/components/app/app-shell.tsx  <- casca operacional (AppShell: lateral 272px, topo 64px, conteúdo)
  │     ├─ src/design-system/core.css        <- .ds-app, .ds-side, .ds-top, .ds-card, .ds-btn, .ds-pub*
  │     ├─ src/design-system/tokens.css      <- --ds-* (forma)
  │     ├─ src/design-system/themes.ts       <- --ds-* (cores por tema/marca)
  │     ├─ src/design-system/movimento.css   <- assinatura "subida", botão Agente, Maurício, dock, CRM
  │     ├─ src/design-system/vida.css        <- painéis com vida (numero-vivo, gráficos)
  │     ├─ src/design-system/storefront.css  <- vitrine da loja (.sfk)
  │     ├─ layouts por área:
  │     │   master/layout.tsx                <- Master do grupo (capa roxa D198, faixa, seletor de negócios)
  │     │   merchant/layout.tsx              <- Lojista (termos, teste grátis, fatura)
  │     │   commerce/layout.tsx              <- Console ADM Commerce (mesma casca, menu de administração)
  │     │   agencia/layout.tsx               <- Agência (mesma casca Commerce; links Maurício/Aprender)
  │     │   supplier/layout.tsx              <- Fornecedor
  │     │   business/layout.tsx              <- Business
  │     │   cliente/layout.tsx               <- Portal cliente
  │     │   partner/layout.tsx               <- Parceiro
  │     │   store/[slug]/layout.tsx          <- Loja pública (.sf-root, --sf-*)
  │     │   theme-editor/layout.tsx          <- Editor de tema
  │     │   apresentacao/layout.tsx          <- Apresentações
  │     │   (portal)/layout.tsx              <- Portal público institucional
```

### Camadas de tema/design system
1. `src/design-system/themes.ts` — contrato de cores por tema (`nextlevel`, `commerce`, `superdrop`, `bras`, `creators`, `china`, `play`, `cargas`); claro/escuro/sistema.
2. `src/design-system/tokens.css` — forma (tipografia, espaço, raios, sombras, camadas, movimento).
3. `src/design-system/core.css` — componentes operacionais + públicos (`.ds-*`).
4. `src/design-system/movimento.css` — assinatura NextLevel + IA/Maurício + vendedor 24h + CRM.
5. `src/design-system/vida.css` — painéis com vida.
6. `src/design-system/storefront.css` — vitrine da loja (`.sfk`).
7. `src/app/globals.css` — ponte `@theme inline` e ponte nomes antigos → `--ds-*`.
8. `brand-system-v2/` — cores v2 aprovadas (7 marcas), ainda não adotadas no código.

### Protótipos e pranchas visuais existentes
**`scripts/hub/public/prototipos/`**
| Pasta/arquivo | O que é |
|---|---|
| `origin/index.html` | Prancha do Origin: motor de blocos, mesa do editor, camadas, consumo NLT, planos, segurança, roadmap (lido na íntegra). |
| `pranchas-zero/pranchas.css` (1220 linhas) | Estilo dos protótipos `.nlp`: tema claro/escuro, janela/app, menu, KPIs, gaveta IA, seletor de aparência, simulador de módulos/planos, pranchas. |
| `modulos-zero/index.html` + `modulos.css` | Racional de módulos 0.1: 6 cockpits, módulo loja avançada, 5 estados de lançamento, simulador de planos. |
| `p1-home/`, `lancamentos-zero/`, `monetizacao-zero/`, `conceito-zero/`, `painel-home/`, `painel-vivo/`, `prancha-ia/`, `prancha-origin/`, `prancha-sport/`, `area-cliente/`, `atelie/`, `gabinete/`, `home-oficial/`, `mapa-links/`, `carrinho.html` | Outros protótipos de prancha/conceito (não lidos em detalhe). |

**`public/static/`** — páginas estáticas de marketing (sem Next.js): `home-nextlevel-tech.html` (landing All-in-One com busca de IA, diagnóstico, catálogo de soluções, roadmap dinâmico e contagem regressiva — 749 linhas, lido), `loja-virtual.html`, `business.html`, `gestao.html`, `pagamentos.html`, `analytics.html`, `sites.html`, `precos.html`, `diagnostico.html`, `empresa.html`, `contato.html`, `blog.html`, `sobre.html`, `termos.html`, `privacidade.html`, `recursos-seo.html`, `sac.html`, `checkout.html`, `entrar.html`, `painel-home-preview.html`, `marketing-home.html` + `marketing.css/js`, `product-motion.css/js`, `nl-ai.css/js`, `footer.css`.

**`brand-system-v2/`** — `prancha.html` (prancha de cores v2, 2400px), `tokens.css`, `tokens.json`, `paletas.json`, `contrastes.csv`, `comparativo.png`, logos/favicons de 7 marcas, `ferramentas/` (scripts geradores), `LEIA-ME.md`.

---

## Síntese para decidir (sem jargão)

1. **O visual já tem um sistema de tokens** (`--ds-*`) separado da marca (cores em `themes.ts`), mas cada painel (Master, lojista, agência, fornecedor) herda a mesma casca (`role-layout.tsx` + `app-shell`). A agência usa a casca da Commerce sem diferencial próprio hoje.
2. **A loja pública** tem um kit de vitrine (`storefront.css`, `.sfk`) e um editor de blocos (`sections.ts`), mas o painel de configuração da loja e o editor de tema são áreas não recompostas visualmente ainda (per `COMMERCE_VISUAL_QA.md`).
3. **ORIGIN (motor de blocos + chat agêntico)** existe só na worktree `origin-loja-virtual` (contratos `departments.ts` e `schemas.ts`, rotas `api/origin/{plan,apply,publish}`); ainda não está na branch de publicação e não está conectado a provedor de IA de verdade — funciona no modo determinístico por segmento.
4. **Não existe "Portal da Agência Up Clics"** no código; existe o painel `/agencia/*` sob a chave `AGENCIAS_V1`.
5. **Referência WBuy** está documentada em `docs/referencias/wbuy-painel-notas.md` e `docs/prompts/racional-wbuy-ecommerce-superdrop.md`, com ondas W0–W6 já aprovadas pelo dono (D182); W0–W5 feitas em grande parte, W6 (balcão, API/webhooks, 2FA, afiliados da loja, assistente) é o que vem a seguir.

Sugiro a próxima pauta: (1) escolher entre Frente A (avancar ORIGIN na worktree e trazer para a publicação) ou Frente B (criar identidade visual própria do portal da agência no shell existente), com risco e custo de cada uma, e você decide o caminho. Sem pauta aprovada, não edito nada — esta foi apenas leitura e relato.