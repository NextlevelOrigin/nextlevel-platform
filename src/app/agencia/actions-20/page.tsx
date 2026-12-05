'use client';

import { useState } from 'react';
import { HYBRID_ACTIONS, type HybridActionItem } from '@/lib/agency/catalog';
import { useOriginEngine } from '@/components/shared/OriginEngineProvider';

export default function AgenciaActions20Page() {
  const [filter, setFilter] = useState<'all' | 'owner' | 'team' | 'client'>('all');
  const { energyBalance, tokensBalance, executeOrigin, notify, executing } = useOriginEngine();

  const list = filter === 'all' ? HYBRID_ACTIONS : HYBRID_ACTIONS.filter((a) => a.audience === filter);

  async function runAction(act: HybridActionItem) {
    if (act.layer === 'Dez' || act.layer === 'Jan') {
      notify(`Prévia (${act.layer})`, `${act.title} em desenvolvimento — 0 EN debitados.`);
      return;
    }
    await executeOrigin({
      actionCode: act.id,
      title: act.title,
      costEN: act.energy,
      prompt: `${act.nonAiTrigger} -> ${act.originAction}`,
    });
  }

  return (
    <div className="view-enter space-y-6">
      <div className="rounded-3xl p-6 bg-gradient-to-r from-indigo-950 via-slate-900 to-violet-950 text-white border border-indigo-500/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1 max-w-2xl">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
            MOTOR HÍBRIDO (DADOS NÃO-IA + ORIGIN API)
          </span>
          <h3 className="text-xl sm:text-2xl font-black tracking-tight">Matriz das 20 Ações com Aprovação em 1 Clique</h3>
          <p className="text-xs text-slate-300">
            Cada botão dispara /api/origin/execute, debita Energy EN no Neon e registra auditoria em tempo real.
          </p>
        </div>
        <div className="px-4 py-2.5 rounded-2xl bg-black/30 border border-white/10 font-mono text-xs">
          <span className="text-amber-400 font-bold">⚡ {energyBalance.toLocaleString('pt-BR')} EN</span>
          <span className="mx-2 opacity-30">|</span>
          <span className="text-indigo-300 font-bold">🪙 {tokensBalance.toLocaleString('pt-BR')} TK</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {([
          { id: 'all', label: 'Todas (20)' },
          { id: 'owner', label: 'Dono / CEO (7)' },
          { id: 'team', label: 'Equipe / Operação (7)' },
          { id: 'client', label: 'Cliente / Portal (6)' },
        ] as const).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setFilter(t.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              filter === t.id
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {list.map((act) => {
          const locked = act.layer === 'Dez' || act.layer === 'Jan';
          return (
            <div
              key={act.id}
              className={`p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 transition flex flex-col justify-between shadow-sm ${locked ? 'future-shell' : ''}`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-500 font-bold">
                    {act.id} • {act.audienceLabel}
                  </span>
                  <span className="text-emerald-500 font-bold">{act.layer}</span>
                </div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{act.title}</h4>
                <div className="space-y-1.5 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60">
                    <span className="text-[10px] font-mono font-bold uppercase text-slate-400 block">1. Gatilho Dados:</span>
                    <span className="text-slate-700 dark:text-slate-300">{act.nonAiTrigger}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-indigo-500/5 border border-indigo-500/20">
                    <span className="text-[10px] font-mono font-bold uppercase text-indigo-500 block">2. Origin API:</span>
                    <span className="text-slate-700 dark:text-slate-200">{act.originAction}</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-amber-500 font-bold">⚡ {act.energy} EN</span>
                  <span className="text-slate-400">{act.aiMode}</span>
                </div>
                <button
                  type="button"
                  disabled={executing}
                  onClick={() => void runAction(act)}
                  className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs transition ${
                    locked ? 'bg-zinc-700 text-zinc-200' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  }`}
                >
                  {locked ? `Em Desenvolvimento (${act.layer})` : 'Aprovar & Executar em 1 Clique'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
