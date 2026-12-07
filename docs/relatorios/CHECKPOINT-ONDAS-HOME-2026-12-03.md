# CHECKPOINT — Atualização da Home em Ondas Cirúrgicas
# Estado salvo em: 2026-12-03, 14:47
# Motivo: Reestruturação do plano após revisão das prioridades do dono

---

## O QUE FUE FEITO ATÉ AGORA

1. **Home restaurada** (`public/static/home-nextlevel-tech.html` e `static/home-nextlevel-tech.html`)
   - Visual: Azul celeste (#06b6d4 / #0891b2) + títulos em gradiente
   - 8 arquivos modificados (home, preços, checkout, marketing-home)
   - 3 de 10 publicações de código usadas (restam 7, após correção do limite)
   - CI: 🟢 Verde
   - Servidor local: `http://localhost:3000` ✅

2. **Limite de publicações corrigido** (de 3 para 10)
   - `scripts/contador-publicacoes.mjs`: LIMITE_PADRAO 3 → 10
   - `CLAUDE.md`: "no máximo 3" → "no máximo 10"
   - `.kilocode/rules/00-regras-nextlevel.md`: "No máximo 3" → "No máximo 10"
   - Commit `96e461c7` enviado ✅

3. **Plano em ondas reestruturado** (nova ordem de prioridade)
   - Onda 1: Origin em Destaque (melhoria de texto + tags D394 na seção que já existe)
   - Onda 2: Calendário de Lançamentos D394 (7 ciclos quinzenais com tags [Disponível]/[Beta]/[Em breve · Data])
   - Onda 3: Agências como Sub-produto/Matrix (4 degreus Solo/Studio/Agency/Network)
   - Onda 4: Páginas Individuais (/origin, /lojas, /agencias, /planos, /implantacao, /energy — uma por vez)
   - Onda 5: Energy (reforço — já existe na home)
   - Onda 6: Gabinete (secundário — já tem espaço no Origin live)

4. **Prompt para trabalho na outra aba** — criado e pronto para colar

---

## PLANO EM ONDAS (NOVA ORDEM — CONFIRMADA)

| Onda | Foco | O que traz | Status |
|------|------|------------|--------|
| **1** | Origin em Destaque | Textos melhores + tags [Disponível]/[Beta]/[Em breve] na seção Origin live que já existe | ⏳ Pendente (próximo passo) |
| **2** | Calendário D394 | 7 ciclos quinzenais + módulos por ciclo + visibilidade tags | ⏳ Pendente |
| **3** | Agências Sub-produto/Matrix | 4 degreus (Solo R$ 59 → Network R$ 1.997) + Agency White | ⏳ Pendente |
| **4** | Páginas Individuais | /origin, /lojas, /agencias, /planos, /implantacao, /energy — uma por vez | ⏳ Pendente |
| **5** | Energy | Já existe na home (3 pacotes + barra por departamento) | ✅ Concluída |
| **6** | Gabinete | Já tem espaço no Origin live (3 telas: Loja/Master/Agência) | ✅ Concluída |

---

## REGRAS DAS ONDES (reconfirmadas)

1. **Uma onda por vez.** A próxima só começa depois da anterior ter print aprovado.
2. **Cada onda tem:** o que muda, por quê, risco, custo, print esperado.
3. **Nada é apagado sem aprovação explícita.**
4. **Verificação em localhost:** 360 px, 768 px, 1440 px — sem rolagem horizontal, AA.
5. **Nada é publicado sem "pode publicar".**
6. **Cada onda tem custo baixo** (texto/HTML) ou médio (nova seção).

---

## PRÓXIMO PASSO IMEDIATO

**Onda 1 — "Origin em Destaque"**

**O que fazer agora:**
- Reescrever os 4 módulos da seção "Origin live" em `static/home-nextlevel-tech.html` com:
  - Textos em português simples (sem jargão)
  - Tags de visibilidade: [Disponível], [Beta], [Em breve · Data]
  - Alinhamento com D394 (Ciclo 1: Painel da Agência + Gestão de Carteira; Ciclo 2: Arquiteto de Home; Ciclo 3: Analista de Caixa Preditivo)
- Verificar em localhost em 360 px, 768 px, 1440 px
- Fazer print da nova seção
- Me dizer "Onda 1 aprovada"

**O que NÃO fazer:**
- Não pular para a Onda 2 antes de aprovar a Onda 1.
- Não criar novos estilos CSS — usar as classes já existentes (.secao, .lista-itens, .lista-item, .origem).
- Não mexer em cores — o azul celeste (#06b6d4) já está no :root.

---

## ESTADO ATUAL DOS ARQUIVOS

| Arquivo | Modificado? | Observação |
|---------|-------------|------------|
| `static/home-nextlevel-tech.html` | ✅ Sim | Visual azul celeste, seção Origin live existe |
| `public/static/home-nextlevel-tech.html` | ✅ Sim | Idem (cópia espelhada) |
| `static/precos.html` | ✅ Sim | Planos antigos (Essencial/Premium/Ultra/Enterprise) |
| `public/static/precos.html` | ✅ Sim | Idem |
| `static/checkout.html` | ✅ Sim | Alterações menores |
| `public/static/checkout.html` | ✅ Sim | Idem |
| `static/marketing-home.html` | ✅ Sim | Alterações menores |
| `public/static/marketing-home.html` | ✅ Sim | Idem |

---

## PRÓXIMOS CHECKPOINTS PLANEJADOS

- **Checkpoint 1:** Após aprovação da Onda 1 (print da seção Origin reformulada)
- **Checkpoint 2:** Após aprovação da Onda 2 (seção Lançamentos com 7 ciclos)
- **Checkpoint 3:** Após aprovação da Onda 3 (seção Agências com 4 degreus)
- **Checkpoint 4:** Após aprovação da Onda 4 (páginas individuais criadas)

---

**Próxima ação:** Iniciar a Onda 1. Copiar o prompt da outra aba, abrir `static/home-nextlevel-tech.html`, reescrever os 4 módulos da seção Origin live, verificar em localhost, fazer print e me dizer "Onda 1 aprovada".

