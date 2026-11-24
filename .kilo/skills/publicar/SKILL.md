---
name: publicar
description: Publica na branch de publicação depois de verificar tipos, estilo e testes, respeitando o limite de 3 publicações de código por dia.
---

# Publicar

O que faz: sobe a mudança para o Render com segurança, sem gastar minutos à toa.

Passos:

1. Confirme que está na branch `claude/wonderful-cannon-5o38v5`.
2. Confira a cota do dia: `node scripts/contador-publicacoes.mjs` (máximo 3 publicações de código por dia).
3. `git pull --rebase origin claude/wonderful-cannon-5o38v5`.
4. Rode `npx tsc --noEmit` e `npx eslint src e2e tests`. Se mexeu em lógica, rode os testes dos arquivos mexidos (`npm run test:rapido`).
5. Commit em português, claro e específico. Commit só de documentos leva `[skip render]` no assunto.
6. `git push origin claude/wonderful-cannon-5o38v5`. Nunca `--force`, nunca pull request sem o dono pedir.
7. Acompanhe a montagem (`gh run list --branch claude/wonderful-cannon-5o38v5 --limit 1`) e mostre o link ao dono.

Atalho pronto: `powershell -ExecutionPolicy Bypass -File scripts/publicar-seguro.ps1 "mensagem do envio"`.

Quando usar: quando o dono autorizar publicar. Publicar sem autorização nunca.
