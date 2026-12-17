/**
 * Novo Motor de Temas — Exportações públicas
 * Use apenas estas funções para interagir com o motor.
 * Tudo conectado: editor ↔ banners ↔ vitrines ↔ temas ↔ loja de temas.
 */

export { renderTemplate, type RenderContext, type RenderResult } from "./engine/renderer";
export {
  validateSection,
  LIMITS,
  HeroSectionSchema,
  BannerSectionSchema,
  ProductGridSectionSchema,
  CartSectionSchema,
  SectionSchema,
  SECTION_SCHEMAS,
  type SectionType,
  type BlockType,
  type Region,
  type PageKind,
} from "./schema";
export {
  type Theme,
  type ThemeGlobals,
  type EditorContext,
  type EditResult,
  type BannerSlot,
  type AppearanceEditorState,
  type PresetOption,
  type ShopPart,
  type EditorToThemeConnector,
  type Section,
  type Block,
  type Template,
} from "./types";
export { ThemeEngineConnector, EditorToTheme, BannerConnectorImpl as BannerConnector, VitrineConnectorImpl as VitrineConnector, ThemeStoreConnectorImpl as ThemeStoreConnector } from "./connectors";
export { PRESETS, getPresetsForPart, getPreset, getDefaultPreset } from "./presets";
export {
  SECTION_REGISTRY,
  getSectionsForPart,
  getSectionsForPage,
  getSectionDefinition,
  getAllSections,
  getShopParts,
  type SectionDefinition,
} from "./sections";
