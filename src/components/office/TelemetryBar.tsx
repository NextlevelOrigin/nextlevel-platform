'use client';

import { useState } from 'react';

export function TelemetryBar() {
  const [expanded, setExpanded] = useState(false);
  const [events, setEvents] = useState([
    { actor: 'Rafael (Tráfego)', text: 'Aplicou +20% de verba nos conjuntos ROAS > 6.5x (4 contas).' },
    { actor: 'Helena (FinOps)', text: 'Régua PIX D+0 conciliada • 98.6% de adimplência no turno.' },
    { actor: 'Origin Core', text: '18 de 30 contas ativas no Plano NextLevel All-in-One D397.' },
  ]);
  const latest = events[0];

  function handleQuickCall() {
    setEvents((prev) => [
      { actor: 'Diretoria', text: 'Acionou o time para alinhamento rápido na Sala na Nuvem.' },
      ...prev,
    ]);
    setExpanded(true);
  }

  return (
    <section className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-900 border border-indigo-500/30 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
          <span className="text-xs font-extrabold shrink-0 text-slate-900 dark:text-white">Sala na Nuvem Ao Vivo:</span>
          <span className="text-xs text-slate-500 dark:text-slate-300 truncate">
            {latest ? `${latest.actor}: ${latest.text}` : 'Equipe conectada'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold transition"
          >
            Abrir Chamado
          </button>
          <button
            type="button"
            onClick={handleQuickCall}
            className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition"
          >
            Acionar Time Agora
          </button>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition"
          >
            {expanded ? 'Recolher Sala ↑' : 'Expandir Sala ↓'}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
          {events.map((ev, idx) => (
            <div key={idx} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-xs flex items-center justify-between gap-2">
              <div>
                <strong className="text-indigo-500">{ev.actor}:</strong>{' '}
                <span className="text-slate-700 dark:text-slate-200">{ev.text}</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-500 shrink-0">AO VIVO</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
