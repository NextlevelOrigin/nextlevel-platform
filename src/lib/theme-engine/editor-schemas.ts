/**
 * src/lib/theme-engine/editor-schemas.ts
 * Fase 1 — Schemas Zod v4 do editor de aparências.
 * Zero `any`. Validação estrita de cada parte da loja + slots de banner.
 */

import { z } from "zod";

/** Identificadores válidos de parte da loja. */
export const PartKeySchema = z.enum([
  "global",
  "topo",
  "menus",
  "mobile",
  "modulosExtras",
  "boxProduto",
  "paginaProduto",
  "checkout",
  "rodape",
  "banners",
]);
export type PartKey = z.infer<typeof PartKeySchema>;

/** Identificadores válidos de slot de banner. */
export const BannerSlotKeySchema = z.enum([
  "home_hero",
  "home_tarja",
  "home_mini_banners",
  "home_vitrine_split",
  "home_duplo",
  "category_top",
  "pdp_inline",
  "cart_upsell",
]);
export type BannerSlotKey = z.infer<typeof BannerSlotKeySchema>;

/** Cores do esquema de cores. */
export const ColorSchemeSchema = z.object({
  id: z.string().min(1).max(32),
  label: z.string().min(1).max(32),
  primary: z.string().min(1).max(30),
  dark: z.string().min(1).max(30),
  bg: z.string().min(1).max(30),
  text: z.string().min(1).max(30),
  muted: z.string().min(1).max(30),
});
export type ColorScheme = z.infer<typeof ColorSchemeSchema>;

/** Cores de uma cor da loja (ex: topo, rodapé). */
export const PartColorsSchema = z.object({
  backgroundColor: z.string().min(1).max(30),
  textColor: z.string().min(1).max(30),
});
export type PartColors = z.infer<typeof PartColorsSchema>;

/** Item de menu. */
export const MenuItemSchema = z.object({
  id: z.string().min(1).max(64),
  label: z.string().min(1).max(64),
  href: z.string().min(1).max(200),
});
export type MenuItem = z.infer<typeof MenuItemSchema>;

/** Slot de banner. */
export const BannerSlotSchema = z.object({
  active: z.boolean(),
  title: z.string().max(80).optional(),
  subtitle: z.string().max(160).optional(),
  ctaLabel: z.string().max(40).optional(),
  overlayOpacity: z.number().int().min(0).max(100),
  imageUrl: z.string().url().optional(),
});
export type BannerSlot = z.infer<typeof BannerSlotSchema>;

/** Slots de banner (8 posições fixas). */
export const BannerSlotsSchema = z.object({
  home_hero: BannerSlotSchema,
  home_tarja: BannerSlotSchema,
  home_mini_banners: BannerSlotSchema,
  home_vitrine_split: BannerSlotSchema,
  home_duplo: BannerSlotSchema,
  category_top: BannerSlotSchema,
  pdp_inline: BannerSlotSchema,
  cart_upsell: BannerSlotSchema,
});
export type BannerSlots = z.infer<typeof BannerSlotsSchema>;

/** Schema da parte global (cores, tipografia, arredondamento, barra de anúncio). */
export const GlobalSchema = z.object({
  colorSchemeId: z.string().min(1).max(32),
  fontId: z.string().min(1).max(32),
  radiusId: z.string().min(1).max(32),
  announcementEnabled: z.boolean(),
  announcementText: z.string().max(200),
  announcementBg: z.string().min(1).max(30),
  announcementTextColor: z.string().min(1).max(30),
});
export type GlobalConfig = z.infer<typeof GlobalSchema>;

/** Schema da parte topo (header). */
export const TopoSchema = z.object({
  storeName: z.string().min(1).max(80),
  heightPx: z.number().int().min(48).max(120),
  backgroundColor: z.string().min(1).max(30),
  textColor: z.string().min(1).max(30),
  sticky: z.boolean(),
  showSearch: z.boolean(),
  showCart: z.boolean(),
  showWhatsapp: z.boolean(),
  showLogo: z.boolean().default(true),
});
export type TopoConfig = z.infer<typeof TopoSchema>;

/** Schema da parte menus. */
export const MenusSchema = z.object({
  enabled: z.boolean(),
  preset: z.string().min(1).max(32),
  backgroundColor: z.string().min(1).max(30),
  textColor: z.string().min(1).max(30),
  items: z.array(MenuItemSchema).min(0).max(20),
});
export type MenusConfig = z.infer<typeof MenusSchema>;

