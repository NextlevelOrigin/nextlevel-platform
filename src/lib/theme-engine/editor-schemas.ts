/**
 * src/lib/theme-engine/editor-schemas.ts
 * Fase 1 — Schemas Zod v4 do editor de aparências.
 * Zero `any`. Validação estrita de cada parte da loja + slots de banner.
 * Re-exporta tipos e schemas de types.ts.
 */

import { z } from "zod";
import {
  PartKeySchema,
  BannerSlotKeySchema,
  ColorSchemeSchema,
  PartColorsSchema,
  MenuItemSchema,
  BannerSlotSchema,
  BannerSlotsSchema,
  GlobalSchema,
  TopoSchema,
  MenusSchema,
  MobileSchema,
  ModulosExtrasSchema,
  BoxProdutoSchema,
  PaginaProdutoSchema,
  CheckoutSchema,
  RodapeSchema,
  BannersSchema,
  EditorStateSchema,
  PublicThemeSchema,
  ThemeInvoiceSchema,
  InstalledThemeSchema,
  type PartKey,
  type BannerSlotKey,
  type ColorScheme,
  type PartColors,
  type MenuItem,
  type BannerSlot,
  type BannerSlots,
  type GlobalConfig,
  type TopoConfig,
  type MenusConfig,
  type MobileConfig,
  type ModulosExtrasConfig,
  type BoxProdutoConfig,
  type PaginaProdutoConfig,
  type CheckoutConfig,
  type RodapeConfig,
  type BannersConfig,
  type EditorState,
  type PublicTheme,
  type ThemeInvoice,
  type InstalledTheme,
} from "./types";

/** Re-exporta schemas para validação direta. */
export {
  PartKeySchema,
  BannerSlotKeySchema,
  ColorSchemeSchema,
  PartColorsSchema,
  MenuItemSchema,
  BannerSlotSchema,
  BannerSlotsSchema,
  GlobalSchema,
  TopoSchema,
  MenusSchema,
  MobileSchema,
  ModulosExtrasSchema,
  BoxProdutoSchema,
  PaginaProdutoSchema,
  CheckoutSchema,
  RodapeSchema,
  BannersSchema,
  EditorStateSchema,
  PublicThemeSchema,
  ThemeInvoiceSchema,
  InstalledThemeSchema,
};

/** Re-exporta tipos para compatibilidade. */
export type {
  PartKey,
  BannerSlotKey,
  ColorScheme,
  PartColors,
  MenuItem,
  BannerSlot,
  BannerSlots,
  GlobalConfig,
  TopoConfig,
  MenusConfig,
  MobileConfig,
  ModulosExtrasConfig,
  BoxProdutoConfig,
  PaginaProdutoConfig,
  CheckoutConfig,
  RodapeConfig,
  BannersConfig,
  EditorState,
  PublicTheme,
  ThemeInvoice,
  InstalledTheme,
};

/** Mapa de schemas por parte para validação dinâmica. */
const PART_SCHEMAS: Record<string, z.ZodTypeAny> = {
  global: GlobalSchema,
  topo: TopoSchema,
  menus: MenusSchema,
  mobile: MobileSchema,
  modulosExtras: ModulosExtrasSchema,
  boxProduto: BoxProdutoSchema,
  paginaProduto: PaginaProdutoSchema,
  checkout: CheckoutSchema,
  rodape: RodapeSchema,
  banners: BannersSchema,
};

/** Resultado de validação de estado do editor. */
export type EditorValidationResult =
  | { ok: true; state: EditorState }
  | { ok: false; issues: string[] };

/** Valida um estado completo do editor. */
export function validateEditorState(unknownState: unknown): EditorValidationResult {
  const result = EditorStateSchema.safeParse(unknownState);
  if (!result.success) {
    const issues = result.error.issues.map(
      (issue) => `${issue.path.join(".")}: ${issue.message}`
    );
    return { ok: false, issues };
  }
  return { ok: true, state: result.data };
}

/** Valida apenas um slot de banner individual. */
export function validateBannerSlot(
  slotKey: string,
  unknownSlot: unknown
): { ok: true; slot: z.infer<typeof import("./types").BannerSlotSchema> } | { ok: false; issues: string[] } {
  const result = BannerSlotSchema.safeParse(unknownSlot);
  if (!result.success) {
    const issues = result.error.issues.map(
      (issue) => `${issue.path.join(".")}: ${issue.message}`
    );
    return { ok: false, issues };
  }
  return { ok: true, slot: result.data };
}

/** Valida apenas uma parte da loja. */
export function validatePartState(
  partKey: string,
  unknownPart: unknown
): { ok: true; part: Record<string, unknown> } | { ok: false; issues: string[] } {
  const schema = PART_SCHEMAS[partKey];
  if (!schema) {
    return { ok: false, issues: [`Parte desconhecida: ${partKey}`] };
  }
  const result = schema.safeParse(unknownPart);
  if (!result.success) {
    const issues = result.error.issues.map(
      (issue) => `${issue.path.join(".")}: ${issue.message}`
    );
    return { ok: false, issues };
  }
  return { ok: true, part: result.data as Record<string, unknown> };
}
