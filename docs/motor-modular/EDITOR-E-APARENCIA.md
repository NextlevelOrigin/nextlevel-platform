# Editor de aparência — racional, regras e tamanhos de imagem

> Documento de produto + especificação técnica do editor do motor modular.
> Escopo: tudo que o lojista troca sem programar (marca, banners, textos, ordem de seções)
> e o que o sistema valida sozinho para o layout não quebrar.
> Status: **especificado**; implementação atual = editor de tokens (`/lab/editor`) + banners por seção no tema Nextlevel.

## 1. Princípio central

O editor existe para uma pessoa só: **o lojista que não sabe o que é proporção, pixel ou WebP.**
Toda decisão de design fica no tema; o lojista só decide *conteúdo* (imagem, texto, link, ordem).

Três regras que valem para qualquer tela do editor:

1. **Nada de campo vazio quebrando layout.** Todo slot de imagem tem imagem de exemplo do tema,
   e todo texto tem fallback escrito no código do tema.
2. **O sistema impede o erro antes de acontecer.** Se a imagem é pequena, torta ou pesada,
   o editor avisa antes de salvar — não depois que o site está no ar.
3. **O que o lojista vê é o que ele publica.** Prévia em 430 px (celular) e 1440 px (desktop),
   com o mesmo CSS do site publicado — sem "prévia bonita, site diferente".

## 2. Modelo de dados (o que é editável)

```ts
// Aparência = tokens (marca) + conteúdo (seções) + mídia (slots)
type Aparencia = {
  marca: { nome: string; logo: Midia | null; favicon: Midia | null; whatsapp?: string };
  tokens: Record<string, string>;        // cores, fontes, raio, sombra — já implementado
  secoes: SecaoInstancia[];              // ordem + visibilidade + conteúdo
};

type SecaoInstancia = {
  id: string;            // "hero", "faixa-frete", "categorias", "vitrine", "promo-triplo"...
  visivel: boolean;
  conteudo: Record<string, string>;      // textos, labels, links
  midias: Record<string, Midia | null>;  // chave = nome do slot dentro da seção
};

type Midia = {
  url: string; largura: number; altura: number; bytes: number; formato: "webp" | "jpg" | "png" | "svg";
  alt: string;                           // obrigatório quando a imagem tem informação
  foco: { x: number; y: number };        // 0–100, usado no recorte do celular
  versoes?: { w: number; url: string }[];// 400/800/1080 geradas na publicação
};
```

**Por que `foco`:** o mesmo banner aparece em 1696×930 no desktop e 4:5 no celular.
Sem ponto focal, o celular corta o rosto do modelo. Com `foco`, o recorte é previsível.

**Por que `versoes`:** o `srcSet` do site só anuncia larguras que existem de verdade
(regra herdada do manifesto `src/lib/demos/joias.json`) — nada de `srcSet` mentiroso.

## 3. Tamanhos recomendados por slot (a tabela que vai na tela do cliente)

Regra de ouro mostrada no editor: **“envie a imagem no dobro do tamanho em que ela aparece”**.

| Slot | Onde aparece | Desktop | Celular | Proporção | Peso máx. |
|---|---|---|---|---|---|
| **Abertura (hero)** | topo da home, texto sobre a foto | 1920×1050 (mín. 1200×656) | 1080×1350 (mín. 800×1000) | 1.83:1 / 4:5 | 300 KB |
| **Faixa fina** | barra de aviso abaixo do menu | 1800×360 | 1080×300 | 5:1 | 120 KB |
| **Banner duplo** | 2 imagens lado a lado | 1200×600 cada | 800×600 cada | 2:1 | 180 KB |
| **Trio de banners** | 3 imagens lado a lado | 800×400 cada | 600×400 cada | 2:1 | 120 KB |
| **Coleção em destaque** | blocos “Sophie / Squama / London” | 800×800 | 800×600 | 1:1 / 4:3 | 180 KB |
| **Círculo de categoria** | carrossel de categorias | 600×600 | 400×400 | 1:1 (centro seguro) | 80 KB |
| **Foto de produto** | cartão, vitrine e página do produto | 1000×1000 (mín. 800×800) | mesma | 1:1 | 150 KB |
| **Instagram** | faixa “Siga-nos” | 1080×1080 | 1080×1080 | 1:1 | 200 KB |
| **Logo do cabeçalho** | topo de todas as páginas | SVG ou PNG 600×200 | 480×160 | 3:1, fundo transparente | 40 KB |
| **Ícone / favicon** | aba do navegador, atalho | 512×512 | 512×512 | 1:1 | 30 KB |

