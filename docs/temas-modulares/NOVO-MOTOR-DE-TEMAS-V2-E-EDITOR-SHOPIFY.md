# NextLevel Commerce — Arquitetura do Novo Motor de Temas (v2), Evolução do Editor de Aparências (Padrão Shopify) e Instalação Limpa (Luis Fornecedor)

> **Status:** Especificação Técnica Oficial & Guia de Implementação  
> **Escopo:** Correção definitiva do "tema fantasma", isolamento de runtime, evolução do `ThemeEditor` ao padrão Shopify avançado e ativação do tema B2B da loja **Luis Fornecedor** em produção com dados reais do Neon PostgreSQL.

---

## 1. Diagnóstico Técnico: Por Que o "Tema Fantasma" Aparece Hoje

A partir da auditoria direta dos arquivos de produção (`src/app/store/[slug]/layout.tsx`, `src/components/storefront/store-page.tsx`, `src/components/transicao-de-pagina.tsx`, `src/lib/themes/install.ts`, `src/lib/themes/store.ts` e `src/lib/themes/runtime.ts`), identificamos **5 causas raiz** para o visual do tema antigo aparecer "por trás" ou durante a navegação entre páginas:

1. **Desacoplamento entre `StoreLayout` (`layout.tsx`) e `StorePage` (`page.tsx`) + Cache de Rota:**
   - `StoreLayout` resolve `globals` (`header`, `footer`, `style` e variáveis CSS `--sf-*`) no nível de layout pai, enquanto as subpáginas (`/catalog`, `/product/[productSlug]`, `/cart`) trocam o conteúdo interno via `EntradaDaLoja` (`nl-pagina-sobe`) e `BarraDeNavegacao`.
   - Durante a troca de tema ou navegação client-side, o estado/CSS do layout pai ou o `loading.tsx` neutro (`bg-neutral-100`) pode ficar visível antes da hidratação completa da nova página, expondo resíduos visuais anteriores.
2. **Convivência de Dois Motores Sem Isolamento de Escopo (`data-theme-key` / `engineVersion`):**
   - O sistema hoje alterna entre o **Motor Modular (`Template v: 1` em `src/lib/themes/`)** e o **Motor Twig (`themes/<key>/layouts/layout.tpl` em `runtime.ts`)** sem uma fronteira explícita de DOM/CSS (`data-store-theme="<key>"` e `data-engine-version="v1|v2"`).
3. **Fallback Silencioso para `defaultTemplate` / `legacyGlobals` (`store.ts`):**
   - Quando uma subpágina (`collection`, `product`, `cart`) não possui registro publicado ou sofre erro parcial de normalização (`normalizeTemplate`), `resolveTemplate` cai em `defaultTemplate(...)` (estrutura do tema padrão/Starter) mantendo o `header`/`footer` de outro tema no `layout.tsx`.
4. **Espaçamento Externo Hardcoded no Motor (`WRAP` em `store-page.tsx`):**
   - `const WRAP: Record<PageKind, string>` força `mx-auto max-w-6xl px-4...` em todas as páginas, impedindo seções *full-bleed* reais (como Hero panorâmica e faixas de atacado) e causando sobreposição quando um tema tenta expandir além do container.
5. **Efeito de Transição (`BarraDeNavegacao` + `Reveal`) em Camadas Sobrepostas:**
   - Em `transicao-de-pagina.tsx`, `BarraDeNavegacao` segura o estado `"indo"` por no mínimo `420ms` + `480ms` (`"chegou"`), enquanto `EntradaDaLoja` remonta por `key={caminho}`. Sem fundo sólido ancorado no token `--sf-background` do tema ativo, camadas inferiores vazam durante a transição.

---

## 2. Arquitetura do Novo Motor de Temas (Engine v2)

### 2.1 Princípios Inegociáveis
1. **Zero Quebra em Produção (Strangler Pattern):** Os 4 lojistas ativos hoje continuam operando normalmente enquanto o `engineVersion: "v2"` é ativado por loja (`stores.themeEngineVersion = 'v1' | 'v2'`).
2. **Isolamento Total por Tema (`ThemeBoundary`):**
   - Todo o árvore DOM da loja recebe `data-store-theme={themeKey}` e `data-theme-engine={engineVersion}`.
   - Nenhum estilo global vaza entre temas.
   - `loading.tsx` e `EntradaDaLoja` herdam obrigatoriamente `background: var(--sf-background)` do tema ativo (nunca transparente ou cinza genérico).
