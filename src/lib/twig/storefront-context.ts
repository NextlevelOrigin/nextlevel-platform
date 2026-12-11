/**
 * Adaptador de dados da loja para o contexto Twig.
 *
 * Recebe dados já serializáveis (sem acesso ao banco) e devolve o objeto `vars`
 * usado pelo motor: store, settings, collections, menus, languages, cart, etc.
 *
 * Mantido puro para ser testado sem banco.
 */

import { urlDaImagem } from "@/lib/storefront/imagem";
import type { ThemeSettingsData } from "@/db/schema";

export interface TwigStoreInfo {
  name: string;
  slug: string;
  tagline?: string | null;
  logoUrl?: string | null;
  logoText?: string | null;
  primaryColor?: string | null;
  accentColor?: string | null;
  whatsapp?: string | null;
  instagram?: string | null;
  contactEmail?: string | null;
  address?: string | null;
  minOrderCents?: number | null;
  mpConfigured?: boolean;
}

export interface TwigCategory {
  id: string;
  name: string;
  slug: string;
}

export interface TwigCatalogProduct {
  id: string;
  slug: string;
  name: string;
  priceCents: number;
  compareAtPriceCents?: number | null;
  imageUrl?: string | null;
  available?: boolean;
  description?: string | null;
  freeShipping?: boolean;
  categoryId?: string | null;
}

export interface TwigStorefrontInput {
  store: TwigStoreInfo;
  categories: TwigCategory[];
  products: TwigCatalogProduct[];
  appearance?: ThemeSettingsData;
}

function isUsableProductImage(url: string): boolean {
  return !/^art:/i.test(url) && !/picsum\.photos/i.test(url);
}

export function toItemProduct(product: TwigCatalogProduct, base: string): Record<string, unknown> {
  const compare = product.compareAtPriceCents != null && product.compareAtPriceCents > product.priceCents
    ? product.compareAtPriceCents
    : null;
  const discount = compare ? Math.round(((compare - product.priceCents) / compare) * 100) : 0;
  // Placeholders de demonstração não aparecem: o espaço fica vazio para o lojista subir a foto.
  const image = product.imageUrl && isUsableProductImage(product.imageUrl) ? urlDaImagem(product.id, 0, product.imageUrl) : null;

  return {
    id: product.id,
    name: product.name,
    url: `${base}/product/${product.slug}`,
    price: String(product.priceCents),
    compare_at_price: compare ? String(compare) : false,
    discount_percent: discount,
    installment_cents: Math.round(product.priceCents / 12),
    pix_cents: Math.round(product.priceCents * 0.95),
    display_price: product.priceCents > 0,
    available: product.available ?? true,
    description: product.description ?? "",
    free_shipping: product.freeShipping ?? false,
    category_id: product.categoryId ?? "",
    featured_image: image ? { url: image } : null,
    images: image ? [{ url: image }] : [],
  };
}

export function buildTwigStorefrontContext(input: TwigStorefrontInput): Record<string, unknown> {
  const { store, categories, products, appearance } = input;
  const base = `/store/${store.slug}`;
  const whatsappDigits = (store.whatsapp ?? "").replace(/\D/g, "");
  const luisAppearance = appearance?.luis;

  const settings = {
    background_color: luisAppearance?.backgroundColor ?? "#F8FAFC",
    surface_color: luisAppearance?.surfaceColor ?? "#FFFFFF",
    text_color: luisAppearance?.textColor ?? "#0F172A",
    muted_color: luisAppearance?.mutedColor ?? "#64748B",
    accent_color: store.accentColor ?? "#1D4ED8",
    accent_strong_color: "#059669",
    font_headings: "Inter",
    font_rest: "Inter",
    button_background_color: store.primaryColor ?? store.accentColor ?? "#0F172A",
    button_foreground_color: "#FFFFFF",
    page_width: "boxed",
    custom_css: "",
    brand_name: store.name,
    brand_tagline: store.tagline ?? "",
    announcement: appearance?.announcement ?? "",
    heroTitle: appearance?.heroTitle ?? "",
    heroSubtitle: appearance?.heroSubtitle ?? "",
    heroCta: appearance?.heroCta ?? "",
    heroBadge: luisAppearance?.heroBadge ?? "",
    heroCtaHref: luisAppearance?.heroCtaHref ?? "",
    heroImageUrl: luisAppearance?.heroImageUrl ?? "",
    footerText: appearance?.footerText ?? "",
  };

  const twigStore = {
    name: store.name,
    slug: store.slug,
    url: base,
    logo: store.logoUrl ?? null,
    logo_text: store.logoText ?? null,
    whatsapp: store.whatsapp ?? null,
    whatsapp_url: whatsappDigits ? `https://wa.me/${whatsappDigits}` : null,
    instagram: store.instagram ?? null,
    facebook: null,
    email: store.contactEmail ?? null,
    address: store.address ?? null,
    currency: "BRL",
    country: "BR",
    cart_url: `${base}/cart`,
    checkout_url: `${base}/checkout`,
    min_order_cents: store.minOrderCents ?? 0,
    mp_configured: Boolean((store as { mpAccessTokenEnc?: string | null }).mpAccessTokenEnc),
    hero: {
      badge: luisAppearance?.heroBadge ?? "",
      title: appearance?.heroTitle ?? "",
      subtitle: appearance?.heroSubtitle ?? "",
      ctaText: appearance?.heroCta ?? "",
      ctaHref: luisAppearance?.heroCtaHref ?? "",
      imageUrl: luisAppearance?.heroImageUrl ?? "",
    },
    customer_login_url: "/login",
    customer_home_url: `${base}/conta`,
  };

  const navigation = [
    { name: "Início", url: base, current: true },
    ...categories.map((category) => ({
      name: category.name,
      url: `${base}/catalog?category=${encodeURIComponent(category.slug)}`,
      current: false,
    })),
  ];

  const itemProducts = products.map((product) => toItemProduct(product, base));

  return {
    store: twigStore,
    settings,
    categories,
    products: itemProducts,
    collections: { primary: { products: itemProducts } },
    menus: { navigation },
    languages: [
      {
        id: "pt",
        code: "pt_BR",
        name: "Português",
        active: true,
        country_name: "Brasil",
        url: base,
      },
    ],
    cart: { items: [], items_count: 0, total: "0", currency: "BRL" },
    html_lang: "pt-BR",
    template: "home",
    page_title: store.name,
  };
}

