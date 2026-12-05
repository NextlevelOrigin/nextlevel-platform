'use client';

import { useOriginEngine } from '@/components/shared/OriginEngineProvider';

const INVOICES = [
  { client: 'Grupo Solaris', plan: 'All-in-One D397 + Tráfego', value: 'R$ 6.800', method: 'PIX Automático', status: 'Liquidado D+0' },
  { client: 'Clínica Vitale', plan: 'Up Clips + Upgrade D397', value: 'R$ 4.950', method: 'PIX Automático', status: 'Vence Hoje (D+0)' },
  { client: 'Rede OdontoPrime', plan: 'All-in-One D397', value: 'R$ 7.400', method: 'Boleto Registrado', status: 'Liquidado' },
  { client: 'Instituto BellaForma', plan: 'Up Clips Performance', value: 'R$ 3.900', method: 'PIX Automático', status: 'Lembrete D-3 Enviado' },
];

export default function AgenciaBillingPage() {
  const { executeOrigin, executing } = useOriginEngine();

  return (
    <div className="view-enter space-y-5">
      <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-extrabold text-base">Régua de Cobrança Automática PIX / Boleto</h3>
          <p className="text-xs text-slate-500">Inadimplência atual: 1.4% • Conciliação automática com carteira Energy EN</p>
        </div>
        <button
          type="button"
          disabled={executing}
          onClick={() =>
            void executeOrigin({
              actionCode: 'ACT-02',
              title: 'Régua PIX/Boleto D+0',
              costEN: 40,
              prompt: 'Disparar régua de cobrança PIX/Boleto D+0 com conciliação',
            })
          }
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
        >
          Disparar Régua D+0 Agora (-40 EN)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {INVOICES.map((inv) => (
          <div key={inv.client} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
            <div>
              <div className="font-bold text-sm">{inv.client}</div>
              <div className="text-xs text-slate-500">{inv.plan} • {inv.method}</div>
            </div>
            <div className="text-right">
              <div className="font-mono font-black text-sm text-emerald-500">{inv.value}</div>
              <div className="text-[10px] font-mono text-slate-400">{inv.status}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
