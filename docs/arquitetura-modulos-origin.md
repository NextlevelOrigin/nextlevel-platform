# Arquitetura de Módulos — Origin Agentic Chat + All-in-One

> **Status:** Documento de arquitetura — Levantamento completo (Dez/2026)  
> **Autoridade:** Subordinado a `00-CONSTITUICAO-ECOMMERCE.md`, `ENGENHARIA-ALINHAMENTO-LOJA-VIRTUAL.md`  
> **Escopo:** Inventário de módulos, tags, planos, segmentos e camada Origin para chat agentivo  
> **Prioridade:** Base para construção da Onda 1 (Loja Virtual + Origin Core)  

---

## 1. Inventário Completo de Módulos

| Módulo | Tag Atual | Plano Mínimo | Descrição | Origin-Ready? | Ação |
|--------|-----------|--------------|-----------|---------------|------|
| **Sites** | Disponível | Começo (R$ 97) | Criação de sites, SEO, páginas, blog, captação | ❌ Não | Preparar blocks: hero, sobre, serviços, depoimentos, contato |
| **Loja Virtual** | Disponível | Começo (R$ 97) | Catálogo, carrinho, checkout Pix, pedidos | ⚠️ Parcial | Origin precisa construir: home, catálogo, produto, carrinho |
| **Business** | Disponível | Crescer (R$ 297) | Contratos, projetos, CRM, funil, pipeline | ❌ Não | Blocks: pipeline, proposta, contrato, tarefas |
| **Gestão** | Disponível | Crescer (R$ 297) | Financeiro, estoque, notas, DRE, conciliação | ❌ Não | Blocks: fluxo de caixa, DRE, conciliação bancária |
| **Pagamentos** | Disponível | Começo (R$ 97) | Pix transparente, cartão parcelado, boleto, assinaturas | ✅ Sim | Já funciona via `iniciarPixDaLoja` / `iniciarPagamentoDaLoja` |
| **Analytics** | Disponível | Crescer (R$ 297) | Funil, origem, conversão, LTV, cohort | ❌ Não | Blocks: dashboard, funil, cohort, alertas |
| **Marketing** | Beta | Crescer (R$ 297) | Campanhas, automação email/WhatsApp, afiliados | ❌ Não | Blocks: campanha, automação, lista, segmento |
| **PDV** | Beta | Performance (R$ 897) | Ponto de venda físico, integração estoque | ❌ Não | Blocks: venda balcão, comanda, impressão |
| **Marketplaces** | Beta | Performance (R$ 897) | Shopee, Mercado Livre, Amazon, Magalu | ❌ Não | Blocks: publicação, sincronismo, pedidos |
| **API/Webhooks** | Disponível | Performance (R$ 897) | Integrações custom, ERP, logística | ❌ Não | Blocks: endpoint, webhook, transformação |
| **Multi-loja** | Em breve | Performance (R$ 897) | Várias lojas, consolidação, usuários compartilhados | ❌ Não | Blocks: seletor de loja, dashboard consolidado |
| **White-label Agência** | Em breve | Network (R$ 1.997) | Marca própria, domínio, portal cliente | ❌ Não | Blocks: branding, portal, convite cliente |
| **Portal do Cliente** | Dez/2026 | Studio+ (R$ 297) | Aprovações, faturas, documentos, progresso | ❌ Não | Blocks: timeline, aprovação, fatura, chat |
| **Diagnóstico IA** | Disponível | Todos (grátis) | 4 perguntas → plano + módulos recomendados | ✅ Sim | Já funciona em `/static/diagnostico.html` |
| **Implantação** | Obrigatório | Crescer+ (R$ 2.997) | Diagnóstico, config, importação, tema, domínio, treino | ⚠️ Parcial | Origin pode gerar checklist + config inicial |
| **Origin (Editor IA)** | **NOVO** | Crescer+ (R$ 297) | Chat → blocos → preview → publica tema | 🔴 **Construir** | **Foco principal** |

---

## 2. Tags de Status — Definição Padronizada

