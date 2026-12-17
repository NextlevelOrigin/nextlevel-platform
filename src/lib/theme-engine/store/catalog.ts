/**
 * src/lib/theme-engine/store/catalog.ts
 * Fase 3 — Catálogo público de temas da loja.
 * Zero `any`. Integra com conectores e multi-tenant.
 */

import {
  STARTER_THEME,
  STARTER_THEME_META,
} from "@/lib/theme-engine/themes/starter";
import { createInvoice } from "./invoice";

/** Catálogo interno de temas (estático por enquanto). */
const INTERNAL_CATALOG = [
  {
    key: "starter",
    name: "Starter",
    tier: "STARTER" as const,
    priceCents: 0,
    release: "released" as const,
    description: "Tema gratuito padrão do novo motor. Leve, responsivo e totalmente editável.",
    tags: ["gratuito", "inicial", "responsivo", "modular"],
    thumbnail: "/themes/starter/thumbnail.png",
    previewImages: [
      "/themes/starter/preview-home.png",
      "/themes/starter/preview-product.png",
      "/themes/starter/preview-cart.png",
    ],
    features: [
      "Totalmente responsivo (mobile-first)",
      "Editor visual de todas as partes da loja",
      "9 presets estruturais pré-configurados",
      "8 slots de banner conectados ao editor",
      "Checkout integrado (Pix, cartão)",
      "Carrinho lateral + página de carrinho",
      "PDP com variações, abas, lookbook",
      "SEO ready + acessibilidade AA",
    ],
  },
];

type InternalPublicTheme = typeof INTERNAL_CATALOG[number];

/** Retorna o catálogo público (apenas temas released). */
export function getPublicCatalog() {
  return INTERNAL_CATALOG.filter((t) => t.release === "released");
}

/** Retorna tema por chave (para instalação). */
export function getThemeByKey(key: string) {
  return INTERNAL_CATALOG.find((t) => t.key === key);
}

/** Verifica se um tema é gratuito. */
export function isThemeFree(key: string): boolean {
  const theme = INTERNAL_CATALOG.find((t) => t.key === key);
  return theme?.priceCents === 0;
}

/** Gera invoice para compra de tema. */
export function generateThemeInvoice(
  storeId: string,
  themeKey: string,
  paymentMethod: "pix" | "card" | "boleto"
) {
  const theme = INTERNAL_CATALOG.find((t) => t.key === themeKey);
  if (!theme) return { error: "Tema não encontrado" };
  if (theme.release !== "released") return { error: "Tema não disponível para compra" };

  const invoice = createInvoice({ storeId, themeKey, amountCents: theme.priceCents, paymentMethod });

  return { invoice, theme };
}
