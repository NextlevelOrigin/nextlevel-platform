import type { ReactNode } from 'react';
import { getAgencySession } from '@/lib/auth/session';
import { AgenciaShell } from '@/components/shared/AgenciaShell';

export default async function AgenciaLayout({ children }: { children: ReactNode }) {
  const session = await getAgencySession();
  const initialRole = session?.role ?? 'owner';

  return <AgenciaShell initialRole={initialRole}>{children}</AgenciaShell>;
}
