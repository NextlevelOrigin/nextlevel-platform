'use client';

import { useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { COLORS } from '@/design-system/tokens';
import type { AgencyRole } from '@/lib/auth/login-action';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export interface AgenciaShellProps {
  initialRole: AgencyRole;
  children: ReactNode;
}

export function AgenciaShell({ initialRole, children }: AgenciaShellProps) {
  const pathname = usePathname();
  const [role, setRole] = useState<AgencyRole>(initialRole);

  if (pathname === '/agencia/login') {
    return <>{children}</>;
  }

  return (
    <div className={`${COLORS.background.pageShell} ${COLORS.text.primary} flex min-h-screen flex-col lg:flex-row`}>
      <Sidebar role={role} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar role={role} onRoleChange={setRole} />
        <main className="mx-auto w-full max-w-[1440px] flex-1 space-y-6 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
