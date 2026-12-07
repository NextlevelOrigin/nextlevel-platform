'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Command, CornerDownLeft, Search, Sparkles, SunMoon, Zap } from 'lucide-react';
import { DEPARTMENTS, HYBRID_ACTIONS } from '@/lib/agency/catalog';
import { useOriginEngine } from './OriginEngineProvider';

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
}

interface PaletteItem {
  id: string;
  group: 'Navegação' | 'Departamentos' | 'Ações 1-Clique (Origin)' | 'Sistema';
  title: string;
  subtitle: string;
  badge?: string;
  run: () => void;
}

const ROUTES: readonly { href: string; label: string; sub: string }[] = [
  { href: '/agencia/office', label: 'Escritório na Nuvem', sub: 'Habitat central e telemetria' },
  { href: '/agencia/agents', label: 'Orquestrador Origin', sub: 'Núcleo agêntico centralizado' },
  { href: '/agencia/actions-20', label: '20 Ações 1-Clique', sub: 'Matriz híbrida com débito EN' },
  { href: '/agencia/shopify-hub', label: 'Departamentos', sub: 'Visão dominó dos 8 setores' },
  { href: '/agencia/modules', label: '42 Módulos (P1–P4)', sub: 'Catálogo completo priorizado' },
  { href: '/agencia/boss-numbers', label: 'Números do Chefe', sub: 'MRR, 30 contas e Simulador 10x' },
  { href: '/agencia/billing', label: 'Cobrança Auto', sub: 'Régua PIX/Boleto D+0' },
  { href: '/agencia/funnels', label: 'Funis & CRO', sub: 'Páginas e testes A/B' },
  { href: '/agencia/backstage', label: 'Backstage Master', sub: 'Chaves IA e feature flags' },
];

export function CommandPalette({ open, onClose, onToggleTheme }: CommandPaletteProps) {
  const router = useRouter();
  const { executeOrigin, notify } = useOriginEngine();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo<PaletteItem[]>(() => {
    const navItems: PaletteItem[] = ROUTES.map((r) => ({
      id: `nav-${r.href}`,
      group: 'Navegação',
      title: r.label,
      subtitle: r.sub,
      badge: 'IR',
      run: () => {
        router.push(r.href);
        onClose();
      },
    }));

    const deptItems: PaletteItem[] = DEPARTMENTS.map((d) => ({
      id: `dept-${d.id}`,
      group: 'Departamentos',
      title: `${d.code} • ${d.title}`,
      subtitle: d.subtitle,
      badge: d.layer,
      run: () => {
        router.push(`/agencia/shopify-hub/${d.id}`);
        onClose();
      },
    }));

    const actionItems: PaletteItem[] = HYBRID_ACTIONS.map((act) => ({
      id: `act-${act.id}`,
      group: 'Ações 1-Clique (Origin)',
      title: `${act.id} • ${act.title}`,
      subtitle: act.originAction,
      badge: act.energy > 0 ? `${act.energy} EN` : 'D397',
      run: () => {
        onClose();
        if (act.layer === 'Dez' || act.layer === 'Jan') {
          notify(`Casca (${act.layer})`, `${act.title} em desenvolvimento — 0 EN debitados.`);
          return;
        }
        void executeOrigin({
          actionCode: act.id,
          title: act.title,
          costEN: act.energy,
          prompt: `${act.nonAiTrigger} -> ${act.originAction}`,
        });
      },
    }));

    const sysItems: PaletteItem[] = [
      {
        id: 'sys-theme',
        group: 'Sistema',
        title: 'Alternar Tema Claro / Escuro',
        subtitle: 'Troca imediata de aparência em todo o painel',
        badge: 'TEMA',
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    const all = [...navItems, ...deptItems, ...actionItems, ...sysItems];
    const q = query.trim().toLowerCase();
    if (!q) return all.slice(0, 14);
    return all
      .filter(
        (it) =>
          it.title.toLowerCase().includes(q) ||
          it.subtitle.toLowerCase().includes(q) ||
          it.group.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [query, router, onClose, onToggleTheme, executeOrigin, notify]);

  useEffect(() => {
    const t = setTimeout(() => setActiveIndex(0), 0);
    return () => clearTimeout(t);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (items.length === 0 ? 0 : (i + 1) % items.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (items.length === 0 ? 0 : (i - 1 + items.length) % items.length));
      } else if (e.key === 'Enter') {
        const chosen = items[activeIndex];
        if (chosen) {
          e.preventDefault();
          chosen.run();
        }
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, items, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-slate-950/70 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#0c111d] border border-slate-200 dark:border-white/[0.1] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-white/[0.08]">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ir para tela, departamento ou executar ação Origin..."
            className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
          />
          <kbd className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.06] text-[10px] font-mono text-slate-500 dark:text-slate-400">
            ESC
          </kbd>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
          {items.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-500">
              Nenhum comando encontrado para &ldquo;{query}&rdquo;.
            </div>
          ) : (
            items.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.run}
                  className={`w-full px-3 py-2.5 rounded-xl text-left flex items-center justify-between gap-3 transition ${
                    selected
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {item.group === 'Ações 1-Clique (Origin)' ? (
                      <Zap className="w-4 h-4 shrink-0 text-amber-400" />
                    ) : item.group === 'Sistema' ? (
                      <SunMoon className="w-4 h-4 shrink-0" />
                    ) : item.group === 'Departamentos' ? (
                      <Sparkles className="w-4 h-4 shrink-0" />
                    ) : (
                      <Command className="w-4 h-4 shrink-0 opacity-70" />
                    )}
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate">{item.title}</div>
                      <div
                        className={`text-[11px] truncate ${
                          selected ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {item.group} • {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {item.badge && (
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold ${
                          selected
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-100 dark:bg-white/[0.06] text-slate-500 dark:text-slate-300'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                    {selected && <CornerDownLeft className="w-3.5 h-3.5 opacity-80" />}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-white/[0.02] flex items-center justify-between text-[10px] font-mono text-slate-500">
          <span>↑↓ navegar • Enter executar</span>
          <span>Agent Origin • Command Palette</span>
        </div>
      </div>
    </div>
  );
}
