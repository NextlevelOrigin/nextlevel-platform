'use client';

import { useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import type { AgencyRole, AuthenticatedUserDTO } from '@/lib/auth/login-action';
import { OriginEngineProvider, useOriginEngine } from './OriginEngineProvider';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export interface AgenciaShellProps {
  initialRole: AgencyRole;
  initialSession?: AuthenticatedUserDTO | null;
  children: ReactNode;
}

function AgenciaShellInner({ initialRole, children }: { initialRole: AgencyRole; children: ReactNode }) {
  const pathname = usePathname();
  const [role, setRole] = useState<AgencyRole>(initialRole);
  const { energyBalance, tokensBalance } = useOriginEngine();

  if (pathname === '/agencia/login') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50 text-slate-900 dark:bg-[#070b14] dark:text-slate-100 transition-colors duration-200">
      <Sidebar role={role} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar role={role} onRoleChange={setRole} energyBalance={energyBalance} tokensBalance={tokensBalance} />
        <main className="flex-1 p-4 lg:p-6 pb-20 max-w-[1680px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}

export function AgenciaShell({ initialRole, initialSession = null, children }: AgenciaShellProps) {
  return (
    <OriginEngineProvider initialSession={initialSession}>
      <AgenciaShellInner initialRole={initialRole}>{children}</AgenciaShellInner>
    </OriginEngineProvider>
  );
}
