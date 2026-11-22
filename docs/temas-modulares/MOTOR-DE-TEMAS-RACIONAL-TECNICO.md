# Motor de temas de loja: racional e base técnica

**Status:** documento de pesquisa e direção técnica; não aprova preço, identidade visual, liberação comercial nem implementação de novas regras de negócio.  
**Escopo:** evoluir o motor compartilhado de temas, usando a página esportiva enviada como referência de interação, não como desenho obrigatório.  
**Pesquisa consultada em:** 22/11/2026.

## Objetivo final confirmado

Depois de estabelecer e validar a base do motor, o resultado desejado é ter **um template próprio e bem pensado para cada um destes segmentos**:

1. Camisas de futebol.
2. Semijoias.
3. Loja de eletrônicos no atacado do Brás, em São Paulo.

São três experiências comerciais distintas sobre o mesmo motor, não três versões de uma mesma vitrine com apenas outra paleta. Cada tema deve organizar informação, confiança, descoberta e compra segundo as necessidades reais daquele segmento. A lista registra os três objetivos; não define por si só prioridade, preço ou sequência de liberação.

**Referência mobile:** otimizar e conferir a experiência também para iPhone 18 Pro Max. No QA de cada tema, confirmar o perfil real do aparelho — viewport lógico, densidade, áreas seguras e comportamento do navegador — em dispositivo ou emulação confiável, em vez de deduzir medidas CSS da resolução física. O alvo não substitui a responsividade em telas menores nem os testes em 360, 768 e 1440 px.

## 1. Resumo executivo

A página de camisa enviada ajuda a enxergar uma experiência de produto com mais intenção: galeria forte, compra ao lado, escolha de tamanho, ação de compra persistente no celular e conteúdo complementar abaixo. O que ela não fornece é uma arquitetura de tema pronta. É um HTML independente que mistura composição, estilos, dados demonstrativos e comportamentos; parte do conteúdo é fictícia e parte das funções não existe no catálogo atual.

A recomendação é evoluir o motor como **camadas separadas sobre o mesmo comércio**:

1. **Núcleo comercial único:** catálogo, preço, disponibilidade, variante, carrinho, frete, pagamento e pedidos continuam nas regras da plataforma.
2. **Contrato de dados explícito:** o tema só apresenta informação efetivamente fornecida pelo produto, pela loja ou por um módulo habilitado.
3. **Composição editável:** páginas são modelos ordenados de seções; cada seção tem configurações validadas e, quando necessário, blocos editáveis.
4. **Sistema visual do tema:** cores semânticas, tipografia, superfícies, bordas, espaçamento e formas, independentes do conteúdo e sem obrigar uma paleta única.
5. **Interações pequenas e especializadas:** galeria, seleção de variante, carrinho e cálculo de frete ficam em componentes próprios; só recebem JavaScript quando precisam de interação.
6. **Qualidade como parte do motor:** desempenho, acessibilidade, segurança entre lojas, editor, prévia e preservação dos dados fazem parte do aceite de cada tema.

O projeto já tem boa parte dessa fundação. O trabalho principal é consolidar contratos e tokens, ampliar as variantes de apresentação sem duplicar a compra e provar o comportamento com dados reais de demonstração.

## 2. O que aproveitar da referência — e o que não copiar

### Ideias de experiência que valem explorar

- **Produto como foco da página:** imagem grande em uma coluna e informações de compra na outra em telas largas.
- **Galeria com contexto:** destaque visual, miniaturas e, quando houver, imagens realmente relacionadas à variante selecionada.
- **Compra clara:** preço, disponibilidade, variantes, quantidade e ações de compra em uma hierarquia fácil de entender.
- **Ação móvel persistente:** uma barra fixa pode ajudar quando a área de compra sai da tela, desde que não cubra conteúdo nem substitua a escolha obrigatória da variante.
- **Conteúdo complementar:** descrição, informações de envio e trocas, produtos relacionados e conteúdo editorial real podem prolongar a página sem sobrecarregar a compra.
- **Identidade configurável:** tipografia condensada e contraste entre superfície e acento são opções expressivas, não requisitos. O usuário esclareceu que cores e estilo podem mudar.

