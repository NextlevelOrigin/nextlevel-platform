'use client';

import { useState } from 'react';
import { MODULES_CATALOG, type PriorityLevel, type ModuleCatalogItem } from '@/lib/agency/catalog';
import { useOriginEngine } from '@/components/shared/OriginEngineProvider';
import { ModulesMarquee } from '@/components/modules/ModulesMarquee';
import { Modal } from '@/components/shared/Modal';

export default function AgenciaModulesPage() {
  const [priority, setPriority] = useState<'all' | PriorityLevel>('all');
  const [selected, setSelected] = useState<ModuleCatalogItem | null>(null);
  const { executeOrigin, notify, executing } = useOriginEngine();

  const visible = priority === 'all' ? MODULES_CATALOG : MODULES_CATALOG.filter((m) => m.priority === priority);

  async function runModule(mod: ModuleCatalogItem) {
    if (mod.layer === 'Dez' || mod.layer === 'Jan') {
      notify(`Prévia (${mod.layer})`, `${mod.name} previsto para rollout futuro — 0 EN debitados.`);
      setSelected(null);
      return;
    }
    await executeOrigin({
      actionCode: mod.id,
      title: mod.name,
      costEN: mod.en,
      prompt: `Executar módulo ${mod.id}: ${mod.name}`,
    });
    setSelected(null);
  }

  return (
    <div className="view-enter space-y-6">
      <ModulesMarquee />

      <div className="flex flex-wrap gap-2">
        {([
          { id: 'all', label: 'Todos (42)' },
          { id: 'P1', label: 'P1 • Críticos' },
          { id: 'P2', label: 'P2 • Expansão & D397' },
          { id: 'P3', label: 'P3 • Inteligência' },
          { id: 'P4', label: 'P4 • Governança' },
        ] as const).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setPriority(t.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              priority === t.id
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {visible.map((m) => {
          const locked = m.layer === 'Dez' || m.layer === 'Jan';
          return (
            <div
              key={m.id}
              className={`p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 transition flex flex-col justify-between ${locked ? 'future-shell' : ''}`}
            >
              <div>
                <div className="flex items-center justify-between gap-1.5 mb-1.5">
                  <span className="text-[10px] font-mono font-bold text-indigo-500">{m.id} • {m.cat}</span>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-indigo-500/10 text-indigo-500">{m.priority}</span>
                </div>
                <div className="flex items-center gap-1.5 mb-2 text-[10px] font-mono">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 font-bold">{m.layer}</span>
                  <span className="px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-400 font-bold">{m.aiMode}</span>
                </div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{m.name}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{m.desc}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-mono">
                <span className="text-amber-500 font-bold">⚡ {m.en} EN</span>
                <button
                  type="button"
                  onClick={() => setSelected(m)}
                  className="text-indigo-500 font-bold hover:underline"
                >
                  {locked ? `Casca ${m.layer} →` : 'Detalhes →'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={!!selected} title={selected ? `${selected.id} • ${selected.name}` : ''} onClose={() => setSelected(null)}>
        {selected && (
          <div className="space-y-4">
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{selected.desc}</p>
            <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-between text-xs font-mono">
              <span>Consumo por execução</span>
              <span className="text-amber-500 font-bold">⚡ {selected.en} EN • Margem 10x</span>
            </div>
            <button
              type="button"
              disabled={executing}
              onClick={() => void runModule(selected)}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold text-xs"
            >
              {executing ? 'Executando...' : `Executar Módulo Agora (-${selected.en} EN)`}
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
