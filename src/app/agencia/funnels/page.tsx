'use client';

import { useOriginEngine } from '@/components/shared/OriginEngineProvider';

const FUNNELS = [
  { name: 'Funil Conversão Plano All-in-One D397', visits: '14.820', conv: '24.8%', status: 'Ativo' },
  { name: 'LP Captação Diagnóstico Tráfego', visits: '22.410', conv: '18.2%', status: 'Ativo' },
  { name: 'Funil Upgrade & Recarga Energy EN', visits: '5.190', conv: '31.4%', status: 'Ativo' },
];

export default function AgenciaFunnelsPage() {
  const { executeOrigin, executing } = useOriginEngine();

  return (
    <div className="view-enter grid grid-cols-1 md:grid-cols-3 gap-4">
      {FUNNELS.map((f) => (
        <div key={f.name} className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-500">
            {f.status}
          </span>
          <h4 className="font-extrabold text-base">{f.name}</h4>
          <div className="flex justify-between text-xs font-mono pt-2 border-t border-slate-100 dark:border-slate-800">
            <span>Visitas: <strong>{f.visits}</strong></span>
            <span className="text-indigo-500 font-bold">Conv.: {f.conv}</span>
          </div>
          <button
            type="button"
            disabled={executing}
            onClick={() =>
              void executeOrigin({
                actionCode: 'ACT-09',
                title: `Teste A/B • ${f.name}`,
                costEN: 85,
                prompt: `Ativar variante A/B CRO em ${f.name}`,
              })
            }
            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
          >
            Ativar Teste A/B Origin (-85 EN)
          </button>
        </div>
      ))}
    </div>
  );
}
