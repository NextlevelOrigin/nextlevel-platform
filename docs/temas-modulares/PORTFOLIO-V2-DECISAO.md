# Portfólio V2 — Decisão: motor fica, design sai

**Decisão do dono (22/11/2026):** os 26 temas atuais estão reprovados visualmente. O **motor** (seções, blocos, política, licenças, editor, versionamento) fica; o **design** (composição, paleta, presets, pacotes) é descartado. O novo portfólio nasce com três nichos prioritários.

---

## 1. Princípio

> **Motor é ativo. Tema é produto.** O motor já provou que funciona (110 testes de tema verdes, build de produção, 5/5 verificações visuais). O que não passou no crivo foi o **resultado visual** — e isso se resolve com novos temas sobre o mesmo motor, não com reescrita.

Consequência prática: **nenhuma linha do motor é jogada fora por causa de gosto**. Só sai o que é, comprovadamente, limitação técnica (ex.: mídia em base64, `srcset` ausente).

---

## 2. O que aproveitamos (com motivo técnico)

| Ativo | Veredito | Por quê |
|---|---|---|
| `types.ts` (Template, SectionSchema, 15 tipos de ajuste, limites) | **Fica** | Contrato maduro; é o que permite montar tema novo sem tocar no render |
| `sections.ts` (45 schemas) | **Fica, com curadoria** | Os *schemas* são bons; alguns *desenhos* é que não. Curadoria por seção na §2.1 |
| `template.ts` (normalize, presets, add/move/duplicate, `planProducts`) | **Fica** | Base do editor; testado |
| `policy.ts` (política única de permissão) | **Fica** | Evita regra duplicada; é o que segura o modelo comercial |
| `levels.ts` (N1–N4 + capacidades + famílias) | **Fica** | Modelo de preço e de escopo já decidido (D84/D85) |
| `catalog.ts` (preço, liberação, licença) | **Fica** | Fonte única comercial |
| `install.ts` / `license.ts` / `entitlements` | **Fica** | Licença comprada não se perde (ESPECIFICACAO §4) |
| `store.ts` (rascunho → publicação, revisão, 20 versões, rollback) | **Fica** | É o que nos dá segurança para publicar hoje |
| `editor-state.ts` (undo/redo) + `preview.ts` / `try.ts` | **Fica** | Editor e prévia já funcionam |
| Design system `--ds-*` (contraste AA validado) | **Fica** | Acessibilidade não se refaz por gosto |
| `dynamic.ts` / `variants.ts` / `version.ts` (novos) | **Fica** | Caminho de evolução já aberto |
| Evidências de QA (`e0`, `e3`, `e6`) | **Fica como método** | Provar com captura e Lighthouse continua |

### 2.1 Curadoria de seções

**Aproveitar com ressalva** (bom comportamento, desenho a revisar):
`header`, `announcement-bar`, `product-grid`, `product-main`, `collection-grid`, `cart-main`, `footer`, `trust-bar`, `faq`, `testimonials`, `rich-text`, `countdown`, `whatsapp-float`, `image-with-text`, `category-grid`.

**Não reaproveitar como design** (candidatos a sair do portfólio, não do código, até haver substituto):
`hero` legado, `hero-banner`, `hero-immersive`, `hero-layers`, `arena-hero`, `image-hero`, `slideshow`, `video-hero`, `promo-banners`, `banner-duo`, `banner-strip`, `banner-mosaic`, `nav-cards`, `image-tiles`, `category-banner`, `lookbook`, `product-tabs` (revisar), `security-seals`, `store-about`, `work-gallery`.

Regra: **seção só sai do código quando o novo conjunto cobrir a função dela** e nenhum tema publicado a usar.

---

## 3. O que sai do portfólio (26 temas)

Sai de **venda e vitrine**, não do banco.

| O que muda | Como | Efeito |
|---|---|---|
| Galeria `/temas` | passa a listar só o portfólio V2 | visitante não vê tema reprovado |
| Compra | `canPurchase` recusa tema aposentado | ninguém compra tema velho |
| Instalação | bloqueada para quem **não** tem licença | — |
| Quem já tem licença | **continua instalando, editando e publicando** | direito adquirido (ESPECIFICACAO §4.5) |
| Loja com tema antigo ativo | continua renderizando igual | zero quebra |
| Restauração de versão | continua funcionando e reativa o tema, se houver licença | — |

