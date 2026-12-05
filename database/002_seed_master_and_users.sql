-- Seed inicial de usuários no Neon PostgreSQL (Senha inicial padrão: NextLevel@2026)
-- Altere ou crie novos usuários pela aba "6. Usuários & Acessos" no Backstage NextLevel!

INSERT INTO agency_members (agency_id, email, password_hash, full_name, role, client_slug, active)
SELECT
  (SELECT id FROM agencies WHERE slug = 'up-clics' LIMIT 1),
  v.email,
  'scrypt:dac3e229359137643077f49245f29a7b:132648fcc5a88f48b9a797bf7f5d8c1ccfbb382bde9e41664bfe6a1cc722fe81a871d218fc3571ffffd2ea5282852b6bfc5c6c78b90820af7af21fc3bc97bb38',
  v.full_name,
  v.role,
  v.client_slug,
  true
FROM (VALUES
  ('backstage@nextlevelcommerce.com.br', 'Maurício (Backstage Master)', 'nextlevel_master', NULL),
  ('henrique@upclics.com.br', 'Henrique Valença', 'owner', NULL),
  ('helena@upclics.com.br', 'Helena Castro', 'finance', NULL),
  ('rafael@upclics.com.br', 'Rafael Duarte', 'team', NULL),
  ('marcos@clinicavitale.com.br', 'Dr. Marcos Andrade', 'client', 'clinica-vitale')
) AS v(email, full_name, role, client_slug)
ON CONFLICT (email) DO NOTHING;
