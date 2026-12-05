import { NextRequest, NextResponse } from 'next/server';
import { Pool } from 'pg';
import crypto from 'node:crypto';

const pool = new Pool({ connectionString: process.env.NEON_DATABASE_URL ?? process.env.DATABASE_URL ?? "", ssl: { rejectUnauthorized: false } });

function verifyScryptPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const salt = parts[1];
  const expectedHex = parts[2];
  if (!salt || !expectedHex) return false;
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  const a = Buffer.from(derived, 'hex');
  const b = Buffer.from(expectedHex, 'hex');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function POST(req: NextRequest) {
  try {
    const { agencySlug = 'up-clics', email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json({ error: 'E-mail e senha são obrigatórios.' }, { status: 400 });
    }

    const res = await pool.query(
      `SELECT m.id, m.email, m.password_hash, m.full_name, m.role, m.client_slug, m.active, a.slug AS agency_slug
       FROM agency_members m
       LEFT JOIN agencies a ON a.id = m.agency_id
       WHERE LOWER(m.email) = LOWER($1)
         AND (m.role = 'nextlevel_master' OR a.slug = $2)
       LIMIT 1`,
      [email.trim(), agencySlug.trim()]
    );

    if (res.rowCount === 0) {
      return NextResponse.json({ error: 'E-mail ou senha inválidos.' }, { status: 401 });
    }

    const member = res.rows[0];
    if (!member.active) {
      return NextResponse.json({ error: 'Usuário bloqueado. Contate o administrador.' }, { status: 403 });
    }

    if (!verifyScryptPassword(password, member.password_hash)) {
      return NextResponse.json({ error: 'E-mail ou senha inválidos.' }, { status: 401 });
    }

    return NextResponse.json({
      ok: true,
      user: {
        id: member.id,
        email: member.email,
        fullName: member.full_name,
        role: member.role,
        clientSlug: member.client_slug,
        agencySlug: member.agency_slug || agencySlug
      }
    });
  } catch (err) {
    console.error('Auth login error:', err);
    return NextResponse.json({ error: 'Erro interno na autenticação.' }, { status: 500 });
  }
}
