'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { DepartmentItem } from '@/lib/agency/catalog';
import { useOriginEngine } from '@/components/shared/OriginEngineProvider';

export function DepartmentDetailClient({ department }: { department: DepartmentItem }) {
  const [subTab, setSubTab] = useState(0);
  const [copilotPrompt, setCopilotPrompt] = useState('');
  const [copilotAnswer, setCopilotAnswer] = useState<string | null>(null);
  const { executeOrigin, notify, executing } = useOriginEngine();

  const locked = department.layer === 'Dez' || department.layer === 'Jan';

  async function runTask(title: string, costEN: number) {
    if (locked) {
      notify(`Casca (${department.layer})`, `${title} previsto para rollout futuro — 0 EN debitados.`);
      return;
    }
    await executeOrigin({
      actionCode: department.code,
      title,
      costEN,
      prompt: `${department.title}: ${title}`,
    });
  }

  async function runCopilot() {
    const q = copilotPrompt.trim() || `Otimizar fila de ${department.title}`;
    if (locked) {
      setCopilotAnswer(`Casca prevista para ${department.layer}: "${q}" será executada no rollout sem custo agora.`);
      return;
    }
    const res = await executeOrigin({
      actionCode: `${department.code}-COPILOT`,
      title: `Copiloto ${department.code}`,
      costEN: 25,
      prompt: q,
    });
    if (res.ok) {
      setCopilotAnswer(res.summary);
    }
  }

  return (
    <div className="view-enter space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/agencia/shopify-hub"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold hover:border-indigo-500 transition"
        >
          ← Voltar ao Panorama
        </Link>
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          <span>Agent Origin</span>
          <span>/</span>
          <span className="text-indigo-500 font-bold">{department.code}</span>
        </div>
      </div>

      <div className={`rounded-3xl bg-gradient-to-br ${department.gradient} p-6 sm:p-8 text-white shadow-xl ${locked ? 'future-shell' : ''}`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-black/25">{department.tag}</span>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/15">{department.layer}</span>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/15">Líder: {department.owner}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">{department.title}</h2>
            <p className="text-sm text-white/90 leading-relaxed">{department.summary}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="p-4 rounded-2xl bg-black/25 backdrop-blur-xs border border-white/15">
              <div className="text-[11px] text-white/75">{department.metricLabel}</div>
              <div className="text-2xl font-black mt-0.5">{department.metricValue}</div>
            </div>
            <div className="p-4 rounded-2xl bg-black/25 backdrop-blur-xs border border-white/15">
              <div className="text-[11px] text-white/75">Custo Origin</div>
              <div className="text-lg font-mono font-black mt-1">⚡ {department.energyCost}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {department.subTabs.map((tab, idx) => (
          <button
            key={tab}
            type="button"
            onClick={() => setSubTab(idx)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              subTab === idx
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          <h3 className="font-bold text-sm uppercase tracking-wider text-slate-500">
            Execuções &amp; Fila do Departamento ({department.subTabs[subTab] ?? 'Geral'})
          </h3>
          {department.tasks.map((task) => (
            <div
              key={task.title}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="font-bold text-sm text-slate-900 dark:text-white">{task.title}</div>
                <div className="text-xs text-slate-500 mt-0.5">
                  Status: <span className="text-indigo-500 font-semibold">{task.status}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-500 font-mono text-xs font-bold">
                  ⚡ {task.energy}
                </span>
                <button
                  type="button"
                  disabled={executing}
                  onClick={() => void runTask(task.title, task.costEN)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    locked ? 'bg-zinc-700 text-zinc-200' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  }`}
                >
                  {locked ? `Previsto ${department.layer}` : 'Acionar Origin'}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center gap-2 font-bold text-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
            <span>Copiloto Origin • {department.title}</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Contexto isolado em <strong>{department.title}</strong> conectado ao Motor Origin API.
          </p>
          <div className="space-y-2">
            <input
              type="text"
              value={copilotPrompt}
              onChange={(e) => setCopilotPrompt(e.target.value)}
              placeholder={`Pergunte ao Origin sobre ${department.title}...`}
              className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:border-indigo-500"
            />
            <button
              type="button"
              disabled={executing}
              onClick={() => void runCopilot()}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold text-xs transition"
            >
              {executing ? 'Consultando API...' : 'Consultar Copiloto do Assunto (-25 EN)'}
            </button>
          </div>
          {copilotAnswer && (
            <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
              <div className="text-[10px] font-mono font-bold text-indigo-500 mb-1">RESPOSTA ORIGIN • {department.code}</div>
              {copilotAnswer}
            </div>
          )}
          <button
            type="button"
            disabled={executing}
            onClick={() => void runTask(`Otimização completa em ${department.title}`, 60)}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-xs shadow-lg shadow-indigo-500/25"
          >
            Rodar Otimização Automática (-60 EN)
          </button>
        </div>
      </div>
    </div>
  );
}
