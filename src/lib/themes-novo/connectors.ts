/**
 * Novo Motor de Temas — Conectores de integração
 * Tudo conectado: editor ↔ banners ↔ vitrines ↔ temas ↔ loja de temas.
 */

import type {
  Theme,
  ThemeKey,
  EditorContext,
  AppearanceEditorState,
  BannerSlot,
  PageKind,
  Region,
  Section,
  EditorToThemeConnector,
  BannerConnector,
  VitrineConnector,
  ThemeStoreConnector,
} from "./types";
import { PRESETS, getDefaultPreset } from "./presets";
import { getSectionsForPart, getShopParts, SECTION_REGISTRY } from "./sections";

/** Conecta o editor de aparências ao tema: aplica mudanças do editor no tema. */
export class EditorToTheme implements EditorToThemeConnector {
  applyToTheme(state: AppearanceEditorState, theme: Theme): Theme {
    const next = JSON.parse(JSON.stringify(theme)) as Theme;

    // Aplica globais (cores, fontes)
    if (state.globals) {
      next.globals = state.globals;
    }

    // Aplica partes ativas e seus presets ao tema
    for (const [part, config] of Object.entries(state.parts)) {
      if (!config.active) continue;

      const preset = config.presetKey
        ? getPresetForPart(part as any, config.presetKey)
        : getDefaultPreset(part as any);

      const sections = getSectionsForPart(part as any);
      for (const sectionDef of sections) {
        const existingIdx = next.pages.home.order.findIndex((id) => next.pages.home.sections[id]?.type === sectionDef.type);
        if (existingIdx >= 0) {
          const existing = next.pages.home.sections[next.pages.home.order[existingIdx]!];
          if (existing) {
            existing.settings = { ...(existing.settings ?? {}), ...(preset?.settings ?? {}) };
          }
        } else {
          const newId = `section-${part}-${sectionDef.type}`;
          next.pages.home.order.push(newId);
          next.pages.home.sections[newId] = {
            type: sectionDef.type,
            settings: preset?.settings ?? {},
            blockOrder: [],
          };
        }
      }
    }

    // Aplica banners
    for (const [slotId, slot] of Object.entries(state.banners)) {
      // O banner é armazenado no estado do editor e referenciado no tema
      // (implementação completa depende do armazenamento de assets)
    }

    return next;
  }

  loadFromTheme(theme: Theme): AppearanceEditorState {
    const parts: AppearanceEditorState["parts"] = {} as any;

    for (const part of getShopParts()) {
      const sections = getSectionsForPart(part.key);
      const activeSections = sections.filter((s) =>
        Object.values(theme.pages.home.sections).some((sec) => sec.type === s.type)
      );

      parts[part.key] = {
        active: activeSections.length > 0,
        presetKey: undefined,
        settings: {},
      };
    }

    return {
      themeKey: theme.key,
      pages: theme.pages,
      globals: theme.globals,
      banners: {},
      dirty: false,
      history: [],
      historyIndex: -1,
      parts,
    };
  }
}

/** Conecta banners com editor e vitrines. */
export class BannerConnectorImpl implements BannerConnector {
  private bannerSlots: Map<string, BannerSlot> = new Map();
  private bannerToSlot: Map<string, string> = new Map(); // bannerId -> slotId
  private slotToBanner: Map<string, string> = new Map(); // slotId -> bannerId

  linkToSlot(bannerId: string, slotId: string): void {
    // Remove vínculo anterior se houver
    const oldSlot = this.bannerToSlot.get(bannerId);
    if (oldSlot) {
      this.slotToBanner.delete(oldSlot);
      const slot = this.bannerSlots.get(oldSlot);
      if (slot) slot.imageUrl = undefined;
    }

    const oldBanner = this.slotToBanner.get(slotId);
    if (oldBanner) {
      this.bannerToSlot.delete(oldBanner);
    }

    this.bannerToSlot.set(bannerId, slotId);
    this.slotToBanner.set(slotId, bannerId);

    const slot = this.bannerSlots.get(slotId);
    if (slot) slot.imageUrl = bannerId; // referência ao banner
  }

  unlinkFromSlot(bannerId: string): void {
    const slotId = this.bannerToSlot.get(bannerId);
    if (slotId) {
      this.bannerToSlot.delete(bannerId);
      this.slotToBanner.delete(slotId);
      const slot = this.bannerSlots.get(slotId);
      if (slot) slot.imageUrl = undefined;
    }
  }

  bannersForPage(page: PageKind): BannerSlot[] {
    return Array.from(this.bannerSlots.values()).filter((s) => s.page === page);
  }

  registerSlot(slot: BannerSlot): void {
    this.bannerSlots.set(slot.id, slot);
  }

  getSlot(slotId: string): BannerSlot | undefined {
    return this.bannerSlots.get(slotId);
  }
}

