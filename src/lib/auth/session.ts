import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import type { AuthenticatedUserDTO } from './login-action';

export const AGENCY_SESSION_COOKIE = 'nl_agencia_session';

function getSecret(): string {
  return process.env.AUTH_SECRET ?? process.env.DATABASE_URL ?? 'nextlevel-origin-session-key';
}

export function signAgencySession(user: AuthenticatedUserDTO): string {
  const payload = Buffer.from(JSON.stringify(user), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyAgencySessionToken(token: string | undefined): AuthenticatedUserDTO | null {
  if (!token) return null;
  const parts = token.split('.');
  const payload = parts[0] ?? '';
  const sig = parts[1] ?? '';
  if (!payload || !sig) return null;

  const expected = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    return JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as AuthenticatedUserDTO;
  } catch {
    return null;
  }
}

export async function getAgencySession(): Promise<AuthenticatedUserDTO | null> {
  const store = await cookies();
  const raw = store.get(AGENCY_SESSION_COOKIE)?.value;
  return verifyAgencySessionToken(raw);
}
