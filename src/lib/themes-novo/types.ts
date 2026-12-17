/**
 * Novo Motor de Temas — Tipos compartilhados
 * Padrão Shopify modular: seções autônomas, blocos, regiões e temas isolados por tenant.
 * Tudo conectado: editor ↔ banners ↔ vitrines ↔ temas ↔ loja de temas.
 */

export type ThemeKey = string;
export type SectionType = string;
export type BlockType = string;
export type Region = "header" | "content" | "footer" | "announcement-bar";
export type PageKind = "home" | "product" | "collection" | "cart" | "search";

/** Preset disponível para um canto da loja. */
export interface PresetOption {
  key: string;
  label: string;
  description: string;
  settings: Record<string, unknown>;
}

/** Partes da loja que o editor pode configurar. */
export type ShopPart =
  | "header"
  | "menus"
  | "mobile"
  | "modules"
  | "product-box"
  | "product-page"
  | "checkout"
  | "footer"
  | "banners";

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
  /** Partes da loja ativas neste tema. */
  activeParts: ShopPart[];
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
  /** Preset aplicado ao banner. */
  presetKey?: string;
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
  /** Partes da loja ativas e seus presets selecionados. */
  parts: Record<ShopPart, { active: boolean; presetKey?: string; settings: Record<string, unknown> }>;
}

/** Conector entre editor e tema: sincroniza mudanças do editor para o tema. */
export interface EditorToThemeConnector {
  /** Aplica o estado do editor ao tema. */
  applyToTheme(state: AppearanceEditorState, theme: Theme): Theme;
  /** Lê o tema e popula o estado do editor. */
  loadFromTheme(theme: Theme): AppearanceEditorState;
}

/** Conector entre banners e editor/vitrines. */
export interface BannerConnector {
  /** Vincula um banner a uma vitrine ou seção. */
  linkToSlot(bannerId: string, slotId: string): void;
  /** Desvincula um banner. */
  unlinkFromSlot(bannerId: string): void;
  /** Lista banners disponíveis para uma página. */
  bannersForPage(page: PageKind): BannerSlot[];
}

/** Conector entre vitrines e temas. */
export interface VitrineConnector {
  /** Aplica configuração de vitrine a uma seção do tema. */
  applyToSection(sectionType: string, vitrineConfig: Record<string, unknown>): Section;
  /** Lista vitrines disponíveis para um tema. */
  vitrinesForTheme(themeKey: ThemeKey): Array<{ key: string; label: string; sectionType: string }>;
}

/** Conector entre loja de temas e editor: instala um tema e o deixa editável. */
export interface ThemeStoreConnector {
  /** Instala um tema na loja e retorna o tema ativo. */
  installTheme(storeId: string, themeKey: ThemeKey): Theme;
  /** Lista temas instalados na loja. */
  installedThemes(storeId: string): ThemeKey[];
  /** Verifica se um tema está instalado. */
  isInstalled(storeId: string, themeKey: ThemeKey): boolean;
}