Notas que aparecem como dica curta no editor:

- **Formato:** WebP (o editor converte JPEG/PNG automaticamente). SVG só para logo.
- **Cor:** sRGB. Foto em CMYK (vinda de gráfica) sai com cor errada.
- **Margem de segurança:** 10% de respiro em cada borda — corte de celular e zoom do navegador comem as pontas.
- **Texto:** escreva o texto **no campo de texto**, não queimado na imagem. Texto na imagem
  não é traduzível, não é acessível e não acompanha a fonte do tema.
- **Hero:** o texto fica na metade de baixo → mantenha o assunto (rosto/produto) na metade de cima.

## 4. Validação automática (o que o sistema barra ou avisa)

| Checagem | Bloqueia? | Mensagem ao lojista |
|---|---|---|
| Resolução menor que o mínimo do slot | **Sim** | “Essa imagem tem 600×315. Para a abertura, envie pelo menos 1200×656.” |
| Proporção fora do slot em mais de 4% | Não (avisa) | “A proporção é 1.5:1; o ideal é 1.83:1. Vamos recortar — confira a prévia.” |
| Peso acima do limite do slot | Não | “3.1 MB. Vamos otimizar para WebP (~180 KB) na publicação.” |
| Arquivo não-imagem / corrompido | **Sim** | “Não conseguimos ler esse arquivo. Use JPG, PNG ou WebP.” |
| `alt` vazio em imagem informativa | Não (avisa) | “Descreva a imagem em uma frase — isso ajuda no Google e em leitores de tela.” |
| SVG com script embutido | **Sim** | “SVG não pode conter script. Exporte o logo como SVG limpo ou PNG.” |
| Contraste texto/fundo abaixo de 4.5:1 nos tokens | Não (avisa) | “Esse par de cores fica difícil de ler. Sugestão: escurecer o texto.” |
| Seção com link quebrado (`#` ou vazio) | Não | “Botão sem destino — escolha uma página ou coleção.” |

O recorte é **guiado**: o editor mostra a máscara no formato do slot e deixa arrastar a imagem
para escolher o que fica visível no celular (grava `foco.x` / `foco.y`).

## 5. Arquitetura da tela

### Desktop (≥ 1024 px) — três colunas
```
┌───────────────┬──────────────────────────────┬──────────────────┐
│ SEÇÕES        │ PRÉVIA (1440/430 alternável) │ PROPRIEDADES     │
│ ▸ Abertura    │  ┌────────────────────────┐  │ Texto do botão   │
│ ▸ Frete       │  │  réplica fiel do site  │  │ Link             │
│ ▸ Categorias  │  │  (iframe mesma CSS)    │  │ Cor do texto     │
│ ▸ Vitrine     │  └────────────────────────┘  │ Imagem + foco    │
│ + Adicionar   │  [DESKTOP] [CELULAR]         │ [Trocar imagem]  │
└───────────────┴──────────────────────────────┴──────────────────┘
```
- Arrastar para reordenar; olho para ocultar seção; clique na prévia destaca a seção na lista.
- Salvar automático como **rascunho**; botão **Publicar** aplica no site em um passo.
- Histórico: últimas 20 versões publicadas com “restaurar”.
- “Desfazer / refazer” (Ctrl+Z / Ctrl+Shift+Z) em todo campo.

