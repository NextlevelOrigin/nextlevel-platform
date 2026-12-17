/**
 * Novo Motor de Temas — Exportações públicas
 * Use apenas estas funções para interagir com o motor.
 */

export { renderTemplate, type RenderContext, type RenderResult } from "./engine/renderer";
export { validateSection, LIMITS, type Section, type Block, type Template, type Region, type PageKind } from "./schema";
export type { Theme, ThemeGlobals, EditorContext, EditResult, BannerSlot, AppearanceEditorState } from "./types";
