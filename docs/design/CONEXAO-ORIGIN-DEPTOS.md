# Conexão — Departamentos ↔ Origin ↔ Calendário Quinzenal

> **Status:** Documento de conexão (Dez/2026)
> **Autoridade:** Subordinado a `00-CONSTITUICAO-ECOMMERCE.md`, D394, D397
> **Escopo:** Liga o Department Registry v1 (onde o Origin joga) ao calendário quinzenal de módulos e ao racional comercial
> **Por que existe:** o dono pediu para não perder decisões nem ideias e caminhar para uniformizar tudo. Este doc é a ponte entre o que o Origin edita (departamentos), quando cada módulo chega (calendário) e como se vende (planos).

---

## 1. A ideia em uma frase

O **Origin** edita **departamentos** (home, catálogo, produto, carrinho, checkout). Cada departamento recebe **blocos**. Cada bloco chega em um **ciclo quinzenal**. Cada ciclo pertence a um **plano** (Essencial/Premium/Ultra/Enterprise). O **racional comercial** vende esse conjunto.

```
Departamento  →  Blocos  →  Ciclo (quizenal)  →  Plano  →  Preço (racional)
```

---

## 2. Departamentos do Origin (Registry v1)

Fonte: `docs/arquitetura-modulos-origin.md` (seção 5).

| Departamento | Obrigatórios | Máx. blocos | Layout | Blocos (exemplos) |
|--------------|--------------|-------------|--------|-------------------|
| **home** | hero | 12 | single-column | hero, banner, vitrine, categoria, depoimento, newsletter |
| **catalogo** | grid, filtro | 8 | sidebar-grid | grid, filtro, ordenacao, banner, vitrine |
| **produto** | galeria, buybox | 10 | gallery-sidebar | galeria, buybox, abas, relacionados, selos |
| **carrinho** | resumo, frete, cupom | 6 | form-summary | resumo, frete, cupom, upsell, garantias |
| **checkout** | pagamento, endereco, resumo | 5 | stepper | pagamento, endereco, entrega, resumo |

> O checkout é blindado: o Origin só mexe em flags seguras, nunca em lógica de pagamento.

---

## 3. Calendário quinzenal (D394) — quando cada módulo chega

Fonte: `docs/design/DECISIONS.md` D394.

| Ciclo | Prazo | Foco | Módulos (exemplos) | Departamentos tocados |
|-------|-------|------|--------------------|-----------------------|
| **Ciclo 1** | hoje | Agência | Painel da Agência, Gestão de Carteira, Fila do Dia, Contratos e Propostas | — (camada agência) |
| **Ciclo 2** | +15d | Loja | Arquiteto de Home, Estilista de Marca [Beta], Cadastrar Produto por Foto | home, catalogo, produto |
| **Ciclo 3** | +30d | Financeiro/CRM | Analista de Caixa Preditivo, CRM e Atendimento Unificado, Gerador de Campanha Relâmpago | carrinho, checkout (flags) |
| **Ciclo 4** | +45d | Conteúdo/IA | Coprodutor de Vídeos, Redator de Autoridade SEO, Ledger de Tokens NLT | home, catalogo, produto |
| **Ciclo 5** | +60d | Portal/Marketplace | Marketplace Interno no Portal do Cliente, Auditor de Anúncios, White-label Avançado | todos (portal) |
| **Ciclo 6** | +75d | Vendas/B2B | Gerador de Propostas e Contratos, Negociador de Lotes, Arquiteto de Cursos | carrinho, checkout |
| **Ciclo 7** | +90d | Técnico | Templates alternativos, Seções em todas as rotas, Section Rendering API, App Blocks | todos |

---

## 4. Planos (D397) — o que cada plano libera

Fonte: `docs/design/DECISIONS.md` D397.

| Plano | Mensal | Pessoas | IA (NLT)/mês | Departamentos liberados |
|-------|--------|---------|--------------|-------------------------|
| **Essencial** | R$ 97 | 2 | cota base | home, catálogo, produto, carrinho (básico) |
| **Premium** | R$ 297 | 5 | cota média | todos + 3 departamentos no Business |
| **Ultra** | R$ 897 | 15 | cota alta | todos + carteira até 300 |
| **Enterprise** | a partir de R$ 2.500 | combinado | combinado | todos + sob medida |

> Anual = 10 mensalidades (2 meses grátis). Pessoa extra R$ 29/mês. Zero taxa sobre vendas da loja.

---

## 5. Como o Origin usa o calendário

1. O lojista fala no chat: "Quero uma vitrine de camisas na home".
2. O Origin identifica o **departamento** (home) e o **bloco** (vitrine).
3. O Origin verifica se o bloco já **chegou no ciclo atual** (Ciclo 2 = +15d). Se ainda não chegou, mostra "Em breve — chega no Ciclo X".
4. Se chegou, gera o **plano delta JSON**, valida com Zod, mostra prévia.
5. O lojista **aprova** (HITL) e o Origin **publica** no tema.
6. O consumo de IA (NLT) é debitado e aparece no extrato.

---

## 6. Racional comercial — como se vende

Fonte: `docs/vendas/RACIONAL-COMERCIAL-E-PAGINAS.md`.

- **Plataforma** (mensal/anual): Essencial/Premium/Ultra/Enterprise.
- **Implantação** (uma vez): acompanha o plano escolhido (sem nome próprio).
- **Gestão** (opcional): Maurício, o gestor comercial.
- **Serviços** (avulsos/contínuos): tráfego, conteúdo, fotos, temas.
- **Agências** (camada B2B): Solo/Studio/Agency/Network + add-ons.

---

## 7. O que NÃO existe mais (histórico)

- **NextLevel Business** — descontinuado (D397). Não está à venda.
- **SuperDrop** — não existe mais. Preços removidos dos documentos ativos.
- **Nomes antigos de plano** (Começo/Crescer/Performance/Sob medida) — aposentados (D397).

---

## 8. Próximos passos

1. Travar o Department Registry v1 no código (`src/lib/nextlevel-origin/departments.ts`).
2. Ligar o calendário quinzenal ao builder de temas (cada ciclo = novos blocos).
3. Atualizar o simulador de planos (OS 2.0 Fase 7) com os nomes oficiais.
4. Criar a prancha da agência (camada B2B) — ver `nextlevel_agencia_prancha.html`.