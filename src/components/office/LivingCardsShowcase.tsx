'use client';

import { useState, useEffect } from 'react';

export function LivingCardsShowcase() {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(32);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 4));
    }, 350);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <div className="space-y-6">
      {/* CARD-A: Origin Flow & Síntese do Turno */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-sky-500/15 text-sky-500">
              CARD-A • ORIGIN FLOW & SÍNTESE DO TURNO
            </span>
            <h3 className="font-extrabold text-base sm:text-lg mt-1">
              Linhagem de Automação & Boletim Vivo do Turno
            </h3>
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            {statusMsg ?? 'Dados Não-IA → Orquestração Origin'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="rounded-3xl p-5 bg-[#0c1220] text-white border border-slate-800 flex flex-col justify-between gap-4 shadow-xl">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-white/10 text-sky-300">
                Turno Ao Vivo → Origin Brief
              </span>
              <span className="text-[10px] font-mono text-emerald-400">● SÍNTESE PRONTA</span>
            </div>
            <div>
              <h4 className="font-black text-base">Briefing Executivo do Turno</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                &quot;30 contas Up Clips operando com ROAS 6.4x, 2 equipes em campo 📍 e 4 propostas D397 prontas para envio&quot;
              </p>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-2.5">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setPlaying((v) => !v)}
                  className="px-3.5 py-1.5 rounded-full bg-white text-slate-950 font-black text-xs flex items-center gap-1.5"
                >
                  <span>{playing ? '⏸ Pausar' : '▶ Ouvir Síntese'}</span>
                </button>
                <div className={`flex items-end gap-1 h-4 ${playing ? 'eq-playing' : ''}`}>
                  <span className="w-1 bg-sky-400 rounded-full h-2" />
                  <span className="w-1 bg-indigo-400 rounded-full h-4" />
                  <span className="w-1 bg-fuchsia-400 rounded-full h-3" />
                  <span className="w-1 bg-emerald-400 rounded-full h-2" />
                </div>
                <span className="text-[10px] font-mono text-slate-400">01:24</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl p-5 bg-[#0c1220] text-white border border-slate-800 flex flex-col justify-between gap-4 shadow-xl">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-white/10 text-amber-300">
                Meta/Google Ads → Origin Scale
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-500/25 text-indigo-200">
                Híbrido
              </span>
            </div>
            <div>
              <h4 className="font-black text-base">Fluxo Automático de Escala ROAS</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Detecta conjuntos com CPA &lt; R$ 24 e aplica reforço seguro de +18% sem resetar inteligência.
              </p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <span className="text-[11px] font-mono text-emerald-400">14 execuções hoje</span>
              <button
                type="button"
                onClick={() => setStatusMsg('Fluxo Automático de Escala ROAS disparado.')}
                className="px-4 py-2 rounded-full bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs transition"
              >
                Executar Fluxo →
              </button>
            </div>
          </div>

          <div className="rounded-3xl p-5 bg-[#0c1220] text-white border border-slate-800 flex flex-col justify-between gap-4 shadow-xl">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-white/10 text-emerald-300">
                Conciliação PIX → Régua D+0
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-500/25 text-indigo-200">
                Híbrido
              </span>
            </div>
            <div>
              <h4 className="font-black text-base">Fluxo Determinístico de Cobrança</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Cruza vencimentos D+0 com saldo de Energy EN e dispara lembretes personalizados em 1 clique.
              </p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <span className="text-[11px] font-mono text-slate-400">Adimplência 98.6%</span>
              <button
                type="button"
                onClick={() => setStatusMsg('Régua D+0 disparada com sucesso.')}
                className="px-4 py-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition"
              >
                Disparar Régua →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CARD-D: Grade Escalonada de Comando */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-violet-500/15 text-violet-500">
              CARD-D • GRADE ESCALONADA DE COMANDO
            </span>
            <h3 className="font-extrabold text-base sm:text-lg mt-1">
              Comando Central Origin & Acionamentos de Alta Velocidade
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-center pt-1">
          <div className="rounded-3xl p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
            <span className="text-[10px] font-mono font-bold text-amber-500 uppercase">OPERAÇÃO • SLA</span>
            <h4 className="font-extrabold text-base text-slate-900 dark:text-white">Triar Fila Anti-WhatsApp</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Converta solicitações em tarefas estruturadas com SLA de 14 min e atribuição automática.
            </p>
            <button
              type="button"
              onClick={() => setStatusMsg('Fila Anti-WhatsApp triada.')}
              className="px-4 py-2 rounded-full bg-slate-900 dark:bg-slate-800 text-white text-xs font-bold hover:bg-indigo-600 transition"
            >
              Triar Fila →
            </button>
          </div>

          <div className="rounded-3xl p-6 bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white shadow-2xl shadow-indigo-500/30 space-y-3 lg:-translate-y-3 border border-white/20">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-indigo-100">
              ORIGIN CORE • AO VIVO
            </span>
            <h4 className="font-black text-lg">Dispare Qualquer Fluxo Multi-Agente</h4>
            <p className="text-xs text-indigo-100 leading-relaxed">
              Cruze dados das contas, gere hipóteses determinísticas e aprove ações em 1 clique sem sair do escritório.
            </p>
            <button
              type="button"
              onClick={() => setStatusMsg('Orquestrador Origin pronto para execução.')}
              className="px-4 py-2.5 rounded-full bg-white text-slate-950 text-xs font-black hover:bg-indigo-50 transition"
            >
              Abrir Orquestrador →
            </button>
          </div>

          <div className="rounded-3xl p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
            <span className="text-[10px] font-mono font-bold text-emerald-500 uppercase">CONVERSÃO</span>
            <h4 className="font-extrabold text-base text-slate-900 dark:text-white">Publicar Variante A/B CRO</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ative testes split 50/50 nas páginas de captura com monitoramento contínuo de conversão.
            </p>
            <button
              type="button"
              onClick={() => setStatusMsg('Variante A/B publicada em split 50/50.')}
              className="px-4 py-2 rounded-full bg-slate-900 dark:bg-slate-800 text-white text-xs font-bold hover:bg-emerald-600 transition"
            >
              Abrir Funis →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
