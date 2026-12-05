'use client';

import { useState } from 'react';
import { Cpu } from 'lucide-react';
import { useOriginEngine } from '@/components/shared/OriginEngineProvider';
import { ModulesMarquee } from '@/components/modules/ModulesMarquee';

const QUICK_PROMPTS = [
  'Auditar ROAS das 30 contas Up Clips e preparar pacote de upgrade Plano D397',
  'Gerar régua de cobrança PIX/Boleto para vencimentos D+0 e calcular margem 10x',
  'Criar estrutura de LP de alta conversão para captação de clientes NextLevel Commerce',
];

export default function AgenciaAgentsPage() {
  const [prompt, setPrompt] = useState(QUICK_PROMPTS[0] ?? '');
  const { energyBalance, tokensBalance, executeOrigin, executing, logs } = useOriginEngine();

  async function handleRun() {
    await executeOrigin({
      actionCode: 'ORCH-CORE',
      title: 'Orquestração Multi-Agente',
      costEN: 120,
      prompt,
    });
  }

  return (
    <div className="view-enter space-y-6">
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white border border-indigo-500/30 shadow-2xl">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto space-y-3">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-indigo-500 via-violet-500 to-fuchsia-500 flex items-center justify-center neuron-core shadow-xl">
            <Cpu className="w-8 h-8 text-white" />
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[11px] font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            ORQUESTRADOR ORIGIN ATIVO • SALDO: ⚡ {energyBalance.toLocaleString('pt-BR')} EN | 🪙 {(tokensBalance / 1000).toFixed(1)}k TK
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Núcleo Agêntico Centralizado</h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Orquestração proprietária para NextLevel Commerce e Up Clips. Execute fluxos multi-departamento via API com raciocínio auditável em 4 etapas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-7">
          {[
            { t: '1. Contexto & Permissão', d: 'Lê perfil logado, check-in ☁️/📍 e contas ativas' },
            { t: '2. Roteamento Agêntico', d: 'Seleciona especialistas de Tráfego, CRO e FinOps' },
            { t: '3. Execução & Energy EN', d: 'Debita Energy EN / Tokens TK no Neon com margem 10x' },
            { t: '4. Entrega & Aprovação', d: 'Gera plano acionável ou aprovação em 1 clique' },
          ].map((s) => (
            <div key={s.t} className="p-4 rounded-2xl border bg-indigo-500/15 border-indigo-400/40">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>{s.t}</span>
                <span className="text-emerald-400">✓</span>
              </div>
              <p className="text-[11px] text-slate-300 mt-1">{s.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 max-w-3xl mx-auto space-y-3">
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="flex-1 px-4 py-3 rounded-2xl bg-white/10 border border-white/20 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-400"
            />
            <button
              type="button"
              disabled={executing}
              onClick={() => void handleRun()}
              className="px-6 py-3 rounded-2xl bg-indigo-500 hover:bg-indigo-400 disabled:opacity-60 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-indigo-500/30 shrink-0"
            >
              {executing ? 'Executando...' : 'Executar Fluxo (-120 EN)'}
            </button>
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp}
                type="button"
                onClick={() => setPrompt(qp)}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] text-slate-200 transition"
              >
                ⚡ {qp.slice(0, 56)}...
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 max-w-3xl mx-auto p-4 rounded-2xl bg-black/40 border border-white/10 font-mono text-xs space-y-1.5 text-emerald-300">
          <div className="text-[10px] text-slate-400 uppercase">Telemetria Real • /api/origin/execute</div>
          {logs.slice(0, 5).map((l) => (
            <div key={l.id}>
              [{l.timestamp}] {l.actionCode} (-{l.costEN} EN): {l.summary}
            </div>
          ))}
        </div>
      </div>

      <ModulesMarquee />
    </div>
  );
}
