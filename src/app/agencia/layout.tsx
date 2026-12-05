import type { ReactNode } from 'react';
import { Inter, JetBrains_Mono } from 'next/font/google';
import '@/design-system/agency.css';
import { getAgencySession } from '@/lib/auth/session';
import { AgenciaShell } from '@/components/shared/AgenciaShell';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export default async function AgenciaLayout({ children }: { children: ReactNode }) {
  const session = await getAgencySession();
  const initialRole = session?.role ?? 'owner';

  return (
    <div className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-slate-50 dark:bg-[#070b14] text-slate-900 dark:text-slate-100 min-h-screen`}>
      <AgenciaShell initialRole={initialRole}>{children}</AgenciaShell>
    </div>
  );
}
