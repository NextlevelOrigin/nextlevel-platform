---
name: encerrar
description: Junta o trabalho ao site, registra a decisão e atualiza docs/ESTADO.md e docs/design/DECISOES-VIGENTES.md.
---

# Comando: /encerrar

Ao terminar uma conversa de trabalho:
1. Junte o trabalho à branch de publicação (ou registre por que não deu)
2. Registre a decisão nova em docs/design/DECISIONS.md (número = o seguinte ao último)
3. Cite a decisão em docs/conhecimento/BC0-INVENTARIO.md
4. Rode node scripts/gerar-novidades.mjs
5. Atualize docs/ESTADO.md e docs/design/DECISOES-VIGENTES.md
