'use client';

import type { ReactNode } from 'react';
import { Briefcase, ShieldCheck, Zap } from 'lucide-react';
import { BORDERS, COLORS, SHADOWS, TYPOGRAPHY } from '@/design-system/tokens';
import type { LoginGroup } from '@/lib/auth/login-action';
import { AccordionAuth } from './AccordionAuth';

export interface LoginGroupConfig {
  id: LoginGroup;
  badge: string;
  title: string;
  description: string;
  placeholderEmail: string;
  accentBorder: string;
  badgeClass: string;
  ctaClass: string;
}

export const LOGIN_GROUPS: readonly LoginGroupConfig[] = [
  {
    id: 'manager',
    badge: 'DIRETORIA & FINOPS',
    title: 'Gestor ou Financeiro',
    description: 'Comando executivo, finanças e controle estratégico da operação.',
    placeholderEmail: 'gestor@upclips.com.br',
    accentBorder: 'border-indigo-500 ring-1 ring-indigo-500/40',
    badgeClass: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300',
    ctaClass: 'text-indigo-600 dark:text-indigo-400',
  },
  {
    id: 'team',
    badge: 'OPERAÇÃO',
    title: 'Time Up Clips',
    description: 'Tráfego pago, funis, sala na nuvem, operação em campo e SLA.',
    placeholderEmail: 'equipe@upclips.com.br',
    accentBorder: 'border-violet-500 ring-1 ring-violet-500/40',
    badgeClass: 'bg-violet-500/15 text-violet-600 dark:text-violet-300',
    ctaClass: 'text-violet-600 dark:text-violet-400',
  },
  {
    id: 'client',
    badge: 'PORTAL VIP',
    title: 'Cliente Up Clips',
    description: 'Aprovações em 1 clique, acompanhamento de campanhas e chamados.',
    placeholderEmail: 'cliente@empresa.com.br',
    accentBorder: 'border-emerald-500 ring-1 ring-emerald-500/40',
    badgeClass: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
    ctaClass: 'text-emerald-600 dark:text-emerald-400',
  },
];

export interface LoginGroupCardProps {
  group: LoginGroupConfig;
  isSelected: boolean;
  onSelect: (groupId: LoginGroup) => void;
  children?: ReactNode;
}

export function LoginGroupCard({ group, isSelected, onSelect, children }: LoginGroupCardProps) {
  const borderClass = isSelected ? group.accentBorder : BORDERS.color.subtle;
  const IconComp = group.id === 'manager' ? ShieldCheck : group.id === 'team' ? Zap : Briefcase;

  return (
    <div className={`${COLORS.surface.glass} ${BORDERS.width.thin} ${borderClass} ${BORDERS.radius['3xl']} ${SHADOWS.lg} overflow-hidden transition-all duration-300`}>
      <button type="button" onClick={() => onSelect(group.id)} className="w-full space-y-2 p-5 text-left transition">
        <div className="flex items-center justify-between">
          <span className={`${group.badgeClass} ${TYPOGRAPHY.fontFamily.mono} rounded-md px-2.5 py-0.5 text-[10px] font-bold tracking-wider`}>
            {group.badge}
          </span>
          <IconComp className={`h-4 w-4 ${group.ctaClass}`} />
        </div>
        <div className={`${COLORS.text.primary} text-base font-extrabold`}>{group.title}</div>
        <p className={`${COLORS.text.muted} text-xs leading-relaxed`}>{group.description}</p>
        <div className={`${group.ctaClass} ${TYPOGRAPHY.fontFamily.mono} flex items-center gap-1 pt-1 text-[11px]`}>
          <span>{isSelected ? 'Recolher acesso' : 'Selecionar acesso'}</span>
          <span>{isSelected ? '↑' : '↓'}</span>
        </div>
      </button>
      <AccordionAuth isOpen={isSelected}>{children}</AccordionAuth>
    </div>
  );
}