3. **Contrato Único de Páginas (`home`, `collection`, `product`, `cart`, `page`):**
   - A instalação de um tema (`applyThemeToStore`) grava **atomically** dentro de uma transação Drizzle:
     - `themeGlobals` (`style`, `header`, `footer`)
     - `themeTemplates` para **todas as 4 páginas base** (`home`, `collection`, `product`, `cart`)
     - Limpeza explícita de `draft = null` (salvando antes no histórico `themeTemplateVersions`) para eliminar divergência entre rascunho antigo e tema novo.
4. **Container Controlado pela Seção (`fullBleed` vs `boxed`):**
   - Remover o `WRAP` rígido de `store-page.tsx`. Cada seção define `container: "full" | "boxed"` no seu schema (`sections.ts`), permitindo Hero 100% largura real e vitrines alinhadas ao grid.

### 2.2 Novos Recursos Nativos do Motor v2 (Superando Shopify, Nuvemshop, Tray e Yampi)
- **Fontes Dinâmicas Tipadas (`DynamicBindings`):** Qualquer campo de texto, imagem, link ou número pode apontar para `{{store.*}}`, `{{product.*}}`, `{{collection.*}}`, `{{wholesale.*}}` ou valores estáticos editáveis.
- **Regras Nativas de Atacado B2B no Motor (Sem Apps Pagos):**
  - Suporte nativo nos schemas de vitrine e produto para:
    - Compra padrão unitária (`1 un` pelo preço unitário real);
    - Atalhos rápidos de quantidade (`10 un`, `25 un`, `50 un`) que multiplicam quantidade sem descontos indevidos;
    - Simulador de margem de revenda (`compareAtPrice` vs `priceCents`);
    - Validação de pedido mínimo para envio (`R$ 300,00`) vs retirada presencial gratuita (`Loja L2099`).
- **Agendamento de Campanhas (Horário de Brasília):** Slides da Hero, faixas de anúncio e selos com `startsAt` e `endsAt` nativos.
- **Testes A/B Nativos por Seção/Tema:** Possibilidade de testar variações de Hero ou vitrine com métricas de conversão nativas.
- **Performance Certificada:** Assets otimizados (`next/image` / AVIF), zero JS bloqueante de terceiros na dobra inicial e hidratação seletiva apenas nas ilhas interativas (carrinho, filtros, calculadora de revenda).

---

## 3. Evolução do Editor de Aparências (Padrão Shopify Avançado)

Evolução direta sobre `src/components/theme-editor/editor.tsx`, `tree.tsx` e `settings-panel.tsx`:

### 3.1 Layout de 3 Colunas de Alta Precisão
1. **Barra Superior (Command Bar):**
   - Seletor de página com ícone e status (`Página Inicial`, `Catálogo`, `Página de Produto`, `Carrinho`, `Páginas Livres`);
   - Seletor de viewport em tempo real: **Desktop (`1440px`)**, **Tablet (`768px`)**, **Mobile (`390px` e `360px` estrito)**;
   - `Desfazer (Ctrl+Z)` / `Refazer (Ctrl+Y)` com pilha ilimitada na sessão;
   - Indicador de auto-save (`Salvo`, `Salvando...`, `Alterações não publicadas`), botão **Histórico / Versões** e botão primário **Publicar**.
2. **Coluna Esquerda — Árvore Hierárquica de Seções e Blocos (`tree.tsx`):**
   - Agrupamento claro por região: **Cabeçalho (`Header`)**, **Conteúdo da Página (`Template`)** e **Rodapé (`Footer`)**;
   - Drag-and-drop fluido para reordenar seções e blocos internos;
   - Ações rápidas por item: **Olho (Ocultar/Mostrar)**, **Duplicar**, **Salvar como Modelo de Seção** e **Remover**;
   - Botão **+ Adicionar Seção** com busca instantânea, preview visual da seção e filtro por categoria (Hero, Vitrines, Atacado B2B, Banners, Confiança, Conteúdo).
3. **Centro — Canvas Interativo (`PreviewBridge`):**
   - Clique direto em qualquer seção ou bloco na prévia seleciona automaticamente o item na árvore e abre suas propriedades à direita;
   - Contorno azul de seleção (`outline`) com badge do nome da seção e botões rápidos de mover para cima/baixo sem precisar sair do preview;
   - Bloqueio total de vazamento de CSS/layout de temas anteriores dentro do iframe.
4. **Coluna Direita — Inspetor Contextual (`settings-panel.tsx`):**
   - Abas organizadas: **Conteúdo**, **Estilo & Cores**, **Visibilidade & Agendamento**;
   - Upload de imagem com corte/proporção recomendada (`16:9` desktop, `16:10` mobile), biblioteca de mídia da loja e pré-visualização instantânea;
   - **Botão "Editar com Origin" (IA Integrada):** Permite pedir ajustes de copy, troca de paleta, criação de banner promocional ou reorganização de vitrine consumindo **Tokens NextLevel / Energy** diretamente no contexto da seção selecionada.

