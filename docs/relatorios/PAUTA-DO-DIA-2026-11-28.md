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
| Carrinho dos temas Twig (`sn_cart_v1`) não conversa com o checkout React (`nl-cart`) | Crítica para lojas Twig | Aberto |
| Home do Vestiário com ~10 MB (imagens em base64 no cadastro) | Alta (celular/conversão) | Aberto |
| Suíte de testes vermelha no HEAD: 29 falhas (3 causadas pelas correções de pagamento, já corrigidas; 26 antigas de marca/seed) | Alta (esconde regressão) | Aberto |
| `React #441` + `Maximum array nesting exceeded` ao editar um produto no catálogo do lojista | Média/alta (painel congelado) | Reportado |
| 37 páginas de painel consultam banco sem `force-dynamic` (painéis congelados) | Média | Reportado |
| 2 vulnerabilidades moderadas em dependências de produção (exceljs → uuid) | Baixa/média | Reportado |

## Decisões

- Pix transparente é o padrão do checkout da loja. Cartão continua no Checkout Pro.
- Não construir cartão transparente neste momento.
- Não alterar painéis congelados sem autorização por escrito do dono.

## Próximos passos

1. Resolver o carrinho dos temas Twig (ponte para o checkout React) ou decidir migrar essas lojas para o motor React.
2. Migrar as imagens em base64 do cadastro para `/assets/<id>`, reduzindo o peso das vitrines.
3. Atualizar os testes antigos de marca/seed e tratar o erro do editor de produto.
4. Corrigir o `.env` local que aponta para `file:./dev.db` (decisão da frente que usa essa cópia).
