'use client';

import { useState } from 'react';
import { useOriginEngine } from '@/components/shared/OriginEngineProvider';

export default function AgenciaClientPortalPage() {
  const { energyBalance, executeOrigin, rechargeEnergy, executing } = useOriginEngine();
  const [approvals, setApprovals] = useState([
    { id: 'APR-01', title: 'Pacote 6 Criativos — Campanha Avaliação VIP', dept: 'Tráfego Pago & Criativo', impact: 'Est. +28% CTR', approved: false },
    { id: 'APR-02', title: 'Nova Headline Página Principal (Foco Agendamento)', dept: 'Funis & Landing Pages', impact: 'Est. +4.2% Conv.', approved: false },
    { id: 'APR-03', title: 'Realocação R$ 1.200 para Conjunto Vencedor', dept: 'Tráfego Pago', impact: 'ROAS 6.9x', approved: true },
  ]);

  async function approveItem(id: string, title: string) {
    const res = await executeOrigin({
      actionCode: 'ACT-15',
      title: `Aprovação 1-Clique: ${title}`,
      costEN: 20,
      prompt: `Cliente aprovou entrega ${id} (${title})`,
    });
    if (res.ok) {
      setApprovals((prev) => prev.map((a) => (a.id === id ? { ...a, approved: true } : a)));
    }
  }

  return (
    <div className="view-enter space-y-6">
      <div className="p-6 rounded-3xl bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-700 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest bg-black/25 px-2.5 py-1 rounded-full">
            Portal do Cliente • Resultados &amp; Aprovações
          </span>
          <h3 className="text-2xl font-black mt-2">Clínica Vitale • Departamentos Contratados</h3>
          <p className="text-xs text-white/85 mt-1">
            Tráfego Pago Ativo • Funis &amp; LPs • Aprovações em 1 Clique sem ruído de WhatsApp
          </p>
        </div>
        <div className="p-3.5 rounded-2xl bg-black/25 backdrop-blur-xs border border-white/15 font-mono text-xs">
          <div>Saldo Energy: <strong>⚡ {energyBalance.toLocaleString('pt-BR')} EN</strong></div>
          <button
            type="button"
            onClick={() => rechargeEnergy(2500)}
            className="mt-2 w-full py-1.5 px-3 rounded-xl bg-amber-400 text-slate-950 font-black"
          >
            Recarregar +2.500 EN
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {approvals.map((ap) => (
          <div key={ap.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-3">
            <div>
              <span className="text-[10px] font-mono text-indigo-500 font-bold">{ap.dept}</span>
              <h5 className="font-bold text-sm mt-1">{ap.title}</h5>
              <div className="text-xs text-emerald-500 font-mono mt-1">{ap.impact}</div>
            </div>
            <button
              type="button"
              disabled={ap.approved || executing}
              onClick={() => void approveItem(ap.id, ap.title)}
              className={`w-full py-2.5 rounded-xl text-xs font-bold transition ${
                ap.approved
                  ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              {ap.approved ? '✓ Aprovado e Publicado' : 'Aprovar em 1 Clique (-20 EN)'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
