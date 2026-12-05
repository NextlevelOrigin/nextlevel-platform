'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, Cpu, LayoutGrid, LogOut, Moon, Search, Sun } from 'lucide-react';
import type { AgencyRole } from '@/lib/auth/login-action';
import { ROLE_PROFILES } from '@/lib/agency/catalog';
import { useOriginEngine } from './OriginEngineProvider';
import { CommandPalette } from './CommandPalette';
import { Modal } from './Modal';

export interface TopbarProps {
  role: AgencyRole;
  onRoleChange: (nextRole: AgencyRole) => void;
  energyBalance?: number;
  tokensBalance?: number;
}

export function Topbar({ role, onRoleChange, energyBalance = 4820, tokensBalance = 18400 }: TopbarProps) {
  const router = useRouter();
  const { notify, rechargeEnergy } = useOriginEngine();
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [rechargeOpen, setRechargeOpen] = useState(false);
  const [ticketOpen, setTicketOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [ticketClient, setTicketClient] = useState('Clínica Vitale');
  const [ticketSummary, setTicketSummary] = useState('');
  const [dark, setDark] = useState(true);

  const canSwitch = role === 'owner' || role === 'finance' || role === 'nextlevel_master';
  const currentProfile = ROLE_PROFILES.find((p) => p.id === role) ?? ROLE_PROFILES[0];

  const toggleTheme = useCallback(() => {
    setDark((d) => !d);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (dark) {
      html.classList.add('dark');
      html.setAttribute('data-theme', 'dark');
    } else {
      html.classList.remove('dark');
      html.setAttribute('data-theme', 'light');
    }
  }, [dark]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className="h-14 sticky top-0 z-20 px-4 lg:px-6 border-b border-slate-200 dark:border-white/[0.08] bg-white/90 dark:bg-[#070b14]/90 glass-panel flex items-center justify-between gap-2 transition-colors">
        <div className="min-w-0 flex items-center gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-sm truncate text-slate-900 dark:text-white tracking-tight">
                Escritório na Nuvem
              </h2>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
                {currentProfile?.levelBadge ?? 'DONO / CEO'}
              </span>
              {canSwitch && (
                <button
                  type="button"
                  onClick={() => setSwitcherOpen(true)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 text-[11px] font-medium hover:border-indigo-500/40 transition"
                >
                  <LayoutGrid className="w-3 h-3" />
                  <span className="hidden md:inline">Alternar Visão</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="hidden sm:flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-slate-500 dark:text-slate-400 hover:border-indigo-500/40 hover:text-slate-900 dark:hover:text-white text-xs transition"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Comandos...</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-white/[0.08] text-[10px] font-mono border border-slate-200 dark:border-white/[0.08]">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setTicketOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-sm transition"
          >
            <AlertCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Abrir Chamado</span>
          </button>

          <button
            type="button"
            onClick={() => router.push('/agencia/agents')}
            className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-indigo-500/25 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-500/20 transition"
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Origin</span>
          </button>

          <button
            type="button"
            onClick={() => setRechargeOpen(true)}
            className="hidden xl:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-slate-800 dark:text-slate-200 font-mono font-semibold text-xs tabular-nums hover:border-amber-500/40 transition"
          >
            <span className="text-amber-500">⚡ {energyBalance.toLocaleString('pt-BR')} EN</span>
            <span className="opacity-30">|</span>
            <span className="text-slate-500 dark:text-slate-400">{(tokensBalance / 1000).toFixed(1)}k TK</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 hover:border-indigo-500/40 transition"
            title={dark ? 'Mudar para Modo Claro' : 'Mudar para Modo Escuro'}
          >
            {dark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>

          <button
            type="button"
            onClick={() => router.push('/agencia/login')}
            className="p-2 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 hover:bg-rose-500/15 hover:text-rose-500 transition"
            title="Sair"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onToggleTheme={toggleTheme} />

      <Modal open={switcherOpen} title="Alternar Visão do Painel" onClose={() => setSwitcherOpen(false)}>
        <div className="grid grid-cols-1 gap-2">
          {ROLE_PROFILES.map((profile) => (
            <button
              key={profile.id}
              type="button"
              onClick={() => {
                onRoleChange(profile.id);
                setSwitcherOpen(false);
                notify('Visão Alternada', `Ambiente alterado para ${profile.levelBadge}.`);
              }}
              className={`p-3 rounded-2xl border text-left transition flex items-center justify-between ${
                role === profile.id
                  ? 'border-indigo-500 bg-indigo-500/10'
                  : 'border-slate-200 dark:border-white/[0.08] hover:border-indigo-500/50'
              }`}
            >
              <div>
                <div className="font-bold text-xs">{profile.levelBadge}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{profile.roleTitle}</div>
              </div>
              {role === profile.id && <span className="text-[10px] font-mono text-indigo-500 font-bold">ATIVA</span>}
            </button>
          ))}
        </div>
      </Modal>

      <Modal open={rechargeOpen} title="Carteira Energy EN & Tokens NextLevel TK" onClose={() => setRechargeOpen(false)}>
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Saldo Atual</div>
              <div className="text-xl font-black text-amber-500 font-mono tabular-nums">⚡ {energyBalance.toLocaleString('pt-BR')} EN</div>
            </div>
            <div className="text-right font-mono text-xs tabular-nums">
              <div className="text-indigo-500 font-bold">🪙 {tokensBalance.toLocaleString('pt-BR')} TK</div>
              <div className="text-[10px] text-emerald-500">Margem Operacional 10x</div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                rechargeEnergy(2500);
                setRechargeOpen(false);
              }}
              className="p-4 rounded-2xl border border-slate-200 dark:border-white/[0.08] hover:border-amber-500 text-left transition"
            >
              <div className="text-xs font-mono font-bold text-amber-500">RECARGA TURBO</div>
              <div className="font-black text-base mt-1">+2.500 EN</div>
              <div className="text-[11px] text-slate-500">+10.000 Tokens NextLevel TK</div>
            </button>
            <button
              type="button"
              onClick={() => {
                rechargeEnergy(6000);
                setRechargeOpen(false);
              }}
              className="p-4 rounded-2xl border-2 border-indigo-500 bg-indigo-500/10 text-left transition"
            >
              <div className="text-xs font-mono font-bold text-indigo-500">PLANO ALL-IN-ONE D397</div>
              <div className="font-black text-base mt-1">+6.000 EN</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-300">Ecossistema Completo + 24.000 TK</div>
            </button>
          </div>
        </div>
      </Modal>

      <Modal open={ticketOpen} title="Abrir Chamado Estruturado (Anti-WhatsApp)" onClose={() => setTicketOpen(false)}>
        <div className="space-y-3">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Evite áudios soltos: registre o chamado com departamento, prioridade e SLA de 15 min.
          </p>
          <input
            type="text"
            value={ticketClient}
            onChange={(e) => setTicketClient(e.target.value)}
            placeholder="Cliente / Conta"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.1] text-xs"
          />
          <input
            type="text"
            value={ticketSummary}
            onChange={(e) => setTicketSummary(e.target.value)}
            placeholder="Descreva a demanda em 1 linha"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.1] text-xs"
          />
          <button
            type="button"
            onClick={() => {
              notify('Chamado Registrado!', `${ticketClient}: "${ticketSummary || 'Ajuste prioritário'}" — SLA 15 min.`);
              setTicketSummary('');
              setTicketOpen(false);
            }}
            className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs"
          >
            Registrar Chamado com SLA (15 min)
          </button>
        </div>
      </Modal>
    </>
  );
}
