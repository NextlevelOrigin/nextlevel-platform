import { NextRequest, NextResponse } from 'next/server';
import { Pool } from 'pg';
import crypto from 'node:crypto';

const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });

function hashScryptPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt:${salt}:${hash}`;
}

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get('agency') || 'up-clics';
  try {
    const res = await pool.query(
      `SELECT m.id, m.full_name AS "fullName", m.email, m.role, m.client_slug AS "clientSlug", m.active
       FROM agency_members m
       LEFT JOIN agencies a ON a.id = m.agency_id
       WHERE m.role = 'nextlevel_master' OR a.slug = $1
       ORDER BY m.created_at DESC`,
      [slug]
    );
    return NextResponse.json({ users: res.rows });
  } catch (err) {
    console.error('Backstage users GET error:', err);
    return NextResponse.json({ error: 'Erro ao listar usuários.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { agencySlug = 'up-clics', fullName, email, password, role = 'team', clientSlug = null } = await req.json();
    if (!fullName || !email || !password) {
      return NextResponse.json({ error: 'Nome, e-mail e senha são obrigatórios.' }, { status: 400 });
    }

    const ag = await pool.query('SELECT id FROM agencies WHERE slug = $1 LIMIT 1', [agencySlug]);
    const agencyId = ag.rows[0]?.id || null;
    const passwordHash = hashScryptPassword(password);

    const ins = await pool.query(
      `INSERT INTO agency_members (agency_id, email, password_hash, full_name, role, client_slug, active)
       VALUES ($1, LOWER($2), $3, $4, $5, $6, true)
       RETURNING id, full_name AS "fullName", email, role, client_slug AS "clientSlug", active`,
      [agencyId, email.trim(), passwordHash, fullName.trim(), role, clientSlug]
    );

    return NextResponse.json({ ok: true, user: ins.rows[0] }, { status: 201 });
  } catch (err) {
    const e = err as { code?: string; message?: string };
    if (e.code === '23505') {
      return NextResponse.json({ error: 'E-mail já cadastrado.' }, { status: 409 });
    }
    console.error('Backstage users POST error:', e.message ?? err);
    return NextResponse.json({ error: 'Erro ao criar usuário.' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, email, role, active, password } = await req.json();
    if (!id && !email) {
      return NextResponse.json({ error: 'Informe id ou email.' }, { status: 400 });
    }

    const updates: string[] = [];
    const values: (string | boolean | null)[] = [];
    let idx = 1;

    if (typeof role === 'string') { updates.push(`role = $${idx++}`); values.push(role); }
    if (typeof active === 'boolean') { updates.push(`active = $${idx++}`); values.push(active); }
    if (typeof password === 'string' && password.length > 0) {
      updates.push(`password_hash = $${idx++}`);
      values.push(hashScryptPassword(password));
    }

    if (updates.length === 0) {
      return NextResponse.json({ error: 'Nenhum campo para atualizar.' }, { status: 400 });
    }

    const whereClause = email ? `LOWER(email) = LOWER($${idx})` : `id = $${idx}`;
    values.push((email || id) as string);

    await pool.query(`UPDATE agency_members SET ${updates.join(', ')} WHERE ${whereClause}`, values);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Backstage users PATCH error:', err);
    return NextResponse.json({ error: 'Erro ao atualizar usuário.' }, { status: 500 });
  }
}
