# Prompt Rápido para o Kilo Code (WSL)

1. Verifique `npx tsc --noEmit` após extrair este pacote em `~/workspace/default`.
2. Na rota `src/app/api/auth/login/route.ts`, grave um cookie `httpOnly` de sessão com `{ userId, email, role, agencySlug }`.
3. Em `src/app/agencia/layout.tsx`, leia o cookie de sessão para inicializar o `role` real do usuário logado.
4. Em `src/proxy.ts`, quando quiser virar a chave de `painel.nextlevelcommerce.com.br/` para o novo sistema modular, altere o rewrite de `/static/painel-agencia.html` para `/agencia/login`.
