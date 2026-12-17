/**
 * Novo Motor de Temas — Schemas de validação (Zod)
 * Toda seção e bloco deve passar por aqui antes de ser aceito no motor.
 * Conecta com presets e tipos.
 */

import { z } from "zod";
import type {
  SectionType,
  BlockType,
  Section,
  Block,
  Template,
  Region,
  PageKind,
  PresetOption,
} from "./types";

export type { SectionType, BlockType, Section, Block, Template, Region, PageKind };
import { PRESETS, getPreset } from "./presets";

/** Configurações válidas de uma seção hero. */
export const HeroSectionSchema = z.object({
  type: z.literal("hero"),
  settings: z.object({
    title: z.string().max(120).optional(),
    subtitle: z.string().max(300).optional(),
    ctaLabel: z.string().max(60).optional(),
    ctaHref: z.string().max(200).optional(),
    desktopImageUrl: z.string().optional(),
    mobileImageUrl: z.string().optional(),
    badge: z.string().max(60).optional(),
  }),
  blocks: z.array(z.object({
    id: z.string(),
    type: z.literal("slide"),
    settings: z.object({
      imageUrl: z.string(),
      title: z.string().max(120).optional(),
      subtitle: z.string().max(300).optional(),
      ctaLabel: z.string().max(60).optional(),
      ctaHref: z.string().max(200).optional(),
    }),
  })).optional(),
  blockOrder: z.array(z.string()).optional(),
});

/** Configurações válidas de uma seção banner. */
export const BannerSectionSchema = z.object({
  type: z.literal("banner"),
  settings: z.object({
    imageUrl: z.string(),
    linkUrl: z.string().optional(),
    alt: z.string().max(140).optional(),
    position: z.enum(["left", "center", "right"]).default("center"),
  }),
  blocks: z.array(z.object({
    id: z.string(),
    type: z.literal("banner-item"),
    settings: z.object({
      imageUrl: z.string(),
      linkUrl: z.string().optional(),
      alt: z.string().max(140).optional(),
    }),
  })).optional(),
  blockOrder: z.array(z.string()).optional(),
});

/** Configurações válidas de uma seção product-grid (vitrine de produtos). */
export const ProductGridSectionSchema = z.object({
  type: z.literal("product-grid"),
  settings: z.object({
    title: z.string().max(120).optional(),
    categoryId: z.string().optional(),
    columns: z.enum(["2", "3", "4"]).default("3"),
    showPrice: z.boolean().default(true),
    showAddToCart: z.boolean().default(true),
  }),
  blocks: z.array(z.object({
    id: z.string(),
    type: z.literal("product-card"),
    settings: z.object({
      productId: z.string(),
    }),
  })).optional(),
  blockOrder: z.array(z.string()).optional(),
});

/** Configurações válidas de uma seção cart (gaveta/página de carrinho). */
export const CartSectionSchema = z.object({
  type: z.literal("cart"),
  settings: z.object({
    showShippingCalculator: z.boolean().default(true),
    showUpsell: z.boolean().default(false),
    minOrderCents: z.number().int().nonnegative().default(0),
  }),
  blocks: z.array(z.object({
    id: z.string(),
    type: z.literal("cart-item"),
    settings: z.object({
      variantId: z.string(),
      quantity: z.number().int().min(1).default(1),
    }),
  })).optional(),
  blockOrder: z.array(z.string()).optional(),
});

/** Schema genérico para qualquer seção: valida tipo e aplica preset se fornecido. */
export const SectionSchema = z.object({
  type: z.string().min(1),
  settings: z.record(z.string(), z.unknown()).default({}),
  blocks: z.record(z.string(), z.any()).optional(),
  blockOrder: z.array(z.string()).optional(),
  hidden: z.boolean().optional(),
});

/** Valida uma seção contra seu schema de tipo. Se houver preset, aplica as configurações base. */
export function validateSection(
  type: SectionType,
  data: unknown,
  presetKey?: string
): { ok: true; section: any; preset?: PresetOption } | { ok: false; issues: string[] } {
  // Se há preset, mescla as configurações do preset com as fornecidas
  let merged: any = data;
  if (presetKey) {
    const part = inferPartFromType(type);
    if (part) {
      const preset = getPreset(part as any, presetKey);
      if (preset) {
        const dataObj = (data as any) ?? {};
        merged = {
          ...dataObj,
          settings: { ...preset.settings, ...(dataObj.settings ?? {}) },
        };
      }
    }
  }

  const schema = SECTION_SCHEMAS[type];
  if (!schema) {
    // Para seções sem schema específico, valida com o schema genérico
    const result = (SectionSchema as any).safeParse(merged);
    if (!result.success) {
      return { ok: false, issues: result.error.issues.map((i: { path: (string | number)[]; message: string }) => `${i.path.join(".")}: ${i.message}`) };
    }
    return { ok: true, section: result.data };
  }

    const result = (schema as any).safeParse(merged);
  if (!result.success) {
    return { ok: false, issues: result.error.issues.map((i: { path: (string | number)[]; message: string }) => `${i.path.join(".")}: ${i.message}`) };
  }
  const preset = presetKey ? (getPreset(inferPartFromType(type) ?? "header", presetKey) ?? undefined) : undefined;
  return { ok: true, section: result.data, preset };
}

