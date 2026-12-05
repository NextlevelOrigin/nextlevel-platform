'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { DepartmentItem } from '@/lib/agency/catalog';

export interface DepartmentCardProps {
  department: DepartmentItem;
}

export function DepartmentCard({ department }: DepartmentCardProps) {
  const [expanded, setExpanded] = useState(false);
  const locked = department.layer === 'Dez' || department.layer === 'Jan';

  return (
    <article className={`domino-card rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 shadow-sm hover:shadow-2xl flex flex-col justify-between transition ${locked ? 'future-shell' : ''}`}>
      <div>
        <div className={`aspect-video bg-gradient-to-br ${department.gradient} p-5 flex flex-col justify-between text-white relative overflow-hidden`}>
          <div className="flex items-center justify-between gap-1.5 z-10">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black/25 backdrop-blur-xs">
              {department.tag}
            </span>
            <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-black/25">
              {department.aiMode}
            </span>
          </div>
          <div className="z-10">
            <div className="text-[10px] font-mono uppercase tracking-widest text-white/80">
              {department.code} • {department.owner}
            </div>
            <h4 className="font-black text-xl tracking-tight leading-tight mt-0.5">{department.title}</h4>
            <p className="text-xs text-white/85 mt-0.5">{department.subtitle}</p>
          </div>
          <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-white/10 pointer-events-none" />
        </div>

        <div className="p-5 space-y-3">
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{department.summary}</p>
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70 text-xs">
            <div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block">{department.metricLabel}</span>
              <span className={`font-black text-sm ${department.accentText}`}>{department.metricValue}</span>
            </div>
            <div className="text-right font-mono">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Consumo Origin</span>
              <span className="text-xs font-bold text-amber-500">⚡ {department.energyCost}</span>
            </div>
          </div>

          {expanded && (
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <div className="text-[10px] font-mono font-bold uppercase text-indigo-500">Fila Prioritária do Assunto</div>
              {department.tasks.map((t) => (
                <div key={t.title} className="p-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-medium truncate text-slate-800 dark:text-slate-200">{t.title}</span>
                  <span className="shrink-0 font-mono text-[10px] text-amber-500">{t.energy}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="px-5 pb-5 pt-2 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex-1 py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          {expanded ? 'Recolher Card' : 'Expandir Aqui'}
        </button>
        <Link
          href={`/agencia/shopify-hub/${department.id}`}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold shadow-md transition flex items-center justify-center gap-1.5 ${
            locked ? 'bg-zinc-700 hover:bg-zinc-600 text-zinc-100' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }`}
        >
          <span>{locked ? `Prévia ${department.layer}` : 'Abrir Assunto'}</span>
          <span>→</span>
        </Link>
      </div>
    </article>
  );
}
