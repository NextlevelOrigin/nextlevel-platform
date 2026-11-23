# Tema Nextlevel — réplica, mobile e assets

> Primeiro tema gratuito do motor. Referência: prints do template Nextlevel (joias) enviados pelo dono.
> Rota de demonstração: **`/lab/nextlevel`** (noindex). Código: `src/app/lab/nextlevel/page.tsx`
> + `src/components/storefront-kit/*` + `src/design-system/nextlevel.css`.

## 1. Ordem das seções (igual à referência)

1. Barra superior (telefone, e-mail, blog, contato, redes) — só desktop
2. Cabeçalho: busca | logo central | conta + sacola
3. Menu de categorias (desktop) / menu lateral (celular)
4. **Banner de abertura** com texto sobreposto
5. Faixa de confiança (frete grátis, 6x, site seguro, peças exclusivas)
6. Categorias em círculos (8 itens)
7. Vitrine “Novidades” em carrossel com selo de desconto e botão comprar
8. Vitrine “Mais vendidos”
9. Trio de banners promocionais (Sophie / Squama / London)
10. Banner duplo (2 imagens)
11. Faixa “Ganhe Frete Grátis”
12. Instagram (`Siga-nos no Instagram`)
13. Newsletter (nome, fone, e-mail, botão preto)
14. Rodapé: logo, redes, cadastro, formas de pagamento, meios de envio, segurança, legal

## 2. Mobile (o alvo real é 430 px)

| Elemento | Comportamento |
|---|---|
| Cabeçalho | hambúrguer (abre menu lateral com 10 categorias) + logo central + buscar + sacola |
| Banner | 4:5, imagem retrato, texto na base sobre degradê, botão preto, 3 pontos |
| Confiança | rolagem horizontal com encaixe, um item por vez |
| Categorias | grade 4 colunas |
| Vitrine | 1 cartão + espiada do próximo, pontos embaixo |
| Trio/duplo | blocos empilhados, imagem à direita |
| Newsletter | campos empilhados, alvo de toque de 48 px |
| Rodapé | uma coluna, badges de pagamento/envio/segurança centralizados |

Regras que valem no celular e não podem ser quebradas: alvo de toque ≥ 44 px, texto ≥ 12 px,
nada de hover obrigatório, `prefers-reduced-motion` respeitado, sem scroll horizontal na página.

## 3. Assets usados (todos já no repositório)

| Papel | Arquivo (manifesto `src/lib/demos/joias.json`) | Original |
|---|---|---|
| Banner abertura desktop | `j21` | 1696×930 |
| Banner abertura mobile | `j01` | 1080×1500 |
| Faixa fina | `j03` | 1800×360 |
| Banner duplo | `j02`, `j05` | 640×320 |
| Trio promocional | `j14`–`j16` | 480×240 |
| Coleções (Sophie/Squama/London) | `j17`–`j19` | 1920×640 |
| Círculos de categoria | `j06`–`j13` | quadradas |
| Produtos | `j06`–`j13` | quadradas |
| Fonte display | `public/fonts/playfair-*.woff2` | self-hosted |

Todas passaram por `scripts/otimizar-demos.mjs` → `public/demos/joias/opt/` em 400/800/1080
(nada de `srcSet` anunciando tamanho inexistente).

## 4. Diferenças conscientes em relação à referência

- **Bandeiras de pagamento:** a réplica usa etiquetas de texto (Visa, Master, Elo, Amex, Hiper, Pix, PayPal),
  não os logotipos das marcas — uso de marca registrada exige autorização do cliente.
- **Instagram:** faixa de cor sólida com ícone e `@`, sem feed real (API exige conta conectada).
- **Avaliações e “20% OFF”:** números de demonstração, marcados como demonstração na tela e no JSON-LD.
- **Blog/contato:** links `#` até existirem as páginas no tema.
- **Banner mobile:** a arte enviada (j01) já tem a palavra “Perfection” na parede; o texto editável
  do tema fica na base, então não há conflito de leitura — mas o ideal para produção é uma arte sem texto.

## 5. Marca do cliente (cor, logo, banner e regra)

O tema **não tem cor fixa**. Tudo vem de `src/lib/themes/nextlevel.ts`:

- `PALETAS` — seis paletas prontas (ouro, rosé, prata, esmeralda, grafite, vinho);
- `Aparencia` — marca, slogan, cores, WhatsApp, Instagram, frete grátis, parcelas, PIX e banners;
- `BANNERS` — especificação de cada slot com **tamanho recomendado no PC e no celular**;
- `AparenciaProvider` (`src/components/storefront-kit/aparencia.tsx`) aplica as cores por
  variáveis CSS (`--nl-gold`, `--nl-ink`, `--nl-cream`…) e escuta o editor em tempo real.

Editor de demonstração: **`/lab/nextlevel/editor`** (três abas: Marca e cores · Banners · Regras).
Ele grava no navegador, a prévia atualiza na hora e mostra, em cada slot, o tamanho exato que o
cliente deve enviar. É a prova de conceito do que vai para o painel do lojista.

## 6. O que falta para este tema virar produto

1. PDP no padrão Nextlevel (duas colunas, título serifado, botão dourado, tamanho e gravação).
2. Carrinho em página cheia no padrão Nextlevel (a loja real já tem `/store/[slug]/cart`).
3. Ligar a Aparência ao painel do lojista (hoje o editor de demonstração é local).
4. Revisão do dono nas 3 larguras → então liberar como **único tema, gratuito**.