Mecânica técnica (versão 1.1): campo `retired?: boolean` no `ThemeInfo` (aditivo), respeitado por `gallery.ts`, `canPurchase` e `canInstall`. **Não** usar `delete`: apagar linha de catálogo quebra histórico e licença.
Enquanto o primeiro tema V2 não estiver publicado, `retired` fica **falso** em todos — a galeria não pode ficar vazia no dia da publicação.

---

## 4. Novo portfólio — os três nichos prioritários

Referências estudadas: **Flex (Jewelry/Beauty)**, **Toluca/Flex (Electronics)** e **Flex (Sports/Fashion)** da Nuvemshop. O que copiamos delas é **repertório de conversão** (blocos e ordem), não pixel: vitrines exclusivas, selos, compra rápida na listagem, banners rotativos com texto/botão, banners de categoria, Instagram, vídeo, newsletter, WhatsApp, calculadora de frete, login, preço promocional, meios de pagamento/frete visíveis, busca com sugestões e **ordenação livre de seções**.

### 4.1 Semijoias — família `beauty` (loja-demo: Bela Essência)

- **Identidade:** dourado champanhe sobre off-white quente; display alta e fina; muito espaço branco; foto macro de peça.
- **Home (ordem):** anúncio fino → header → hero editorial 2 colunas (peça em close + texto curto) → faixa de confiança (banho, garantia, troca) → categorias com imagem (anéis, colares, brincos, pulseiras) → vitrine "Mais desejadas" 4 col → editorial "Como usar" → depoimentos → Instagram → newsletter com cupom.
- **Produto:** galeria com zoom e 5+ fotos, seletor de **banho/cor** (ouro, prata, rosé), tamanho de anel com guia, prazo de produção, garantia do banho, "combine com".
- **Falta hoje:** seletor de cor/banho no produto · guia de medidas como seção · selo de garantia do banho.
- **Aceite:** 360 px sem rolagem horizontal; contraste AA no dourado sobre off-white; LCP < 2,5 s.

### 4.2 Eletrônicos atacado — família `atacado` (loja-demo: Giro Distribuidora)

- **Identidade:** azul-tinta + grafite, cantos retos, tipografia técnica, densidade alta de informação.
- **Home:** anúncio → header com busca grande → hero com **caixa fechada e quantidade mínima** → barra de confiança (NF, garantia, prazo) → categorias → vitrine por faixa (até R$ 50 / R$ 50–150 / acima) → comparativo de 3 modelos → ficha técnica resumida → suporte/garantia → newsletter.
- **Produto:** ficha técnica (tabs), quantidade mínima e múltiplo, preço por caixa e por peça, frete por CEP, prazo por região, garantia, "perguntar sobre lote".
- **Bloqueio de plataforma:** preço por quantidade (módulo `wholesale`) **não está implementado** — hoje o atacado é caixa fechada. O tema não pode prometer o que não existe (auditoria A11).
- **Aceite:** produto mostra caixa fechada e mínimo corretos; nenhum texto promete faixa de desconto inexistente.

### 4.3 Camisa de time importada — família `sport` (loja-demo: Linha de Jogo)

- **Identidade:** preto + dourado (base do tema "Manto", já em rascunho), tipografia condensada, foto de camisa em fundo escuro.
- **Home:** anúncio → header → hero com lançamento → **faixa de times** (escudos) → "Novidades" → "Retrô" → "Torcedor x Jogador" (comparativo) → personalização em destaque (nome e número) → prova social → FAQ de importação → WhatsApp.
- **Produto:** versão torcedor/jogador, tamanhos P–XGG com tabela, personalização nome/número com prévia, prazo de importação, autenticidade, troca.
- **Aproveitamento:** já existe `matriz-do-modelo` (grade) e personalização no motor — usar, não recriar.
- **Aceite:** prévia de nome/número funcionando; prazo de importação claro; sem prometer "original licenciado" sem licença.

---

## 5. Ordem de construção

1. **v1.1 (motor):** `retired` no catálogo + `theme_variants` + seletor no editor. *(não muda visual)*
2. **v1.2 (primeiro tema):** Semijoias — identidade + composição + demo + capturas 360/768/1440.
3. **v1.3:** Camisa de time (reaproveitando `manto`).
4. **v1.4:** Eletrônicos atacado.
5. **v1.5:** aposentar os 26 (`retired: true`) e abrir a galeria só com o V2.
6. **v2.0:** revisar as seções marcadas "não reaproveitar" com base no que os três nichos realmente usaram.

