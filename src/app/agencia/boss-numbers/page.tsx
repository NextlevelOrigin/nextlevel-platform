'use client';

import { useState } from 'react';
import { PRIORITY_ACCOUNTS } from '@/lib/agency/catalog';
import { useOriginEngine } from '@/components/shared/OriginEngineProvider';

export default function AgenciaBossNumbersPage() {
  const [scalePct, setScalePct] = useState(20);
  const { energyBalance, executeOrigin, executing } = useOriginEngine();

  const energyNeeded = Math.round(10 * 14 * (scalePct / 10));
  const projectedGain = Math.round(10 * 1450 * (scalePct / 10));
  const remainingEnergy = energyBalance - energyNeeded;

  return (
    <div className="view-enter space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'MRR Recorrente Agência', value: 'R$ 184.200', delta: '+18.4% vs mês ant.', color: 'text-emerald-500' },
          { label: 'Carteira Up Clips Ativa', value: '30 Clientes', delta: 'ROAS Médio 6.4x', color: 'text-indigo-500' },
          { label: 'Adesão Plano All-in-One D397', value: '18 / 30 (60%)', delta: '4 em proposta final', color: 'text-amber-500' },
          { label: 'Margem Operacional Tokens', value: '10.4x', delta: 'Meta 10x preservada', color: 'text-violet-500' },
        ].map((k) => (
          <div key={k.label} className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="text-xs text-slate-500">{k.label}</div>
            <div className={`text-2xl font-black mt-1 ${k.color}`}>{k.value}</div>
            <div className="text-[11px] font-mono text-slate-400 mt-1">{k.delta}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-6 p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold">M39 • Radar de Prontidão Plano All-in-One (D397)</span>
            <span className="text-[10px] font-mono text-amber-500 font-bold">TOP UP CLIPS</span>
          </div>
          <div className="space-y-2">
            {PRIORITY_ACCOUNTS.slice(0, 4).map((acc) => (
              <div key={acc.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold">{acc.name} <span className="text-emerald-500 font-mono">({acc.roas})</span></div>
                  <div className="text-[11px] text-slate-500">{acc.plan}</div>
                </div>
                <span className="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-500 font-mono font-bold text-[10px]">
                  {acc.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="xl:col-span-6 p-5 rounded-3xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white border border-indigo-500/30 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold">M40 • Simulador de Efeito Cascata &amp; Margem 10x</span>
            <div className="flex gap-1">
              {[10, 20, 35].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setScalePct(pct)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold ${
                    scalePct === pct ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-white'
                  }`}
                >
                  Escala +{pct}%
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs font-mono">
            <div className="p-3 rounded-xl bg-black/30 border border-white/10">
              <span className="text-[10px] text-slate-400 block">Consumo Previsto</span>
              <span className="font-black text-amber-400">⚡ {energyNeeded} EN</span>
            </div>
            <div className="p-3 rounded-xl bg-black/30 border border-white/10">
              <span className="text-[10px] text-slate-400 block">Receita Adicional</span>
              <span className="font-black text-emerald-400">+R$ {projectedGain.toLocaleString('pt-BR')}</span>
            </div>
            <div className="p-3 rounded-xl bg-black/30 border border-white/10">
              <span className="text-[10px] text-slate-400 block">Margem Líquida</span>
              <span className="font-black text-emerald-400">10.4x</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <span>Saldo pós-simulação: <strong className="font-mono">⚡ {remainingEnergy.toLocaleString('pt-BR')} EN</strong></span>
            <button
              type="button"
              disabled={executing}
              onClick={() =>
                void executeOrigin({
                  actionCode: 'M40-SCALE',
                  title: `Aplicar Escala +${scalePct}%`,
                  costEN: energyNeeded,
                  prompt: `Simulador M40: aplicar escala +${scalePct}% nas contas vencedoras`,
                })
              }
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs"
            >
              Aplicar Escala +{scalePct}%
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
