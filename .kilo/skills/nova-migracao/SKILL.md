---
name: nova-migracao
description: Gera a migração do banco com Drizzle quando src/db/schema.ts mudar e commita a pasta drizzle/.
---

# Nova migração de banco

O que faz: muda a estrutura do banco sem quebrar o que já está publicado.

Passos:

1. Altere `src/db/schema.ts`.
2. `npx drizzle-kit generate --name <assunto>` (assunto curto, em português, sem acento).
3. Confira o arquivo gerado em `drizzle/` e commite a pasta.
4. **Nunca edite uma migração já publicada.** Se errou, gere outra migração que corrige.

Quando usar: sempre que mudar a estrutura do banco de dados.
