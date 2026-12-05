import { NextRequest, NextResponse } from 'next/server';
import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get('agency') || 'up-clics';
  try {
    const ag = await pool.query('SELECT id, slug, energy_balance, tokens_balance FROM agencies WHERE slug = $1', [slug]);
    if (ag.rowCount === 0) return NextResponse.json({ error: 'Agência não encontrada.' }, { status: 404 });
    const agencyId = ag.rows[0].id;

    const [flagsRes, cardsRes, pricingRes, domainsRes, demandsRes] = await Promise.all([
      pool.query('SELECT flags FROM backstage_production_flags WHERE agency_id = $1 LIMIT 1', [agencyId]),
      pool.query('SELECT id, badge, title, description AS desc, cta_label AS cta, active FROM backstage_client_organic_cards WHERE agency_id = $1 ORDER BY sort_order ASC', [agencyId]),
      pool.query('SELECT id, name, energy_en AS en, tokens_tk AS tk, cost_brl AS "costBRL", client_price_brl AS "clientPriceBRL" FROM backstage_pricing_catalog WHERE active = true'),
      pool.query('SELECT domain, target_cockpit AS target, ssl_status AS ssl, status FROM backstage_domains ORDER BY created_at DESC'),
      pool.query('SELECT id, demand_type AS type, client_name AS client, title, sla_hours || \'h\' AS sla, status FROM backstage_demands WHERE agency_id = $1 ORDER BY created_at DESC', [agencyId])
    ]);

    return NextResponse.json({
      agency: ag.rows[0],
      productionFlags: flagsRes.rows[0]?.flags || {},
      clientOrganicCards: cardsRes.rows,
      pricingPacks: pricingRes.rows,
      domains: domainsRes.rows,
      demands: demandsRes.rows
    });
  } catch (error) {
    console.error('Backstage GET error:', error);
    return NextResponse.json({ error: 'Erro ao carregar configurações do Backstage.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { agencySlug = 'up-clics', productionFlags } = await req.json();
    const ag = await pool.query('SELECT id FROM agencies WHERE slug = $1', [agencySlug]);
    if (ag.rowCount === 0) return NextResponse.json({ error: 'Agência não encontrada.' }, { status: 404 });

    await pool.query(
      `INSERT INTO backstage_production_flags (agency_id, flags, updated_at)
       VALUES ($1, $2::jsonb, NOW())
       ON CONFLICT (id) DO UPDATE SET flags = $2::jsonb, updated_at = NOW()`,
      [ag.rows[0].id, JSON.stringify(productionFlags || {})]
    );
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Backstage POST error:', error);
    return NextResponse.json({ error: 'Erro ao salvar flags no Neon.' }, { status: 500 });
  }
}
