---
name: release-gate
description: Verifica se é seguro publicar (máximo 3 publicações de código por dia, commit só de documento com [skip render], não push só de vírgula).
---

# Comando: /release-gate

Antes de publicar, confirme:
1. Não excedeu 3 publicações de código hoje
2. Se o commit é só de documento, use [skip render] no assunto
3. Não faça push só para corrigir vírgula
4. Rode npx tsc --noEmit e npx eslint src e2e tests antes do push
5. Nunca use git push --force
