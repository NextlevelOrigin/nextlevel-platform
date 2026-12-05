'use client';

import { useState } from 'react';
import {
  HYBRID_ACTIONS,
  DEPARTMENTS,
  type AvailabilityLayer,
  type HybridActionItem,
  type AiMode,
} from '@/lib/agency/catalog';

function getLayerBadge(layer: AvailabilityLayer) {
  switch (layer) {
    case 'Ativo':
      return <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Ativo</span>;
    case 'Beta':
      return <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-sky-500/20 text-sky-300 border border-sky-500/30">Beta</span>;
    case 'Dez':
      return <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">EM DESENVOLVIMENTO • DEZ</span>;
    case 'Jan':
      return <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-zinc-500/20 text-zinc-300 border border-zinc-500/30">EM DESENVOLVIMENTO • JAN</span>;
  }
}

function getAiBadge(mode: AiMode) {
  if (mode === 'End-to-End AI') {
    return <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-fuchsia-500/20 text-fuchsia-300">End-to-End AI</span>;
  }
  if (mode === 'Data-Fusion') {
    return <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300">Data-Fusion</span>;
  }
  return <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-500/25 text-indigo-200">Híbrido</span>;
}

export function HeroMarquee() {
  const [paused, setPaused] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const actions = HYBRID_ACTIONS.slice(0, 10);

  function handleActionClick(act: HybridActionItem) {
    const locked = act.layer === 'Dez' || act.layer === 'Jan';
    if (locked) {
      setFeedback(`Prévia (${act.layer}): ${act.title} — 0 EN debitados`);
      return;
    }
    setFeedback(`${act.title} executada (${act.energy} EN)`);
  }

  return (
    <section className={`rounded-3xl p-4 sm:p-5 bg-white dark:bg-[#0c1220] border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm ${paused ? 'marquee-paused' : ''}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse shrink-0" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-500 font-bold">
              HERO EM MOVIMENTO • UP CLIPS & ORIGIN
            </span>
          </div>
          <h3 className="font-extrabold text-sm sm:text-base mt-1 text-slate-900 dark:text-white truncate">
            Hero Executiva em Movimento • Escala (30 Contas), Margem 10x & Plano D397
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {feedback && (
            <span className="px-3 py-1 rounded-xl bg-emerald-500/15 text-emerald-400 font-mono text-[11px] font-bold">
              {feedback}
            </span>
          )}
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition"
          >
            {paused ? '▶ Retomar Hero' : '⏸ Pausar Hero'}
          </button>
        </div>
      </div>

      {/* Track 1: Ações 1-Clique (LTR) */}
      <div className="marquee-wrapper">
        <div className="marquee-track-ltr">
          {[...actions, ...actions].map((act, idx) => {
            const locked = act.layer === 'Dez' || act.layer === 'Jan';
            return (
              <div
                key={`${act.id}-${idx}`}
                className={`mx-2 shrink-0 w-72 rounded-2xl p-4 bg-gradient-to-br from-slate-900 via-indigo-950/90 to-slate-900 text-white border border-indigo-500/30 shadow-lg flex flex-col justify-between gap-3 ${locked ? 'future-shell' : ''}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1.5 text-[10px] font-mono">
                    <span className="px-2 py-0.5 rounded-full bg-indigo-500/25 text-indigo-200 font-bold">
                      {act.id} • {act.dept}
                    </span>
                    {getAiBadge(act.aiMode)}
                  </div>
                  <div className="mt-2">{getLayerBadge(act.layer)}</div>
                  <h4 className="font-extrabold text-xs sm:text-sm mt-1.5 leading-snug">{act.title}</h4>
                  <p className="text-[11px] text-slate-300 line-clamp-2 mt-1">{act.originAction}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleActionClick(act)}
                  className={`w-full py-2 px-3 rounded-xl font-black text-[11px] transition ${
                    locked
                      ? 'bg-zinc-700 text-zinc-200 hover:bg-zinc-600'
                      : 'bg-white text-slate-950 hover:bg-indigo-100'
                  }`}
                >
                  {locked ? `Prévia (${act.layer}) →` : `Executar em 1 Clique (${act.energy} EN) →`}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Track 2: Departamentos (RTL) */}
      <div className="marquee-wrapper">
        <div className="marquee-track-rtl">
          {[...DEPARTMENTS, ...DEPARTMENTS].map((dept, idx) => (
            <div
              key={`${dept.id}-${idx}`}
              className="mx-2 shrink-0 w-64 rounded-2xl p-3.5 bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono font-bold text-indigo-500 uppercase">{dept.code}</span>
                <span className="text-[10px] font-mono font-bold text-emerald-500">{dept.metricValue}</span>
              </div>
              <div>
                <h5 className="font-extrabold text-xs text-slate-900 dark:text-white truncate">{dept.title}</h5>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{dept.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
