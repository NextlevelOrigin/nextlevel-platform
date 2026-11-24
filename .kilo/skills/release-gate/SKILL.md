---
name: release-gate
description: Trava publicações desnecessárias ou perigosas antes de cada push na branch de publicação.
---

# Portão de publicação

O que faz: impede que uma publicação sem sentido ou perigosa vá para o Render.

Confira, nesta ordem:

1. A cota do dia: `node scripts/contador-publicacoes.mjs` — no máximo 3 publicações de código por dia.
2. Commit só de documento leva `[skip render]` no assunto (não publica no Render, não gasta minutos).
3. Não é push só para corrigir vírgula? Se sim, **não publique**; junte ao próximo envio.
4. Rodou `npx tsc --noEmit` e `npx eslint src e2e tests`? Se mexeu em lógica, rodou os testes?
5. Nunca `git push --force` nesta branch. Nunca pull request sem o dono pedir.
6. O dono autorizou publicar?

Quando usar: antes de cada push na branch de publicação. O gancho `.githooks/pre-push` repete as checagens 1, 4 e 5 automaticamente.
