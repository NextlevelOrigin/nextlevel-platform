import { HeroMarquee } from '@/components/office/HeroMarquee';
import { TelemetryBar } from '@/components/office/TelemetryBar';
import { BentoCards } from '@/components/office/BentoCards';
import { LivingCardsShowcase } from '@/components/office/LivingCardsShowcase';
import { DepartmentGrid } from '@/components/departments/DepartmentGrid';

export default function AgenciaOfficePage() {
  return (
    <div className="space-y-6">
      <HeroMarquee />
      <TelemetryBar />
      <BentoCards />
      <LivingCardsShowcase />
      <DepartmentGrid />
    </div>
  );
}
