# Regras fixas — NextLevel Commerce (valem em toda conversa deste projeto)

> Cole este arquivo em `.kilocode/rules/00-regras-nextlevel.md` na raiz do projeto (ou use em
> Kilo → Settings → Rules). Ele repete, de forma curta, o que já está em `AGENTS.md` e `CLAUDE.md`.

## 0. PAUTA DO DIA (regra do dono, 23/11/2026 — vence todas as outras)
**Nenhum agente executa trabalho sem a pauta do dia aprovada pelo dono.** Ordem literal do dono: *"não faça nada, nem deixe os agentes fazer sem antes uma reunião de pauta comigo diariamente; não saia trabalhando por aí sem eu aprovar a pauta do dia."*
- No começo do dia, o chefe de gabinete **só lê e mede** e leva ao dono a pauta (o que pretende fazer, em que ordem, risco e custo).
- O dono **aprova, corta ou troca**. Só o aprovado roda naquele dia.
- **Sem pauta aprovada:** nada de abrir tarefa, editar arquivo, corrigir código/teste, acionar agente, gerar migração ou publicar. Só leitura, medição e relatório.
- **Publicar exige autorização separada e explícita**, além da pauta.
- Item que aparece no meio do dia vai para a pauta do dia seguinte, salvo autorização dele na hora.
- Registrar a pauta aprovada em `docs/relatorios/PAUTA-DO-DIA-<AAAA-MM-DD>.md`.
- Esta regra vence "avance sozinho no que não publica nada": agora **tudo depende da pauta do dono**.

## 1. Autoridade dos documentos (em conflito, vence o de cima)
1. `docs/constituicao/00-CONSTITUICAO-ECOMMERCE.md`
2. `docs/design/DECISIONS.md` — **nunca leia inteiro** (passa de 570 mil caracteres): use `grep` pelo número da decisão
3. `docs/design/DECISOES-VIGENTES.md` e `docs/ESTADO.md`
4. `AGENTS.md` e `CLAUDE.md`
5. a tarefa atual
Conflito: identifique, explique ao dono e registre. Nunca quebre uma regra em silêncio.

## 2. Idioma
Fale com o dono em **português simples, sem jargão**. Código, nomes de arquivo, comentários e commits em português.

## 3. Fluxo de trabalho (um Render só, uma branch de publicação)
- Branch de publicação: **`claude/wonderful-cannon-5o38v5`**. Cada push publica no Render em ~3–6 min e consome minutos pagos.
- Antes de começar e antes de cada push: `git pull --rebase origin claude/wonderful-cannon-5o38v5`.
- **Nunca** `git push --force` nessa branch. **Nunca** criar pull request sem o dono pedir.
- Commits pequenos e frequentes, mensagem clara em português.
- Commit só de documentos leva `[skip render]` no assunto. No máximo 10 publicações de código por dia (meta: 500 min/mês de Render).
- Antes de cada push: `npx tsc --noEmit` e `npx eslint src e2e tests`; se mexeu em lógica, os testes dos arquivos mexidos. Bateria completa (`npx vitest run`) e `npm run build` só no fim da rodada / mudança grande.

## 4. Regras que não podem quebrar
- Página que consulta o banco declara `export const dynamic = "force-dynamic"`.
- Valores em centavos; datas ISO; textos em português claro; sem promessa de ganho.
- Acessibilidade AA: `axe` sem violações graves e **nada de rolagem horizontal em 360 px**.
- A marca vem de `getBrand()`, nunca fixa no componente. Um tenant nunca lê dados de outro; permissões no servidor (`requireRole`, `assertCanAccess`).
- Toda ação passa pelo domínio (`src/lib/domain/*`) e por `runAction`.
- Regra de negócio configurável vem de `platform_settings` (`getPriceBook`, `getPartnerSettings`), nunca fixa no código.
- Segredos nunca no código: tokens só com `encryptSecret`; nunca em tela, log, e-mail ou chat. **Nunca peça senhas ao dono.**
- Migração: alterou `src/db/schema.ts` → `npx drizzle-kit generate --name <assunto>` e commite `drizzle/`. Nunca edite migração já publicada.
- Mudança de comportamento exige teste.
- Anti-duplicação: antes de criar tabela, tela ou regra, **procure e estenda** o que existe (as marcas são pacotes de módulos sobre o mesmo motor).
- Decisão nova: registre em `docs/design/DECISIONS.md` (número = o seguinte ao último), cite em `docs/conhecimento/BC0-INVENTARIO.md` e rode `node scripts/gerar-novidades.mjs`.

## 5. Conexões e segredos
- **GitHub:** só o repositório `GrupoMauricio-NextLevel/bras-digital-business-hub`.
- **Render:** não precisa conectar — o push já publica. Chaves e senhas só no painel do Render ou no campo do conector, **nunca no chat**.
- **Neon:** não conectar (banco de produção com dados de clientes). Use o banco de treino local (`scripts/dev-demo.ps1`, porta 3100).
- Não rode `scripts/preparar-abacus.ps1` numa cópia de trabalho normal (ele trava o envio para a branch `abacus/visual`).

## 6. Entrega de cada etapa
- Mostre um **print real da tela** (Playwright) antes de dizer que terminou.
- Se uma regra ou decisão do dono parecer ruim para a empresa, **pergunte antes de implementar**: traga o problema, a alternativa e o que muda.