---

## 4. Instalação Limpa do Tema na Loja "Luis Fornecedor" (Produção)

Para ativar o novo visual B2B na loja **Luis Fornecedor** exibindo **100% dos produtos, categorias, preços e imagens reais** já cadastrados no Neon PostgreSQL, sem qualquer vestígio do tema `Trama`:

### 4.1 Mapeamento de Slots do Sistema -> Tema Luis Fornecedor
| Slot no Painel / Banco Neon | Onde Renderiza no Tema | Fallback Seguro |
| :--- | :--- | :--- |
| `store.logoUrl` | Logo do Topo (`header`) e Rodapé (`footer`) | `/assets/stores/luis-fornecedor/logo-luis-fornecedor.png` |
| `store.name` / `store.whatsapp` | Cabeçalho, CTA Consultor L2099 e Rodapé | Dados oficiais da loja no Neon |
| `hero.slides[0].desktopImageUrl` | Banner Principal da Hero (`16:9` desktop) | `/assets/stores/luis-fornecedor/hero-boas-festas.jpg` |
| `hero.slides[0].mobileImageUrl` | Banner Principal da Hero (`16:10` mobile) | `/assets/stores/luis-fornecedor/hero-boas-festas.jpg` |
| `categories` (tabela Neon) | Trilha de Departamentos e Filtros Rápidos | Categorias ativas da loja no banco |
| `products` (tabela Neon) | Vitrines por Departamento, Busca e Modal Cross-Sell | Produtos ativos (`priceCents`, `compareAtPrice`, `images`, `stock`, `sku`) |

### 4.2 Checklist de Execução no WSL (Sem Quebrar Produção)
1. **Criar diretório de componentes isolados do tema:**
   - `src/components/storefront/themes/luis-fornecedor/` (`LuisFornecedorTheme.tsx`, `HeroCampaign.tsx`, `ProductCardB2B.tsx`, `ProductQuickModalB2B.tsx`, `WholesaleCartDrawer.tsx`).
2. **Adicionar trava de isolamento no `StoreLayout` (`src/app/store/[slug]/layout.tsx`):**
   - Renderizar `<div data-store-theme={activeThemeKey} style={{ backgroundColor: "var(--sf-background)" }}>` garantindo que `loading.tsx` e `EntradaDaLoja` nunca exibam fundo transparente ou layout de outro tema.
3. **Registrar o tema `luis-fornecedor-b2b` no catálogo (`src/lib/themes/catalog.ts`) e nos presets (`src/lib/themes/presets.ts`):**
   - Definir presets completos para `home`, `collection`, `product` e `cart`.
4. **Executar script idempotente de instalação para a loja do Luis Fornecedor:**
   - Salvar snapshot do estado anterior (`Antes de instalar Luis Fornecedor B2B`);
   - Limpar rascunhos residuais (`draft = null`) e gravar `published` nas 4 páginas (`home`, `collection`, `product`, `cart`) + `themeGlobals`;
   - Vincular `storeThemes` ao novo tema.
5. **Validar antes do `git push` para o Render:**
   - `npm run typecheck` (ou `npx tsc --noEmit`)
   - `npm run build`
   - Testar no navegador desktop (`1440px`) e mobile (`360px`) navegando entre **Home -> Categoria -> Produto -> Carrinho** confirmando zero aparição do tema anterior.

---

## 5. Roadmap de Implementação por Ondas

- **Onda 1 — Isolamento & Fim do Tema Fantasma (Imediato):**
  - Adicionar `data-store-theme` e fundo opaco baseado em `--sf-background` no `StoreLayout`, `EntradaDaLoja` e `loading.tsx`.
  - Garantir que `applyThemeToStore` resete `draft = null` e grave as 4 páginas (`home`, `collection`, `product`, `cart`) de forma atômica.
- **Onda 2 — Ativação do Tema Luis Fornecedor com Dados Reais:**
  - Subir os componentes do tema B2B, conectar às queries reais (`getStorefront`, `getStorefrontCatalog`) e ativar na loja do Luis Fornecedor.
- **Onda 3 — Container Dinâmico (`fullBleed` vs `boxed`) e Blocos B2B Nativos:**
  - Remover `WRAP` fixo de `store-page.tsx`, mover controle de largura para `sections.ts` e disponibilizar os blocos de atacado para todos os temas v2.
- **Onda 4 — Novo Editor de Aparências Padrão Shopify + Origin:**
  - Implementar árvore drag-and-drop avançada, preview `360px`/`768px`/`1440px`, histórico visual de versões e edição assistida por **Origin**.
