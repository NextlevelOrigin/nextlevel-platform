'use client';

import { useState } from 'react';

export function BentoCards() {
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-500/15 text-indigo-500">
            CARD-C • BENTO EXECUTIVO 2×2
          </span>
          <h3 className="font-extrabold text-base sm:text-lg mt-1">
            Pilares Estratégicos em Tempo Real • Visão Diretoria & Escala
          </h3>
        </div>
        <span className="text-[11px] font-mono text-slate-400">
          {notice ?? 'Telemetria viva • 30 Contas Up Clips'}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-3xl p-5 sm:p-6 bg-gradient-to-br from-indigo-950 via-slate-900 to-blue-950 text-white border border-indigo-500/30 flex flex-col justify-between gap-4 shadow-lg">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-300">DEPT-01 • TRÁFEGO PAGO</span>
              <h4 className="text-xl font-black mt-0.5">Escala & Mídia (30 Contas)</h4>
              <p className="text-xs text-slate-300 mt-1">ROAS consolidado de 6.4x com 4 contas prontas para escala de +20%.</p>
            </div>
            <button
              type="button"
              onClick={() => setNotice('Escala +20% aplicada nas 4 contas vencedoras (-120 EN).')}
              className="shrink-0 px-3.5 py-2 rounded-full bg-white text-slate-950 font-black text-xs hover:bg-indigo-100 transition"
            >
              Escalar +20% →
            </button>
          </div>
          <div className="p-3.5 rounded-2xl bg-black/35 border border-white/10 grid grid-cols-3 gap-2 text-xs font-mono">
            <div><span className="text-[10px] text-slate-400 block">ROAS Médio</span><strong className="text-emerald-400 text-sm">6.4x</strong></div>
            <div><span className="text-[10px] text-slate-400 block">CPA Carteira</span><strong className="text-white text-sm">R$ 22,40</strong></div>
            <div><span className="text-[10px] text-slate-400 block">Contas Top</span><strong className="text-amber-400 text-sm">4 Prontas</strong></div>
          </div>
        </div>

        <div className="rounded-3xl p-5 sm:p-6 bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 text-white border border-emerald-500/30 flex flex-col justify-between gap-4 shadow-lg">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-300">DEPT-03 • FINOPS & MARGEM 10X</span>
              <h4 className="text-xl font-black mt-0.5">Caixa, Régua PIX & Energy EN</h4>
              <p className="text-xs text-slate-300 mt-1">MRR de R$ 184.200 com 98.6% de adimplência e margem operacional 10.4x.</p>
            </div>
            <button
              type="button"
              onClick={() => setNotice('Régua PIX D+0 disparada para faturas em aberto.')}
              className="shrink-0 px-3.5 py-2 rounded-full bg-emerald-400 text-slate-950 font-black text-xs hover:bg-emerald-300 transition"
            >
              Régua D+0 →
            </button>
          </div>
          <div className="p-3.5 rounded-2xl bg-black/35 border border-white/10 grid grid-cols-3 gap-2 text-xs font-mono">
            <div><span className="text-[10px] text-slate-400 block">MRR Ativo</span><strong className="text-emerald-400 text-sm">R$ 184k</strong></div>
            <div><span className="text-[10px] text-slate-400 block">Margem TK</span><strong className="text-amber-300 text-sm">10.4x</strong></div>
            <div><span className="text-[10px] text-slate-400 block">Saldo EN</span><strong className="text-sky-300 text-sm">4.820</strong></div>
          </div>
        </div>

        <div className="rounded-3xl p-5 sm:p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-4 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500 font-bold">DEPT-04 & 05 • CAMPO 📍 & SLA</span>
              <h4 className="text-xl font-black mt-0.5 text-slate-900 dark:text-white">Operação & Anti-WhatsApp</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">2 equipes externas em captação presencial e SLA médio de 14 minutos.</p>
            </div>
            <button
              type="button"
              onClick={() => setNotice('Check-in ☁️/📍 registrado no turno atual.')}
              className="shrink-0 px-3.5 py-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-black text-xs transition"
            >
              Check-in ☁️/📍
            </button>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70 flex items-center justify-between text-xs">
            <span>Bastão ativo: <strong>3 pendências</strong></span>
            <span className="font-mono font-bold text-emerald-500">SLA 14 min</span>
          </div>
        </div>

        <div className="rounded-3xl p-5 sm:p-6 bg-gradient-to-br from-violet-950 via-purple-950 to-fuchsia-950 text-white border border-fuchsia-500/30 flex flex-col justify-between gap-4 shadow-lg">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-fuchsia-300">DEPT-06 • NEXTLEVEL COMMERCE</span>
              <h4 className="text-xl font-black mt-0.5">Expansão Plano All-in-One D397</h4>
              <p className="text-xs text-slate-300 mt-1">18 de 30 clientes migrados • 4 contas maduras para fechar upgrade hoje.</p>
            </div>
            <button
              type="button"
              onClick={() => setNotice('Proposta D397 preparada para as 4 contas maduras.')}
              className="shrink-0 px-3.5 py-2 rounded-full bg-white text-slate-950 font-black text-xs hover:bg-fuchsia-100 transition"
            >
              Proposta D397 →
            </button>
          </div>
          <div className="p-3.5 rounded-2xl bg-black/35 border border-white/10 flex items-center justify-between text-xs font-mono">
            <span>Adesão: <strong className="text-fuchsia-300">60% (18/30)</strong></span>
            <span className="text-emerald-400 font-bold">Pipeline +R$ 15,8k</span>
          </div>
        </div>
      </div>
    </section>
  );
}
