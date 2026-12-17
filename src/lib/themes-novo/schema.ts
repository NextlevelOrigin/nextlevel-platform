/**
 * Novo Motor de Temas — Schemas de validação (Zod)
 * Toda seção e bloco deve passar por aqui antes de ser aceito no motor.
 */

import { z } from "zod";
import type { SectionType, BlockType, Section, Block, Template, Region, PageKind } from "./types";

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

/** Registro de quais schemas de seção existem. */
export const SECTION_SCHEMAS: Record<string, z.ZodTypeAny> = {
  hero: HeroSectionSchema,
  banner: BannerSectionSchema,
  "product-grid": ProductGridSectionSchema,
  cart: CartSectionSchema,
};

/** Valida uma seção contra seu schema de tipo. */
export function validateSection(type: SectionType, data: unknown): { ok: true; section: any } | { ok: false; issues: string[] } {
  const schema = SECTION_SCHEMAS[type];
  if (!schema) {
    return { ok: false, issues: [`Tipo de seção desconhecido: ${type}`] };
  }
  const result = schema.safeParse(data);
  if (!result.success) {
    return { ok: false, issues: result.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`) };
  }
  return { ok: true, section: result.data };
}

/** Re-exporta tipos de seção para uso externo. */
export type { SectionType, BlockType, Section, Block, Template, Region, PageKind } from "./types";

/** Limites globais do motor. */
export const LIMITS = {
  maxSectionsPerPage: 20,
  maxBlocksPerSection: 50,
  maxBannerSlots: 10,
  maxImageWidth: 6000,
  maxImageHeight: 6000,
  maxImagePixels: 36_000_000,
} as const;
