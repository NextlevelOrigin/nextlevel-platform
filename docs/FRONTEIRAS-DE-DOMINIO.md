# Fronteiras de Domínio — MOTOR DE TEMAS vs PAINÉIS

> Regra de fronteira **permanente** entre dois domínios de código independentes.
> Este documento não refatora, não move e não renomeia nada. Ele fixa a **convenção de propriedade**
> para que agentes de desenvolvimento nunca invadam o domínio alheio.

## Por que esta separação existe

O repositório `bras-digital-business-hub` carrega dois produtos com ciclos de vida, times e riscos diferentes:

| Domínio | O que é | Exemplos |
|---|---|---|
| **A — MOTOR DE TEMAS / TWIG** | Storefront público, temas, templates, marca visual da vitrine | `src/app/store/`, `src/lib/themes/`, `brand-system-v2/` |
| **B — PAINÉIS** | Negócio: master, business, cliente, agência, merchant, supplier, commerce, autenticação e área de conta | `src/app/master/`, `src/lib/business/`, `src/lib/finance/` |

Os dois vivem no mesmo repositório e **compartilham o mesmo schema** (`src/db/schema.ts`), mas a regra de propriedade é rígida: um agente de um domínio **não altera** código do outro, exceto com autorização explícita e commit separado.

---

## Tabela de propriedade (diretório/arquivo → domínio)

### DOMÍNIO A — MOTOR DE TEMAS / TWIG (exclusivo do motor)

| Caminho | Observação |
|---|---|
| `src/app/store/` | Storefront público inteiro (subpasta `[slug]`) |
| `src/lib/themes/` | 34 arquivos `.ts` + `pacotes/*.json` (catalog, gallery, families, install, showcase, banners, presets, portfolio, levels, license, etc.) |
| `src/app/theme-editor/` | Editor de tema |
| `brand-system-v2/` | tokens.css, paletas, logos, ferramentas, simulacoes, preview.html |
| `src/app/master/templates/page.tsx` | **Área cinzenta** → decidido: MOTOR (tema/template dentro de painel) |
| `src/app/commerce/temas/page.tsx` | **Área cinzenta** → decidido: MOTOR (tema/template dentro de painel) |
| `src/lib/host-routing.ts` | **Reclassificado**: estava listado como compartilhado, mas é roteamento de loja → MOTOR |
| `src/lib/themes/showcase.ts` | Roteamento/showcase de tema (já dentro de `themes/`) |

### DOMÍNIO B — PAINÉIS (exclusivo do negócio)

| Caminho | Observação |
|---|---|
| `src/app/master/` | **EXCETO** `master/templates/` (que é MOTOR) |
| `src/app/business/` | Painel business |
| `src/app/cliente/` | Área do cliente |
| `src/app/agencia/` | Painel agência |
| `src/app/merchant/` | Painel merchant |
| `src/app/supplier/` | Painel fornecedor |
| `src/app/commerce/` | **EXCETO** `commerce/temas/` (que é MOTOR) |
| `src/app/login/`, `src/app/account/`, `src/app/partner/` | Autenticação, conta e parceiro |
| `src/lib/auth.ts`, `src/lib/nav.ts` | Autenticação e navegação dos painéis |
| `src/lib/business/` | Lógica de negócio |
| `src/lib/agencias/` | Lógica de agências |
| `src/lib/contratos/` | Contratos |
| `src/lib/finance/` | Financeiro |
| `src/lib/queries/` | Consultas de painel |
| `src/components/app/` | Componentes de layout dos painéis |
| `src/components/ui/` | Componentes de UI dos painéis |
| `src/design-system/` | Design system dos painéis |

### COMPARTILHADO (lido por ambos; mexer só com cuidado)

| Caminho | Regra |
|---|---|
| `src/db/schema.ts` | Schema único — cada agente mexe **apenas nas SUAS tabelas/colunas** |
| `src/db/client.ts` | Cliente de banco (Drizzle) — não muda sem coordenação |

---

## Áreas cinzentas — decisões tomadas

| Área cinzenta | Decisão | Justificativa |
|---|---|---|
| `src/app/master/templates/page.tsx` | **MOTOR (A)** | É template/tema dentro do painel master; a lógica pertence ao motor de temas |
| `src/app/commerce/temas/page.tsx` | **MOTOR (A)** | É tema dentro do commerce; pertence ao motor |
| `src/lib/host-routing.ts` | **MOTOR (A)** | É roteamento de loja (storefront), não de painel |