export interface TwigProductDetails {
  id: string;
  slug: string;
  name: string;
  description?: string | null;
  priceCents: number;
  compareAtPriceCents?: number | null;
  imageUrls?: string[];
  available?: boolean;
  freeShipping?: boolean;
}

export interface TwigProductPageInput extends TwigStorefrontInput {
  product: TwigProductDetails;
  related: TwigCatalogProduct[];
}

export function buildTwigProductContext(input: TwigProductPageInput): Record<string, unknown> {
  const base = buildTwigStorefrontContext(input);
  const basePath = `/store/${input.store.slug}`;
  const imageUrls = (input.product.imageUrls ?? []).map((url, i) => ({ url, i })).filter(({ url }) => isUsableProductImage(url)).map(({ url, i }) => urlDaImagem(input.product.id, i, url));
  const compare = input.product.compareAtPriceCents != null && input.product.compareAtPriceCents > input.product.priceCents
    ? input.product.compareAtPriceCents
    : null;
  const discount = compare ? Math.round(((compare - input.product.priceCents) / compare) * 100) : 0;

  const product = {
    id: input.product.id,
    name: input.product.name,
    description: input.product.description ?? "",
    url: `${basePath}/product/${input.product.slug}`,
    price: String(input.product.priceCents),
    price_value: (input.product.priceCents / 100).toFixed(2),
    compare_at_price: compare ? String(compare) : false,
    discount_percent: discount,
    installment_cents: Math.round(input.product.priceCents / 12),
    pix_cents: Math.round(input.product.priceCents * 0.95),
    display_price: input.product.priceCents > 0,
    featured_image: imageUrls[0] ? { url: imageUrls[0], alt: input.product.name } : null,
    images: imageUrls.map((url) => ({ url, alt: input.product.name })),
    has_stock: input.product.available ?? true,
    stock: input.product.available === false ? 0 : 1,
    free_shipping: input.product.freeShipping ?? false,
    variations: [],
  };

  return {
    ...base,
    product,
    related: input.related.map((item) => toItemProduct(item, basePath)),
    template: "product",
    page_title: input.product.name,
  };
}

export interface TwigCartLine {
  key: string;
  name: string;
  label?: string | null;
  images: string[];
  unitPriceCents: number;
  quantity: number;
  max?: number | null;
  atacadoCents?: number | null;
}

export interface TwigCartContextInput extends TwigStorefrontInput {
  lines: TwigCartLine[];
  subtotalCents: number;
  count: number;
  currency: string;
  economyCents?: number;
  freeFromCents?: number | null;
}

export function buildTwigCartContext(input: TwigCartContextInput): Record<string, unknown> {
  const base = buildTwigStorefrontContext(input);
  const lines = input.lines.map((line) => ({
    key: line.key,
    name: line.name,
    label: line.label ?? null,
    images: line.images.map((url) => ({ url })),
    unitPriceCents: line.unitPriceCents,
    quantity: line.quantity,
    max: line.max ?? null,
    atacadoCents: line.atacadoCents ?? null,
  }));

  const subtotalCents = input.subtotalCents;
  const freeFromCents = input.freeFromCents ?? null;
  const pct = freeFromCents ? Math.min(100, Math.round((subtotalCents / freeFromCents) * 100)) : 0;

  return {
    ...base,
    cart: {
      lines,
      items_count: input.count,
      subtotal: subtotalCents,
      currency: input.currency,
      atacadoLigado: (input.economyCents ?? 0) > 0,
      economiaCents: input.economyCents ?? 0,
      freeFromCents,
      freeShippingPct: pct,
      hasFreeShipping: freeFromCents ? subtotalCents >= freeFromCents : false,
    },
    template: "cart",
    page_title: "Carrinho",
  };
}

export interface TwigCatalogPageInput extends TwigStorefrontInput {
  title: string;
  query?: string;
  sort?: string;
  category?: string;
}

export function buildTwigCatalogContext(input: TwigCatalogPageInput): Record<string, unknown> {
  const base = buildTwigStorefrontContext(input);
  const basePath = `/store/${input.store.slug}`;
  const lines = input.products.map((item) => toItemProduct(item, basePath));

  return {
    ...base,
    products: lines,
    template: input.query ? "search" : "category",
    title: input.title,
    page_title: input.title,
    query: input.query ?? "",
    sort: input.sort ?? "",
    category: input.category ?? "",
  };
}