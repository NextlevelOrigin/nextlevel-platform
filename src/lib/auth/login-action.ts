'use server';

import { cookies, headers } from 'next/headers';
import { AGENCY_SESSION_COOKIE, signAgencySession } from './session';

export type LoginGroup = 'manager' | 'team' | 'client';
export type AgencyRole = 'owner' | 'finance' | 'team' | 'client' | 'nextlevel_master';

export interface LoginActionInput {
  email: string;
  password: string;
  agencySlug?: string;
}

export interface AuthenticatedUserDTO {
  id: string;
  email: string;
  fullName: string;
  role: AgencyRole;
  clientSlug?: string | null;
  agencySlug: string;
}

export interface LoginActionResult {
  ok: boolean;
  status: number;
  error?: string;
  redirectTo?: string;
  user?: AuthenticatedUserDTO;
}

async function resolveBaseUrl(): Promise<string> {
  const envBase = process.env.NEXT_PUBLIC_APP_URL ?? process.env.RENDER_EXTERNAL_URL;
  if (envBase && envBase.startsWith('http')) {
    return envBase.replace(/\/$/, '');
  }
  const hdrs = await headers();
  const host = hdrs.get('x-forwarded-host') ?? hdrs.get('host') ?? 'localhost:3000';
  const proto = hdrs.get('x-forwarded-proto') ?? (host.includes('localhost') ? 'http' : 'https');
  return `${proto}://${host}`;
}

export async function loginAction(input: LoginActionInput): Promise<LoginActionResult> {
  const email = input.email.trim();
  const password = input.password;
  const agencySlug = (input.agencySlug ?? 'up-clics').trim() || 'up-clics';

  if (!email || !password) {
    return { ok: false, status: 400, error: 'Informe e-mail e senha para autenticar.' };
  }

  try {
    const baseUrl = await resolveBaseUrl();
    const response = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ agencySlug, email, password }),
      cache: 'no-store',
    });

    if (response.status === 401) {
      return { ok: false, status: 401, error: 'E-mail ou senha inválidos.' };
    }

    const payload = (await response.json().catch(() => null)) as
      | { ok?: boolean; error?: string; user?: AuthenticatedUserDTO }
      | null;

    if (!response.ok || !payload?.ok || !payload.user) {
      return {
        ok: false,
        status: response.status,
        error: payload?.error ?? 'Não foi possível concluir a autenticação.',
      };
    }

    const store = await cookies();
    store.set(AGENCY_SESSION_COOKIE, signAgencySession(payload.user), {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return {
      ok: true,
      status: 200,
      redirectTo: '/agencia/office',
      user: payload.user,
    };
  } catch {
    return { ok: false, status: 500, error: 'Erro de comunicação com o servidor de autenticação.' };
  }
}
