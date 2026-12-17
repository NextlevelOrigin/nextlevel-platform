/**
 * src/lib/theme-engine/types.ts
 * Tipos unificados do motor de temas.
 * Zero `any`. Fonte única de verdade para Theme, ThemeKey, EditorState, etc.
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

/** Chave única de tema. */
export type ThemeKey = string;

/** Esquema de cores. */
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

/** Cores de uma parte da loja. */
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

/** Entrada para instalação de tema. */
export const InstallThemeInputSchema = z.object({
  storeId: z.string().min(1).max(64),
  themeKey: z.string().min(1).max(64),
  invoiceId: z.string().optional(),
  initialState: z.record(z.string(), z.unknown()).optional(),
});

export type InstallThemeInput = z.infer<typeof InstallThemeInputSchema>;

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

/** Schema da parte global. */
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

/** Schema da parte topo. */
export const TopoSchema = z.object({
  storeName: z.string().min(1).max(80),
  heightPx: z.number().int().min(48).max(120),
  backgroundColor: z.string().min(1).max(30),
  textColor: z.string().min(1).max(30),
  sticky: z.boolean(),
  showLogo: z.boolean().default(true),
  showSearch: z.boolean(),
  showCart: z.boolean(),
  showWhatsapp: z.boolean(),
});
export type TopoConfig = z.infer<typeof TopoSchema>;

/** Schema da parte menus. */
export const MenusSchema = z.object({
  enabled: z.boolean(),
  preset: z.string().min(1).max(32),
  backgroundColor: z.string().min(1).max(30),
  textColor: z.string().min(1).max(30),
  items: z.array(MenuItemSchema).max(20, { message: "Máximo 20 itens" }),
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

/** Tema completo para catálogo/loja. */
export const ThemeSchema = z.object({
  key: z.string().min(1).max(64),
  name: z.string().min(1).max(100),
  tier: z.enum(["STARTER", "PRO", "ELITE", "SIGNATURE"]),
  priceCents: z.number().int().nonnegative(),
  release: z.enum(["released", "review", "draft"]),
  pages: z.object({
    home: z.object({ v: z.number(), order: z.array(z.string()), sections: z.record(z.string(), z.unknown()) }),
    product: z.object({ v: z.number(), order: z.array(z.string()), sections: z.record(z.string(), z.unknown()) }),
    collection: z.object({ v: z.number(), order: z.array(z.string()), sections: z.record(z.string(), z.unknown()) }),
    cart: z.object({ v: z.number(), order: z.array(z.string()), sections: z.record(z.string(), z.unknown()) }),
    search: z.object({ v: z.number(), order: z.array(z.string()), sections: z.record(z.string(), z.unknown()) }),
  }),
  globals: z.object({
    style: z.object({
      primary: z.string().min(1).max(30),
      accent: z.string().min(1).max(30),
      background: z.string().min(1).max(30),
      surface: z.string().min(1).max(30),
      text: z.string().min(1).max(30),
      muted: z.string().min(1).max(30),
      radius: z.number().int().min(0).max(9999),
    }),
    fonts: z.object({
      heading: z.string().min(1).max(100),
      body: z.string().min(1).max(100),
    }),
    header: z.object({ v: z.number(), order: z.array(z.string()), sections: z.record(z.string(), z.unknown()) }),
    footer: z.object({ v: z.number(), order: z.array(z.string()), sections: z.record(z.string(), z.unknown()) }),
    announcementBar: z.object({ v: z.number(), order: z.array(z.string()), sections: z.record(z.string(), z.unknown()) }).optional(),
  }),
});
export type Theme = z.infer<typeof ThemeSchema>;

/** Tema público no catálogo. */
export const PublicThemeSchema = z.object({
  key: z.string().min(1).max(64),
  name: z.string().min(1).max(100),
  tier: z.enum(["STARTER", "PRO", "ELITE", "SIGNATURE"]),
  priceCents: z.number().int().nonnegative(),
  release: z.enum(["released", "review", "draft"]),
  description: z.string().max(500),
  tags: z.array(z.string().max(32)).max(10, { message: "Máximo 10 tags" }),
  thumbnail: z.string().url().optional(),
  previewImages: z.array(z.string().url()).max(6, { message: "Máximo 6 imagens" }).optional(),
  features: z.array(z.string().max(80)).max(12, { message: "Máximo 12 features" }).optional(),
});
export type PublicTheme = z.infer<typeof PublicThemeSchema>;

/** Tema instalado em uma loja. */
export const InstalledThemeSchema = z.object({
  storeId: z.string().min(1).max(64),
  themeKey: z.string().min(1).max(64),
  installedAt: z.string().datetime(),
  activatedAt: z.string().datetime().optional(),
  editorState: z.record(z.string(), z.unknown()).optional(),
  licenseKey: z.string().min(1).max(128).optional(),
  invoiceId: z.string().optional(),
});
export type InstalledTheme = z.infer<typeof InstalledThemeSchema>;

/** Fatura de compra de tema. */
export const ThemeInvoiceSchema = z.object({
  id: z.string().min(1).max(64),
  storeId: z.string().min(1).max(64),
  themeKey: z.string().min(1).max(64),
  amountCents: z.number().int().nonnegative(),
  status: z.enum(["pending", "paid", "failed", "refunded"]),
  paymentMethod: z.enum(["pix", "card", "boleto"]).optional(),
  createdAt: z.string().datetime(),
  paidAt: z.string().datetime().optional(),
  pixCode: z.string().optional(),
  pixExpiresAt: z.string().datetime().optional(),
  cardLast4: z.string().length(4).optional(),
  boletoBarcode: z.string().optional(),
  boletoExpiresAt: z.string().datetime().optional(),
});
export type ThemeInvoice = z.infer<typeof ThemeInvoiceSchema>;
