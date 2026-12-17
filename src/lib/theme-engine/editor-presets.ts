/**
 * src/lib/theme-engine/editor-presets.ts
 * Fase 1 — Opções pré-configuradas (presets) para cada parte da loja.
 * Zero `any`. Facilita a escolha do usuário sem configurar do zero.
 */

import type {
  ColorScheme,
  EditorState,
  PartColors,
} from "./editor-schemas";

/** Esquemas de cores disponíveis. */
export const COLOR_SCHEMES: ColorScheme[] = [
  {
    id: "indigo",
    label: "Índigo",
    primary: "#4f46e5",
    dark: "#1e1b4b",
    bg: "#f8fafc",
    text: "#0f172a",
    muted: "#64748b",
  },
  {
    id: "emerald",
    label: "Esmeralda",
    primary: "#10b981",
    dark: "#064e3b",
    bg: "#f8fafc",
    text: "#0f172a",
    muted: "#64748b",
  },
  {
    id: "slate",
    label: "Ardesia",
    primary: "#475569",
    dark: "#0f172a",
    bg: "#f8fafc",
    text: "#0f172a",
    muted: "#64748b",
  },
  {
    id: "rose",
    label: "Rosa",
    primary: "#e11d48",
    dark: "#881337",
    bg: "#f8fafc",
    text: "#0f172a",
    muted: "#64748b",
  },
] as const;

/** Opções de arredondamento. */
export const RADIUS_OPTIONS = [
  { id: "reto", label: "Reto", value: "0" },
  { id: "suave", label: "Suave", value: "4" },
  { id: "arredondado", label: "Arredondado", value: "8" },
  { id: "pilula", label: "Pílula", value: "9999" },
] as const;

/** Opções de tipografia. */
export const FONT_OPTIONS = [
  { id: "sans", label: "Sans Serif", family: "Inter, system-ui, sans-serif", class: "font-sans" },
  { id: "serif", label: "Serif", family: "Source Serif Pro, serif", class: "font-serif" },
  { id: "mono", label: "Mono", family: "JetBrains Mono, monospace", class: "font-mono" },
] as const;

/** Identificadores de preset por parte. */
export const PART_PRESETS: Record<string, { id: string; label: string }[]> = {
  topo: [
    { id: "moderno", label: "Moderno" },
    { id: "classico", label: "Clássico" },
    { id: "minimalista", label: "Minimalista" },
    { id: "tecnologia", label: "Tecnologia" },
  ],
  menus: [
    { id: "horizontal", label: "Horizontal" },
    { id: "vertical", label: "Vertical" },
    { id: "mega-menu", label: "Mega-menu" },
    { id: "hamburger", label: "Hamburger" },
  ],
  mobile: [
    { id: "compacto", label: "Compacto" },
    { id: "expandido", label: "Expandido" },
    { id: "somente-icones", label: "Somente ícones" },
    { id: "bottom-bar", label: "Bottom-bar" },
  ],
  modulosExtras: [
    { id: "confianca", label: "Confiança" },
    { id: "promocao", label: "Promoção" },
    { id: "social", label: "Social" },
    { id: "informativo", label: "Informativo" },
  ],
  boxProduto: [
    { id: "destaque", label: "Destaque" },
    { id: "grid", label: "Grid" },
    { id: "lista", label: "Lista" },
    { id: "cartao-rapido", label: "Cartão rápido" },
  ],
  paginaProduto: [
    { id: "padrao", label: "Padrão" },
    { id: "editorial", label: "Editorial" },
    { id: "lookbook", label: "Lookbook" },
    { id: "tecnico", label: "Técnico" },
  ],
  checkout: [
    { id: "simples", label: "Simples" },
    { id: "completo", label: "Completo" },
    { id: "expresso", label: "Expresso" },
    { id: "b2b", label: "B2B" },
  ],
  rodape: [
    { id: "institucional", label: "Institucional" },
    { id: "minimal", label: "Minimal" },
    { id: "comercial", label: "Comercial" },
    { id: "extenso", label: "Extenso" },
  ],
  banners: [
    { id: "carrossel", label: "Carrossel" },
    { id: "grade", label: "Grade" },
    { id: "destaque-unico", label: "Destaque único" },
    { id: "sem-banner", label: "Sem banner" },
  ],
} as const;

/** Presets padrão (primeiro de cada parte) aplicados ao estado inicial. */
export const DEFAULT_PRESETS: Record<string, string> = {
  topo: "moderno",
  menus: "horizontal",
  mobile: "bottom-bar",
  modulosExtras: "confianca",
  boxProduto: "destaque",
  paginaProduto: "padrao",
  checkout: "simples",
  rodape: "institucional",
  banners: "carrossel",
} as const;

