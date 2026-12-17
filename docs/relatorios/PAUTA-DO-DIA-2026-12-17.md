# Pauta do dia — 17/12/2026

## Aprovada pelo dono
- Limpar a vitrine de temas: desativar da loja de temas tudo que não funciona (temas extras/quebrados marcados como `retired: true`: nexa-atacado, nextlevel, imperio-maia).
- Fechar a loja de temas (`TEMPLATES_STORE_OPEN = false`) até o novo motor estar aprovado. Tema já instalado continua funcionando.
- Corrigir Manto Premium para `release: "draft"` (exclusivo da equipe, fora da galeria e da venda, conforme D348/D329).
- Corrigir império-maia com `pricePending: true` (tema N4 sem preço aprovado).
- Manter o motor atual funcionando em produção. Nenhuma mudança publicada no Render sem autorização separada.

## Novo motor (decidido hoje, caminho aprovado)
- Construir um novo motor de temas do zero, padrão modular tipo Shopify, de forma **isolada** (branch separada, worktree, sem tocar produção).
- Editor de aparências avançado e moderno, substituindo o atual com dezenas de inconsistências.
- Área de edição de banners refeita do zero (atual está fora do padrão, com inconsistências técnicas e visuais).
- **Não implementar ainda:** apenas planejar e preparar. Implementação só após nova aprovação explícita do dono.

## Decisão do dono registrada hoje
- Motor atual segue funcionando (protege as lojistas pagantes).
- Novo motor é projeto separado, Fase 2, sem afetar o que está no ar.
- Publicação continua exigindo autorização separada e explícita.

## Registro de decisão

| Decisão | Dono | Onde foi decidido | Próxima checagem | Situação |
|---|---|---|---|---|
| Desativar temas extras da vitrine (nexa-atacado, nextlevel, imperio-maia como retired) | Dono | Conversa 17/12/2026 | Ver suíte de tema verde | Feito |
| Fechar loja de temas (TEMPLATES_STORE_OPEN = false) | Dono | Conversa 17/12/2026 | Ver vitrine pública zerada | Feito |
| Manto Premium como draft (exclusivo da equipe) | Dono | Conversa 17/12/2026 | Ver teste tema-manto passar | Feito |
| Novo motor modular Shopify-style, isolado, sem implementar ainda | Dono | Conversa 17/12/2026 | Plano pronto para aprovação | Em andamento |
| Node 22 para ambiente de testes | Gabinete | Conversa 17/12/2026 | Testes rodando sem Map.groupBy erro | Feito (binário em /tmp) |

## Equipe em progresso

| Subagente | O que está fazendo | Desde | Estado |
|---|---|---|---|
| gabinete | Limpeza de temas e registro de decisão | 17/12/2026 | Concluído |
