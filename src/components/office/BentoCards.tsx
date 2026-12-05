import { BORDERS, COLORS, GRADIENTS } from '@/design-system/tokens';

export function BentoCards() {
  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div className={`${GRADIENTS.departments.trafego} ${BORDERS.radius['3xl']} p-6 text-white shadow-lg`}>
        <div className="text-[10px] font-mono uppercase tracking-widest opacity-80">DEPT-01 • TRÁFEGO PAGO</div>
        <h3 className="mt-1 text-xl font-black">Escala &amp; Mídia (30 Contas)</h3>
        <p className="mt-1 text-xs opacity-90">ROAS médio consolidado de 6.4x com 4 contas prontas para escala.</p>
      </div>
      <div className={`${GRADIENTS.departments.finops} ${BORDERS.radius['3xl']} p-6 text-white shadow-lg`}>
        <div className="text-[10px] font-mono uppercase tracking-widest opacity-80">DEPT-03 • FINOPS</div>
        <h3 className="mt-1 text-xl font-black">Caixa, Régua PIX &amp; Energy EN</h3>
        <p className="mt-1 text-xs opacity-90">MRR de R$ 184.200 com 98.6% de adimplência no turno.</p>
      </div>
      <div className={`${COLORS.surface.card} ${BORDERS.width.thin} ${BORDERS.color.default} ${BORDERS.radius['3xl']} p-6`}>
        <div className="text-[10px] font-mono font-bold uppercase text-amber-500">DEPT-04 &amp; 05 • CAMPO &amp; SLA</div>
        <h3 className="mt-1 text-xl font-black">Operação &amp; Anti-WhatsApp</h3>
        <p className="mt-1 text-xs text-slate-500">Equipes em campo sincronizadas com SLA médio de 14 minutos.</p>
      </div>
      <div className={`${GRADIENTS.departments.expansaoAllInOne} ${BORDERS.radius['3xl']} p-6 text-white shadow-lg`}>
        <div className="text-[10px] font-mono uppercase tracking-widest opacity-80">DEPT-06 • EXPANSÃO</div>
        <h3 className="mt-1 text-xl font-black">Ecossistema NextLevel All-in-One</h3>
        <p className="mt-1 text-xs opacity-90">18 de 30 contas convertidas com automações Origin ativas.</p>
      </div>
    </section>
  );
}
