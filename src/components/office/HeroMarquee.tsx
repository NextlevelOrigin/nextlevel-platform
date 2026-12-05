'use client';

import { useState } from 'react';
import { BORDERS, GRADIENTS, TYPOGRAPHY } from '@/design-system/tokens';
import { HYBRID_ACTIONS } from '@/lib/agency/catalog';
import { Marquee } from '@/components/shared/Marquee';

export function HeroMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section className={`${GRADIENTS.heroBanner} ${BORDERS.radius['3xl']} space-y-4 overflow-hidden border border-indigo-500/30 p-5 text-white shadow-xl`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className={`${TYPOGRAPHY.fontFamily.mono} inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/20 px-2.5 py-0.5 text-[10px] font-bold text-indigo-200`}>
            <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400" />
            HERO EM MOVIMENTO • UP CLIPS &amp; ORIGIN
          </span>
          <h2 className="mt-1 text-lg font-black tracking-tight sm:text-2xl">
            Escala em Tempo Real • NextLevel All-in-One
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold hover:bg-white/20"
        >
          {paused ? '▶ Retomar Hero' : '⏸ Pausar Hero'}
        </button>
      </div>

      <Marquee paused={paused}>
        {HYBRID_ACTIONS.slice(0, 6).map((act) => (
          <div key={act.id} className="w-72 shrink-0 rounded-2xl border border-indigo-500/30 bg-slate-900/90 p-4">
            <div className={`${TYPOGRAPHY.fontFamily.mono} flex items-center justify-between text-[10px] text-indigo-300`}>
              <span>{act.id} • {act.dept}</span>
              <span>⚡ {act.energy} EN</span>
            </div>
            <h4 className="mt-2 text-sm font-extrabold">{act.title}</h4>
            <p className="mt-1 line-clamp-2 text-xs text-slate-300">{act.originAction}</p>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
