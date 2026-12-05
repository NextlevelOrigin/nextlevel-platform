import Link from 'next/link';
import { BORDERS, COLORS, GRADIENTS } from '@/design-system/tokens';

export function LivingCardsShowcase() {
  return (
    <section className="grid grid-cols-1 items-center gap-4 lg:grid-cols-3">
      <div className={`${COLORS.surface.card} ${BORDERS.width.thin} ${BORDERS.color.default} ${BORDERS.radius['3xl']} space-y-3 p-5`}>
        <span className="text-[10px] font-mono font-bold uppercase text-sky-500">OPERAÇÃO • SLA</span>
        <h4 className="text-lg font-black">Triar Fila Anti-WhatsApp</h4>
        <p className="text-xs text-slate-500">Converta solicitações em tarefas estruturadas com SLA de 14 min.</p>
        <Link href="/agencia/actions-20" className="inline-block rounded-full bg-slate-900 px-4 py-2 text-xs font-black text-white dark:bg-white dark:text-slate-950">
          Triar Fila →
        </Link>
      </div>

      <div className={`${GRADIENTS.brand} ${BORDERS.radius['3xl']} space-y-3 border border-white/20 p-6 text-white shadow-2xl lg:-translate-y-2`}>
        <span className="rounded-full bg-black/25 px-2.5 py-0.5 text-[10px] font-mono font-bold">ORIGIN CORE • AO VIVO</span>
        <h4 className="text-xl font-black">Dispare Qualquer Fluxo Multi-Agente</h4>
        <p className="text-xs text-white/90">Cruze dados das contas, gere hipóteses e aprove ações em 1 clique.</p>
        <Link href="/agencia/agents" className="inline-block rounded-full bg-white px-5 py-2 text-xs font-black text-slate-950">
          Abrir Orquestrador →
        </Link>
      </div>

      <div className={`${COLORS.surface.card} ${BORDERS.width.thin} ${BORDERS.color.default} ${BORDERS.radius['3xl']} space-y-3 p-5`}>
        <span className="text-[10px] font-mono font-bold uppercase text-amber-500">CONVERSÃO</span>
        <h4 className="text-lg font-black">Publicar Variante A/B CRO</h4>
        <p className="text-xs text-slate-500">Ative testes split 50/50 nas páginas de captura.</p>
        <Link href="/agencia/funnels" className="inline-block rounded-full bg-slate-900 px-4 py-2 text-xs font-black text-white dark:bg-white dark:text-slate-950">
          Abrir Funis →
        </Link>
      </div>
    </section>
  );
}
