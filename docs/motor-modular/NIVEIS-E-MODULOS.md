# Níveis, módulos e o que é grátis — racional comercial

**Decisão de produto (22/11/2026).** Existe um tema gratuito e ele precisa ser **bom de verdade**. O que se cobra não é usabilidade básica: é **operação, escala e automação** — coisas que custam servidor, integração, suporte e risco.

---

## 1. A tese

> **Grátis vende. Pago opera.**

- **Grátis (N1)** entrega a loja que **funciona e vende**: vitrine, produto, carrinho, checkout, celular, acessibilidade, velocidade e um editor simples.
- **Pago (N2–N4)** entrega o que **custa dinheiro recorrente** ou **exige processo**: campanha agendada, avaliação verificada, frete com regra, personalização em produção, atacado, multi-loja, integrações.

Se o grátis for ruim, o lojista não vende, não cresce e **não compra o upgrade**. Um grátis capenga é o pior funil possível.

### Dois testes para decidir se algo é grátis ou pago

| Teste | Pergunta | Se sim |
|---|---|---|
| **Dignidade** | Sem esse recurso, a loja ainda consegue vender? | Pode ser **pago** |
| **Mesquinhez** | O recurso é só interface, custo marginal zero, e o mercado espera no básico? | **Tem que ser grátis** |

Exemplo: **ordenação de catálogo** falha no teste da mesquinhez (é `select` + `sort`, custo zero) e falha no teste da dignidade (sem ela ainda vende, mas parece loja quebrada). Conclusão: **vai para o grátis**.

---

## 2. O que o tema gratuito leva (e por que não custa caro)

Tudo abaixo é **interface e padrão**, sem operação por trás. Barato de construir, caro de copiar bem — é aí que a percepção de qualidade nasce.

| Item do grátis | Custo real | Por que é grátis |
|---|---|---|
| Vitrine com **busca, categoria, ordenação, abas e favoritos** | baixo (UI) | Nenhum lojista aceita loja sem isso; cobrar parece mesquinhez |
| **Produto completo**: versões (torcedor/jogador), tamanho com esgotado visível, parcelamento | baixo | É a página que fecha a venda |
| **Personalização com prévia** (nome/número sobre a foto) | baixo (client) | Diferencial visual enorme; a **produção** é que é paga |
| **Sacola lateral** com quantidade e subtotal | baixo | Carrinho escondido derruba conversão |
| **Mobile-first** (alvos ≥44 px, barra fixa respeitando a área segura do iPhone) | baixo | 70% do tráfego; não é luxo, é requisito |
| **Editor de tokens**: cor, cantos, densidade, 3 pares de fonte, liga/desliga movimento | baixo | Personalização de aparência não deve ser refém de plano |
| **Estados vazios, esqueletos, AA, SEO, velocidade** | baixo/médio | Qualidade de execução não se vende em separado |
| Banners em várias frentes, mosaico, cartões de navegação, FAQ, cupom de boas-vindas | baixo (já existe, D237) | Já é padrão do grátis hoje |

**Como diferenciar o grátis sem gastar:** tipografia real (não fonte de sistema), grade editorial, microtipografia em mono, imagem com proporção e foco, movimento discreto, microcopy honesta, e **zero botão morto**. Isso é execução — e é exatamente onde os temas ruins falham.

---

## 3. O que fica pago (e a justificativa econômica)

| Nível | Preço | Módulos | Por que cobrar |
|---|---|---|---|
| **N2 · Profissional** | R$ 149 | quick view, abas de produto, depoimentos, lookbook, vídeo no destaque, carrossel de 6 slides, espaços extras aprovados, variantes de layout | São **extras de apresentação** que exigem mais manutenção de tema e curadoria; não bloqueiam a venda básica |
| **N3 · Avançado** | R$ 299 | agendamento de banner, conjuntos de campanha, reordenar/duplicar seções, modelos de seção, **personalização em produção** (fila, prazo, conferência), **avaliações verificadas**, **frete por CEP com regras**, **cupom de desconto real** | Aqui começa **operação**: alguém precisa produzir, conferir, calcular e responder |
| **N4 · Exclusivo** | R$ 999 | modelos de página por categoria, banners por contexto, mega menu + busca com sugestões, tokens completos + movimento, **multi-loja/rede**, **atacado em caixa fechada**, **API e integrações** | É **escala e risco**: mais dados, mais gente, mais superfície de erro e suporte |

Regra de ouro: **nenhum nível bloqueia** publicar a loja, receber pedido, fazer checkout, acessar no celular ou ter acessibilidade. Isso está na Constituição e continua valendo.

---

## 4. Três mudanças propostas na matriz atual (`CAPABILITY_LEVEL`)

| Capacidade | Hoje | Proposta | Motivo |
|---|---|---|---|
| `navigation.sort` (ordenação de catálogo) | N3 | **N1** | Falha nos dois testes: é UI barata e a ausência parece defeito |
| `product.wishlist` (favoritos) — **nova** | — | **N1** | Custo zero e aumenta retorno; hoje nem existe na matriz |
| `product.personalize` (prévia no produto) — **nova** | — | **N1** (prévia) / **N3** (produção) | Separa o que é interface do que é processo: prévia é grátis, fila e conferência são pagas |

---

## 5. Guardrails (para não voltar atrás)

1. **Teste de dignidade/mesquinhez** em toda capacidade nova: a decisão fica registrada no código, junto da capability.
2. **Teste automatizado de não-degradação**: se uma capacidade N1 virar N2+ sem decisão registrada, o build falha.
3. **Teste de botão morto**: nenhuma página publicada pode ter ação sem efeito (foi o que nos queimou antes).
4. **Tema grátis tem que passar o mesmo aceite visual** do pago (capturas 430/768/1440 + AA + LCP).
5. **Preço por nível é única fonte** (`catalog.ts`); nada de preço em texto de marketing.

---

## 6. O que dá para fazer **agora**, barato, para o grátis parecer caro

Cinco itens de interface, sem operação por trás, que aumentam a percepção de qualidade e reduzem atrito:

| Ganho | Esforço | Por que vale |
|---|---|---|
| **Guia de medidas em modal** (na PDP) | baixo | Diminui troca por tamanho — a maior causa de devolução em camisa |
| **Compartilhar produto** (Web Share API + copiar link) | baixo | Sensação de app nativo no iPhone |
| **Vistos recentemente** (localStorage) | baixo | Retorno à loja sem custo de backend |
| **Filtro por tamanho disponível** na vitrine | baixo | Evita frustração de abrir produto esgotado |
| **JSON-LD de produto** (preço, disponibilidade, avaliação) | baixo | Aparece melhor no Google; já temos a base de SEO |

E três que **parecem** interface mas são operação — portanto pagas:

- **frete por CEP com regras** (precisa de tabela/transportadora);
- **avaliação verificada** (precisa de pedido + moderação);
- **personalização em produção** (fila, prazo, conferência), separada da prévia gratuita.

---

## 7. Resumo em uma linha por nível

- **N1 grátis** — “minha loja vende bem no celular e eu consigo editar a aparência”.
- **N2 R$ 149** — “minha loja parece maior e mais rica em conteúdo”.
- **N3 R$ 299** — “minha operação roda: campanha, cupom, frete, personalização, avaliação”.
- **N4 R$ 999** — “minha operação escala: várias lojas, atacado, integrações, página por categoria”.

