import { BORDERS, COLORS, TYPOGRAPHY } from '@/design-system/tokens';

export interface TelemetryBarProps {
  energyBalance?: number;
  openTickets?: number;
}

export function TelemetryBar({ energyBalance = 4820, openTickets = 2 }: TelemetryBarProps) {
  return (
    <div className={`${COLORS.surface.card} ${BORDERS.width.thin} ${BORDERS.color.default} ${BORDERS.radius['2xl']} flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs`}>
      <div className="flex items-center gap-3">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />
        <span className="font-extrabold">Sala na Nuvem Ao Vivo</span>
        <span className="text-slate-500">☁️ 4 Na Nuvem • 📍 2 Em Campo</span>
      </div>
      <div className={`${TYPOGRAPHY.fontFamily.mono} flex items-center gap-4 font-bold`}>
        <span className="text-amber-500">⚡ {energyBalance.toLocaleString('pt-BR')} EN</span>
        <span className="text-rose-500">🚨 {openTickets} Chamados SLA</span>
      </div>
    </div>
  );
}
