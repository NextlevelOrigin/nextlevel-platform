# Release 1.0 — Motor de Temas (contrato 1.1.0)

**Data:** 22/11/2026 · **Branch de publicação:** `claude/wonderful-cannon-5o38v5` · **Deploy:** automático no Render a cada push (3–6 min).

## 1. O que entra nesta versão

| Entrega | Arquivo | Impacto para quem já está no ar |
|---|---|---|
| Fontes dinâmicas de ajuste (11 fontes) | `src/lib/themes/dynamic.ts` | **Nenhum.** Só age se um ajuste guardar `{ $source }`; hoje nenhum guarda. |
| Resolução das fontes no ponto único | `src/components/storefront/sections/index.tsx` | **Nenhum.** Valores literais passam direto (`resolveSettings` devolve igual). |
| Modelo alternativo por entidade (contrato) | `src/lib/themes/variants.ts` + `resolveTemplate(..., { entityId, variants })` | **Nenhum.** Sem variante carregada, o resultado é idêntico ao de antes. |
| Versão e capacidades do motor | `src/lib/themes/version.ts` | Novo, aditivo. |
| Plano de expansão até paridade Shopify OS 2.0 | `docs/temas-modulares/PLANO-EXPANSAO-SHOPIFY-OS2.md` | Documento. |
| Testes novos | `tests/themes-dynamic.test.ts`, `tests/themes-variants.test.ts` | 17 testes novos. |

**Não entra nesta versão (de propósito):** tabela de variantes + seletor no editor, busca/404 como modelo, Section Rendering API, mídia com `srcset`, i18n. Todos estão no plano, em fases separadas.

## 2. Por que é seguro publicar hoje

1. **Nenhuma migração de banco.** Esta versão não toca `src/db/schema.ts` nem `drizzle/`.
2. **Nenhuma mudança de comportamento observável.** Os dois módulos novos são funções puras; a integração só substitui valor quando encontra `{ $source }` (inexistente hoje) ou variante (inexistente hoje).
3. **Compatibilidade preservada.** `resolveTemplate` manteve assinatura e retorno (`source`, `hasDraft`); só ganhou campos opcionais (`entityId`, `variants`, `variantOf`).
4. **Testes cobrem o que mudou e o que não podia mudar:** 6 arquivos de tema (118 testes esperados) + tipos + lint.

## 3. Como publicar

```powershell
cd C:\Users\Mauricio\bras-digital-business-hub
git pull --rebase origin claude/wonderful-cannon-5o38v5
npx tsc --noEmit
npx eslint src e2e tests --max-warnings=0
npx vitest run
git add -A
git commit -m "Motor de temas 1.1.0: fontes dinâmicas, contrato de modelos alternativos e versão do motor"
git push origin claude/wonderful-cannon-5o38v5
```

Depois do push: Render publica sozinho. **Nunca** use `--force` nesta branch (regra do `AGENTS.md`).

## 4. Verificação pós-deploy (5 minutos)

| Passo | Esperado |
|---|---|
| `GET /api/health` | `{ "ok": true, ... }` |
| `/temas` | Galeria carrega com os temas e preços do catálogo |
| Loja de demonstração (`/store/<slug>`) | Home, produto, coleção e carrinho abrem; layout igual ao de antes |
| Editor de tema | Abre, mostra seções, publica rascunho sem erro |
| Console do navegador | Sem erro novo |

## 5. Rollback

- **Código:** `git revert <commit>` e push (Render republica em 3–6 min). Como não há migração, voltar é seguro.
- **Dados:** nada muda nesta versão, então não há o que restaurar.
- **Tema de uma loja:** o histórico do editor (20 versões) continua intacto.

## 6. Caminho de evolução (o que vem depois, em ordem)

| Versão | Conteúdo | Migração? | Risco |
|---|---|---|---|
| **1.1** | Variantes com banco + seletor "modelo desta categoria" no editor | Sim, aditiva (`theme_variants`) | Médio (testar fallback e concorrência) |
| **1.2** | Busca e 404 como modelos editáveis | Não | Baixo (fallback obrigatório) |
| **1.3** | Section Rendering API (carrinho lateral, filtros) | Não | Médio (contrato de HTML) |
| **1.4** | Mídia: storage + `srcset` + `<StoreImage>` | Sim, aditiva | Médio-alto (Lighthouse) |
| **1.5** | i18n dos rótulos do tema | Aditiva (coluna) | Baixo |
| **2.0** | Co-localização de seções e app blocks | Não | Baixo (refatoração com 100% de testes) |

### Regra de versionamento do motor

- `THEME_ENGINE.version` sobe **MINOR** ao adicionar capacidade e **MAJOR** ao quebrar contrato de pacote de tema.
- Pacote de tema declara capacidades; instalar num motor incompatível avisa (`missingCapabilities`), não quebra a loja.
- Toda migração é **aditiva** (só adiciona coluna/tabela), como em `0040_temas_modulares` — o código anterior continua rodando com o banco novo.
- Cada fase termina com evidência registrada em `PLANO-EXPANSAO-SHOPIFY-OS2.md` (§10).

## 7. Como ver o caminho visual

1. `scripts/dev-demo.ps1` sobe o sistema em `http://localhost:3100` (modo demonstração, atualização automática).
2. `/temas` mostra a galeria (é a vitrine comercial do que o motor entrega).
3. Uma loja de demonstração mostra o storefront real (home, produto, coleção, carrinho).
4. Capturas de referência de cada família estão em `docs/temas-modulares/evidencias/e3/capturas/`.
