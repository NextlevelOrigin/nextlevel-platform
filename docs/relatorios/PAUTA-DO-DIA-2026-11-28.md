# Pauta do dia — 2026-11-28

Aprovada pelo dono durante o dia. Limite de publicação elevado para **10 por dia**.

## Aprovado e executado

1. Restaurar a página de produto das lojas (rota apagada no commit do tema Império) — **publicado**.
2. Nova tentativa na criação do checkout do Mercado Pago em falha passageira — **publicado**.
3. Corrigir o erro `account_money cannot be excluded` (Mercado Pago recusava a cobrança em todas as lojas) — **publicado**.
4. Checkout com **Pix transparente em todas as lojas**: QR e copia-e-cola na tela do pedido, sem redirecionar. Cartão segue no Checkout Pro — **publicado e verificado em produção**.
5. Corrigir imagens quebradas no domínio próprio: o proxy reescrevia `/assets/<id>` para dentro da vitrine; logo e fotos voltavam como HTML — **publicado e verificado**.
6. `force-dynamic` nas páginas de produto e acompanhamento da loja — **publicado**.

## Auditoria de erros graves (em andamento)

| Achado | Gravidade | Situação |
| --- | --- | --- |
| `account_money cannot be excluded` no checkout | Crítica | Corrigido e publicado |
| `/assets` reescrito no domínio próprio (logo/fotos quebradas) | Crítica | Corrigido e publicado |
| Carrinho dos temas Twig (`sn_cart_v1`) não conversa com o checkout React (`nl-cart`) | Crítica para lojas Twig | Corrigido e publicado (ponte automática, com prova) |
| Home do Vestiário com ~10 MB (imagens em base64 no cadastro) | Alta (celular/conversão) | Corrigido e publicado: HTML **10,1 MB → 468 KB**; fotos via `/api/img` em WebP (~30 KB, com cache) |
| Suíte de testes vermelha no HEAD: 29 falhas (3 causadas pelas correções de pagamento, já corrigidas; 26 antigas de marca/seed) | Alta (esconde regressão) | Aberto |
| `React #441` + `Maximum array nesting exceeded` ao editar um produto no catálogo do lojista | Média/alta (painel congelado) | Reportado |
| 37 páginas de painel consultam banco sem `force-dynamic` (painéis congelados) | Média | Reportado |
| 2 vulnerabilidades moderadas em dependências de produção (exceljs → uuid) | Baixa/média | Reportado |

## Decisões

- Pix transparente é o padrão do checkout da loja. Cartão continua no Checkout Pro.
- Não construir cartão transparente neste momento.
- Não alterar painéis congelados sem autorização por escrito do dono.

## Verificado em produção

- Pix transparente na loja **Vestiário** e na loja **junior** (duas contas de Mercado Pago diferentes): QR na tela do pedido, sem redirecionar.
- Ponte do carrinho: com o carrinho no formato do tema Twig e o carrinho do motor vazio, o checkout mostra o produto e cria o carrinho do motor.
- `/assets/<id>` no domínio próprio devolve `image/png` (a logo e as fotos voltaram a carregar).
- Home do Vestiário: HTML de **10,1 MB → 468 KB**, zero data URI restante, 74 imagens e **nenhuma quebrada**; a primeira imagem dobra de 3.470 ms para **724 ms** para montar a página.

## Próximos passos

1. Atualizar os testes antigos de marca/seed e tratar o erro do editor de produto (React #441 + array profundo).
2. Corrigir o `.env` local que aponta para `file:./dev.db` (decisão da frente que usa essa cópia).
3. Avaliar as 2 vulnerabilidades moderadas de dependências de produção (exceljs → uuid).
