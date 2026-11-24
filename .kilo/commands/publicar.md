---
name: publicar
description: Faz push na branch de publicação após verificar tipos, estilo e testes. No máximo 3 publicações de código por dia.
---

# Comando: /publicar

Antes de cada push:
1. git pull --rebase origin claude/wonderful-cannon-5o38v5
2. npx tsc --noEmit
3. npx eslint src e2e tests
4. Se mexeu em lógica: npx vitest run (nos arquivos mexidos)
5. Commit só de documentos leva [skip render] no assunto
6. git push (não use --force, não crie PR sem pedir)

Máximo: 3 publicações de código por dia. Cada push monta no Render (~3 a 6 min, custa minutos pagos).
