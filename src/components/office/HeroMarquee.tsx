'use client';

import { useState, useEffect, useRef } from 'react';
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
    return <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">● ATIVO</span>;
  }
  if (layer === 'Beta') {
    return <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/25">◐ BETA</span>;
  }
  if (layer === 'Dez') {
    return <span className="px-2 py-0.5 rounded-md text-[9px] font-mono font-bold bg-zinc-800 text-amber-200 border border-amber-400/25 uppercase">EM DESENVOLVIMENTO • DEZ</span>;
  }
  return <span className="px-2 py-0.5 rounded-md text-[9px] font-mono font-bold bg-zinc-800 text-slate-300 border border-slate-500/30 uppercase">EM DESENVOLVIMENTO • JAN</span>;
}

function getAiBadge(mode: AiMode) {
  if (mode === 'Data-Fusion') {
    return <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">DADOS + IA</span>;
  }
  if (mode === 'End-to-End AI') {
    return <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-semibold bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-500/20">IA PONTA A PONTA</span>;
  }
  return <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-semibold bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">MODO HÍBRIDO</span>;
}

export function HeroMarquee() {
  const [manualPaused, setManualPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);
  const { executeOrigin, notify, executing } = useOriginEngine();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first) setInView(first.isIntersecting);
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const paused = manualPaused || !inView;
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
    <section
      ref={sectionRef}
      className={`rounded-3xl p-4 sm:p-6 bg-gradient-to-br from-[#090e1a] via-[#0d1424] to-[#111226] text-white border border-white/[0.08] shadow-2xl space-y-4 overflow-hidden ${paused ? 'marquee-paused' : ''}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-[10px] font-mono font-semibold text-indigo-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>HERO EXECUTIVA • ESCALA (30 CONTAS) &amp; PLANO D397</span>
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold tracking-tight mt-1.5">
            Esteira Executiva em Tempo Real • Pressione <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[11px] font-mono">Ctrl K</kbd> para Comandos
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setManualPaused((p) => !p)}
            className="px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-xs font-semibold transition"
          >
            {manualPaused ? '▶ Retomar' : '⏸ Pausar'}
          </button>
        </div>
      </div>

      {/* Track 1: Ações 1-Clique (LTR) */}
      <div className="marquee-wrapper py-1">
        <div className="marquee-track-ltr">
          {[...actions, ...actions].map((act, idx) => {
            const locked = act.layer === 'Dez' || act.layer === 'Jan';
            return (
              <div
                key={`${act.id}-${idx}`}
                className={`mx-2 shrink-0 w-72 rounded-2xl p-4 bg-[#0f1628]/90 text-white border border-white/[0.08] hover:border-indigo-400/40 shadow-lg flex flex-col justify-between gap-3 transition ${locked ? 'future-shell' : ''}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1.5 text-[10px] font-mono">
                    <span className="px-2 py-0.5 rounded-full bg-white/[0.06] text-indigo-200 font-semibold">
                      {act.id} • {act.dept}
                    </span>
                    {getAiBadge(act.aiMode)}
                  </div>
                  <div className="mt-2">{getLayerBadge(act.layer)}</div>
                  <h4 className="font-bold text-xs sm:text-sm mt-1.5 leading-snug">{act.title}</h4>
                  <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">{act.originAction}</p>
                </div>
                <button
                  type="button"
                  disabled={executing}
                  onClick={() => void handleRunAction(act)}
                  className={`w-full py-2 px-3 rounded-xl font-bold text-[11px] transition ${
                    locked
                      ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                      : 'bg-white text-slate-950 hover:bg-indigo-50 disabled:opacity-60'
                  }`}
                >
                  {locked ? `Prévia (${act.layer}) →` : 'Executar em 1 Clique →'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Track 2: Departamentos (RTL) */}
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
                    <span className="font-bold tabular-nums">{dept.metricValue}</span>
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm mt-1.5 leading-snug">{dept.title}</h4>
                  <p className="text-[11px] text-white/85 line-clamp-2 mt-1">{dept.subtitle}</p>
                </div>
                <Link
                  href={`/agencia/shopify-hub/${dept.id}`}
                  className="w-full py-2 px-3 rounded-xl bg-black/30 hover:bg-black/45 text-white font-semibold text-[11px] border border-white/20 transition text-center block"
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
