---
name: encerrar
description: Fecha a conversa de trabalho, junta o que ficou pronto, registra a decisão e atualiza ESTADO.md e DECISOES-VIGENTES.md.
---

# Encerrar

O que faz: fecha o trabalho e deixa tudo registrado para a próxima conversa não recomeçar do zero.

Passos:

1. Junte o trabalho à branch de publicação (ou registre, por escrito, por que não deu).
2. Decisão nova: registre em `docs/design/DECISIONS.md` (número = o seguinte ao último).
3. Cite a decisão em `docs/conhecimento/BC0-INVENTARIO.md`.
4. Rode `node scripts/gerar-novidades.mjs`.
5. Atualize `docs/ESTADO.md` e `docs/design/DECISOES-VIGENTES.md`.
6. Diga ao dono, em português simples: o que mudou, como provou que funciona e o que ficou pendente.

Quando usar: ao terminar toda conversa de trabalho.
