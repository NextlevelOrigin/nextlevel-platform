'use client';

import { useState } from 'react';
import { useOriginEngine } from '@/components/shared/OriginEngineProvider';

const TEAM_CARDS = [
  { name: 'Rafael Duarte', role: 'Tráfego Pago (30 Contas)', mode: 'field' },
  { name: 'Camila Torres', role: 'Funis & CRO', mode: 'cloud' },
  { name: 'Helena Castro', role: 'FinOps & Margem 10x', mode: 'cloud' },
  { name: 'Lucas Moura', role: 'Captação & Campo', mode: 'field' },
];

export function TelemetryBar() {
  const [expanded, setExpanded] = useState(true);
  const [msgInput, setMsgInput] = useState('');
  const { notify } = useOriginEngine();
  const [events, setEvents] = useState([
    { time: '09:42', actor: 'Henrique Valença (CEO)', badge: 'DIRETORIA', text: 'Meta do turno: priorizar upgrade D397 nas contas com ROAS > 6.5x.' },
    { time: '09:35', actor: 'Clínica Vitale (Cliente)', badge: 'CLIENTE', text: 'Aprovamos os criativos em 1 clique! Pode subir campanha.' },
    { time: '09:20', actor: 'Rafael Duarte (Campo 📍)', badge: 'EM CAMPO', text: 'Captação concluída no Grupo Solaris. Arquivos subindo para edição.' },
  ]);

  function sendMsg() {
    const txt = msgInput.trim();
    if (!txt) return;
    setEvents((prev) => [{ time: 'Agora', actor: 'Você', badge: 'AO VIVO', text: txt }, ...prev]);
    setMsgInput('');
    notify('Sala na Nuvem', 'Mensagem enviada ao vivo para a equipe.');
  }

  return (
    <section className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-indigo-500/30 space-y-4 shadow-sm transition-colors">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
            Sala na Nuvem Multinível • Conexão Direta Cliente ↔ Equipe ↔ Diretoria
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setEvents((prev) => [
                { time: 'Agora', actor: 'Diretoria', badge: 'DIRETORIA', text: 'Prioridade executiva acionada na carteira Up Clips.' },
                ...prev,
              ]);
              notify('Prioridade Diretoria', 'Alerta enviado para toda a sala.');
            }}
            className="px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-black transition hover:bg-amber-400"
          >
            ⚡ Prioridade Diretoria
          </button>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            {expanded ? 'Modo Resumido ↑' : 'Expandir Sala ↓'}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 grid grid-cols-2 gap-2">
            {TEAM_CARDS.map((m) => (
              <button
                key={m.name}
                type="button"
                onClick={() => {
                  setEvents((prev) => [
                    { time: 'Agora', actor: 'Diretoria', badge: 'CHAMADA', text: `Chamou ${m.name} para alinhamento rápido na Sala.` },
                    ...prev,
                  ]);
                  notify(`Chamada enviada`, `${m.name} notificado na Sala na Nuvem.`);
                }}
                className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/70 hover:border-indigo-500 text-left transition"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900 dark:text-white truncate">{m.name.split(' ')[0]}</span>
                  <span>{m.mode === 'field' ? '📍' : '☁️'}</span>
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{m.role}</div>
                <div className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 mt-1">Chamar na sala →</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 space-y-2">
            <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
              {events.map((ev, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-start justify-between gap-2 text-xs">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      [{ev.time}] {ev.actor}:
                    </span>
                    <span className="text-slate-700 dark:text-slate-200 ml-1">{ev.text}</span>
                  </div>
                  <span className="shrink-0 px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono text-[9px] font-bold">
                    {ev.badge}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={msgInput}
                onChange={(e) => setMsgInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') sendMsg();
                }}
                placeholder="Enviar chamado ou atualização ao vivo na sala..."
                className="flex-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
              <button
                type="button"
                onClick={sendMsg}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
              >
                Enviar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
