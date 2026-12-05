'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3, Briefcase, Building2, Cpu, Filter, LayoutGrid,
  Receipt, ShieldCheck, Sliders, Store, Zap,
} from 'lucide-react';
import { BORDERS, GRADIENTS, TYPOGRAPHY } from '@/design-system/tokens';
import type { AgencyRole } from '@/lib/auth/login-action';
import { ROLE_PROFILES } from '@/lib/agency/catalog';

interface NavEntry {
  id: string;
  href: string;
  label: string;
  badge: string;
  icon: 'building' | 'cpu' | 'zap' | 'store' | 'grid' | 'chart' | 'receipt' | 'filter' | 'briefcase' | 'sliders' | 'shield';
}

const NAV_ENTRIES: readonly NavEntry[] = [
  { id: 'backstage', href: '/agencia/backstage', label: 'Backstage NextLevel', badge: 'MASTER', icon: 'sliders' },
  { id: 'office', href: '/agencia/office', label: 'Escritório na Nuvem', badge: 'VIVO', icon: 'building' },
  { id: 'agents', href: '/agencia/agents', label: 'Orquestrador Origin', badge: 'IA', icon: 'cpu' },
  { id: 'actions-20', href: '/agencia/actions-20', label: '20 Ações 1-Clique', badge: '20', icon: 'zap' },
  { id: 'shopify-hub', href: '/agencia/shopify-hub', label: 'Departamentos', badge: 'DOMINÓ', icon: 'store' },
  { id: 'modules', href: '/agencia/modules', label: 'Módulos (P1–P4)', badge: 'MOD', icon: 'grid' },
  { id: 'boss-numbers', href: '/agencia/boss-numbers', label: 'Números do Chefe', badge: 'LIVE', icon: 'chart' },
  { id: 'billing', href: '/agencia/billing', label: 'Cobrança Auto', badge: 'PIX', icon: 'receipt' },
  { id: 'funnels', href: '/agencia/funnels', label: 'Funis & CRO', badge: 'CRO', icon: 'filter' },
  { id: 'client-portal', href: '/agencia/client-portal', label: 'Portal do Cliente', badge: 'VIP', icon: 'briefcase' },
  { id: 'audit-demo', href: '/agencia/audit-demo', label: 'Auditoria & Demo', badge: 'OK', icon: 'shield' },
];

function renderNavIcon(icon: NavEntry['icon']) {
  const cls = 'h-4 w-4 shrink-0';
  switch (icon) {
    case 'sliders': return <Sliders className={cls} />;
    case 'cpu': return <Cpu className={cls} />;
    case 'zap': return <Zap className={cls} />;
    case 'store': return <Store className={cls} />;
    case 'grid': return <LayoutGrid className={cls} />;
    case 'chart': return <BarChart3 className={cls} />;
    case 'receipt': return <Receipt className={cls} />;
    case 'filter': return <Filter className={cls} />;
    case 'briefcase': return <Briefcase className={cls} />;
    case 'shield': return <ShieldCheck className={cls} />;
    default: return <Building2 className={cls} />;
  }
}

export interface SidebarProps {
  role: AgencyRole;
}

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const profile = ROLE_PROFILES.find((p) => p.id === role) ?? ROLE_PROFILES[0];
  const allowedViews = profile?.allowedViews ?? ['office'];
  const visibleEntries = NAV_ENTRIES.filter((entry) => allowedViews.includes(entry.id));

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white dark:border-slate-800/90 dark:bg-[#0a0f1c] lg:flex">
      <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-4 dark:border-slate-800/80">
        <div className={`${GRADIENTS.brandDiagonal} ${BORDERS.radius.xl} flex h-9 w-9 shrink-0 items-center justify-center font-black text-white shadow-md`}>
          AO
        </div>
        <div className="min-w-0">
          <div className="truncate text-sm font-extrabold leading-tight">Agent Origin</div>
          <div className={`${TYPOGRAPHY.fontFamily.mono} text-[10px] uppercase tracking-wider text-indigo-500`}>
            NextLevel OS
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {visibleEntries.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/80'
              }`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                {renderNavIcon(item.icon)}
                <span className="truncate">{item.label}</span>
              </span>
              <span
                className={`${TYPOGRAPHY.fontFamily.mono} rounded-md px-1.5 py-0.5 text-[9px] font-bold ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {item.badge}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