| Tag | Significado | Visibilidade | Upgrade Sugerido |
|-----|-------------|--------------|------------------|
| **Disponível** | Funciona em produção, testado | Todos os planos que incluem | — |
| **Beta** | Funciona, pode ter bugs, sem SLA | Planos Crescer+ | "Ative o Beta — incluso no seu plano" |
| **Em breve** | Em desenvolvimento, data definida | Planos Performance+ | "Chega em [mês] — incluso no Performance" |
| **Sob consulta** | Apenas para casos especiais | Sob medida | "Fale com comercial" |
| **Não incluso** | Módulo não faz parte do plano | — | "Faça upgrade para [Plano] para acessar" |

---

## 3. All-in-One — Módulos por Segmento (Máximo de Cobertura)

| Segmento | Módulos Essenciais | Módulos Diferenciais | Plano Recomendado |
|----------|-------------------|---------------------|-------------------|
| **E-commerce Puro** | Loja Virtual + Pagamentos + Sites | Marketing + Analytics | Crescer (R$ 297) |
| **Moda/Calçados** | Loja Virtual + Grade Livre + Atacado Light | PDV + Marketplaces | Performance (R$ 897) |
| **Beleza/Semijoias** | Loja Virtual + Kits + Gravação | Assinaturas + Clube | Crescer (R$ 297) |
| **Casa/Decoração** | Loja Virtual + Catálogo Visual + Projetos | Marketplaces + API | Performance (R$ 897) |
| **Eletrônicos/Atacado** | Loja Virtual + Atacado (caixa) + Grade Mínima | Multi-loja + ERP | Performance (R$ 897) |
| **Serviços/Assinaturas** | Business + Pagamentos Recorrentes + Contratos | Portal Cliente + CRM | Crescer (R$ 297) |
| **Agência Digital** | Sites + Business + Gestão + White-label | Portal Cliente + Multi-loja | Network (R$ 1.997) |
| **Indústria/Distribuidor** | Atacado + PDV + Marketplaces + API | Multi-loja + ERP + White-label | Sob medida (R$ 2.500+) |
| **Infoprodutor** | Sites + Pagamentos + Área de Membros | Marketing + Afiliados | Crescer (R$ 297) |
| **Restaurante/Delivery** | Loja Virtual + PDV + Pedidos + Cozinha | Marketplaces (iFood) + Fidelidade | Performance (R$ 897) |

---

## 4. Arquitetura — Camada Origin Agentic Chat

```
┌─────────────────────────────────────────────────────────────────┐
│                    ORIGIN AGENTIC LAYER                         │
├─────────────────────────────────────────────────────────────────┤
│  CHAT INTERFACE (Maurício)                                      │
│  ├── Entende intenção: "Quero vitrine de camisas na home"      │
│  ├── Contexto: loja, segmento, plano, tema atual, catálogo     │
│  ├── Gera: PLANO (delta JSON por departamento)                 │
│  └── Ações: criar_bloco, editar_bloco, remover, reordenar      │
├─────────────────────────────────────────────────────────────────┤
│  PLAN ENGINE                                                    │
│  ├── Valida blocks permitidos por departamento                 │
│  ├── Verifica dependências (ex: buy-box precisa produto)       │
│  ├── Calcula impacto visual (responsivo, AA)                   │
│  └── Gera preview URL temporária                               │
├─────────────────────────────────────────────────────────────────┤
│  DEPARTMENT REGISTRY (Campos onde Origin joga)                 │
│  ├── home: { hero, banner, vitrine, categoria, depoimento... } │
│  ├── catalogo: { filtro, grid, ordenacao, banner, vitrine... } │
│  ├── produto: { galeria, buybox, abas, relacionados, selos... }│
│  ├── carrinho: { resumo, frete, cupom, upsell, garantias... }  │
│  ├── checkout: { pix, cartao, endereco, entrega, resumo... }   │
│  └── [extensível]: novo departamento = novo registry           │
├─────────────────────────────────────────────────────────────────┤
│  PUBLICATION PIPELINE                                           │
│  ├── Aprovação lojista (preview → confirma)                    │
│  ├── Atomic write: resolveTemplate + draftRevisions            │
│  ├── Rollback automático se erro                               │
│  └── Revalidação: revalidatePath(`/store/${slug}`)             │
└─────────────────────────────────────────────────────────────────┘
```

---

## 5. Campos do Department Registry (Onde Origin "Joga com Perfeição")

