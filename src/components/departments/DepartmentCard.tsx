'use client';

import { useState } from 'react';
import type { DepartmentItem } from '@/lib/agency/catalog';

export interface DepartmentCardProps {
  department: DepartmentItem;
}

export function DepartmentCard({ department }: DepartmentCardProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [triggered, setTriggered] = useState(false);

  const tabTitles = [
    department.subTabs[0] ?? '1. Fila & Operação',
    department.subTabs[1] ?? '2. Otimização Origin',
    department.subTabs[2] ?? '3. Entregas & KPI',
  ];

  return (
    <article className="rounded-3xl p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between gap-4 hover:border-indigo-500/40 transition">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-500 uppercase">
            {department.tag}
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-500">
            {department.layer}
          </span>
        </div>

        <div>
          <h4 className="font-extrabold text-base text-slate-900 dark:text-white">{department.title}</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{department.subtitle}</p>
        </div>

        {/* 3 Sub-abas diferenciadas */}
        <div className="flex flex-wrap gap-1.5">
          {tabTitles.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition ${
                activeTab === idx
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Bloco Autônomo (Inativo) */}
        <div className="p-3 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/50 text-[11px] text-slate-500 dark:text-slate-400">
          <strong className="text-slate-700 dark:text-slate-300">Autônomo (Inativo):</strong>{' '}
          {department.autonomousNote}
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
        <div className="text-xs">
          <span className="text-slate-400">{department.metricLabel}:</span>{' '}
          <strong className="font-mono text-slate-900 dark:text-white">{department.metricValue}</strong>
        </div>
        <button
          type="button"
          onClick={() => setTriggered((t) => !t)}
          className="px-3 py-1.5 rounded-xl bg-amber-500/15 text-amber-500 hover:bg-amber-500/25 font-mono font-bold text-xs transition"
        >
          {triggered ? '✓ Executado' : `⚡ ${department.energyCost}`}
        </button>
      </div>
    </article>
  );
}
