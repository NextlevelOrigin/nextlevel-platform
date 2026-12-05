'use client';

import { useState } from 'react';
import { BORDERS, COLORS, getDepartmentGradient } from '@/design-system/tokens';
import type { DepartmentItem } from '@/lib/agency/catalog';
import { SubTabs } from './SubTabs';

export function DepartmentCard({ dept }: { dept: DepartmentItem }) {
  const [subTab, setSubTab] = useState(0);
  const gradient = getDepartmentGradient(dept.tokenKey);
  const isFuture = dept.layer === 'Dez' || dept.layer === 'Jan';

  return (
    <article className={`${COLORS.surface.card} ${BORDERS.width.thin} ${BORDERS.color.default} ${BORDERS.radius['3xl']} flex flex-col justify-between overflow-hidden ${isFuture ? 'border-dashed opacity-75' : ''}`}>
      <div>
        <div className={`${gradient} p-5 text-white`}>
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="rounded-full bg-black/25 px-2.5 py-0.5 font-bold">{dept.tag}</span>
            <span>{dept.layer}</span>
          </div>
          <h4 className="mt-3 text-xl font-black">{dept.title}</h4>
          <p className="text-xs text-white/85">{dept.subtitle}</p>
        </div>
        <div className="space-y-3 p-5">
          <p className="text-xs text-slate-600 dark:text-slate-300">{dept.summary}</p>
          <SubTabs tabs={dept.subTabs} activeIndex={subTab} onChange={setSubTab} />
          <div className="rounded-xl border border-dashed border-zinc-400/50 p-2.5 text-[11px] text-slate-500 dark:border-zinc-700 dark:text-zinc-300">
            <strong>Autônomo (Inativo):</strong> {dept.autonomousNote}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-xs font-mono dark:border-slate-800">
        <span>{dept.metricLabel}: <strong>{dept.metricValue}</strong></span>
        <span className="text-amber-500 font-bold">⚡ {dept.energyCost}</span>
      </div>
    </article>
  );
}