/** Infere a parte da loja a partir do tipo de seção. */
function inferPartFromType(
  type: SectionType
): "header" | "menus" | "mobile" | "modules" | "product-box" | "product-page" | "checkout" | "footer" | "banners" | null {
  const partMap: Record<string, string> = {
    "header-logo": "header",
    "header-search": "header",
    "header-cart": "header",
    "header-whatsapp": "header",
    "menu-main": "menus",
    "menu-secondary": "menus",
    "mobile-hamburger": "mobile",
    "mobile-bottom-nav": "mobile",
    "module-trust-bar": "modules",
    "module-countdown": "modules",
    "module-discount-badge": "modules",
    "module-reviews": "modules",
    "module-faq": "modules",
    "product-box-image": "product-box",
    "product-box-price": "product-box",
    "product-box-description": "product-box",
    "product-box-buy-button": "product-box",
    "product-box-variations": "product-box",
    "product-box-sticky-bar": "product-box",
    "product-tabs": "product-page",
    "product-related": "product-page",
    "product-lookbook": "product-page",
    "product-video": "product-page",
    "checkout-address": "checkout",
    "checkout-payment": "checkout",
    "checkout-installments": "checkout",
    "checkout-min-order": "checkout",
    "footer-links": "footer",
    "footer-social": "footer",
    "footer-contact": "footer",
    "footer-legal": "footer",
    "footer-newsletter": "footer",
    "banner-hero": "banners",
    "banner-category": "banners",
    "banner-product": "banners",
    "banner-cart": "banners",
    hero: "banners",
    banner: "banners",
    "product-grid": "product-box",
    cart: "checkout",
  };
  return (partMap[type] ?? null) as any;
}

/** Registro de quais schemas de seção existem. */
export const SECTION_SCHEMAS: Record<string, z.ZodTypeAny> = {
  hero: HeroSectionSchema,
  banner: BannerSectionSchema,
  "product-grid": ProductGridSectionSchema,
  cart: CartSectionSchema,
  "header-logo": SectionSchema,
  "header-search": SectionSchema,
  "header-cart": SectionSchema,
  "header-whatsapp": SectionSchema,
  "menu-main": SectionSchema,
  "menu-secondary": SectionSchema,
  "mobile-hamburger": SectionSchema,
  "mobile-bottom-nav": SectionSchema,
  "module-trust-bar": SectionSchema,
  "module-countdown": SectionSchema,
  "module-discount-badge": SectionSchema,
  "module-reviews": SectionSchema,
  "module-faq": SectionSchema,
  "product-box-image": SectionSchema,
  "product-box-price": SectionSchema,
  "product-box-description": SectionSchema,
  "product-box-buy-button": SectionSchema,
  "product-box-variations": SectionSchema,
  "product-box-sticky-bar": SectionSchema,
  "product-tabs": SectionSchema,
  "product-related": SectionSchema,
  "product-lookbook": SectionSchema,
  "product-video": SectionSchema,
  "checkout-address": SectionSchema,
  "checkout-payment": SectionSchema,
  "checkout-installments": SectionSchema,
  "checkout-min-order": SectionSchema,
  "footer-links": SectionSchema,
  "footer-social": SectionSchema,
  "footer-contact": SectionSchema,
  "footer-legal": SectionSchema,
  "footer-newsletter": SectionSchema,
  "banner-hero": SectionSchema,
  "banner-category": SectionSchema,
  "banner-product": SectionSchema,
  "banner-cart": SectionSchema,
};

/** Limites globais do motor. */
export const LIMITS = {
  maxSectionsPerPage: 20,
  maxBlocksPerSection: 50,
  maxBannerSlots: 10,
  maxImageWidth: 6000,
  maxImageHeight: 6000,
  maxImagePixels: 36_000_000,
} as const;
