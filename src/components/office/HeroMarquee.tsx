'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  HYBRID_ACTIONS,
  DEPARTMENTS,
  type AvailabilityLayer,
  type HybridActionItem,
  type AiMode,
} from '@/lib/agency/catalog';
import { useOriginEngine } from '@/components/shared/OriginEngineProvider';

function getLayerBadge(layer: AvailabilityLayer) {
  if (layer === 'Ativo') {
    return <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">● ATIVO</span>;
  }
  if (layer === 'Beta') {
    return <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30">◐ BETA</span>;
  }
  if (layer === 'Dez') {
    return <span className="px-2 py-0.5 rounded-md text-[9px] font-mono font-black bg-zinc-700/90 text-amber-200 border border-amber-400/30 uppercase">EM DESENVOLVIMENTO • DEZ</span>;
  }
  return <span className="px-2 py-0.5 rounded-md text-[9px] font-mono font-black bg-zinc-800/95 text-slate-200 border border-slate-500/40 uppercase">EM DESENVOLVIMENTO • JAN</span>;
}

function getAiBadge(mode: AiMode) {
  if (mode === 'Data-Fusion') {
    return <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">DADOS + IA</span>;
  }
  if (mode === 'End-to-End AI') {
    return <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-500/30">IA PONTA A PONTA</span>;
  }
  return <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-violet-500/15 text-violet-300 border border-violet-500/30">MODO HÍBRIDO</span>;
}

export function HeroMarquee() {
  const [paused, setPaused] = useState(false);
  const { executeOrigin, notify, executing } = useOriginEngine();

  const actions = HYBRID_ACTIONS.slice(0, 8);

  async function handleRunAction(act: HybridActionItem) {
    const locked = act.layer === 'Dez' || act.layer === 'Jan';
    if (locked) {
      notify(`Prévia (${act.layer})`, `${act.title} está em casca futura — 0 EN debitados.`);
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
    <section className={`rounded-3xl p-4 sm:p-6 bg-gradient-to-br from-[#090e1a] via-[#0e172a] to-[#13112b] text-white border border-indigo-500/30 shadow-xl space-y-4 overflow-hidden ${paused ? 'marquee-paused' : ''}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-[10px] font-mono font-bold text-indigo-200">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>HERO EM MOVIMENTO • DONO / CEO • DEMO ON</span>
          </div>
          <h2 className="text-lg sm:text-2xl font-black tracking-tight mt-1">
            Hero Executiva em Movimento • Escala (30 Contas), Margem 10x &amp; Plano D397
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold transition"
        >
          {paused ? '▶ Retomar Hero' : '⏸ Pausar Hero'}
        </button>
      </div>

      {/* Track 1: Ações 1-Clique (LTR) */}
      <div className="marquee-wrapper py-1">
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
                  disabled={executing}
                  onClick={() => void handleRunAction(act)}
                  className={`w-full py-2 px-3 rounded-xl font-black text-[11px] transition ${
                    locked
                      ? 'bg-zinc-700 text-zinc-200 hover:bg-zinc-600'
                      : 'bg-white text-slate-950 hover:bg-indigo-100 disabled:opacity-60'
                  }`}
                >
                  {locked ? `Prévia (${act.layer}) →` : 'Executar em 1 Clique →'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Track 2: Departamentos Coloridos (RTL) -> Link direto para /agencia/shopify-hub/[deptId] */}
      <div className="marquee-wrapper py-1">
        <div className="marquee-track-rtl">
          {[...DEPARTMENTS, ...DEPARTMENTS].map((dept, idx) => {
            const locked = dept.layer === 'Dez' || dept.layer === 'Jan';
            return (
              <div
                key={`${dept.id}-${idx}`}
                className={`mx-2 shrink-0 w-72 rounded-2xl p-4 bg-gradient-to-br ${dept.gradient} text-white shadow-lg flex flex-col justify-between gap-3 ${locked ? 'future-shell' : ''}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1.5 text-[10px] font-mono">
                    <span className="px-2 py-0.5 rounded-full bg-black/25 font-bold">{dept.code}</span>
                    {getAiBadge(dept.aiMode)}
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 text-[10px] font-mono">
                    {getLayerBadge(dept.layer)}
                    <span className="font-bold">{dept.metricValue}</span>
                  </div>
                  <h4 className="font-extrabold text-xs sm:text-sm mt-1.5 leading-snug">{dept.title}</h4>
                  <p className="text-[11px] text-white/85 line-clamp-2 mt-1">{dept.subtitle}</p>
                </div>
                <Link
                  href={`/agencia/shopify-hub/${dept.id}`}
                  className="w-full py-2 px-3 rounded-xl bg-black/30 hover:bg-black/45 text-white font-bold text-[11px] border border-white/20 transition text-center block"
                >
                  {locked ? `Ver Casca (${dept.layer}) →` : 'Abrir Departamento →'}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
