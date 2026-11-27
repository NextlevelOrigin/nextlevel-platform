/**
 * Pré-visualização somente leitura do motor Twig.
 *
 * Endereço: /store/<slug>/twig
 * Monta o contexto a partir do banco e renderiza a home com os arquivos `.tpl`.
 * Não grava nada, não substitui a vitrine atual e não é indexada.
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { getStorefront, getStorefrontCatalog, toPublicProduct } from "@/lib/queries/storefront";
import { createThemeRuntime, loadDefaultTranslations } from "@/lib/twig";
import { buildTwigStorefrontContext, type TwigCatalogProduct } from "@/lib/twig/storefront-context";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const rawTheme = new URL(request.url).searchParams.get("theme");
  const ALIASES: Record<string, string> = { ultra: "tech" };
  const requested = rawTheme ? (ALIASES[rawTheme] ?? rawTheme) : null;
  const storefront = await getStorefront(slug);
  if (!storefront) {
    return new Response("Loja não encontrada.", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  }
  const themeExists = (key: string | null | undefined): key is string =>
    !!key && /^[a-z0-9-]{1,40}$/.test(key) && existsSync(join(process.cwd(), "themes", key));
  // Sem ?theme na URL, usa o tema atribuído à loja (se ele tem pasta de tema); senão, o tema raiz.
  const themeKey = themeExists(requested) ? requested : themeExists(storefront.themeKey) ? storefront.themeKey : null;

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

  let appearance: Record<string, unknown> = {};
  if (themeKey) {
    try {
      const raw = JSON.parse(readFileSync(join(process.cwd(), "themes", themeKey, "config", "settings_data.json"), "utf8")) as Record<string, unknown>;
      for (const key of ["background_color", "surface_color", "text_color", "muted_color", "accent_color", "accent_strong_color", "font_headings", "font_rest", "button_background_color", "button_foreground_color", "page_width", "custom_css", "boot_label"]) {
        if (raw[key] !== undefined) appearance[key] = raw[key];
      }
    } catch {
      appearance = {};
    }
    const current = (vars.settings && typeof vars.settings === "object") ? vars.settings as Record<string, unknown> : {};
    vars.settings = { ...current, ...appearance };
  }

  try {
    const roots = themeKey ? [join(process.cwd(), "themes", themeKey), process.cwd()] : [process.cwd()];
    const runtime = createThemeRuntime({
      roots,
      assetsBase: themeKey ? `/themes/${themeKey}/static` : undefined,
      currency: "BRL",
      translations: loadDefaultTranslations(roots),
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