# Painel do lojista e painel master — diagnóstico e adequações

> Objetivo: o tema Nextlevel só vale se o lojista conseguir trocar marca, banner e regra **sem suporte**.
> Este documento lista o que já existe, o que falta e a ordem de execução.

## 1. O que já existe (verificado no código)

| Área | Rota | Situação |
|---|---|---|
| Editor de tema (rascunho, publicar, versões) | `/theme-editor` | **Existe** — `saveTemplateDraft`, `publishAllDrafts`, `listVersions`, `restoreVersion` |
| Biblioteca de mídia e upload de imagem | componentes `media-library`, `image-upload`, `label-uploader` | **Existe** — reaproveitar no editor de aparência, não criar outro |
| Loja (catálogo, produto, carrinho, checkout) | `/store/[slug]/{catalog,product,cart,checkout}` | **Existe** |
| Conta do cliente | `/store/[slug]/conta` | **Existe** (login + histórico) |
| Acompanhamento de pedido | `/store/[slug]/acompanhar` | **Existe**: busca por número + e-mail, linha do tempo (`OrderJourney`), itens, avaliação pós-compra e fallback de WhatsApp |
| Pedido avulso por link | `/store/[slug]/order/[id]` e `/pedido/[token]` | **Existe** |
| Painel do lojista | `/merchant/*` | Existe (produtos, pedidos, contatos, equipe, carteiras, etc.) |
| Painel master | `/supplier/*`, `/admin` | Existe (lojas, planos, catálogo de temas) |

Conclusão: **a base está pronta.** O que falta não é "criar painel", é **ligar o painel ao tema**.

## 2. Lacunas do painel do lojista (P0 = trava o lançamento)

| # | Lacuna | Por que trava | Correção |
|---|---|---|---|
| P0-1 | Aparência hoje edita tokens, mas não **marca + banner + regra** num lugar só | O cliente instala e não consegue "deixar com a cara dele" | Aba **Aparência** com: logo, nome, paleta, cores, banner por slot (com tamanho recomendado), frete grátis, parcelas, PIX |
| P0-2 | Nenhum campo de **regras comerciais** alimenta o tema | Faixa de confiança mostra número errado (frete/parcelas/PIX) | Campos em Configurações da loja; tema lê de `store.settings` |
| P0-3 | Menu e rodapé fixos no tema | Cliente não consegue apontar "Trocas" para a própria página | Editor de navegação (nome + link + ordem) |
| P0-4 | Falta atalho "Acompanhar pedido" visível no cabeçalho/rodapé da loja | Cliente não acha a página que já existe | Link fixo em conta + rodapé + e-mail de pedido |
| P0-5 | Upload de banner sem validação de tamanho/peso | Cliente sobe 6000×6000 e derruba a nota do site | Validar no upload e devolver mensagem com o tamanho recomendado |

## 3. Lacunas do painel master

| # | Lacuna | Correção |
|---|---|---|
| M-1 | Catálogo de temas com 30+ itens e licenças por nível | Deixar **só o Nextlevel** visível, gratuito, instalação em 1 clique (flag `TEMPLATES_STORE_OPEN`) |
| M-2 | Sem visão "quem instalou e não configurou" | Lista de lojas com tema + checklist de configuração (logo, banner, frete) e link direto para o editor |
| M-3 | Sem telemetria de tema | Registrar erro de render/upload por loja (sem dado pessoal) |
| M-4 | Auditoria de publicação | Já existe versão; falta mostrar "quem publicou" no histórico do lojista |

## 4. Contrato tema ⇄ painel (o que o tema consome)

```ts
type AparenciaLoja = {
  marca: { nome: string; logo: string | null; favicon: string | null; slogan: string };
  cores: { paleta: string; destaque: string; texto: string };
  regras: { freteGratisCents: number; parcelas: number; pixOffPercent: number };
  banners: Record<"abertura" | "faixa" | "duplo" | "trio" | "colecao" | "categoria",
    { desktop: string; mobile: string; alt: string; focoX: number; focoY: number;
      sobretitulo?: string; titulo?: string; sub?: string; botao?: string; link?: string }>;
  contato: { whatsapp: string; email: string; cidade: string; horario: string; instagram: string };
};
```
Tudo já está modelado em `src/lib/themes/nextlevel.ts` (`Aparencia`, `BANNERS`, `PALETAS`).
O tema consome exatamente esse objeto — trocar de banco para tela não muda o componente.

## 5. Ordem de execução

1. **Aparência v2 no painel** (P0-1..P0-5) usando a biblioteca de mídia que já existe.
2. **Catálogo master**: só Nextlevel, gratuito, 1 clique (M-1) + checklist de configuração (M-2).
3. **Acompanhamento**: link no rodapé/conta e status com rastreio quando houver código.
4. **Telemetria mínima** (M-3) e auditoria de publicação (M-4).

## 6. Critério de "pronto para produção"

- Instalar em loja real e trocar logo, cor, banner e frete **sem tocar em código**.
- Pedido de teste aparece em `/acompanhar` com linha do tempo correta.
- Nenhuma rota da loja com erro 500; `eslint` e `next build` verdes.
- Loja de temas com **um** tema: Nextlevel, grátis.
