'use client';

import { DEPARTMENTS } from '@/lib/agency/catalog';
import { DepartmentCard } from './DepartmentCard';

export function DepartmentGrid() {
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white">
            Departamentos Estilo Shopify • Ativos, Beta &amp; Cascas Futuras (Dez / Jan)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Itens de Dezembro e Janeiro aparecem em casca cinzentada com selo explícito de previsão e bloqueio seguro.
          </p>
        </div>
        <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-lg border border-indigo-500/20">
          4 Níveis de Rollout • Zero poluição
        </span>
      </div>
      <div className="domino-deck grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {DEPARTMENTS.map((dept) => (
          <DepartmentCard key={dept.id} department={dept} />
        ))}
      </div>
    </section>
  );
}