/** Schema da parte mobile. */
export const MobileSchema = z.object({
  enabled: z.boolean(),
  showHamburgerMenu: z.boolean(),
  fixedTopBar: z.boolean(),
  fixedBottomBar: z.boolean(),
  showLabels: z.boolean(),
});
export type MobileConfig = z.infer<typeof MobileSchema>;

/** Schema da parte módulos extras. */
export const ModulosExtrasSchema = z.object({
  enabled: z.boolean(),
  showTrustBar: z.boolean(),
  showCountdown: z.boolean(),
  showTestimonials: z.boolean(),
  showNewsletter: z.boolean(),
  showFaq: z.boolean(),
  showFloatingWhatsapp: z.boolean(),
  highlightText: z.string().max(100),
});
export type ModulosExtrasConfig = z.infer<typeof ModulosExtrasSchema>;

/** Schema da parte box do produto. */
export const BoxProdutoSchema = z.object({
  enabled: z.boolean(),
  preset: z.string().min(1).max(32),
  showImage: z.boolean(),
  showThumbnails: z.boolean(),
  showBadges: z.boolean(),
  showPrice: z.boolean(),
  showDescription: z.boolean(),
  showVariations: z.boolean(),
  showBuyButton: z.boolean(),
  buyButtonLabel: z.string().min(1).max(40),
});
export type BoxProdutoConfig = z.infer<typeof BoxProdutoSchema>;

/** Schema da parte página do produto. */
export const PaginaProdutoSchema = z.object({
  enabled: z.boolean(),
  preset: z.string().min(1).max(32),
  showBreadcrumbs: z.boolean(),
  showTabs: z.boolean(),
  showRelated: z.boolean(),
  showStickyBuyBar: z.boolean(),
});
export type PaginaProdutoConfig = z.infer<typeof PaginaProdutoSchema>;

/** Schema da parte checkout. */
export const CheckoutSchema = z.object({
  enabled: z.boolean(),
  preset: z.string().min(1).max(32),
  maxInstallments: z.number().int().min(1).max(24),
  pixDiscountPercent: z.number().int().min(0).max(30),
  enablePix: z.boolean(),
  enableCard: z.boolean(),
  enableBoleto: z.boolean(),
  requireFullAddress: z.boolean(),
});
export type CheckoutConfig = z.infer<typeof CheckoutSchema>;

/** Schema da parte rodapé. */
export const RodapeSchema = z.object({
  enabled: z.boolean(),
  preset: z.string().min(1).max(32),
  ...PartColorsSchema.shape,
  contactEmail: z.string().email().max(120),
  legalText: z.string().max(200),
  showLinks: z.boolean(),
  showSocial: z.boolean(),
});
export type RodapeConfig = z.infer<typeof RodapeSchema>;

/** Schema da parte banners. */
export const BannersSchema = z.object({
  enabled: z.boolean(),
  preset: z.string().min(1).max(32),
  slots: BannerSlotsSchema,
});
export type BannersConfig = z.infer<typeof BannersSchema>;

/** Estado completo do editor, indexado por parte da loja. */
export const EditorStateSchema = z.object({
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
});
export type EditorState = z.infer<typeof EditorStateSchema>;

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
  slotKey: BannerSlotKey,
  unknownSlot: unknown
): { ok: true; slot: BannerSlot } | { ok: false; issues: string[] } {
  const result = BannerSlotSchema.safeParse(unknownSlot);
  if (!result.success) {
    const issues = result.error.issues.map(
      (issue) => `${issue.path.join(".")}: ${issue.message}`
    );
    return { ok: false, issues };
  }
  return { ok: true, slot: result.data };
}

/** Valida apenas uma parte da loja (exceto banners que usa BannerSlotsSchema). */
export function validatePartState(
  partKey: PartKey,
  unknownPart: unknown
): { ok: true; part: Record<string, unknown> } | { ok: false; issues: string[] } {
  const partSchemas: Record<PartKey, z.ZodTypeAny> = {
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
  const schema = partSchemas[partKey];
  const result = schema.safeParse(unknownPart);
  if (!result.success) {
    const issues = result.error.issues.map(
      (issue) => `${issue.path.join(".")}: ${issue.message}`
    );
    return { ok: false, issues };
  }
  return { ok: true, part: result.data as Record<string, unknown> };
}
