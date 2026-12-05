import { NextRequest, NextResponse } from 'next/server';
import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });

export async function POST(req: NextRequest) {
  try {
    const { agencySlug, actorEmail, actionCode, originAlias = 'Origin Pro', costEN = 25, prompt } = await req.json();
    if (!agencySlug || !actionCode) {
      return NextResponse.json({ error: 'agencySlug e actionCode são obrigatórios.' }, { status: 400 });
    }

    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const agRes = await client.query(
        'SELECT id, energy_balance, tokens_balance FROM agencies WHERE slug = $1 FOR UPDATE',
        [agencySlug]
      );
      if (agRes.rowCount === 0) {
        await client.query('ROLLBACK');
        return NextResponse.json({ error: 'Agência não encontrada.' }, { status: 404 });
      }

      const agency = agRes.rows[0];
      if (agency.energy_balance < costEN) {
        await client.query('ROLLBACK');
        return NextResponse.json({ error: 'Saldo Energy EN insuficiente.' }, { status: 402 });
      }

      const costTK = costEN * 4;
      await client.query(
        'UPDATE agencies SET energy_balance = energy_balance - $1, tokens_balance = GREATEST(0, tokens_balance - $2) WHERE id = $3',
        [costEN, costTK, agency.id]
      );
      await client.query(
        'INSERT INTO energy_ledger (agency_id, actor_email, action_code, origin_alias, delta_en, delta_tk) VALUES ($1, $2, $3, $4, $5, $6)',
        [agency.id, actorEmail || 'sistema@nextlevel', actionCode, originAlias, -costEN, -costTK]
      );
      await client.query('COMMIT');

      // White-label: apenas o alias Origin é retornado para o frontend
      return NextResponse.json({
        ok: true,
        engine: originAlias,
        debitedEN: costEN,
        remainingEN: agency.energy_balance - costEN,
        summary: `Fluxo ${actionCode} executado via ${originAlias} para ${prompt || 'operação padrão'}.`
      });
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Origin execute error:', error);
    return NextResponse.json({ error: 'Falha ao executar fluxo Origin.' }, { status: 500 });
  }
}
