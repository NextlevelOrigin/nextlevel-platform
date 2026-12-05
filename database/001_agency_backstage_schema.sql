-- NextLevel Agency OS & Backstage NextLevel — Neon PostgreSQL Schema
-- Executar no SQL Editor do Neon ou via psql $DATABASE_URL

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS agencies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  plan_tier TEXT NOT NULL DEFAULT 'D397',
  energy_balance INTEGER NOT NULL DEFAULT 0,
  tokens_balance INTEGER NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS agency_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agency_id UUID REFERENCES agencies(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('owner', 'finance', 'team', 'client', 'nextlevel_master')),
  client_slug TEXT,
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS backstage_production_flags (
  id SERIAL PRIMARY KEY,
  agency_id UUID REFERENCES agencies(id) ON DELETE CASCADE,
  flags JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS backstage_client_organic_cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agency_id UUID REFERENCES agencies(id) ON DELETE CASCADE,
  badge TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  cta_label TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS backstage_pricing_catalog (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  energy_en INTEGER NOT NULL,
  tokens_tk INTEGER NOT NULL,
  cost_brl NUMERIC(10,2) NOT NULL,
  client_price_brl NUMERIC(10,2) NOT NULL,
  active BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS backstage_domains (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  domain TEXT UNIQUE NOT NULL,
  target_cockpit TEXT NOT NULL,
  ssl_status TEXT NOT NULL DEFAULT 'Provisionando',
  status TEXT NOT NULL DEFAULT 'Em Validação',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS backstage_demands (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agency_id UUID REFERENCES agencies(id) ON DELETE CASCADE,
  demand_type TEXT NOT NULL CHECK (demand_type IN ('Landing Page', 'Página Institucional', 'Loja Virtual')),
  client_name TEXT NOT NULL,
  title TEXT NOT NULL,
  sla_hours INTEGER NOT NULL DEFAULT 48,
  status TEXT NOT NULL DEFAULT 'Recebido',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS energy_ledger (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agency_id UUID REFERENCES agencies(id) ON DELETE CASCADE,
  actor_email TEXT NOT NULL,
  action_code TEXT NOT NULL,
  origin_alias TEXT NOT NULL DEFAULT 'Origin Pro',
  delta_en INTEGER NOT NULL,
  delta_tk INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS anti_whatsapp_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agency_id UUID REFERENCES agencies(id) ON DELETE CASCADE,
  client_name TEXT NOT NULL,
  department TEXT NOT NULL,
  summary TEXT NOT NULL,
  sla_minutes INTEGER NOT NULL DEFAULT 15,
  status TEXT NOT NULL DEFAULT 'Aberto',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed inicial Up Clics
INSERT INTO agencies (slug, name, plan_tier, energy_balance, tokens_balance)
VALUES ('up-clics', 'Up Clics Agência', 'D397', 4820, 18400)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO backstage_pricing_catalog (id, name, energy_en, tokens_tk, cost_brl, client_price_brl) VALUES
('pack-1000', 'Start 1.000 EN', 1000, 4000, 39.70, 397.00),
('pack-2500', 'Escala 2.500 EN', 2500, 10000, 89.00, 890.00),
('pack-6000', 'All-in-One 6.000 EN', 6000, 24000, 199.00, 1990.00),
('pack-15000', 'Agência Master 15.000 EN', 15000, 60000, 449.00, 4490.00)
ON CONFLICT (id) DO NOTHING;