```typescript
// src/lib/nextlevel-origin/departments.ts
interface DepartmentRegistry {
  home: {
    blocks: BlockSpec[];
    required: ['hero'];           // Obrigatório
    maxBlocks: 12;                // Limite
    layout: 'single-column';      // Estrutura
    responsiveBreakpoints: ['mobile', 'tablet', 'desktop'];
  };
  catalogo: {
    blocks: BlockSpec[];
    required: ['grid', 'filtro'];
    maxBlocks: 8;
    layout: 'sidebar-grid';
    dataDependencies: ['categories', 'products'];
  };
  produto: {
    blocks: BlockSpec[];
    required: ['galeria', 'buybox'];
    maxBlocks: 10;
    layout: 'gallery-sidebar';
    dataDependencies: ['product', 'variants', 'stock'];
  };
  carrinho: {
    blocks: BlockSpec[];
    required: ['resumo', 'frete', 'cupom'];
    maxBlocks: 6;
    layout: 'form-summary';
    dataDependencies: ['cart', 'shipping', 'discounts'];
  };
  checkout: {
    blocks: BlockSpec[];
    required: ['pagamento', 'endereco', 'resumo'];
    maxBlocks: 5;
    layout: 'stepper';
    dataDependencies: ['order', 'payment', 'customer'];
  };
}

interface BlockSpec {
  type: string;                    // 'hero', 'vitrine', 'buybox', etc
  category: 'content' | 'commerce' | 'trust' | 'navigation';
  settingsSchema: ZodSchema;       // Validação rigorosa
  previewComponent: string;        // Componente de preview
  renderComponent: string;         // Componente Twig/React final
  dataRequirements: string[];      // Dados que precisa do backend
  planGating?: PlanKey[];          // Planos que liberam
  beta?: boolean;                  // Tag beta
}
```

---

## 6. Ondas de Evolução (Progressive Enhancement)

| Onda | Foco | Entregável | Módulos Alcançados |
|------|------|------------|-------------------|
| **Onda 1** (Agora) | **Origin Core + Loja Virtual** | Chat → home + catálogo + produto + carrinho → publica tema | Loja Virtual, Sites |
| **Onda 2** | **Checkout + Pagamentos no Chat** | "Ativa Pix parcelado em 3x" → configura gateway | Pagamentos, Assinaturas |
| **Onda 3** | **Business + Gestão no Chat** | "Cria pipeline de vendas B2B" → monta CRM | Business, Gestão, CRM |
| **Onda 4** | **Marketing + Analytics no Chat** | "Cria campanha Black Friday" → automação + relatório | Marketing, Analytics |
| **Onda 5** | **Multi-loja + API no Chat** | "Sincroniza estoque com ERP" → webhook + transformação | Multi-loja, API, Marketplaces |
| **Onda 6** | **White-label + Agência no Chat** | "Cria portal do cliente com minha marca" → white-label | Agência Network, Portal |

---

## 7. Próximos Passos Imediatos (Quando Aprovado)

1. **Confirmar/ajustar este inventário** — validar tags, planos, segmentos
2. **Travar Department Registry v1** — os 4 departamentos base (home, catalogo, produto, carrinho)
3. **Criar worktree `origin/loja-virtual`** — isolar desenvolvimento (`scripts/fazer-mudanca.ps1 -Nome "origin-loja-virtual"`)
4. **Escrever primeiro teste de integração** — chat → plano → preview → publica
5. **Construir Onda 1** — Origin Core para Loja Virtual

---

## 8. Referências Cruzadas

- `docs/constituicao/00-CONSTITUICAO-ECOMMERCE.md` — Constituição (Art. 5, 6, 7, 13, 15, 33, 34, 35, 43)
- `docs/constituicao/ENGENHARIA-ALINHAMENTO-LOJA-VIRTUAL.md` — Alinhamento técnico (Etapa 1)
- `docs/constituicao/07-THEMES-TEMPLATES-SEGMENTS.md` — Theme Engine
- `docs/constituicao/02-COMMERCE-CORE.md` — Commerce Core
- `docs/constituicao/03-PLATFORM-CORE.md` — Platform Core
- `docs/design/DECISIONS.md` — Decisões registradas (D345, D371, D373, etc.)