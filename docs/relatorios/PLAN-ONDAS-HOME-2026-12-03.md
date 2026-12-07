# Plano de Ondas — Atualização da Home (2026-12-03)

> Este é o plano em ondas para atualizar a home de marketing, com etapas cirúrgicas. Cada onda é aprovada pelo dono antes de começar. Nada de etapa além da anterior sem aprovação.

---

## Visão geral (uma frase)

A home de marketing passa de "versão antiga" para "página de venda do sistema inteiro" (loja + site + gestão + pagamentos + IA no mesmo lugar), organizada em ondas que each um adiciona 1 módulo por vez, sem quebrar o que já está.

## Pranchas de referência (o que existe no repositório)

| Prancha | Local | O que traz |
| --- | --- | --- |
| **Home Oficial** | `scripts/hub/public/prototipos/home-oficial/` | Mapa de navegação, planos D345, implantação, agências, limpeza |
| **Prancha Origin** | `scripts/hub/public/prototipos/prancha-origin/` | Origin como "campo de jogo": chefe de gabinete, agentes, Energy, gamificação |
| **Prancha Origin (motor)** | `scripts/hub/public/prototipos/origin/` | Motor de Blocos v2: Maestro, coleções, camadas, tokens, segurança, roadmap |
| **Home All in One (P1.1)** | `scripts/hub/public/prototipos/p1-home/` | Hero, preview do painel, faixas de prova, módulos |
| **Prancha IA** | `scripts/hub/public/prototipos/prancha-ia/` | All in One com IA integrada: chefe de gabinete, agentes, nomes |
| **Painel Home** | `scripts/hub/public/prototipos/painel-home/` | Identidade da home dentro do painel (escuro + claro) |
| **Páginas individuais existentes** | `/origin`, `/monetizacao`, `/p1-home`, `/modulos`, `/lancamentos`, `/conceito`, `/gabinete`, `/area-cliente`, `/mapa` | Cada um já tem prancha própria |

## Regras das ondas

1. **Uma onda por vez.** A próxima só começa depois da anterior ter uma imagem aprovada (print local).
2. **Cada onda é cirúrgica:** adiciona 1 módulo de uma vez; não junta 2 ou mais.
3. **Nada é apagado sem aprovação:** só o que estiver explicitamente na onda.
4. **Cada onda tem:** o que muda, por que, risco, custo, e o print esperado.

---

## Onda 1 — "Painel do Gabinete" (o módulo que organiza o dia)

**Por que:** o chefe de gabinete é o líder expert. A home precisa mostrar que existe alguém que comanda o dia, as frentes e as decisões.

**O que muda:**
- Nova seção na home: "O Gabinete" com 3 números (Painel da loja, Painel Master, Painel da agência) e o caminho de decisão (pauta, registro, publicação).

**Etapas cirúrgicas:**
1. Adicionar a seção "O Gabinete" no HTML da home (entre o hero e o primeiro módulo).
2. Adicionar as 3 telas com status (verde/amarillo/azul) e o fluxo de decisão em texto simples.
3. Ajustar CSS da nova seção para combinar com a paleta (azul celeste) — **se a paleta for azul celeste** (recomendado para continuar a estética que você pediu).
4. Verificar em localhost (360 px, 768 px, 1440 px) sem rolagem horizontal.

**Risco:** baixo (apenas adição de seção no HTML).
**Custo:** baixo (uma seção nova).

---

## Onda 2 — "Energy NextLevel" (o recurso que alimenta a IA)

**Por que:** o Origin precisa de energia (Energy) para funcionar; a home deve mostrar o pacote de recarga (R$ 49 / R$ 149 / R$ 349) e a regra "IA só consome quando o chefe aciona um agente".

**O que muda:**
- Nova seção "Energy NextLevel" com os 3 pacotes e uma barra de energia por departamento (Sites, Loja, Business, Gestão, Pagamentos, Analytics).

