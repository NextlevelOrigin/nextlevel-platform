import { existsSync } from "node:fs";
import { join } from "node:path";
import { getStorefront, getStorefrontCatalog, toPublicProduct } from "@/lib/queries/storefront";
import { createThemeRuntime, loadDefaultTranslations } from "@/lib/twig";
import { buildTwigStorefrontContext, buildTwigProductContext, buildTwigCatalogContext, buildTwigCartContext, type TwigCatalogProduct } from "./storefront-context";

const VALID_KEY = /^[a-z0-9-]{1,40}$/;

function themeExists(key: string | null | undefined): key is string {
  return !!key && VALID_KEY.test(key) && existsSync(join(process.cwd(), "themes", key));
}

const LUIS_STORE_SLUG = process.env.LUIS_SLUG ?? "luis-fornecedor";

/** Fallback do tema próprio enquanto a chave salva da loja ainda não aponta para um pacote Twig. */
const TEMA_PADRAO_POR_LOJA: Record<string, string> = {
  [LUIS_STORE_SLUG]: "luis-fornecedor",
};

export function resolveStoreTheme(slug: string, linkedThemeKey: string | null): string | null {
  if (themeExists(linkedThemeKey)) return linkedThemeKey;
  const defaultTheme = TEMA_PADRAO_POR_LOJA[slug];
  return themeExists(defaultTheme) ? defaultTheme : null;
}

export async function twigThemeForStore(slug: string): Promise<string | null> {
  const sf = await getStorefront(slug);
  if (!sf) return null;
  return resolveStoreTheme(slug, sf.themeKey);
}

/**
 * Chave do tema Twig da loja: `?theme=` na URL (pré-visualização) vence sobre o
 * tema atribuído à loja, desde que a pasta do tema exista.
 */
export function resolveThemeKey(requested: string | null | undefined, storefrontThemeKey: string | null): string | null {
  return themeExists(requested) ? requested : themeExists(storefrontThemeKey) ? storefrontThemeKey : null;
}

function toTwigProduct(item: ReturnType<typeof toPublicProduct>): TwigCatalogProduct {
  return {
    id: item.id,
    slug: item.slug,
    name: item.name,
    priceCents: item.priceCents,
    imageUrl: item.images?.[0] ?? null,
    available: item.available > 0,
    categoryId: item.categoryId ?? null,
    description: null,
    freeShipping: false,
  };
}

export async function renderStorePage({
  slug,
  page,
  requestedTheme,
  productSlug,
  category,
}: {
  slug: string;
  page: "home" | "product" | "catalog" | "cart";
  requestedTheme?: string | null;
  productSlug?: string | null;
  category?: string | null;
}): Promise<Response> {
  const storefront = await getStorefront(slug);
  if (!storefront) {
    return new Response("Loja não encontrada.", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  }

  const temaDefault = await twigThemeForStore(slug);
  const themeKey = resolveThemeKey(requestedTheme, temaDefault);
  const roots = [process.cwd()];
  if (themeKey) roots.push(join(process.cwd(), "themes", themeKey));
  const runtime = createThemeRuntime({
    roots,
    assetsBase: themeKey ? `/themes/${themeKey}/static` : undefined,
    currency: "BRL",
    translations: loadDefaultTranslations(roots),
  });

  const catalogRaw = await getStorefrontCatalog(storefront.store.id);
  const catalog: TwigCatalogProduct[] = catalogRaw.map((item) => toTwigProduct(toPublicProduct(item)));

  const baseInput = {
    store: {
      name: storefront.store.name,
      slug: storefront.store.slug,
      tagline: storefront.store.tagline ?? null,
      logoUrl: storefront.store.logoUrl ?? null,
      logoText: storefront.store.logoText ?? null,
      primaryColor: storefront.store.primaryColor,
      accentColor: storefront.store.accentColor,
      whatsapp: storefront.store.whatsapp ?? null,
      instagram: storefront.store.instagram ?? null,
      contactEmail: storefront.store.contactEmail ?? null,
      address: storefront.store.address ?? null,
      minOrderCents: storefront.store.minOrderCents,
      mpConfigured: Boolean((storefront.store as { mpAccessTokenEnc?: string | null }).mpAccessTokenEnc),
    },
    categories: storefront.categories,
    products: catalog,
    appearance: storefront.settings,
  } as Parameters<typeof buildTwigStorefrontContext>[0];

  let vars: Record<string, unknown>;
  let template: "home" | "product" | "category" | "cart";
  switch (page) {
    case "product": {
      const item = catalog.find((p) => p.slug === productSlug);
      if (!item) {
        return new Response("Produto não encontrado.", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
      }
      const related = catalog.filter((p) => p.categoryId === item.categoryId && p.id !== item.id).slice(0, 4);
      vars = buildTwigProductContext({
        ...baseInput,
        product: {
          id: item.id,
          slug: item.slug,
          name: item.name,
          description: null,
          priceCents: item.priceCents,
                imageUrls: (item.imageUrl ? [item.imageUrl] : []).filter((url: string) => !/picsum\.photos/i.test(url)),
          available: item.available,
          freeShipping: false,
        },
        related: related.map((p) => ({
          id: p.id,
          slug: p.slug,
          name: p.name,
          priceCents: p.priceCents,
          imageUrl: p.imageUrl,
          available: p.available,
          categoryId: p.categoryId,
          description: null,
          freeShipping: false,
          compareAtPriceCents: p.compareAtPriceCents ?? undefined,
        })),
      });
      template = "product";
      break;
    }
    case "catalog": {
      let items = catalog;
      let categoryName: string | undefined;
      if (category) {
        const cat = storefront.categories.find((c) => c.slug === category);
        if (cat) {
          items = catalog.filter((p) => p.categoryId === cat.id);
          categoryName = cat.name;
        }
      }
      vars = buildTwigCatalogContext({
        ...baseInput,
        products: items,
        title: categoryName ?? "Catálogo",
        category: category ?? "",
        query: "",
        sort: "",
      });
      template = "category";
      break;
    }
    case "cart": {
      vars = buildTwigCartContext({
        ...baseInput,
        products: [],
        lines: [],
        subtotalCents: 0,
        count: 0,
        currency: "BRL",
      });
      template = "cart";
      break;
    }
    default: {
      vars = buildTwigStorefrontContext(baseInput);
      template = "home";
    }
  }

  const html = runtime.renderWithLayout(`templates/pages/${template}.json`, vars);
  return new Response(`<!-- NextLevel Twig -->\n${html}`, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex, nofollow",
    },
  });
}
