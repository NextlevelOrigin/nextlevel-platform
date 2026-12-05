import { notFound } from 'next/navigation';
import { DEPARTMENTS } from '@/lib/agency/catalog';
import { DepartmentDetailClient } from '@/components/departments/DepartmentDetailClient';

export default async function AgenciaDepartmentDetailPage({
  params,
}: {
  params: Promise<{ deptId: string }>;
}) {
  const { deptId } = await params;
  const department = DEPARTMENTS.find((d) => d.id === deptId);
  if (!department) {
    notFound();
  }
  return <DepartmentDetailClient department={department} />;
}
