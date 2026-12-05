/**
 * NextLevel Agency OS (Agent Origin) — Design System Tokens
 * Referência visual: painel-agencia.html
 * Compatível com TypeScript estrito (strict: true, noUncheckedIndexedAccess: true)
 */

export const COLORS = {
  primary: {
    indigo: {
      hex: '#4f46e5',
      bg: 'bg-indigo-600',
      hoverBg: 'hover:bg-indigo-500',
      text: 'text-indigo-600 dark:text-indigo-400',
      softBg: 'bg-indigo-500/15',
      border: 'border-indigo-500/30',
    },
    violet: {
      hex: '#7c3aed',
      bg: 'bg-violet-600',
      hoverBg: 'hover:bg-violet-500',
      text: 'text-violet-600 dark:text-violet-400',
      softBg: 'bg-violet-500/15',
      border: 'border-violet-500/30',
    },
    emerald: {
      hex: '#10b981',
      bg: 'bg-emerald-500',
      hoverBg: 'hover:bg-emerald-400',
      text: 'text-emerald-600 dark:text-emerald-400',
      softBg: 'bg-emerald-500/15',
      border: 'border-emerald-500/30',
    },
  },
  secondary: {
    blue: 'bg-blue-600 text-blue-500',
    cyan: 'bg-cyan-600 text-cyan-400',
    purple: 'bg-purple-600 text-purple-400',
    fuchsia: 'bg-fuchsia-600 text-fuchsia-400',
    teal: 'bg-teal-600 text-teal-400',
    amber: 'bg-amber-500 text-amber-500',
    rose: 'bg-rose-600 text-rose-500',
    sky: 'bg-sky-500 text-sky-400',
  },
  background: {
    light: {
      hex: '#f8fafc',
      className: 'bg-slate-50',
    },
    lightTech: {
      hex: '#F4F7FB',
      className: 'bg-[#F4F7FB]',
    },
    dark: {
      hex: '#070b14',
      className: 'dark:bg-[#070b14]',
    },
    darkLogin: {
      hex: '#050811',
      className: 'dark:bg-[#050811]',
    },
    sidebarDark: {
      hex: '#0a0f1c',
      className: 'dark:bg-[#0a0f1c]',
    },
    pageShell: 'bg-slate-50 dark:bg-[#070b14]',
    loginShell: 'bg-[#F4F7FB] dark:bg-[#050811]',
  },
  surface: {
    cardLight: 'bg-white',
    cardDark: 'dark:bg-slate-900',
    card: 'bg-white dark:bg-slate-900',
    elevatedDark: 'dark:bg-[#090e1b]/90',
    glass: 'bg-white/90 dark:bg-[#090e1b]/90 backdrop-blur-xl',
    glassPanel: 'bg-white/85 dark:bg-[#070b14]/85 backdrop-blur-md',
    input: 'bg-slate-100 dark:bg-slate-950/90',
    futureShell: 'bg-zinc-900/80 opacity-65 grayscale-[60%] border-dashed',
  },
  text: {
    lightPrimary: 'text-slate-900',
    lightSecondary: 'text-slate-600',
    lightMuted: 'text-slate-500',
    darkPrimary: 'dark:text-slate-100',
    darkSecondary: 'dark:text-slate-300',
    darkMuted: 'dark:text-slate-400',
    primary: 'text-slate-900 dark:text-slate-100',
    secondary: 'text-slate-600 dark:text-slate-300',
    muted: 'text-slate-500 dark:text-slate-400',
  },
} as const;

export const GRADIENTS = {
  brand: 'bg-gradient-to-r from-indigo-600 via-violet-600 to-emerald-500',
  brandDiagonal: 'bg-gradient-to-tr from-indigo-600 via-violet-600 to-emerald-500',
  brandAction: 'bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600',
  brandTitleLight: 'bg-gradient-to-b from-slate-900 via-indigo-900 to-indigo-600 bg-clip-text text-transparent',
  brandTitleDark: 'dark:from-white dark:via-slate-100 dark:to-indigo-300',
  brandTitle: 'bg-gradient-to-b from-slate-900 via-indigo-900 to-indigo-600 dark:from-white dark:via-slate-100 dark:to-indigo-300 bg-clip-text text-transparent',
  heroBanner: 'bg-gradient-to-br from-[#090e1a] via-[#0e172a] to-[#13112b]',
  departments: {
    trafego: 'bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-600',
    funis: 'bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600',
    finops: 'bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600',
    operacaoCampo: 'bg-gradient-to-br from-amber-500 via-orange-600 to-red-600',
    portalSuporte: 'bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700',
    expansaoAllInOne: 'bg-gradient-to-br from-rose-600 via-pink-600 to-purple-700',
    atribuicaoCapi: 'bg-gradient-to-br from-slate-600 via-slate-700 to-zinc-800',
    expansaoCiclo: 'bg-gradient-to-br from-zinc-700 via-slate-800 to-neutral-900',
  },
} as const;

export type DepartmentKey = keyof typeof GRADIENTS.departments;

