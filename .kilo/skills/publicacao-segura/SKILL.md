---
name: publicacao-segura
description: Publica pelo caminho seguro do dono (scripts/publicar-seguro.ps1): confere cota, verifica tipos/estilo/testes e só então envia.
---

# Publicação segura (script do dono)

O que faz: o dono publica sem saber de código, e nada vai para o Render se uma verificação falhar.

Comando:

```
powershell -ExecutionPolicy Bypass -File scripts/publicar-seguro.ps1 "mensagem do envio"
```

Opções:

| Opção | Para quê |
|---|---|
| `-SoDocumentos` | envio só de documentos: leva `[skip render]` e não publica no Render |
| `-Completo` | roda a bateria completa de testes (lento, ~30 min) |
| `-Forcar` | passa por cima da cota de 3 publicações do dia — só com autorização do dono |

O que o script faz, em ordem: confere a cota do dia → `git pull --rebase` → junta só as pastas do projeto
(nunca segredos nem lixo) → pergunta confirmação → `tsc` → `eslint` → testes dos arquivos mexidos →
commit → push → mostra o link da montagem.

Se qualquer passo falhar, ele **para e não publica**. O commit, quando já existe, fica na cópia local.

Quando usar: quando o dono disser "pode publicar". Antes disso, nada de push.
