import { DEPARTMENTS } from '@/lib/agency/catalog';
import { DominoDeck } from '@/components/shared/DominoDeck';
import { DepartmentCard } from './DepartmentCard';

export function DepartmentGrid() {
  return (
    <DominoDeck>
      {DEPARTMENTS.map((dept) => (
        <DepartmentCard key={dept.id} dept={dept} />
      ))}
    </DominoDeck>
  );
}