### Celular (≤ 480 px) — assistente em 4 passos (é o modo principal do lojista)
```
1 Seção  → lista com miniatura e etiqueta "oculta"
2 Editar → campos grandes (48 px), um por linha, teclado adequado por tipo
3 Prévia → site real em 430 px, com aviso "é assim que o cliente vê"
4 Publicar → resumo do que mudou + botão fixo no rodapé
```
- Upload pela câmera ou galeria; o recorte acontece **antes** do envio (economiza dados).
- Cada imagem mostra “recomendado: 1080×1350 · você enviou 3024×4032 ✓”.
- Nada de menu escondido: as 3 ações (editar, prévia, publicar) ficam sempre visíveis.

### Níveis de complexidade (o lojista só vê o que precisa)
| Nível | O que libera | Para quem |
|---|---|---|
| **Essencial** | logo, cores da marca, banners, textos das seções, faixa de frete | 90% dos lojistas |
| **Intermediário** | ordem/visibilidade das seções, menu, redes sociais, rodapé, textos legais | quem já mexeu em tema |
| **Avançado** | tokens de fonte, raio, sombras, densidade, animações | agência/designer |

O nível fica na conta, não na tela: quem é Essencial nunca vê “token” nem “breakpoint”.

## 6. Efeitos, ícones e movimento (linguagem do tema)

Padrão do tema Nextlevel, aplicado sem exceção para o site não parecer “colagem”:

- **Ícones:** traço 1.4 px, 24×24, mesma família em header, confiança, rodapé e PDP.
- **Transições:** 180 ms para cor/opacidade, 250 ms para sombra, 300 ms para zoom de imagem.
- **Hover:** elevação discreta (sombra do token) + zoom de 5% na foto — nunca deslocar layout.
- **Entrada:** fade + 12 px de subida, uma vez por seção, respeitando `prefers-reduced-motion`.
- **Nada de:** parallax pesado, vídeo automático com som, contador falso, “últimas unidades” inventado.

## 7. Checklist para publicar um tema (gate de lançamento)

1. Réplica aprovada pelo dono nas 3 larguras (430 / 768 / 1440).
2. Todos os slots com imagem de exemplo + tamanho recomendado escrito na tela.
3. Carrinho completo (drawer + página), favoritos e busca funcionando.
4. Editor: salvar rascunho, publicar, desfazer e restaurar testados.
5. `eslint` limpo, `next build` verde, rotas 200, sem `img` sem `alt`.
6. Testes do motor verdes (`npm test`) e documentação atualizada.
7. Loja de temas **fechada** (`TEMPLATES_STORE_OPEN = false`) até aprovação explícita.

## 8. Estado real da documentação (transparência)

| Assunto | Onde está | Situação |
|---|---|---|
| Arquitetura do motor, níveis e módulos | `docs/motor-modular/NIVEIS-E-MODULOS.md` | atualizado (1.1.0) |
| Padrões de tema / catálogo / especificação | `docs/temas-modulares/{AUDITORIA,CATALOGO,ESPECIFICACAO}.md` | atualizado |
| Plano de expansão Shopify OS 2.0 | `docs/temas-modulares/PLANO-EXPANSAO-SHOPIFY-OS2.md` | atualizado |
| Decisão do portfólio V2 | `docs/temas-modulares/PORTFOLIO-V2-DECISAO.md` | atualizado |
| **Editor de aparência e tamanhos de imagem** | **este arquivo** | criado agora |
| **Tema Nextlevel (réplica, mobile, assets)** | `docs/motor-modular/TEMA-NEXTLEVEL.md` | criado agora |
| Liberação 1.0 (passo a passo) | `docs/temas-modulares/RELEASE-1.0.md` | atualizado |

Nada de código “só na cabeça”: cada regra acima tem contrapartida em arquivo do repositório
(`nextlevel.css`, `editor-tema.tsx`, `joias.json`, `portfolio.ts`).

## 9. Próximos passos (ordem de execução)

1. Editor v2: reordenar/ocultar seções + upload com recorte e checagem de tamanho.
2. Página de carrinho completa no padrão Nextlevel.
3. PDP no padrão Nextlevel (duas colunas, título serifado, botão dourado).
4. Slot de banner com `foco` gravado e usado no `object-position`.
5. Liberar loja de temas somente após aprovação do dono.