export const BORDERS = {
  radius: {
    xl: 'rounded-xl',
    '2xl': 'rounded-2xl',
    '3xl': 'rounded-3xl',
    full: 'rounded-full',
  },
  width: {
    thin: 'border',
    thick: 'border-2',
  },
  style: {
    solid: 'border-solid',
    dashed: 'border-dashed',
  },
  color: {
    default: 'border-slate-200 dark:border-slate-800',
    subtle: 'border-slate-200/70 dark:border-white/10',
    input: 'border-slate-300 dark:border-white/15',
    indigo: 'border-indigo-500/40',
    violet: 'border-violet-500/40',
    emerald: 'border-emerald-500/35',
    amber: 'border-amber-500/35',
    rose: 'border-rose-500/35',
    future: 'border-zinc-700',
  },
} as const;

export const SHADOWS = {
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl',
  '2xl': 'shadow-2xl',
  indigoGlow: 'shadow-lg shadow-indigo-500/25',
  indigoStrong: 'shadow-xl shadow-indigo-500/30',
  roseGlow: 'shadow-md shadow-rose-600/25',
} as const;

export const SPACING = {
  padding: {
    compact: 'p-3',
    cardSm: 'p-4',
    cardMd: 'p-5',
    cardLg: 'p-6 sm:p-8',
    input: 'px-3.5 py-2.5',
    button: 'px-4 py-2.5',
    pill: 'px-2.5 py-0.5',
  },
  gap: {
    xs: 'gap-1.5',
    sm: 'gap-2',
    md: 'gap-3',
    card: 'gap-3.5',
    grid: 'gap-4',
    section: 'gap-6',
  },
  margin: {
    labelBottom: 'mb-1',
    subtitleTop: 'mt-1.5',
    sectionTop: 'mt-4',
    centerX: 'mx-auto',
    centerY: 'my-auto',
  },
} as const;

export const TYPOGRAPHY = {
  fontFamily: {
    sans: 'font-sans',
    mono: 'font-mono',
    sansStack: "'Inter', system-ui, -apple-system, sans-serif",
    monoStack: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
  },
  size: {
    xs: 'text-xs',
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
    '2xl': 'text-2xl',
    '4xl': 'text-4xl',
    '5xl': 'text-5xl',
    '7xl': 'text-7xl',
  },
  weight: {
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
    extrabold: 'font-extrabold',
    black: 'font-black',
  },
} as const;

export const ANIMATIONS = {
  timing: {
    spring: 'cubic-bezier(0.22, 1, 0.36, 1)',
    easeInOut: 'ease-in-out',
  },
  classes: {
    viewFadeSlide: 'animate-[viewFadeSlide_0.28s_cubic-bezier(0.22,1,0.36,1)_forwards]',
    neuronPulse: 'animate-[neuronPulse_2.8s_infinite_ease-in-out]',
    marqueeLtr: 'animate-[marqueeLeftToRight_54s_linear_infinite]',
    marqueeRtl: 'animate-[marqueeRightToLeft_50s_linear_infinite]',
    flashScan: 'animate-[flashScan_1.8s_cubic-bezier(0.4,0,0.2,1)_infinite]',
  },
  keyframes: {
    viewFadeSlide: {
      from: { opacity: '0', transform: 'translateY(8px)' },
      to: { opacity: '1', transform: 'translateY(0)' },
    },
    neuronPulse: {
      '0%, 100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(99, 102, 241, 0.45)' },
      '50%': { transform: 'scale(1.06)', boxShadow: '0 0 0 14px rgba(99, 102, 241, 0)' },
    },
    marqueeLeftToRight: {
      '0%': { transform: 'translate3d(-50%, 0, 0)' },
      '100%': { transform: 'translate3d(0%, 0, 0)' },
    },
    marqueeRightToLeft: {
      '0%': { transform: 'translate3d(0%, 0, 0)' },
      '100%': { transform: 'translate3d(-50%, 0, 0)' },
    },
    flashScan: {
      '0%': { transform: 'translateX(-100%)' },
      '100%': { transform: 'translateX(350%)' },
    },
  },
} as const;

export function getDepartmentGradient(key: DepartmentKey): string {
  return GRADIENTS.departments[key] ?? GRADIENTS.departments.trafego;
}

export function getCardContainerClass(variant: 'default' | 'glass' | 'future' = 'default'): string {
  if (variant === 'glass') {
    return `${COLORS.surface.glass} ${BORDERS.width.thin} ${BORDERS.color.subtle} ${BORDERS.radius['3xl']} ${SHADOWS.xl}`;
  }
  if (variant === 'future') {
    return `${COLORS.surface.futureShell} ${BORDERS.width.thin} ${BORDERS.style.dashed} ${BORDERS.color.future} ${BORDERS.radius['3xl']}`;
  }
  return `${COLORS.surface.card} ${BORDERS.width.thin} ${BORDERS.color.default} ${BORDERS.radius['3xl']} ${SHADOWS.md}`;
}
