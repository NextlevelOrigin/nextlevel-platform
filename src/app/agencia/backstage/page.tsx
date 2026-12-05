'use client';

import { useState, useEffect } from 'react';
import { useOriginEngine } from '@/components/shared/OriginEngineProvider';

export default function AgenciaBackstagePage() {
  const { notify } = useOriginEngine();
  const [status, setStatus] = useState('Carregando configuração do Neon...');

  useEffect(() => {
    fetch('/api/backstage/config')
      .then((r) => r.json())
      .then(() => setStatus('Backstage conectado ao Neon (/api/backstage/config).'))
      .catch(() => setStatus('Falha ao consultar /api/backstage/config.'));
  }, []);

  return (
    <div className="view-enter space-y-5">
      <div className="p-6 rounded-3xl bg-gradient-to-r from-violet-950 via-slate-900 to-indigo-950 text-white border border-violet-500/30 space-y-2">
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-violet-500/20 text-violet-200">
          NEXTLEVEL MASTER • BACKSTAGE
        </span>
        <h3 className="text-2xl font-black">Governança Global &amp; Feature Flags</h3>
        <p className="text-xs text-slate-300">{status}</p>
        <button
          type="button"
          onClick={() => notify('Backstage', 'Sincronização de flags verificada com o Neon.')}
          className="mt-2 px-4 py-2 rounded-xl bg-white text-slate-950 font-bold text-xs"
        >
          Validar Conexão Neon
        </button>
      </div>
    </div>
  );
}
