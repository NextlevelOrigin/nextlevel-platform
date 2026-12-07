# Preço que vale hoje (fase P0)

> **Fonte única para consulta:** Master → Financeiro NextLevel → **Preços do grupo** (`/master/financeiro/precos`).
> - A tela lê as fontes reais e mostra, para cada valor, de onde vem e onde se edita.
> - Este documento registra **as fontes e as divergências**; os números do dia estão na tela, porque o Master pode editá-los.

## Onde mora cada preço (fontes)
| Fonte | O que guarda | Onde se edita |
|---|---|---|
| Tabela do SuperDrop (`price_book`, `platform_settings`) | Planos do lojista (Drop manual, Loja SuperDrop, Loja Própria), taxas por pedido, fornecedor (Start, Growth, Scale), White Label, desconto no Pix, add-ons | Master → Financeiro SuperDrop → Regras |
| Cupons do fornecedor (`coupons.trial_days`) | Dias de teste do lojista SuperDrop | Master → Fornecedores |
| Catálogo do Master (`catalog_products`, `catalog_price_versions`) | Planos Commerce, Loja Pronta, migração, temas, marketing, planos da Brás (membro e importadora) e da Cargas, serviços da Brás e publicidade | Master → Financeiro NextLevel → Catálogo e preços |
| Ofertas (`catalog_offers`) | Oferta de entrada da Commerce (3 dias, 1º mês R$ 9,90, taxa zero por 3 meses) | Master → Financeiro NextLevel → Ofertas e comissões |
| Regras da Brás (`bras.rules`) | Comissão da transportadora por plano, cargas grátis por mês, regras do membro | Brás → Regras |
| Regras da Excursão (`cargas.excursion_rules`) | Taxa por fardo (desligada), Pix do frete (desligado) | Brás → Ônibus de excursão |
| Regras do Club (`club.rules`) | Valor do ponto, pontos por compra, por fardo e por indicação, guia, teto do vale | Brás → Club |
| Parceiros (`partners.settings`) | Comissão do setup por faixa e de manutenção | Master → Parceiros |
| Meu Contador (`fiscal.meu_contador`) | Preço do chamado (cobrança desligada) | Brás → Meu Contador |

## Divergências encontradas (e o caminho aprovado)
4. **Planos em rascunho:** os planos da Brás (Prata, Ouro, Platinum), da importadora e da Cargas estão em rascunho no catálogo. **Caminho:** publicar quando a cobrança for ligada.

## Regra a partir de agora (D123)
- **Nenhum preço novo fixo no código.** Preço novo entra no catálogo do Master ou nas regras versionadas.
- **Mudança de preço que vale para cliente** passa pelo Master, com versão e auditoria. Quem já tem uma condição mantém a dela.
