/**
 * Novo Motor de Temas — Tipos compartilhados
 * Padrão Shopify modular: seções autônomas, blocos, regiões e temas isolados por tenant.
 */

export type ThemeKey = string;
export type SectionType = string;
export type BlockType = string;
export type Region = "header" | "content" | "footer" | "announcement-bar";
export type PageKind = "home" | "product" | "collection" | "cart" | "search";

/** Um bloco dentro de uma seção (ex.: um slide dentro de hero). */
export interface Block<Settings = Record<string, unknown>> {
  id: string;
  type: BlockType;
  settings: Settings;
  hidden?: boolean;
}

/** Uma seção de página (ex.: hero, banner, product-grid, cart). */
export interface Section<Settings = Record<string, unknown>> {
  type: SectionType;
  settings: Settings;
  blocks?: Record<string, Block>;
  blockOrder?: string[];
  hidden?: boolean;
}

/** Modelo de uma página (ordem de seções + as seções). */
export interface Template {
  v: number;
  order: string[];
  sections: Record<string, Section>;
}

/** Configurações globais do tema (cores, fontes, textos). */
export interface ThemeGlobals {
  style: {
    primary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    muted: string;
    radius: number;
  };
  fonts: {
    heading: string;
    body: string;
  };
  header: Template;
  footer: Template;
  announcementBar?: Template;
}

/** Um tema completo: seções por página + globais. */
export interface Theme {
  key: ThemeKey;
  name: string;
  tier: "STARTER" | "PRO" | "ELITE" | "SIGNATURE";
  priceCents: number;
  release: "released" | "review" | "draft";
  pages: Record<PageKind, Template>;
  globals: ThemeGlobals;
}

/** Contexto de edição: quem está editando, qual loja, qual tema. */
export interface EditorContext {
  storeId: string;
  themeKey: ThemeKey;
  actorRole: string;
  /** Capacidades de edição por nível do tema (N1–N4). */
  level: number;
}

/** Resultado de uma operação de edição. */
export interface EditResult {
  ok: boolean;
  theme?: Theme;
  error?: { code: string; message: string };
}

/** Um slot de banner (posição onde um banner pode ser colocado). */
export interface BannerSlot {
  id: string;
  page: PageKind;
  region: Region;
  label: string;
  /** Dimensões recomendadas em pixels. */
  recommendedWidth: number;
  recommendedHeight: number;
  /** Imagem atualmente alocada neste slot. */
  imageUrl?: string;
  linkUrl?: string;
}

/** Estado do editor de aparências. */
export interface AppearanceEditorState {
  themeKey: ThemeKey;
  pages: Record<PageKind, Template>;
  globals: ThemeGlobals;
  banners: Record<string, BannerSlot>;
  dirty: boolean;
  history: AppearanceEditorState[];
  historyIndex: number;
}