> Se um agente de PAINÉIS precisar mexer num arquivo MOTOR (ex.: ajustar o link do menu para `commerce/temas`), faça o **mínimo**, registre no commit e avise — nunca reescreva o arquivo.

---

## Regras de fronteira (quem não toca no quê)

### Agente de PAINÉIS (Domínio B) **NÃO toca** em:
- `src/app/store/**`
- `src/lib/themes/**` (todos os arquivos, incluindo `pacotes/`)
- `src/lib/host-routing.ts`
- `src/app/theme-editor/**`
- `brand-system-v2/**`
- `src/app/master/templates/**`
- `src/app/commerce/temas/**`

### Agente de MOTOR (Domínio A) **NÃO toca** em:
- `src/app/master/**` (exceto `master/templates/`)
- `src/app/business/**`, `src/app/cliente/**`, `src/app/agencia/**`
- `src/app/merchant/**`, `src/app/supplier/**`, `src/app/commerce/**` (exceto `commerce/temas/`)
- `src/app/login/**`, `src/app/account/**`, `src/app/partner/**`
- `src/lib/auth.ts`, `src/lib/nav.ts`
- `src/lib/business/**`, `src/lib/agencias/**`, `src/lib/contratos/**`, `src/lib/finance/**`, `src/lib/queries/**`
- `src/components/app/**`, `src/components/ui/**`, `src/design-system/**`

### Compartilhado (regras específicas)
- `src/db/schema.ts`: o agente de MOTOR mexe só nas tabelas de tema/storefront; o de PAINÉIS só nas tabelas de negócio.
- `src/db/client.ts`: não alterar sem coordenação entre os dois domínios.

---

## Como nomear/instruir os agentes em cada domínio

Ao criar um agente (ou um prompt), declare o domínio logo no início e aponte para este documento:

- **Agente de MOTOR:**
  > "Você é o agente de **MOTOR DE TEMAS (Domínio A)**. Só trabalhe nos caminhos do Domínio A em `docs/FRONTEIRAS-DE-DOMINIO.md`. Não toque em `src/app/master/**` (exceto `templates/`), `src/app/commerce/**` (exceto `temas/`), `src/lib/{business,agencias,contratos,finance,queries}/**`, `src/components/{app,ui}/**` nem `src/design-system/**`."

- **Agente de PAINÉIS:**
  > "Você é o agente de **PAINÉIS (Domínio B)**. Só trabalhe nos caminhos do Domínio B em `docs/FRONTEIRAS-DE-DOMINIO.md`. Não toque em `src/app/store/**`, `src/lib/themes/**`, `src/lib/host-routing.ts`, `src/app/theme-editor/**`, `brand-system-v2/**`, `src/app/master/templates/**` nem `src/app/commerce/temas/**`."

---

## Regra de git — commits separados por domínio

1. **Nunca** misture mudanças de tema e de painel no **mesmo commit**.
2. Prefixe a mensagem do commit com o domínio, ex.: `tema:` / `motor:` para o Domínio A e `painel:` para o Domínio B.
3. Se uma tarefa exigir tocar os dois domínios (ex.: link do menu apontando para `commerce/temas`), faça **dois commits**: um `painel:` (o menu) e um `motor:` (a página de tema), mesmo que seja na mesma branch.
4. Nunca force push; a branch de publicação publica a cada push (ver `AGENTS.md`).

---

## Verificação dos diretórios de tema físico na raiz

Os seguintes diretórios **não existem** na raiz do repositório (verificado em 2026-11-24):

`templates/`, `sections/`, `blocks/`, `snippets/`, `layouts/`, `translations/`, `config/` — **todos ausentes**.

Portanto, **nenhum** arquivo de tema físico solto na raiz precisa ser classificado neste momento. Se algum deles for criado no futuro, passa a valer como **DOMÍNIO A (Motor)** automaticamente.

---

## Notas de cautela (arquivos com sobreposição)

- `src/lib/queries/storefront.ts` vive em `queries/` (Domínio B), mas alimenta o storefront (Domínio A). Qualquer mudança ali afeta o motor: coordene entre os domínios.
- Arquivos `src/lib/theme-server.ts`, `src/lib/store-brand.ts`, `src/lib/store-url.ts`, `src/lib/storefront-seo.ts`, `src/lib/seo-marca.ts`, `src/lib/og-marca.ts`, `src/lib/perfil-loja-server.ts`, `src/lib/pagamento-loja.ts` e `src/lib/brand-palette.ts` são claramente de storefront/marca e, por evidência de nome/pasta, devem ser tratados como **DOMÍNIO A (Motor)** mesmo não estando na lista original.
