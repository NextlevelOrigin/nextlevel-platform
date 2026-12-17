# Plano — Novo Motor de Temas (padrão Shopify modular)

**Data:** 17/12/2026  
**Branch:** `claude/novo-motor-temas` (worktree isolado, sem tocar produção)  
**Status:** Plano para aprovação do dono. Nenhum código de motor novo publicado ainda.

---

## 1. Por que construir novo

O projeto tem hoje dois motores de temas (motor modular v1 + v2 parcial) e um editor de aparências com dezenas de inconsistências. A área de edição de banners está fora do padrão. O dono quer um motor único, padrão Shopify modular, editor moderno e banners refeitos — sem afetar as lojas publicadas.

## 2. O que o novo motor entrega

| Bloco | O que faz | Padrão Shopify |
|---|---|---|
| **Engine de renderização** | Converte seções em HTML da loja pública | Sections + blocks |
| **Schema de seções** | Cada seção é autônoma (configurações, blocos, regiões) | Section schema |
| **Editor de aparências** | Tela visual para editar logo, cores, banners, regras comerciais | Theme editor |
| **Área de banners** | Upload, recorte, ordenação, slots de banner por página | Banner editor |
| **Sistema de temas** | Cada tema = coleção de seções + globais (cores, fontes) | Theme settings |
| **Isolamento multi-tenant** | Um tenant nunca lê dados de outro | Loja isolada |

## 3. Arquitetura proposta

```
src/lib/themes-novo/
  types.ts          — Tipos compartilhados (Section, Block, Template, Theme)
  schema.ts         — Zod schemas de validação de seções e blocos
  engine/
    renderer.ts     — Renderiza seções em HTML (servidor)
    resolver.ts     — Resolve qual tema está ativo na loja
  sections/         — Seções prontas (hero, banner, product-grid, cart, etc.)
  editor/
    store.ts        — Estado do editor (undo/redo, patches)
    actions.ts      — Ações de edição (adicionar seção, mover, excluir)
  banners/
    manager.ts      — Gerenciador de banners (upload, slots, ordenação)
```

## 4. Contrato de seção (exemplo)

```ts
type Section = {
  type: string;              // "hero", "banner", "product-grid"
  settings: Record<string, unknown>;
  blocks?: Block[];
  blockOrder?: string[];
};

type Block = {
  id: string;
  type: string;              // "slide", "product", "text"
  settings: Record<string, unknown>;
};
```

## 5. Registro de decisão (5 colunas)

| Decisão | Dono | Onde foi decidido | Próxima checagem | Situação |
|---|---|---|---|---|
| Novo motor Shopify modular, isolado em worktree | Dono | Conversa 17/12/2026 | Aprovação do plano | Plano entregue |
| Editor de aparências avançado substitui o atual | Dono | Conversa 17/12/2026 | Revisão visual do editor | Não começou |
| Área de banners refeita do zero | Dono | Conversa 17/12/2026 | Revisão da área de banners | Não começou |
| Node 22 em definitivo | Gabinete | Conversa 17/12/2026 | Instalação na equipe | Feito |

## 6. Próximo passo (precisa de sua aprovação)

1. **Aprovar o plano acima** (ou pedir ajustes).
2. **Aprovar a implementação** da estrutura base (tipos, schema, engine mínimo).
3. Somente então eu escrevo o código do motor no worktree isolado.
4. Publicação só com sua autorização separada (regra do dia).

## 7. O que NÃO está neste plano (faz depois)

- Não tocar na loja pública (motor atual segue no ar).
- Não migrar temas existentes automaticamente (cada loja escolhe quando mudar).
- Não publicar no Render sem seu "pode publicar".

---

Responda: **aprova o plano?** Se sim, posso começar a escrever a estrutura base (tipos + schema + engine mínimo) no worktree isolado.
