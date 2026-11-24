---
name: abrir-o-dia
description: Abre o dia de trabalho do dono — atualiza a cópia, mostra pendências, publicações de hoje e se a montagem está verde.
---

# Abrir o dia

O que faz: em menos de um minuto, o dono sabe onde o projeto está e o que fazer primeiro.

Passos:

1. Rode `powershell -ExecutionPolicy Bypass -File scripts/iniciar-dia.ps1`.
2. Traduza o resultado para o dono em português simples, sem jargão:
   - a cópia está atualizada?
   - sobrou algum arquivo mexido e não publicado?
   - quantas publicações já foram hoje (de 3)?
   - a verificação automática está verde ou vermelha?
3. Termine sempre com **o próximo passo** concreto. Se a verificação está vermelha, a prioridade é deixá-la verde antes de qualquer recurso novo.

Atalhos relacionados:

- `powershell -File scripts/ver-estado.ps1` — retrato completo a qualquer hora.
- `powershell -File scripts/publicar-seguro.ps1 "mensagem"` — publica com verificação.
- `powershell -File scripts/fazer-mudanca.ps1 -Nome "assunto"` — cópia isolada para mexer sem risco.

Quando usar: toda manhã e sempre que o dono perguntar "como está?".