### Elementos demonstrativos que não devem virar promessa do tema

O HTML contém valores e afirmações como “7 restantes”, contagem regressiva, “87 pessoas compraram hoje”, nota 4,9, avaliações com nomes, entrega em prazo específico, frete grátis, autenticidade/licenciamento, tecnologias de tecido e personalização de nome e número. Esses dados não podem ser copiados como conteúdo padrão: só podem aparecer quando a loja tem a informação e a operação correspondentes.

Também não se deve transformar automaticamente os seletores de time e versão em funções comerciais. Para o motor atual, uma seleção só é real quando corresponde a uma variante, atributo ou opção contratada que participa do carrinho e do pedido. Personalização de nome/número, por exemplo, precisa chegar ao item do carrinho e ao pedido; desenhar o texto sobre a foto, isoladamente, não implementa essa função.

O arquivo ainda usa imagens e avatares de serviços externos de demonstração, fonte carregada remotamente, tela de carregamento, animações de entrada e efeitos contínuos. São material de protótipo, não decisões de desempenho, privacidade ou acessibilidade.

## 3. Pesquisa técnica: padrões observados

| Referência | Padrão técnico observado | Aplicação ao motor |
|---|---|---|
| [Arquitetura de temas Shopify](https://shopify.dev/docs/storefronts/themes/architecture) | Separa layout, modelos de página, seções, blocos e componentes reutilizáveis. Modelos JSON organizam seções; o editor trabalha com configurações declaradas. | Confirma a direção de manter composição e configuração em dados validados, em vez de criar uma página independente por tema. |
| [Seções Shopify](https://shopify.dev/docs/storefronts/themes/architecture/sections) e [blocos Shopify](https://shopify.dev/docs/storefronts/themes/architecture/blocks) | Seções são módulos configuráveis; blocos permitem que o lojista adicione, remova e ordene elementos dentro de uma seção. O esquema também limita onde uma seção pode ser usada. | Reforça a importância de um esquema único para editor, validação e renderização, com limites e compatibilidade por página. |
| [Shopify Dawn: produto principal](https://github.com/Shopify/dawn/blob/main/sections/main-product.liquid), [galeria](https://github.com/Shopify/dawn/blob/main/snippets/product-media-gallery.liquid) e [seletor de variantes](https://github.com/Shopify/dawn/blob/main/snippets/product-variant-picker.liquid) | A página compõe galeria, informações, preço, seletor e formulário de produto; JavaScript e folhas de estilo são separados e carregados conforme recursos usados. A seleção de variante está ligada aos dados do produto, não a opções decorativas. | Usar Dawn como material de estudo de integração e composição, não copiar seu Liquid nem concentrar toda a lógica em um componente monolítico. |
| [Guia Shopify para variantes](https://shopify.dev/docs/storefronts/themes/product-merchandising/variants) | Uma variante pode ser acessada por link; a variante selecionada deve refletir mídia, preço e seleção visual. | Avaliar links compartilháveis para tamanho/cor e assegurar que a seleção mostrada corresponda à variante que será adicionada ao carrinho. |
| [Medusa Next.js Starter — página de produto](https://github.com/medusajs/nextjs-starter-medusa/blob/9818886f06e493cb2249733d114d339aa216ef00/src/app/%5BcountryCode%5D/%28main%29/products/%5Bhandle%5D/page.tsx) | A rota busca o produto e região no servidor, gera metadados e usa o identificador da variante na URL para selecionar imagens específicas quando disponíveis. | Referência aberta de uma implementação Next.js: obter dados no servidor, compor o produto com um contrato tipado e tratar a variante selecionada como estado que pode ser compartilhado. |
| [Saleor Storefront — guia de arquitetura da página de produto](https://github.com/saleor/storefront/blob/61673d282c988ac92ec9a3a2bb55b9588017e41d/skills/saleor-paper-storefront/rules/product-pdp.md) | Um exemplo de projeto separa estrutura da página, galeria, seleção/preço e ação de compra; usa limites de carregamento/erro para que uma área dinâmica não bloqueie o conteúdo principal. É um guia específico desse repositório, não uma regra oficial do Saleor. | Boa referência para avaliar componentes isolados e falhas localizadas. Adotar só quando os ganhos justificarem a complexidade no nosso motor. |
| [Next.js: componentes de servidor e cliente](https://nextjs.org/docs/app/getting-started/server-and-client-components) | Componentes de servidor são adequados para dados, segredos e HTML inicial; componentes de cliente são necessários para estado, eventos e APIs do navegador. | Deixar catálogo, página e conteúdo no servidor; manter ilhas de cliente pequenas para galeria, variantes e carrinho. Conferir sempre a documentação da versão instalada antes de mudar APIs ou cache. |
| [Next.js Image](https://nextjs.org/docs/app/api-reference/components/image) e [imagens responsivas — MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images) | Reservar proporção reduz deslocamento de layout; versões e tamanhos responsivos evitam baixar uma imagem maior do que o dispositivo precisa. | Tratar as imagens como parte do contrato de produto: proporção previsível, texto alternativo, tamanho adequado, primeiro elemento prioritário e demais imagens carregadas com cuidado. |
| [Boas práticas de desempenho para temas Shopify](https://shopify.dev/docs/storefronts/themes/best-practices/performance) | Recomendações cobrem carregamento do conteúdo principal, imagens, fontes, JavaScript e medição de Core Web Vitals. | Medir a página completa no celular; não julgar desempenho por um print nem adicionar animações, carrosséis ou fontes remotas sem benefício comprovado. |
| [Core Web Vitals — web.dev](https://web.dev/articles/vitals) | Os limites recomendados para experiência boa no percentil 75 são LCP até 2,5 s, INP até 200 ms e CLS até 0,1. | Usar como referências de campo. Metas locais mais rígidas podem ser adotadas para um protótipo, mas precisam ser medidas e identificadas como meta, não como resultado. |
| [WCAG 2.2: contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) | Texto comum requer contraste mínimo 4,5:1; texto grande, 3:1. Cor não deve ser o único meio de comunicar estado. | Validar cada combinação de texto, superfície, botão e estado; não presumir que verde elétrico, cinza ou texto fino passam por contraste. |
| [MDN: `prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) | A preferência do sistema deve reduzir ou remover movimentos não essenciais, que podem causar desconforto. | Todo ticker, revelação ao rolar, zoom, brilho e transição precisa funcionar sem movimento; movimento não pode esconder informação. |
| [Google: dados estruturados de produto](https://developers.google.com/search/docs/appearance/structured-data/product-snippet) | `Product`, `Offer` e avaliações podem enriquecer resultados, mas os campos devem refletir conteúdo real e ser validados. | Reaproveitar os dados verdadeiros da loja; não gerar nota, quantidade de avaliações, preço promocional ou disponibilidade fictícios no tema nem no JSON-LD. |

Os links de código aberto apontam para arquivos de referência e, quando possível, para commits fixos. A branch `main` do Dawn é mutável; revisitar o código antes de tomar decisões de implementação.

## 4. Base que já existe neste projeto

| Camada | Implementação existente | Implicação |
|---|---|---|
| Catálogo e liberação | `src/lib/themes/catalog.ts` | O catálogo tem família, nível, preço, estado de liberação e recursos; tema em rascunho não deve ser vendido. |
| Modelo de página | `src/lib/themes/types.ts`, `src/lib/themes/template.ts` | `Template` mantém seções ordenadas; `normalizeTemplate` valida região, página, IDs, limites, blocos e configurações antes de persistir. |
| Esquema/editor | `src/lib/themes/sections.ts`, `src/components/theme-editor/` | As configurações declaradas alimentam o editor e a validação. Nova capacidade visual deve ter esquema, limites e comportamento de fallback. |
| Composição por tema | `src/lib/themes/presets.ts`, `src/lib/themes/presets-familia.ts` | Presets montam as páginas e reusam seções. A arquitetura permite identidade visual sem duplicar o núcleo de comércio. |
| Capacidades e acesso | `src/lib/themes/policy.ts`, `src/lib/themes/levels.ts` | Seções podem depender de família, nível ou módulo; editor e servidor compartilham regras de permissão. |
| Renderização | `src/components/storefront/sections/index.tsx` e `sections/` | Um registro mapeia tipos de seção a componentes; a lista renderiza o modelo validado. |
| Instalação e histórico | `src/lib/themes/install.ts`, `src/lib/themes/store.ts` | A instalação registra versões anteriores e troca os modelos/estilo em transação; catálogo, pedidos e estoque permanecem separados do tema. |
| Prévia por lojista | `src/lib/themes/try.ts` | O tema de teste só é renderizado para o dono da própria loja; a prévia não equivale a instalação. |
| Dados do produto | `src/lib/queries/storefront.ts` (`PublicProduct`) | Há nome, descrição, imagens, preço, categoria, disponibilidade, tamanhos, cores e pacotes. A interface pública não inclui, por si só, temporada, autenticidade, tecnologia do tecido, personalização ou resumo de avaliações. |
| Compra | `src/components/storefront/buy-box.tsx` e `cart-context.tsx` | Já existem preço por escolha, grade, disponibilidade, quantidade, carrinho e compra direta. A apresentação deve envolver esse fluxo, não criar outro. |
| Frete e indisponibilidade | `calcular-frete.tsx`, `stock-alert-form.tsx` | O cálculo usa uma ação do servidor; o aviso de reposição tem fluxo próprio. O tema não deve substituir o resultado por prazo ou estoque estimado. |
| Estilo aplicado | `src/app/store/[slug]/layout.tsx`, `src/lib/ds/fonts.ts` | Hoje o layout injeta cores primária/acento, contraste derivado, raio e fontes. O fundo global é claro; “condensada” é uma pilha de sistema, não a Barlow Condensed do HTML. |
| Testes | `tests/theme-engine.test.ts`, `theme-install.test.ts`, `theme-store.test.ts` | Já há testes de esquema, normalização, composição, compra/instalação, acesso e preservação do núcleo de comércio. Novas capacidades devem estender essa cobertura. |

O protótipo **Arquibancada** continua em estado `draft` e com preço pendente. Este documento não muda esse estado nem escolhe cores definitivas.

## 5. Princípio de arquitetura

O tema deve poder mudar **a apresentação**, não a verdade comercial nem a segurança. A unidade de extensão é a seção configurável apoiada por um contrato de dados; quando houver interação, ela chama o componente ou a ação já existente.

```mermaid
flowchart LR
  A["Loja e catálogo<br/>dados com tenant"] --> B["Contrato público<br/>produto, variante, preço e disponibilidade"]
  B --> C["Modelo de página<br/>seções + blocos + ordem"]
  C --> D["Registro de seções<br/>componentes reutilizáveis"]
  D --> E["Sistema visual<br/>tokens e variantes"]
  D --> F["Ilhas interativas<br/>galeria, variante, carrinho"]
  F --> G["Ações existentes<br/>pedido, estoque e frete"]
  H["Esquemas + política"] --> C
  H --> D
  I["Editor e prévia"] --> C
```

Uma aparência nova deve preferir **variantes declaradas** de componentes existentes. Uma seção completamente nova só se justifica quando há uma composição ou conteúdo que não cabe numa variante simples. Regras de negócio, estado de compra e consulta de dados permanecem fora de presets e estilos.

## 6. Evolução recomendada do sistema visual

O motor atual trata primária e acento como as principais cores globais. Isso é suficiente para muitos temas, mas fica frágil quando uma página escura precisa de texto, borda, superfície, estado de foco e estado de erro consistentes. A evolução técnica recomendada é um conjunto de **tokens semânticos**, com valores derivados e contraste verificável:

- **Superfícies:** página, cartão, superfície elevada e superfície inversa.
- **Texto:** principal, secundário, discreto e texto sobre cor.
- **Bordas e foco:** borda padrão, borda forte e indicador de foco.
- **Estados:** sucesso, aviso, erro e informação.
- **Marca:** primária, acento e respectivos textos legíveis.
- **Tipografia:** corpo, título e escala/tamanhos; fontes permitidas com estratégia de carregamento local.
- **Forma e ritmo:** raio, espaçamento, largura de conteúdo, sombra e densidade.
- **Movimento:** desligado, reduzido ou discreto, respeitando a preferência do dispositivo.

Os nomes dos tokens descrevem a função, não uma cor fixa. Um tema pode ser claro, escuro, colorido ou neutro, e o editor pode oferecer uma paleta sem obrigar cada seção a carregar valores arbitrários. A alteração precisa manter fallback compatível para temas e estilos já salvos.

### Fontes

A referência combina Barlow Condensed e Inter, carregadas do Google Fonts. No projeto, a opção “Condensada” atualmente usa uma pilha de fontes do sistema. Antes de escolher uma fonte de marca:

1. verificar licença, cobertura de caracteres e peso real do arquivo;
2. preferir servir arquivos controlados pelo projeto quando houver benefício visual claro;
3. evitar várias famílias/pesos e conexões externas que atrasem o conteúdo principal;
4. manter fallback e dimensões que reduzam troca visual;
5. medir o efeito na página, especialmente no título e na imagem principal.

## 7. Contrato da página de produto esportivo

| Área | Fonte de verdade | Comportamento esperado | Limite atual a considerar |
|---|---|---|---|
| Galeria | `product.images` e, futuramente, mídia ligada à variante | Miniaturas acessíveis; primeira imagem prioritária; mudança de variante pode atualizar a galeria se houver associação real. | O contrato atual expõe imagens do produto, não uma associação variante-imagem. |
| Identificação | Nome, categoria e descrição do produto | Título sem texto inventado; hierarquia forte e legível. | Não inferir clube, temporada ou fabricante a partir de nomes incompletos. |
| Preço | Preço calculado e regras do carrinho | Atualizar de acordo com peça, pacote, quantidade e regra aplicada; valores em centavos no motor. | Não criar “de/por” sem preço anterior real e elegível. |
| Tamanho/cor | `variants` e disponibilidade | Seleção por controle acessível; indisponíveis desativados; variante escolhida deve corresponder ao item no carrinho. | O contrato já oferece tamanho, cor e quantidade disponível; não deve mostrar opções hard-coded. |
| Quantidade e compra | `BuyBox`, contexto de carrinho e ações atuais | Adicionar ou comprar agora usando o mesmo modelo de linha e os mesmos limites de estoque. | Não criar um segundo fluxo em JavaScript ou em cada tema. |
| Frete | Cotação do servidor e configurações reais da loja | Mostrar resultado associado ao CEP e aos itens selecionados. | Prazo, frete grátis e cobertura não podem ser escritos como garantias genéricas. |
| Reposição | Ação de aviso existente | Oferecer aviso apenas quando houver variantes esgotadas e explicar o uso do contato. | Não converter “poucas unidades” em urgência sem fonte e política adequadas. |
| Detalhes | Descrição do produto e conteúdo editorial da loja | Abas/accordions para descrição, medidas, envio e trocas somente quando o texto for confiável. | O produto atual não fornece automaticamente composição, autenticidade, tecnologia ou medidas. |
| Avaliações | Fonte de avaliações aprovadas e verificadas | Nota e comentários somente quando agregados de registros reais, com quantidade e regra de moderação. | Não usar conteúdo do HTML como depoimento. |
| Relacionados | Seleção real de produtos da mesma loja | Completar a navegação sem cruzar tenants; manter os mesmos estados de preço e estoque. | Reutilizar consulta e cartão do catálogo. |
| Barra fixa móvel | Estado de compra atual | Exibir resumo e ação após o formulário principal sair da tela; respeitar espaço seguro e foco. | A barra não pode ocultar controles nem permitir compra sem variante obrigatória. |

### Variante compartilhável por URL

Shopify descreve variantes acessíveis por link; o starter da Medusa seleciona uma variante via parâmetro e pode priorizar as imagens correspondentes; a documentação de arquitetura do Saleor consultada usa a URL como fonte de verdade para seleção. Isso sugere uma possível evolução: uma URL compartilhável pode abrir o produto já no tamanho/cor escolhido, mantendo galeria e preço coerentes.

É uma **proposta para avaliar**, não uma mudança automática. O motor atual mantém parte da seleção no estado local do `BuyBox`. Antes de adotar URL como fonte de verdade, é preciso definir formato, validação de IDs, comportamento para variante removida/esgotada, navegação Voltar/Avançar, integração com o carrinho e se parâmetros indexáveis devem ser canonicalizados.

## 8. Interações e conteúdo: fronteiras seguras

- **Personalização de camisa:** exige campo de configuração permitido, validação, preço adicional se houver, armazenamento na linha do carrinho e apresentação no pedido. O preview gráfico é uma melhoria visual, não substitui esses dados.
- **Seleção de time/modelo:** deve vir de produtos, variantes ou coleção real. Não é uma configuração local que altera apenas a foto.
- **Preço promocional:** deve ser resultado de regra de preço ou campanha ativa, nunca texto decorativo.
- **Estoque:** disponibilidade pode orientar o botão e desabilitar variantes. Escassez ou contagem regressiva exige uma fonte persistida e uma regra comercial legítima.
- **Avaliação:** deve vir de registros aprovados. Nota, total, autor, data e marca de compra verificada precisam ter a mesma semântica na interface e nos dados estruturados.
- **Garantias e políticas:** usar conteúdo da loja e de módulos existentes. Sem política publicada, mostrar uma orientação neutra para consultar a loja, não criar prazo ou benefício.
- **Links e mídia:** passar pela validação que já existe; não permitir JavaScript, scripts livres ou HTML arbitrário no editor.

## 9. Desempenho, acessibilidade e SEO

### Desempenho

- Medir a página do produto no celular; a imagem principal costuma ser candidata ao LCP. Não aplicar lazy-load à imagem que deve formar o LCP.
- Reservar proporção/área de mídia antes do carregamento e servir tamanhos adequados a celular e computador.
- Carregar a primeira imagem com prioridade e as demais conforme necessidade; evitar baixar galerias completas fora da tela sem motivo.
- Manter renderização de página e leitura de dados no servidor; limitar componentes de cliente ao comportamento que precisa de estado ou eventos.
- Evitar que uma fonte remota, uma tela de carregamento, um ticker ou uma animação atrase o conteúdo principal.
- Separar a medição do laboratório (capturas e Lighthouse) da experiência real de campo (Core Web Vitals no percentil 75).
- Para este projeto, usar como referência técnica os limites recomendados de LCP ≤ 2,5 s, INP ≤ 200 ms e CLS ≤ 0,1. Se o aceite exigir metas mais apertadas, medir e registrar como meta específica, sem afirmar que foi alcançada antes de verificar.

### Acessibilidade

- Contraste mínimo WCAG AA: 4,5:1 para texto comum e 3:1 para texto grande.
- Seletor de tamanho, miniaturas, quantidade, accordion e CTA devem ser controles semânticos operáveis por teclado, com foco visível, nome acessível e estado anunciado.
- Esgotado, selecionado, erro e sucesso precisam de texto/estado além de cor.
- Respeitar `prefers-reduced-motion`; oferecer conteúdo e compra completos sem animação.
- Em 360 px, não pode haver rolagem horizontal causada pelo tema, barra fixa, galeria ou botão.
- Usar texto alternativo para imagens que carregam informação; usar `alt=""` para arte decorativa.

### SEO e dados estruturados

Metadados e dados estruturados devem ser derivados do produto e da loja, não de valores do tema. Preço, disponibilidade, SKU, imagens e avaliação só entram quando a fonte possui o dado correto. Validar o JSON-LD com ferramentas do Google; não produzir `Review` ou `AggregateRating` com números demonstrativos.

## 10. Plano de evolução por etapas

### Etapa A — Contratos e mapa de capacidades

Registrar o que cada seção consome, se pode ser renderizada no servidor, quais módulos exige, quais campos são opcionais e qual é o fallback sem dados. Confirmar quais partes do produto esportivo já estão cobertas por `PublicProduct` e `BuyBox`.

**Saída:** mapa de dados e interação da página de produto; sem mudar o fluxo comercial.

### Etapa B — Sistema visual semântico

Propor tokens para superfície, texto, borda, foco e estados; documentar compatibilidade com temas salvos e caminhos de fallback. Definir como o editor mostra tokens e valida contraste.

**Saída:** proposta de esquema e migração compatível, se necessária; aprovação antes de alterar dados persistidos.

### Etapa C — Composição de produto reutilizável

Aprimorar o `product-main` existente com variantes de apresentação (por exemplo, galeria/colunas, superfície e barra móvel) e reutilizar `ThumbsGallery`, `BuyBox`, cálculo de frete, alerta de estoque e cartões existentes. Adicionar seções próprias somente quando forem realmente reutilizáveis.

**Saída:** página de demonstração com dados de produto do catálogo e sem conteúdo fictício.

### Etapa D — Dados opcionais esportivos

Se a operação pedir personalização, material, medidas ou associação de imagem com variante, definir primeiro o contrato persistido e o comportamento no carrinho/pedido. Não adicionar campos só para preencher um mock.

**Saída:** capacidades separadas, com teste de domínio e validação de acesso, antes da interface.

### Etapa E — Validar a base do motor

Verificar editor, prévia do próprio lojista, comportamento ao trocar de tema e ausência de vazamento de dados entre lojas. Executar testes de fluxo de compra e capturas reais em 360, 768 e 1440 px; medir desempenho e acessibilidade; conferir o perfil do iPhone 18 Pro Max sem deixar de cobrir tamanhos menores.

**Saída:** base técnica validada, relatório medido e demonstração sem dados fictícios. Esta aprovação não libera automaticamente um tema para venda.

### Etapa F — Criar os três templates de segmento

Com a base aprovada, construir um tema por segmento, reaproveitando o motor e adaptando hierarquia, conteúdo e recursos ao trabalho real da loja:

- **Camisas de futebol:** destaque à imagem e à escolha de tamanho/cor; clube, temporada, versão, autenticidade e personalização só aparecem se forem dados/opções reais e chegarem corretamente ao carrinho e ao pedido.
- **Semijoias:** fotografia de detalhe, escala e medidas, material, cuidados, composição de kits e apresentação para presente podem orientar a experiência; certificação, composição e garantias só com informação comprovada.
- **Eletrônicos no atacado do Brás:** catálogo denso e comparável, disponibilidade, quantidade, condições de atacado, pedido mínimo, garantia e entrega podem ser centrais; faixas de preço, mínimo e políticas só se a plataforma e a loja fornecerem esses dados reais.

As características acima são hipóteses de conteúdo e hierarquia para validar com a operação de cada segmento, não autorização para criar campos, regras de preço ou promessas. Identidades visuais podem divergir entre os três temas; não há paleta prescrita por este documento.

**Saída:** três composições distintas, cada qual conectada aos contratos e capacidades existentes, sem duplicar o núcleo de comércio.

### Etapa G — QA e aprovação individual

Para cada tema, validar editor e prévia, páginas relevantes, compra, acessibilidade, desempenho, troca de tema sem perda de dados e visual em desktop/mobile — incluindo o perfil conferido do iPhone 18 Pro Max. Manter cada tema em `draft`/`review` até aprovação explícita de sua identidade, experiência e condição comercial.

**Saída:** capturas e resultados medidos por tema; preço e liberação comercial continuam decisões do dono.

## 11. Critérios de aceite sugeridos

1. Alterar aparência não altera preço, disponibilidade, cálculo do carrinho, frete ou pedido.
2. A variante selecionada é a mesma apresentada na interface, enviada ao carrinho e conferida no pedido.
3. Estados sem imagem, sem categoria, sem avaliações e sem política continuam completos e não exibem dados de exemplo como verdade.
4. A página não cruza dados entre lojas; prévia com produtos reais permanece restrita ao dono da própria loja.
5. O editor só permite configurações declaradas; entradas desconhecidas são rejeitadas/normalizadas pelos mecanismos existentes.
6. Não há rolagem horizontal a 360 px, falhas de imagem, erros de console ou controles sem teclado/foco.
7. Preferência de movimento reduzido funciona e combinações de tokens passam por verificação de contraste.
8. A imagem principal não provoca salto de layout; desempenho é medido e o resultado é reportado com método e limitações.
9. Instalar ou trocar tema preserva produtos, variantes, estoque, clientes e pedidos; o histórico permite retorno.
10. O QA inclui o perfil verificado do iPhone 18 Pro Max, sem substituir testes em telas menores e breakpoints previstos.
11. Os três templates atendem necessidades diferentes de camisas de futebol, semijoias e eletrônicos no atacado; dados e políticas exibidos são confirmados pela loja.
12. O catálogo mantém cada tema novo como rascunho até revisão visual, técnica e comercial.

## 12. Decisões que este documento não toma

- Paleta final, fontes, nome ou identidade do próximo tema.
- Se haverá tema esportivo novo além de Lance, Torcida, Arena, Pódio e do protótipo Arquibancada.
- Preço, licenciamento, publicação ou disponibilidade comercial de Arquibancada.
- Personalização de nome/número, temporada, tecnologia de tecido, autenticidade ou avaliações no contrato de produto.
- Migração de dados, novo módulo, mudança do fluxo de compra ou publicação.

Este arquivo serve de base para discutir e planejar essas decisões; não substitui as decisões registradas pelo dono nem o prompt de temas pagos.

## 13. Fontes consultadas

- Shopify, [Theme architecture](https://shopify.dev/docs/storefronts/themes/architecture), [Sections](https://shopify.dev/docs/storefronts/themes/architecture/sections), [Blocks](https://shopify.dev/docs/storefronts/themes/architecture/blocks), [Support product variants](https://shopify.dev/docs/storefronts/themes/product-merchandising/variants), [Performance best practices](https://shopify.dev/docs/storefronts/themes/best-practices/performance).
- Shopify Dawn, [main-product.liquid](https://github.com/Shopify/dawn/blob/main/sections/main-product.liquid), [product-media-gallery.liquid](https://github.com/Shopify/dawn/blob/main/snippets/product-media-gallery.liquid), [product-variant-picker.liquid](https://github.com/Shopify/dawn/blob/main/snippets/product-variant-picker.liquid). Código público de referência; a branch `main` pode mudar.
- Medusa, [Next.js Starter: rota de produto](https://github.com/medusajs/nextjs-starter-medusa/blob/9818886f06e493cb2249733d114d339aa216ef00/src/app/%5BcountryCode%5D/%28main%29/products/%5Bhandle%5D/page.tsx).
- Saleor Storefront, [guia de arquitetura PDP do repositório](https://github.com/saleor/storefront/blob/61673d282c988ac92ec9a3a2bb55b9588017e41d/skills/saleor-paper-storefront/rules/product-pdp.md). Referência específica do projeto, não documentação normativa do fornecedor.
- Next.js, [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components), [Image Component](https://nextjs.org/docs/app/api-reference/components/image) e documentação instalada em `node_modules/next/dist/docs/`.
- Web.dev, [Web Vitals](https://web.dev/articles/vitals).
- W3C, [WCAG 2.2 — Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
- MDN, [Responsive images](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images) e [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion).
- Google Search Central, [Product snippet structured data](https://developers.google.com/search/docs/appearance/structured-data/product-snippet).
