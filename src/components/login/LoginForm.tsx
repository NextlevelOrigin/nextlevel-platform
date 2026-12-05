'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { SunMoon } from 'lucide-react';
import { BORDERS, COLORS, GRADIENTS, SHADOWS, TYPOGRAPHY } from '@/design-system/tokens';
import { loginAction, type LoginGroup } from '@/lib/auth/login-action';
import { ConstellationCanvas } from './ConstellationCanvas';
import { LOGIN_GROUPS, LoginGroupCard } from './LoginGroupCard';

export function LoginForm() {
  const router = useRouter();
  const [selectedGroup, setSelectedGroup] = useState<LoginGroup | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isLoading) return;
    setErrorMessage(null);
    setIsLoading(true);
    try {
      const result = await loginAction({ email, password, agencySlug: 'up-clics' });
      if (!result.ok) {
        setErrorMessage(result.error ?? 'E-mail ou senha inválidos.');
        setIsLoading(false);
        return;
      }
      router.push(result.redirectTo ?? '/agencia/office');
    } catch {
      setErrorMessage('Não foi possível conectar ao servidor.');
      setIsLoading(false);
    }
  }

  return (
    <div className={`relative flex min-h-screen flex-col justify-between overflow-hidden p-4 transition-colors duration-300 sm:p-8 ${COLORS.background.loginShell} ${COLORS.text.primary}`}>
      <ConstellationCanvas />
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_22%,rgba(99,102,241,0.12),transparent_58%)]" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl justify-end">
        <button
          type="button"
          onClick={() => document.documentElement.classList.toggle('dark')}
          title="Alternar Tema"
          className={`${BORDERS.width.thin} ${BORDERS.color.subtle} ${BORDERS.radius.xl} bg-white/85 p-2.5 text-slate-600 shadow-sm transition hover:border-indigo-500/60 dark:bg-white/[0.04] dark:text-slate-400`}
        >
          <SunMoon className="h-4 w-4" />
        </button>
      </div>

      <main className="relative z-10 mx-auto my-auto w-full max-w-5xl space-y-8 py-4">
        <div className="space-y-3 text-center">
          <h1 className={`${GRADIENTS.brandTitle} text-5xl font-black tracking-tighter sm:text-7xl`}>Up Clips</h1>
          <div className={`${BORDERS.width.thin} ${BORDERS.color.subtle} inline-flex items-center gap-2.5 rounded-full bg-white/85 px-4 py-1.5 shadow-sm backdrop-blur-md dark:bg-white/[0.04]`}>
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold tracking-wide text-slate-800 dark:text-slate-200 sm:text-sm">
              NextLevel <span className="font-extrabold text-indigo-600 dark:text-indigo-400">All-in-One</span>
            </span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className={`${TYPOGRAPHY.fontFamily.mono} text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400`}>Origin</span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
          {LOGIN_GROUPS.map((group) => (
            <LoginGroupCard
              key={group.id}
              group={group}
              isSelected={selectedGroup === group.id}
              onSelect={(id) => {
                setErrorMessage(null);
                setSelectedGroup((prev) => (prev === id ? null : id));
              }}
            >
              <form onSubmit={handleSubmit} className="space-y-3 border-t border-slate-200 pt-3 dark:border-white/10">
                <div className={`${TYPOGRAPHY.fontFamily.mono} flex items-center justify-between text-[10px]`}>
                  <span className="flex items-center gap-1.5 text-slate-500 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                    {isEmailValid ? 'IDENTIDADE VERIFICADA • CANAL SEGURO' : 'AES-256 • ORIGIN HANDSHAKE'}
                  </span>
                </div>
                <div>
                  <label className={`${TYPOGRAPHY.fontFamily.mono} mb-1 block text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400`}>E-mail de Acesso</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={group.placeholderEmail}
                    className={`${COLORS.surface.input} ${BORDERS.width.thin} ${BORDERS.color.input} ${BORDERS.radius.xl} w-full px-3.5 py-2.5 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none dark:text-white`}
                  />
                </div>
                <div>
                  <label className={`${TYPOGRAPHY.fontFamily.mono} mb-1 block text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400`}>Chave / Senha</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className={`${COLORS.surface.input} ${BORDERS.width.thin} ${BORDERS.color.input} ${BORDERS.radius.xl} w-full px-3.5 py-2.5 pr-12 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none dark:text-white`}
                    />
                    <button type="button" onClick={() => setShowPassword((p) => !p)} className={`${TYPOGRAPHY.fontFamily.mono} absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-indigo-600 dark:text-indigo-400`}>
                      {showPassword ? 'Ocultar' : 'Ver'}
                    </button>
                  </div>
                </div>
                {errorMessage ? (
                  <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs font-semibold text-rose-500">{errorMessage}</div>
                ) : null}
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`${GRADIENTS.brand} ${BORDERS.radius.xl} ${SHADOWS.indigoGlow} w-full py-2.5 text-xs font-extrabold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60`}
                >
                  {isLoading ? 'Autenticando...' : 'Autenticar & Iniciar →'}
                </button>
              </form>
            </LoginGroupCard>
          ))}
        </div>
      </main>

      <footer className={`${TYPOGRAPHY.fontFamily.mono} relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 border-t border-slate-200 pt-3.5 text-[11px] text-slate-500 dark:border-white/10 dark:text-slate-400 sm:flex-row`}>
        <span>TECNOLOGIA <strong className="text-slate-900 dark:text-white">NEXTLEVEL COMMERCE</strong> • <strong className="text-indigo-600 dark:text-indigo-300">ALL-IN-ONE</strong></span>
        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">ORIGIN ENGINE • 99.98% UPTIME</span>
      </footer>
    </div>
  );
}