Cada etapa termina com testes verdes, `next build`, capturas nas três larguras e **aprovação do dono**. Tema pago só é liberado para venda após aprovação visual (skill `tema-pago`).

---

## 6. Riscos

| Risco | Mitigação |
|---|---|
| Galeria vazia no dia da publicação | `retired` só liga quando o primeiro tema V2 estiver no ar |
| Cliente com tema antigo sentir abandono | tema aposentado continua instalável/editável para quem tem licença; comunicar "em manutenção" |
| Reaproveitar schema e herdar vício visual | curadoria por seção (§2.1) + captura obrigatória antes de publicar |
| Prometer atacado por quantidade | módulo `wholesale` indisponível; texto e UI só falam de caixa fechada |
| Escopo dos 3 nichos crescer | um flagship por nicho na primeira publicação; níveis menores depois |

---

## 7. Estado de execução (22/11/2026)

### No ar (verificado em produção)

| Tema | Chave | Nível | Preço | Loja de demonstração |
|---|---|---|---|---|
| **Joia** (semijoias) | `joia` | N3 | R$ 299 | `/store/demo-joia` |
| **Carga** (eletrônicos no atacado) | `carga` | N3 | R$ 299 | `/store/demo-carga` |
| **Manto Premium** (camisa de time) | `manto` | N4 | R$ 999 | `/store/demo-manto` |

Evidência em produção (`https://superdrop.onrender.com`): `/temas` responde 200 e contém os três nomes; as prévias `/_next/image?url=/temas/joia-desktop-3.webp` respondem 200; as três lojas de demonstração respondem 200.

### Correções de raiz feitas junto

1. **Canvas do tema**: `--sf-background` era calculado mas nunca aplicado — o `.sf-root` agora pinta fundo e cor do texto. Sem isso, qualquer tema com paleta própria (creme, escuro) nascia branco.
2. **Prévias da galeria**: geradas pelo `e2e/temas-miniaturas.mjs` (desktop e celular) para os três temas; o 404 era cache do otimizador de imagem, resolvido ao reiniciar o servidor com os arquivos no lugar.
3. **Vitrines repetidas**: reduzidas/removidas nos três temas (a lista é repartida entre vitrines, mas com catálogo pequeno repetia).
4. **Manto**: destaque passou de carrossel com foto de moda para `jersey-hero` (editorial esportivo, sem foto de outro segmento).
5. **Contraste**: texto secundário subiu de 65% para 72% (AA em 12–14 px sobre fundo claro).

### Limite conhecido (e por que a Carga é clara)

O motor pinta o canvas, mas **as seções ainda usam superfícies claras próprias**. Um tema realmente escuro exige auditar os 37 usos de `bg-white` nos componentes (texto fixo escuro sobre superfície escura ficaria ilegível). Enquanto isso não é feito, a Carga usa paleta clara técnica — honesta e legível — em vez de um "escuro pela metade".

### Aposentadoria do portfólio antigo (mecanismo pronto, virada pendente)

Implementado: `retired` no `ThemeInfo`, filtro na vitrine (`gallery.ts`), bloqueio de compra e de instalação sem licença (`policy.ts`) e cartões do lojista (`install.ts`). Quem já tem licença continua instalando, editando e publicando.

**Por que o interruptor está desligado** (`PORTFOLIO_V2_ENABLED = false` em `catalog.ts`): a virada tira do catálogo **todos os temas N2**. A suíte de licenciamento usa esses temas como sujeito de teste (limites N2, compra, instalação, migração). Ligar sem redesenhar essa cobertura deixa a branch vermelha — e a branch é produção.

**Para virar (trabalho da próxima etapa), nesta ordem:**

1. `temas-politica`: trocar o sujeito dos testes N2 por um `EditingContext` sintético (nível 2 montado no teste), em vez de depender de um tema N2 do catálogo.
2. `theme-install`: compras e instalações passam a usar `joia`/`carga`/`manto`; a expectativa da vitrine passa a ser `PORTFOLIO_V2`.
3. `temas-pagos`: vitrine esperada = `THEME_CATALOG.filter(t => t.release === "released" && !t.retired)`; o teste de "tema em aprovação" usa um tema do portfólio.
4. `temas-liberar-equipe`: já ajustado (manto com destaque editorial; compra por `joia`).
5. Ligar `PORTFOLIO_V2_ENABLED`, rodar a suíte inteira e só então publicar.

Nada é apagado do catálogo: tema aposentado continua no código, no histórico e nas licenças vendidas.