**Etapas cirúrgicas:**
1. Adicionar a seção Energy na home.
2. Adicionar os 3 pacotes com valores.
3. Adicionar a regra de "consumo controlado pelo dono".

**Risco:** baixo.
**Custo:** baixo.

---

## Onda 3 — "Calendário de Lançamentos" (7 ciclos quinzenais, D394)

**Por que:** o D394 definiu o calendário quinzenal de 15 dias com 7 ciclos, e a home deve mostrar o que está disponível hoje ([Disponível]) e o que vem (Em breve · Data).

**O que muda:**
- Nova seção "Lançamentos" com uma linha do tempo de 7 ciclos, cada um com tags de visibilidade ([Disponível], [Beta], [Em breve · Data]).

**Etapas cirúrgicas:**
1. Adicionar a seção Lançamentos na home.
2. Listar os 7 ciclos com os 3–4 módulos de cada ciclo (texto simples).
3. Marcar os módulos que já estão no ar ([Disponível]) e os que estão por lançar ([En breve · Data]).

**Risco:** médio (listas longas).
**Custo:** médio.

---

## Onda 4 — "Agências" (sub-produto / Matrix do All in One)

**Por que:** o painel da agência é um sub-produto do All in One. A home deve mostrar que a agência usa a mesma base do All in One, com embalagem por equipe e carteira.

**O que muda:**
- Nova seção "Agências" com os 4 degraus (Solo R$ 59, Studio R$ 297, Agency R$ 697, Network R$ 1.997) e a nota "Mesma base do All in One".

**Etapas cirúrgicas:**
1. Adicionar a seção Agências na home.
2. Listar os 4 degraus com preços.
3. Adicionar a nota de que é um sub-produto.

**Risco:** baixo.
**Custo:** baixo.

---

## Onda 5 — "Implantação" (4 formatos, D345)

**Por que:** a implantação é obrigatória e tem preço (R$ 497 para Começo, R$ 2.997 para Crescer, R$ 7.997 para Performance, diagnóstico R$ 2.500 para Sob medida).

**O que muda:**
- Nova seção "Implantação" com os 4 formatos e preços.

**Etapas cirúrgicas:**
1. Adicionar a seção Implantação na home.
2. Listar os 4 formatos com preços.

**Risco:** baixo.
**Custo:** baixo.

---

## Onda 6 — Páginas individuais (uma por vez, depois da home completa)

Depois que a home estiver pronta (todas as ondas passaram), criar as páginas individuais, uma por vez:

| Ordem | Página | O que traz |
| --- | --- | --- |
| 1 | `/origin` | Motor de Blocos v2, Maestro, coleções, camadas, tokens, segurança |
| 2 | `/lojas` | Loja virtual completa: catálogo, carrinho, checkout Pix, zero taxa |
| 3 | `/agencias` | 4 degraus, Agency White, Up Clics |
| 4 | `/planos` | Tabela completa D345 com detalhes |
| 5 | `/implantacao` | 4 formatos com preços |
| 6 | `/energy` | Pacotes Energy, barra por departamento |

Cada página segue o mesmo padrão: função, módulo ao vivo, preço, taxa, Energy.

---

## Ordem de decisão (o que você precisa aprovar)

Antes de cada onda, eu pergunto. A ordem é:

1. **Onda 1** (Painel do Gabinete) — aprova?
2. **Onda 2** (Energy) — depois da Onda 1
3. **Onda 3** (Lançamentos)
4. **Onda 4** (Agências)
5. **Onda 5** (Implantação)
6. **Onda 6** (páginas individuais, depois da home)

---

## Observações

- A paleta escolhida é **azul celeste** (#06b6d4, #0891b2) com títulos em gradiente (é a estética que você pediu e que usei na versão que perdi — foi recriada a partir das suas instruções).
- Cada onda é verificada em localhost (360 px, 768 px, 1440 px) sem rolagem horizontal, com acessibilidade AA (foco visível, contraste, teclado).
- Nada é publicado sem seu "pode publicar" explícito.

