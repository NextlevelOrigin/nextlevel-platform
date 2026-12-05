'use client';

import { useState } from 'react';
import { MODULES_CATALOG, type AvailabilityLayer, type ModuleCatalogItem } from '@/lib/agency/catalog';
import { useOriginEngine } from '@/components/shared/OriginEngineProvider';
import { Modal } from '@/components/shared/Modal';

export function ModulesMarquee() {
  const [paused, setPaused] = useState(false);
  const [layerFilter, setLayerFilter] = useState<'all' | AvailabilityLayer>('all');
  const [selectedModule, setSelectedModule] = useState<ModuleCatalogItem | null>(null);
  const { executeOrigin, notify, executing } = useOriginEngine();

  const pool = layerFilter === 'all'
    ? [...MODULES_CATALOG]
    : MODULES_CATALOG.filter((m) => m.layer === layerFilter);

  const half = Math.ceil(pool.length / 2);
  const topRow = pool.slice(0, half);
  const bottomRow = pool.slice(half).length > 0 ? pool.slice(half) : [...pool].reverse();

  async function runModule(mod: ModuleCatalogItem) {
    if (mod.layer === 'Dez' || mod.layer === 'Jan') {
      notify(`Prévia (${mod.layer})`, `${mod.name} em desenvolvimento — 0 EN debitados.`);
      setSelectedModule(null);
      return;
    }
    await executeOrigin({
      actionCode: mod.id,
      title: mod.name,
      costEN: mod.en,
      prompt: `Executar módulo ${mod.id}: ${mod.name} — ${mod.desc}`,
    });
    setSelectedModule(null);
  }

  return (
    <>
      <section className={`rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3 overflow-hidden shadow-sm ${paused ? 'marquee-paused' : ''}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
                CARD-E • ESTEIRA VISUAL
              </span>
              <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                Esteira Dupla Rotativa • 42 Módulos Priorizados (P1–P4)
              </h3>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Clique em qualquer módulo para inspecionar e executar via Motor Origin API
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="px-3 py-1 rounded-full text-[10px] font-mono font-bold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-500 transition"
            >
              {paused ? '▶ Retomar Esteira' : '⏸ Pausar Esteira'}
            </button>
            {(['all', 'Ativo', 'Beta', 'Dez', 'Jan'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLayerFilter(l)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition ${
                  layerFilter === l
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-500'
                }`}
              >
                {l === 'all' ? 'Todos (42)' : l}
              </button>
            ))}
          </div>
        </div>

        <div className="marquee-wrapper py-0.5">
          <div className="marquee-track-ltr">
            {[...topRow, ...topRow].map((m, idx) => {
              const locked = m.layer === 'Dez' || m.layer === 'Jan';
              return (
                <button
                  key={`${m.id}-top-${idx}`}
                  type="button"
                  onClick={() => setSelectedModule(m)}
                  className={`mx-2 shrink-0 w-72 text-left p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 transition flex flex-col justify-between ${locked ? 'future-shell' : ''}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                      <span className="text-indigo-600 dark:text-indigo-400 font-bold">{m.id} • {m.cat}</span>
                      <span className="px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-500 font-bold text-[9px]">{m.priority}</span>
                    </div>
                    <div className="font-bold text-xs mt-1.5 truncate text-slate-900 dark:text-white">{m.name}</div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">{m.desc}</p>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-[10px] font-mono">
                    <span className="text-amber-500 font-bold">⚡ {m.en} EN</span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
                      {locked ? `Em breve (${m.layer}) →` : 'Abrir Ficha →'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="marquee-wrapper py-0.5">
          <div className="marquee-track-rtl">
            {[...bottomRow, ...bottomRow].map((m, idx) => {
              const locked = m.layer === 'Dez' || m.layer === 'Jan';
              return (
                <button
                  key={`${m.id}-bot-${idx}`}
                  type="button"
                  onClick={() => setSelectedModule(m)}
                  className={`mx-2 shrink-0 w-72 text-left p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 transition flex flex-col justify-between ${locked ? 'future-shell' : ''}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                      <span className="text-indigo-600 dark:text-indigo-400 font-bold">{m.id} • {m.cat}</span>
                      <span className="px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-500 font-bold text-[9px]">{m.priority}</span>
                    </div>
                    <div className="font-bold text-xs mt-1.5 truncate text-slate-900 dark:text-white">{m.name}</div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">{m.desc}</p>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-[10px] font-mono">
                    <span className="text-amber-500 font-bold">⚡ {m.en} EN</span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
                      {locked ? `Em breve (${m.layer}) →` : 'Abrir Ficha →'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <Modal
        open={!!selectedModule}
        title={selectedModule ? `${selectedModule.id} • ${selectedModule.name}` : ''}
        onClose={() => setSelectedModule(null)}
      >
        {selectedModule && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-indigo-500 font-bold">{selectedModule.cat} • {selectedModule.priority}</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-500 font-bold">{selectedModule.layer}</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{selectedModule.desc}</p>
            <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-between text-xs font-mono">
              <span>Consumo por execução</span>
              <span className="text-amber-500 font-bold">⚡ {selectedModule.en} EN • Margem 10x</span>
            </div>
            <button
              type="button"
              disabled={executing}
              onClick={() => void runModule(selectedModule)}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold text-xs"
            >
              {executing
                ? 'Executando no Motor Origin...'
                : selectedModule.layer === 'Dez' || selectedModule.layer === 'Jan'
                  ? `Em Desenvolvimento (${selectedModule.layer}) • Bloqueado`
                  : `Executar Módulo Agora (-${selectedModule.en} EN)`}
            </button>
          </div>
        )}
      </Modal>
    </>
  );
}
