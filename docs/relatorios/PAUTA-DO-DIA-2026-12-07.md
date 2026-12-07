# Pauta do Dia — 2026-12-07

Aprovada em reunião de gabinete (2026-12-07). Itens em ordem de prioridade.

## 1. Corrigir falha do "verificar" (tsc/eslint/testes)
- **O que**: O último push disparou workflow "verificar" que falhou. Verificar tipos (tsc), estilo (eslint) e bateria completa de testes (vitest).
- **Risco**: Médio — bloqueia publicação de código nova se não passar.
- **Custo**: 1 publicação de código (para rodar as verificações e confirmar green).
- **Responsável**: chefe de gabinete.
- **Próxima checagem**: ao final deste item.

## 2. Auditar motor: comparar tech vs essencial vs luis-fornecedor-tech.html
- **O que**: Auditar o motor de temas atual. Comparar:
  - `themes/tech` (nível SIGNATURE, R$ 6.500) — já existe
  - `themes/essencial` (nível STARTER, R$ 2.500) — já existe  
  - `themes/imperio-maia` (nível SIGNATURE, grátis) — já existe
  - `luis-fornecedor-tech.html` — template standalone em HTML/CSS
- **Risco**: Baixo — apenas leitura e relatório.
- **Custo**: 0 publicações.
- **Responsável**: chefe de gabinete.

## 3. Criar tema novo "luis-fornecedor-tech" grátis
- **O que**: Criar um novo tema "luis-fornecedor-tech" baseado no template `luis-fornecedor-tech.html` e no motor `themes/tech`, disponibilizar na loja com preço 0 (grátis).
- **O que inclui**:
  a. Criar pasta `themes/luis-fornecedor-tech/` com estrutura completa (seções, blocos, configurações, templates JSON)
  b. Adaptar o template HTML para o motor Twig (JSON templates + .tpl files)
  c. Inserir tema no catálogo `THEME_CATALOG_LEGACY` com `key: "luis-fornecedor-tech"`, `priceCents: 0`, `tier: "STARTER"`, `release: "released"`, `niche: "Distribuidor de tecnologia no Brás (SP)"`
  d. Commit e publicar na branch `claude/wonderful-cannon-5o38v5`
- **Risco**: Médio — novo tema no catálogo, precisa passar pelas verificações (tsc/eslint/testes).
- **Custo**: 1 publicação de código.
- **Responsável**: chefe de gabinete.

## 4. Sincronizar catálogo (syncThemeCatalog)
- **O que**: Após criar o novo tema, rodar `syncThemeCatalog` para garantir que a tabela de temas está igual ao catálogo.
- **Risco**: Baixo.
- **Custo**: 0 publicações (script interno).
- **Responsável**: chefe de gabinete.

## 5. Testar instalação 1-clique no demo
- **O que**: Testar a instalação do novo tema "luis-fornecedor-tech" na loja demo para confirmar que o fluxo 1-clique funciona.
- **Risco**: Baixo — ambiente isolado (demo DB).
- **Custo**: 0 publicações.
- **Responsável**: chefe de gabinete.

---

**Status**: Pauta aprovada. Iniciando execução dos itens na ordem definida.
