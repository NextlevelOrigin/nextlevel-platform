# NextLevel All-in-One + Origin — Guia de Sessão

## Arquitetura Atual
- **Stack:** Next.js 16 (App Router) · React 19 · TypeScript estrito · Drizzle ORM (PGlite local / Neon prod) · Zod · Vitest.
- **Motor de Temas:** `src/lib/themes/` (`SECTION_SCHEMAS`, `template.ts`, `policy.ts`, `store.ts`) + storefront React (`src/components/storefront/store-page.tsx`) e Twig legado (`src/lib/twig/`).
- **Origin Core (Onda 1):** `src/lib/nextlevel-origin/` (`departments.ts`, `schemas.ts`, `engine.ts`, `planner.ts`, `publish.ts`) + rotas `POST /api/origin/{plan,apply,publish}`.
- **Visibilidade Total:** Todos os módulos aparecem no painel; módulos fora do plano ou em breve ficam visíveis com cadeado/data, prévia e caminho de upgrade.

## Planos Vigentes (D345)
- **Empresas (All-in-One):** `Começo` (R$ 97/mês) · `Crescer` (R$ 297/mês) · `Performance` (R$ 897/mês) · `Sob medida` (R$ 2.500+/mês). Zero taxa sobre vendas da loja.
- **Agências:** `Solo` (R$ 59) · `Studio` (R$ 297) · `Agency` (R$ 697) · `Network` (R$ 1.997).
- **Origin Core & IA:** Liberado desde o `Começo`, com consumo transparente de tokens (NLT) e fallback determinístico por segmento.

## Contrato do Origin Core
1. **Department Registry v1:** `home`, `collection`, `product`, `cart` e `globals` mapeados 1:1 a `SECTION_SCHEMAS`. `checkout` permanece blindado (apenas flags seguras).
2. **Sem HTML/JS livre:** A IA gera apenas `OriginPlan` JSON validado por Zod; mutações passam por `normalizeTemplate` e `checkTemplateChange`.
3. **Aprovação humana obrigatória:** Toda geração vai para rascunho + prévia; publicação só via `publishAllDrafts` com `expected` revisions e `revalidatePath`.
4. **Isolamento multi-tenant:** Toda rota valida `getSession()`, `assertStoreAdmin()` e `requireStoreId()`.

## Regras de Qualidade
- Páginas com banco declaram `export const dynamic = "force-dynamic"`.
- Valores em centavos; textos ao usuário em português claro; sem rolagem horizontal em 360px.
- Verificar antes de concluir: `npx tsc --noEmit`, `npx eslint` e `npx vitest run` nos arquivos alterados.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
