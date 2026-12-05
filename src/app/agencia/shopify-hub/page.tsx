import { HeroMarquee } from '@/components/office/HeroMarquee';
import { DepartmentGrid } from '@/components/departments/DepartmentGrid';
import { ModulesMarquee } from '@/components/modules/ModulesMarquee';

export default function AgenciaShopifyHubPage() {
  return (
    <div className="view-enter space-y-6">
      <HeroMarquee />
      <DepartmentGrid />
      <ModulesMarquee />
    </div>
  );
}
