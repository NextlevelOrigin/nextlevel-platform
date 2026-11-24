---
name: retomar
description: Coloca o agente a par do estado do projeto e das decisões em vigor antes de começar qualquer trabalho.
---

# Retomar o trabalho

O que faz: deixa o agente sabendo onde o projeto está hoje, antes de tocar em qualquer arquivo.

Passos:

1. Leia `docs/ESTADO.md` — o que está no ar, o que está em andamento, o que vem depois, o que espera o dono.
2. Leia `docs/design/DECISOES-VIGENTES.md` — uma linha por regra em vigor, com o número da decisão.
3. **Não leia `docs/design/DECISIONS.md` inteiro** (passa de 570 mil caracteres). Procure com `grep` pelo número da decisão.
4. Confirme a branch de publicação: `claude/wonderful-cannon-5o38v5`.
5. Se o dono é o interessado final: abra o dia com `scripts/iniciar-dia.ps1` e mostre o resumo em português simples.

Quando usar: no começo de toda conversa de trabalho.