/** Estado inicial completo do editor com todos os presets aplicados. */
export const INITIAL_STATE: EditorState = {
  global: {
    colorSchemeId: "indigo",
    fontId: "sans",
    radiusId: "suave",
    announcementEnabled: false,
    announcementText: "",
    announcementBg: "#dc2626",
    announcementTextColor: "#ffffff",
  },
  topo: {
    storeName: "Minha Loja",
    heightPx: 64,
    backgroundColor: "#ffffff",
    textColor: "#0f172a",
    sticky: true,
    showLogo: true,
    showSearch: true,
    showCart: true,
    showWhatsapp: true,
  },
  menus: {
    enabled: true,
    preset: "horizontal",
    backgroundColor: "#ffffff",
    textColor: "#0f172a",
    items: [
      { id: "inicio", label: "Início", href: "/" },
      { id: "categoria", label: "Categorias", href: "/categoria" },
      { id: "produto", label: "Produto", href: "/produto" },
    ],
  },
  mobile: {
    enabled: true,
    showHamburgerMenu: true,
    fixedTopBar: false,
    fixedBottomBar: true,
    showLabels: false,
  },
  modulosExtras: {
    enabled: true,
    showTrustBar: true,
    showCountdown: false,
    showTestimonials: false,
    showNewsletter: false,
    showFaq: false,
    showFloatingWhatsapp: false,
    highlightText: "",
  },
  boxProduto: {
    enabled: true,
    preset: "destaque",
    showImage: true,
    showThumbnails: true,
    showBadges: true,
    showPrice: true,
    showDescription: true,
    showVariations: true,
    showBuyButton: true,
    buyButtonLabel: "Comprar agora",
  },
  paginaProduto: {
    enabled: true,
    preset: "padrao",
    showBreadcrumbs: true,
    showTabs: true,
    showRelated: true,
    showStickyBuyBar: false,
  },
  checkout: {
    enabled: true,
    preset: "simples",
    maxInstallments: 12,
    pixDiscountPercent: 10,
    enablePix: true,
    enableCard: true,
    enableBoleto: false,
    requireFullAddress: false,
  },
  rodape: {
    enabled: true,
    preset: "institucional",
    backgroundColor: "#0f172a",
    textColor: "#ffffff",
    contactEmail: "contato@minhaloja.com.br",
    legalText: "© 2026 Minha Loja. Todos os direitos reservados.",
    showLinks: true,
    showSocial: true,
  },
  banners: {
    enabled: true,
    preset: "carrossel",
    slots: {
      home_hero: {
        active: true,
        title: "Oferta da semana",
        subtitle: "Até 40% OFF em peças selecionadas",
        ctaLabel: "Ver produtos",
        overlayOpacity: 40,
        imageUrl: undefined,
      },
      home_tarja: {
        active: true,
        title: "",
        subtitle: "",
        ctaLabel: "",
        overlayOpacity: 0,
      },
      home_mini_banners: {
        active: true,
        title: "",
        subtitle: "",
        ctaLabel: "",
        overlayOpacity: 0,
      },
      home_vitrine_split: {
        active: true,
        title: "Destaque Editorial",
        subtitle: "Lançamentos com frete grátis",
        ctaLabel: "Ver coleção",
        overlayOpacity: 0,
      },
      home_duplo: {
        active: true,
        title: "",
        subtitle: "",
        ctaLabel: "",
        overlayOpacity: 0,
      },
      category_top: {
        active: true,
        title: "Categoria",
        subtitle: "",
        ctaLabel: "",
        overlayOpacity: 0,
      },
      pdp_inline: {
        active: true,
        title: "Qualidade garantida",
        subtitle: "",
        ctaLabel: "",
        overlayOpacity: 0,
      },
      cart_upsell: {
        active: true,
        title: "Adicionar um item?",
        subtitle: "Complete seu look com desconto",
        ctaLabel: "Adicionar",
        overlayOpacity: 0,
      },
    },
  },
};

/** Retorna os presets disponíveis para uma parte da loja. */
export function getPresetsForPart(partKey: string): { id: string; label: string }[] {
  return PART_PRESETS[partKey] ?? [];
}

/** Retorna o preset padrão para uma parte da loja. */
export function getDefaultPreset(partKey: string): string | undefined {
  return DEFAULT_PRESETS[partKey];
}

/** Aplica um preset sobre uma configuração existente, mesclando valores. */
export function applyPreset<T extends Record<string, unknown>>(
  base: T,
  presetSettings: Record<string, unknown>
): T {
  return { ...base, ...presetSettings } as T;
}

/** Converte uma cor hex para string de cor CSS válida. */
export function toCssColor(hex: string): string {
  return hex;
}

/** Extrai cores do esquema selecionado para uma parte da loja. */
export function colorsFromScheme(
  schemeId: string,
  overrides: Partial<PartColors> = {}
): PartColors {
  const scheme = COLOR_SCHEMES.find((s) => s.id === schemeId);
  return {
    backgroundColor: overrides.backgroundColor ?? scheme?.bg ?? "#ffffff",
    textColor: overrides.textColor ?? scheme?.text ?? "#0f172a",
  };
}