/** Conecta vitrines com temas e seções. */
export class VitrineConnectorImpl implements VitrineConnector {
  applyToSection(sectionType: string, vitrineConfig: Record<string, unknown>): Section {
    return {
      type: sectionType,
      settings: vitrineConfig,
      blockOrder: [],
    };
  }

  vitrinesForTheme(themeKey: ThemeKey): Array<{ key: string; label: string; sectionType: string }> {
    return [
      { key: "home-featured", label: "Destaque da home", sectionType: "product-grid" },
      { key: "category-grid", label: "Grade de categoria", sectionType: "product-grid" },
      { key: "related-products", label: "Produtos relacionados", sectionType: "product-grid" },
    ];
  }
}

/** Conecta loja de temas com editor: instala temas e deixa editáveis. */
export class ThemeStoreConnectorImpl implements ThemeStoreConnector {
  private installed: Map<string, Set<string>> = new Map(); // storeId -> Set<themeKey>
  private themes: Map<string, Theme> = new Map(); // themeKey -> Theme

  registerTheme(theme: Theme): void {
    this.themes.set(theme.key, theme);
  }

  installTheme(storeId: string, themeKey: ThemeKey): Theme {
    const theme = this.themes.get(themeKey);
    if (!theme) throw new Error(`Tema não encontrado: ${themeKey}`);

    let storeThemes = this.installed.get(storeId);
    if (!storeThemes) {
      storeThemes = new Set();
      this.installed.set(storeId, storeThemes);
    }
    storeThemes.add(themeKey);

    return JSON.parse(JSON.stringify(theme)) as Theme;
  }

  installedThemes(storeId: string): ThemeKey[] {
    return Array.from(this.installed.get(storeId) ?? []);
  }

  isInstalled(storeId: string, themeKey: ThemeKey): boolean {
    return this.installed.get(storeId)?.has(themeKey) ?? false;
  }

  getTheme(themeKey: ThemeKey): Theme | undefined {
    return this.themes.get(themeKey);
  }
}

/** Orquestrador que conecta todos os blocos do motor. */
export class ThemeEngineConnector {
  editorToTheme: EditorToTheme;
  bannerConnector: BannerConnectorImpl;
  vitrineConnector: VitrineConnectorImpl;
  themeStoreConnector: ThemeStoreConnectorImpl;

  constructor() {
    this.editorToTheme = new EditorToTheme();
    this.bannerConnector = new BannerConnectorImpl();
    this.vitrineConnector = new VitrineConnectorImpl();
    this.themeStoreConnector = new ThemeStoreConnectorImpl();
  }

  /** Instala um tema na loja e prepara o estado do editor para ele. */
  async installAndPrepare(storeId: string, themeKey: ThemeKey): Promise<{ theme: Theme; editorState: AppearanceEditorState }> {
    const theme = this.themeStoreConnector.installTheme(storeId, themeKey);
    const editorState = this.editorToTheme.loadFromTheme(theme);
    return { theme, editorState };
  }

  /** Aplica mudanças do editor ao tema instalado. */
  async applyEditorChanges(storeId: string, state: AppearanceEditorState): Promise<Theme> {
    const installed = this.themeStoreConnector.installedThemes(storeId);
    if (!installed.includes(state.themeKey)) {
      throw new Error(`Tema ${state.themeKey} não instalado na loja ${storeId}`);
    }

    const current = this.themeStoreConnector.getTheme(state.themeKey);
    if (!current) throw new Error(`Tema ${state.themeKey} não encontrado`);

    return this.editorToTheme.applyToTheme(state, current);
  }
}

function getPresetForPart(part: string, presetKey: string): { settings: Record<string, unknown> } | undefined {
  const presets: Record<string, Record<string, { settings: Record<string, unknown> }>> = {
    header: Object.fromEntries(PRESETS.header.map((p) => [p.key, { settings: p.settings }])),
    menus: Object.fromEntries(PRESETS.menus.map((p) => [p.key, { settings: p.settings }])),
    mobile: Object.fromEntries(PRESETS.mobile.map((p) => [p.key, { settings: p.settings }])),
    modules: Object.fromEntries(PRESETS.modules.map((p) => [p.key, { settings: p.settings }])),
    "product-box": Object.fromEntries(PRESETS["product-box"].map((p) => [p.key, { settings: p.settings }])),
    "product-page": Object.fromEntries(PRESETS["product-page"].map((p) => [p.key, { settings: p.settings }])),
    checkout: Object.fromEntries(PRESETS.checkout.map((p) => [p.key, { settings: p.settings }])),
    footer: Object.fromEntries(PRESETS.footer.map((p) => [p.key, { settings: p.settings }])),
    banners: Object.fromEntries(PRESETS.banners.map((p) => [p.key, { settings: p.settings }])),
  };
  return presets[part]?.[presetKey];
}
