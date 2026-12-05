'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, LayoutGrid, LogOut, SunMoon } from 'lucide-react';
import { BORDERS, SHADOWS, TYPOGRAPHY } from '@/design-system/tokens';
import type { AgencyRole } from '@/lib/auth/login-action';
import { ROLE_PROFILES } from '@/lib/agency/catalog';
import { Modal } from './Modal';

export interface TopbarProps {
  role: AgencyRole;
  onRoleChange: (nextRole: AgencyRole) => void;
  energyBalance?: number;
}

export function Topbar({ role, onRoleChange, energyBalance = 4820 }: TopbarProps) {
  const router = useRouter();
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const canSwitch = role === 'owner' || role === 'finance' || role === 'nextlevel_master';
  const currentProfile = ROLE_PROFILES.find((p) => p.id === role) ?? ROLE_PROFILES[0];

  return (
    <>
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white/85 px-4 backdrop-blur-md dark:border-slate-800/90 dark:bg-[#070b14]/85 lg:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="truncate text-base font-extrabold">Up Clips • Agency OS</span>
          <span className={`${TYPOGRAPHY.fontFamily.mono} hidden rounded-full border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-0.5 text-[10px] font-bold text-indigo-600 dark:text-indigo-400 sm:inline-flex`}>
            {currentProfile?.levelBadge ?? 'OS'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {canSwitch ? (
            <button
              type="button"
              onClick={() => setSwitcherOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/25 bg-indigo-500/10 px-3 py-1.5 text-xs font-bold text-indigo-500 transition hover:bg-indigo-500/20"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Alternar Visão</span>
            </button>
          ) : null}

          <div className={`${TYPOGRAPHY.fontFamily.mono} hidden items-center gap-1.5 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-600 dark:text-amber-300 md:flex`}>
            <span>⚡ {energyBalance.toLocaleString('pt-BR')} EN</span>
          </div>

          <button
            type="button"
            onClick={() => router.push('/agencia/office')}
            className={`${SHADOWS.roseGlow} ${BORDERS.radius.xl} inline-flex items-center gap-1.5 bg-rose-600 px-3 py-1.5 text-xs font-extrabold text-white transition hover:bg-rose-500`}
          >
            <AlertCircle className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Abrir Chamado</span>
          </button>

          <button
            type="button"
            onClick={() => document.documentElement.classList.toggle('dark')}
            className={`${BORDERS.width.thin} ${BORDERS.color.default} ${BORDERS.radius.xl} p-2 text-slate-500 hover:border-indigo-500`}
          >
            <SunMoon className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => router.push('/agencia/login')}
            title="Sair"
            className="rounded-xl p-2 text-slate-400 hover:bg-rose-500/10 hover:text-rose-500"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </header>

      <Modal open={switcherOpen} title="Alternar Visão do Sistema" onClose={() => setSwitcherOpen(false)}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ROLE_PROFILES.filter((p) => (role === 'nextlevel_master' ? true : p.id !== 'nextlevel_master')).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                onRoleChange(p.id);
                setSwitcherOpen(false);
                const firstView = p.allowedViews[0] ?? 'office';
                router.push(`/agencia/${firstView}`);
              }}
              className={`rounded-2xl border p-3.5 text-left transition ${
                p.id === role
                  ? 'border-indigo-500 bg-indigo-500/10'
                  : 'border-slate-200 hover:border-indigo-500 dark:border-slate-700'
              }`}
            >
              <div className="text-[10px] font-mono font-bold text-indigo-500">{p.levelBadge}</div>
              <div className="mt-1 text-sm font-extrabold">{p.name}</div>
              <div className="text-xs text-slate-500">{p.roleTitle}</div>
            </button>
          ))}
        </div>
      </Modal>
    </>
  );
}
