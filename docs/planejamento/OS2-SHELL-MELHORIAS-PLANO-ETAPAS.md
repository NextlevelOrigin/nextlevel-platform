# Plano de Melhorias — OS 2.0 Command Shell (v6 → v7+)

> Situação: o dono testou o protótipo publicado e reportou:
> 1. Cursor trailing glow está pesando o desempenho (lag no painel)
> 2. Tema claro não funciona (fica tudo escuro)
> 3. Vários itens básicos não funcionam
> 4. Painel está lento/pesado
> 5. Precisa de melhorias visuais diversas
>
> Objetivo: tornar o protótipo leve, funcional e com visual moderno, passo a passo.
> Nenhum arquivo de produção (src/, app/, components/) será tocado.
> Publicação só com autorização explícita do dono.

---

## Fase 0 — Estabilização (urge)

### 0.1 Remover cursor trailing glow (desempenho)
- **Problema:** O cursor glow rastreia o mouse em tempo real, causando lag e consumo de CPU desnecessário.
- **Solução:** Remover completamente o `cursorGlow` e `updateCursorColor` e `pulseCursor`. Remover evento `mousemove` no corpo.
- **Impacto:** Ganho imediato de fluidez no painel.
- **Esforço:** 15 min

### 0.2 Corrigir tema claro (dark/light)
- **Problema:** O toggle muda `data-theme` mas as variáveis CSS `--bg-dark`, `--fg-light` não são aplicadas nos elementos. O tema claro permanece escuro.
- **Solução:** Reescrever CSS para usar variáveis CSS em todo o layout (fundo, cards, textos, bordas, modais). Garantir que `data-theme="light"` mude todas as cores.
- **Impacto:** Tema claro funciona de verdade.
- **Esforço:** 45 min

### 0.3 Corrigir itens básicos não funcionais
- **Problema:** Botões como "Exportar", "Screenshot", módulos da sidebar podem não responder corretamente em todos os cenários.
- **Solução:** Revisar todos os `onclick`, garantir que funções estejam definidas antes de serem chamadas, adicionar `aria-label` onde faltar.
- **Impacto:** Prototipo usável sem erros básicos.
- **Esforço:** 30 min

---

## Fase 1 — Performance e Leveza (urge)

### 1.1 Otimizar canvas de fundo (60fps → leve)
- **Problema:** O canvas com partículas e constelação consome CPU constantemente, mesmo em mobile (onde deveria estar desligado).
- **Solução:**
  - Desligar canvas totalmente em mobile (< 768px).
  - Reduzir número de partículas de 50 para 20.
  - Parar animação quando não há interação (pausar `requestAnimationFrame` se não houver movimento).
  - Adicionar `will-change` apenas quando necessário.
- **Impacto:** Painel fica leve em desktop e funcional em mobile.
- **Esforço:** 30 min

### 1.2 Reduzir sobrecarga de efeitos visuais
- **Problema:** Múltiplas animações simultâneas (conic-border, shimmer, aurora, module-enter) pesam o render.
- **Solução:**
  - Manter apenas animações essenciais.
  - Adicionar `prefers-reduced-motion` para desligar animações quando solicitado pelo SO.
  - Usar `opacity` e `transform` (compositor) em vez de `top/left` ou `width/height` nas animações.
- **Impacto:** Menos consumo de GPU/CPU.
- **Esforço:** 30 min

---

## Fase 2 — Melhorias Visuais (moderno)

### 2.1 Limpeza do header e navegação
- **Problema:** Header poluído, muitos elementos competindo por atenção.
- **Solução:**
  - Agrupar seletor de cockpits em um dropdown ou painel colapsável.
  - Simplificar badge de plano (remover animação pulsante excessiva).
  - Melhor contraste de texto sobre fundo escuro.
- **Impacto:** Interface mais limpa e profissional.
- **Esforço:** 40 min

### 2.2 Refinar módulos placeholders
- **Problema:** Módulos como Top 20, Foto→Produto, Editor parecem "placeholders" genéricos.
- **Solução:**
  - Adicionar ilustrações ícones consistentes (SVG inline).
  - Melhorar hierarquia visual (títulos, subtítulos, ações primárias).
  - Adicionar estados vazios (empty states) elegantes.
- **Impacto:** Parece produto real, não protótipo de rascunho.
- **Esforço:** 60 min

### 2.3 Melhorar feedback visual (estados de hover, active, focus)
- **Problema:** Botões não têm estados claros de interação.
- **Solução:**
  - Adicionar `focus-visible` com anel de foco visível.
  - Estados de hover suaves (transição 150ms).
  - Estados de pressionado (active) com escala reduzida.
- **Impacto:** Sensação de responsividade.
- **Esforço:** 25 min

---

## Fase 3 — Funcionalidade Básica (uso diário)

### 3.1 Exportar como PNG funcional
- **Problema:** Botão "Exportar" existe mas não gera imagem de verdade.
- **Solução:** Implementar captura de tela real (html2canvas via CDN ou canvas nativo).
- **Impacto:** Funcionalidade útil para demonstrações.
- **Esforço:** 40 min

### 3.2 Command Palette (⌘K) realmente útil
- **Problema:** A busca ao vivo funciona mas as ações são limitadas.
- **Solução:** Adicionar mais comandos úteis e atalhos de teclado documentados.
- **Impacto:** Navegação rápida no OS 2.0.
- **Esforço:** 30 min

### 3.3 Pomodoro com som e notificação visível
- **Problema:** O pomodoro cicla 25/5 mas o feedback sonoro é opaco.
- **Solução:** Adicionar indicador visual claro da fase (trabalho vs descanso) e som opcional.
- **Impacto:** Utilidade real para foco operacional.
- **Esforço:** 25 min

---

## Resumo de cronograma (estimativa)

| Fase | Itens | Tempo total | Entregável |
|------|-------|-------------|------------|
| Fase 0 — Estabilização | 0.1, 0.2, 0.3 | ~1h30 | Protótipo leve, tema claro funciona, sem bugs básicos |
| Fase 1 — Performance | 1.1, 1.2 | ~1h | Painel leve, mobile fluido |
| Fase 2 — Visual | 2.1, 2.2, 2.3 | ~2h | Visual moderno e consistente |
| Fase 3 — Funcional | 3.1, 3.2, 3.3 | ~1h35 | Export PNG, ⌘K útil, Pomodoro completo |
| **Total** | **9 itens** | **~6h30** | **Protótipo v7 pronto para uso** |

---

## Riscos e mitigações

| Risco | Probabilidade | Impacto | Mitigação |
|-------|---------------|---------|-----------|
| Alterar CSS e quebrar tema escuro | Média | Alto | Testar ambos os temas antes de publicar |
| Canvas ainda pesar em mobile | Baixa | Médio | Testar em 360px e desligar se necessário |
| Export PNG falhar em navegador antigo | Média | Baixo | Fallback: alert informando limitação |

---

## Decisões necessárias do dono

1. **Aprovar o plano acima?** (sim/não/cortar itens)
2. **Priorizar qual fase primeiro?** (sugestão: Fase 0 completa, depois Fase 1)
3. **Publicar cada fase no Netlify?** (sim/não — deploy anônimo expira em 60 min)
4. **Tema claro é prioridade alta ou média?**

**Próximo passo:** Se aprovar, começo pela Fase 0 (0.1 remover cursor glow, 0.2 corrigir tema claro, 0.3 corrigir itens básicos). Entrego v7 com correções críticas.

---

**Sem autorização do dono, não publico.** O plano está pronto para execução assim que o dono der o sinal.