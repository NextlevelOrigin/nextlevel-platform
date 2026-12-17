# Plano — Novo Motor de Temas (padrão Shopify modular)

**Data:** 17/12/2026  
**Branch:** `claude/novo-motor-temas` (worktree isolado, sem tocar produção)  
**Status:** Plano para aprovação do dono. Nenhum código de motor novo publicado ainda.

---

## 1. Por que construir novo

O projeto tem hoje dois motores de temas (motor modular v1 + v2 parcial) e um editor de aparências com dezenas de inconsistências. A área de edição de banners está fora do padrão. O dono quer um motor único, padrão Shopify modular, editor moderno e banners refeitos — sem afetar as lojas publicadas.

## 2. O que o novo motor entrega (tudo conectado)

| Bloco | O que faz | Conecta com |
|---|---|---|
| **Engine de renderização** | Converte seções em HTML da loja pública | Editor, temas, banners |
| **Schema de seções** | Cada seção é autônoma (configurações, blocos, regiões) | Editor, engine |
| **Editor de aparências** | Tela visual completa: topo, menus, mobile, módulos, box do produto, página do produto, checkout, rodapé, banners, vitrines | Banners, temas, engine, loja de temas |
| **Área de banners** | Upload, recorte, ordenação, slots de banner por página | Editor, temas, vitrines |
| **Vitrines** | Exibição de produtos por categoria, destaques, relacionados | Editor, banners, temas |
| **Sistema de temas** | Cada tema = coleção de seções + globais (cores, fontes) | Editor, banners, engine |
| **Loja de temas** | Catálogo público, compra, instalação, ativação de temas | Editor, temas, engine |
| **Isolamento multi-tenant** | Um tenant nunca lê dados de outro | Todos os blocos |

**Regra de conexão:** nada funciona sozinho. O editor de aparências escreve no tema; o tema consome banners e vitrines; a loja de temas instala temas que o editor edita; tudo compartilha o mesmo estado da loja.

## 3. Editor de aparências — por partes da loja (padrão Shopify)

O editor permite ativar/desativar e configurar cada canto da loja de forma independente:

| Parte da loja | Elementos editáveis | Opções pré-configuradas | Ativar/desativar | Conecta com |
|---|---|---|---|---|
| **Topo (header)** | Logo, nome, busca, carrinho, ícones, WhatsApp, cores, altura | Moderno, Clássico, Minimalista, Tecnologia | Sim | Menus, banners, mobile |
| **Menus** | Itens, submenus, links, ordem, cores de ativo/inativo | Horizontal, Vertical, Mega-menu, Hamburger | Sim | Topo, mobile |
| **Mobile** | Menu hambúrguer, barras fixas, itens do celular | Compacto, Expandido, Somente ícones, Bottom-bar | Sim | Topo, menus |
| **Módulos extras** | Barras de confiança, selos, contagem, FAQ, depoimentos | Confiança, Promoção, Social, Informativo | Sim | Banners, vitrines |
| **Box do produto** | Imagem, miniaturas, preço, descrição, botão comprar, variações | Destaque, Grid, Lista, Cartão rápido | Sim | Vitrines, checkout |
| **Página do produto** | Abas (descrição, envio, trocas), relacionados, lookbook, vídeos | Padrão, Editorial, Lookbook, Técnico | Sim | Box do produto, vitrines |
| **Checkout** | Endereço, pagamento, parcelas, PIX, cartão | Simples, Completo, Expresso, B2B | Sim | Box do produto |
| **Rodapé (footer)** | Links, redes sociais, contato, texto legal, cores | Institucional, Minimal, Comercial, Extenso | Sim | Menus |
| **Banners por página** | Slots na home, categoria, produto, carrinho — imagem, link, posição | Carrossel, Grade, Destaque único, Sem banner | Sim | Editor, vitrines, temas |

Cada parte é uma **seção autônoma** no motor. O lojista liga/desliga qualquer canto sem afetar os outros. Cada canto vem com **opções pré-configuradas** (presets) para facilitar a escolha do usuário — basta selecionar um estilo pronto e ajustar se quiser. O editor mostra uma prévia ao vivo com as mudanças aplicadas.

## 4. Loja de temas — nova

A loja de temas é parte integrante do mesmo sistema:

- **Catálogo público**: temas à venda e gratuitos, com previews reais
- **Compra e instalação**: 1 clique, fatura automática, licença permanente
- **Ativação**: instalar um tema o torna editável pelo editor de aparências
- **Conexão com o editor**: tema instalado aparece automaticamente no editor para personalização
- **Conexão com banners e vitrines**: cada tema traz seus próprios slots e módulos pré-configurados

## 5. Arquitetura proposta

```
src/lib/themes-novo/
  types.ts          — Tipos compartilhados (Section, Block, Template, Theme)
  schema.ts         — Zod schemas de validação de seções e blocos
  engine/
    renderer.ts     — Renderiza seções em HTML (servidor)
    resolver.ts     — Resolve qual tema está ativo na loja
  sections/         — Seções prontas (hero, banner, product-grid, cart, etc.)
  editor/
    store.ts        — Estado do editor (undo/redo, patches)
    actions.ts      — Ações de edição (adicionar seção, mover, excluir)
  banners/
    manager.ts      — Gerenciador de banners (upload, slots, ordenação)
```

## 6. Contrato de seção (exemplo)

```ts
type Section = {
  type: string;              // "hero", "banner", "product-grid"
  settings: Record<string, unknown>;
  blocks?: Block[];
  blockOrder?: string[];
};

type Block = {
  id: string;
  type: string;              // "slide", "product", "text"
  settings: Record<string, unknown>;
};
```

## 7. Registro de decisão (5 colunas)

| Decisão | Dono | Onde foi decidido | Próxima checagem | Situação |
|---|---|---|---|---|
| Novo motor Shopify modular, isolado em worktree | Dono | Conversa 17/12/2026 | Aprovação do plano | Plano entregue |
| Editor de aparências avançado substitui o atual | Dono | Conversa 17/12/2026 | Revisão visual do editor | Não começou |
| Editor com opções pré-configuradas por canto | Dono | Conversa 17/12/2026 | Revisão dos presets | Não começou |
| Área de banners refeita do zero, conectada ao editor | Dono | Conversa 17/12/2026 | Revisão da área de banners | Não começou |
| Nova loja de temas, conectada ao editor e temas | Dono | Conversa 17/12/2026 | Revisão da loja de temas | Não começou |
| Tudo conectado: editor ↔ banners ↔ vitrines ↔ temas ↔ loja | Dono | Conversa 17/12/2026 | Teste de conexão entre blocos | Não começou |
| Node 22 em definitivo | Gabinete | Conversa 17/12/2026 | Instalação na equipe | Feito |

## 8. Próximo passo (precisa de sua aprovação)

1. **Aprovar o plano acima** (ou pedir ajustes).
2. **Aprovar a implementação** da estrutura base (tipos, schema, engine mínimo).
3. Somente então eu escrevo o código do motor no worktree isolado.
4. Publicação só com sua autorização separada (regra do dia).

## 9. O que NÃO está neste plano (faz depois)

- Não tocar na loja pública (motor atual segue no ar).
- Não migrar temas existentes automaticamente (cada loja escolhe quando mudar).
- Não publicar no Render sem seu "pode publicar".

---

Responda: **aprova o plano?** Se sim, posso começar a escrever a estrutura base (tipos + schema + engine mínimo) no worktree isolado.
