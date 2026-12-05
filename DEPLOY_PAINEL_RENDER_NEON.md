# Publicação Isolada — `painel.nextlevelcommerce.com.br` (Render + Neon)

## 1. Copiar arquivos para o repositório (`/home/nextlevelbr/workspace/default`)
- `public/static/painel-agencia.html` (já configurado com `demoMode: false` por padrão para produção)
- `database/001_agency_backstage_schema.sql`
- `src/app/api/origin/execute/route.ts`
- `src/app/api/backstage/config/route.ts`

## 2. Rodar a migração no Neon PostgreSQL
```bash
psql "$DATABASE_URL" -f database/001_agency_backstage_schema.sql
```

## 3. Variáveis de Ambiente no Render (serviço de `painel.nextlevelcommerce.com.br`)
- `DATABASE_URL` = string de conexão do Neon
- `NEXT_PUBLIC_ENABLE_DEMO_MODE` = `false`
- `ORIGIN_CORE_API_KEY` / `ORIGIN_PRO_API_KEY` = chaves privadas dos provedores (somente servidor)

## 4. Commit e Push
```bash
git add public/static/painel-agencia.html database/001_agency_backstage_schema.sql src/app/api/
git commit -m "feat(agencia): publica painel isolado, fluxo 3 telas, backstage e schema neon"
git push origin HEAD
```
