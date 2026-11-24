---
name: qa-visual
description: Confere acessibilidade AA, ausência de rolagem horizontal em 360 px e entrega um print real da tela antes de dizer que terminou.
---

# Qualidade visual

O que faz: garante que a tela entregue esteja acessível, boa de ver e provada com print de verdade.

Passos:

1. Acessibilidade AA: rode o `axe` sem violações graves.
2. Sem rolagem horizontal em 360 px (telas de celular).
3. Tire um print real da tela (Playwright; o exemplo da casa é `C:\Users\Mauricio\ux-evidence\cdp-shot.mjs`, que usa o navegador do sistema via CDP).
4. Mostre o print **antes e depois** ao dono antes de dizer que terminou.
5. Textos ao usuário em português claro, sem promessa de ganho.

Quando usar: a cada etapa entregue que muda o que o usuário vê.
