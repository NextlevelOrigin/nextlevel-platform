'use client';

import { DEPARTMENTS } from '@/lib/agency/catalog';
import { DepartmentCard } from './DepartmentCard';

export function DepartmentGrid() {
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-500/15 text-indigo-500">
            DEPARTAMENTOS AUTÔNOMOS
          </span>
          <h3 className="font-extrabold text-base sm:text-lg mt-1">
            Esteira Operacional dos 6 Departamentos
          </h3>
        </div>
        <span className="text-[11px] font-mono text-slate-400">3 sub-abas por setor • Piloto Up Clips</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {DEPARTMENTS.map((dept) => (
          <DepartmentCard key={dept.id} department={dept} />
        ))}
      </div>
    </section>
  );
}
