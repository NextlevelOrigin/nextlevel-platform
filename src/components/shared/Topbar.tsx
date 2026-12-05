'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, LayoutGrid, LogOut, Moon, Sun } from 'lucide-react';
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
  const [dark, setDark] = useState(true);
  const canSwitch = role === 'owner' || role === 'finance' || role === 'nextlevel_master';
  const currentProfile = ROLE_PROFILES.find((p) => p.id === role) ?? ROLE_PROFILES[0];

  useEffect(() => {
    const html = document.documentElement;
    if (dark) html.classList.add('dark');
    else html.classList.remove('dark');
  }, [dark]);

  return (
    <>
      <header className="h-16 sticky top-0 z-20 px-4 lg:px-6 border-b border-slate-200 dark:border-slate-800/90 bg-white/85 dark:bg-[#070b14]/85 glass-panel flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="font-extrabold text-sm sm:text-base truncate text-slate-900 dark:text-white">
              Escritório na Nuvem Vivo
            </h2>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
              {currentProfile?.levelBadge ?? 'DONO / CEO'}
            </span>
            {canSwitch && (
              <button
                type="button"
                onClick={() => setSwitcherOpen(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-indigo-500 text-[11px] font-bold hover:bg-indigo-500/20 transition"
              >
                <LayoutGrid className="w-3 h-3" />
                <span>Alternar Visão</span>
              </button>
            )}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate hidden md:block">
            Habitat central com hero em movimento, turno, IA cruzada e esteira dos módulos
          </p>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => router.push('/agencia/office')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold transition"
          >
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Abrir Chamado</span>
          </button>

          <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-500 font-mono font-bold text-xs">
            ⚡ {energyBalance.toLocaleString('pt-BR')} EN
          </span>

          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            title="Alternar tema Claro/Escuro"
          >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => router.push('/agencia/login')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-rose-500/15 hover:text-rose-500 transition"
            title="Sair"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      <Modal open={switcherOpen} title="Alternar Visão do Painel" onClose={() => setSwitcherOpen(false)}>
        <div className="grid grid-cols-1 gap-2">
          {ROLE_PROFILES.map((profile) => (
            <button
              key={profile.id}
              type="button"
              onClick={() => {
                onRoleChange(profile.id);
                setSwitcherOpen(false);
              }}
              className={`p-3 rounded-2xl border text-left transition flex items-center justify-between ${
                role === profile.id
                  ? 'border-indigo-500 bg-indigo-500/10'
                  : 'border-slate-200 dark:border-slate-800 hover:border-indigo-500/50'
              }`}
            >
              <div>
                <div className="font-bold text-xs">{profile.levelBadge}</div>
                <div className="text-[11px] text-slate-400">{profile.roleTitle}</div>
              </div>
              {role === profile.id && (
                <span className="text-[10px] font-mono text-indigo-500 font-bold">ATIVA</span>
              )}
            </button>
          ))}
        </div>
      </Modal>
    </>
  );
}
