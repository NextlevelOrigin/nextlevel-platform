/**
 * Rota amigável da loja Luis Fornecedor: /luisfornecedor é servida pela rota dedicada (tema Ultra).
 * Deixa passar para a página do tema.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { getStorefront, getStorefrontCatalog, toPublicProduct } from "@/lib/queries/storefront";
import { createThemeRuntime, loadDefaultTranslations } from "@/lib/twig";
import { buildTwigStorefrontContext, type TwigCatalogProduct } from "@/lib/twig/storefront-context";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const LUIS_SLUG = process.env.LUIS_SLUG ?? "luis-fornecedor";
  const storefront = await getStorefront(LUIS_SLUG);
  if (!storefront) {
    return new Response("Loja não encontrada. Configure a loja 'Luis Fornecedor' no painel de lojista primeiro.", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }

  const catalog = await getStorefrontCatalog(storefront.store.id);
  const products: TwigCatalogProduct[] = catalog.map((item) => {
    const product = toPublicProduct(item);
    return {
      id: product.id,
      slug: product.slug,
      name: product.name,
      priceCents: product.priceCents,
      imageUrl: product.images[0] ?? null,
    };
  });

  const vars = buildTwigStorefrontContext({
    store: {
      name: storefront.store.name,
      slug: storefront.store.slug,
      logoUrl: storefront.store.logoUrl,
      logoText: storefront.store.logoText,
      primaryColor: storefront.store.primaryColor,
      accentColor: storefront.store.accentColor,
      whatsapp: storefront.store.whatsapp,
      instagram: storefront.store.instagram,
      contactEmail: storefront.store.contactEmail,
      address: storefront.store.address,
      mpConfigured: Boolean(storefront.store.mpAccessTokenEnc),
    },
    categories: storefront.categories,
    products,
  });

  const themeKey = "tech";

  let appearance: Record<string, unknown> = {};
  if (themeKey !== undefined && themeKey) {
    try {
      const raw = JSON.parse(readFileSync(join(process.cwd(), "themes", themeKey, "config", "settings_data.json"), "utf8")) as Record<string, unknown>;
      for (const key of [
        "background_color",
        "surface_color",
        "text_color",
        "muted_color",
        "accent_color",
        "accent_strong_color",
        "font_headings",
        "font_rest",
        "button_background_color",
        "button_foreground_color",
        "page_width",
        "custom_css",
        "boot_label",
      ]) {
        if (raw[key] !== undefined) appearance[key] = raw[key];
      }
    } catch {
      appearance = {};
    }
    const current = (vars.settings && typeof vars.settings === "object") ? vars.settings : {};
    vars.settings = { ...current, ...appearance };
  }

  try {
    const runtime = createThemeRuntime({
      roots: [join(process.cwd(), "themes", themeKey), process.cwd()],
      assetsBase: `/themes/${themeKey}/static`,
      currency: "BRL",
      translations: loadDefaultTranslations([join(process.cwd(), "themes", themeKey), process.cwd()]),
    });
    const html = runtime.renderWithLayout("templates/pages/home.json", vars);
    return new Response(`<!-- NextLevel Twig preview -->\n${html}`, {
      status: 200,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
        "x-robots-tag": "noindex, nofollow",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "erro desconhecido";
    return new Response(`Erro ao renderizar a pré-visualização: ${message}`, {
      status: 500,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
}
