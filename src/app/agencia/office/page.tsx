import { getAgencySession } from '@/lib/auth/session';
import { HeroMarquee } from '@/components/office/HeroMarquee';
import { TelemetryBar } from '@/components/office/TelemetryBar';
import { BentoCards } from '@/components/office/BentoCards';
import { LivingCardsShowcase } from '@/components/office/LivingCardsShowcase';
import { DepartmentGrid } from '@/components/departments/DepartmentGrid';
import { ModulesMarquee } from '@/components/modules/ModulesMarquee';

export default async function AgenciaOfficePage() {
  const session = await getAgencySession();
  const role = session?.role ?? 'owner';
  const isBoss = role === 'owner' || role === 'finance' || role === 'nextlevel_master';

  return (
    <div className="view-enter space-y-6">
      <HeroMarquee />

      {isBoss && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-indigo-500/15 border border-amber-500/30 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-mono font-black text-[10px]">
              INSPEÇÃO EXECUTIVA
            </span>
            <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
              30 Clientes Up Clips ativos • 18 convertidos Plano D397 • MRR R$ 184.200 • Margem Tokens 10.4x
            </div>
          </div>
        </div>
      )}

      <TelemetryBar />
      <BentoCards />
      <LivingCardsShowcase />
      {role !== 'client' && <DepartmentGrid />}
      <ModulesMarquee />
    </div>
  );
}
