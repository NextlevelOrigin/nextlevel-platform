import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { Script } from "node:vm";
import { describe, expect, it } from "vitest";
import { THEME_BY_KEY } from "@/lib/themes/catalog";
import { TEMPLATES_FILTER } from "@/lib/themes/portfolio";
import { createStorefrontRuntime, readThemeAppearanceSettings } from "@/lib/themes/runtime";
import { resolveStoreTheme } from "@/lib/twig/store-render";
import {
  buildTwigCartContext,
  buildTwigCatalogContext,
  buildTwigProductContext,
  buildTwigStorefrontContext,
  toItemProduct,
} from "@/lib/twig/storefront-context";

const ROOT = process.cwd();
const THEME_DIR = join(ROOT, "themes", "luis-fornecedor");

const baseStore = {
  name: "Luis Fornecedor",
  slug: "luis-fornecedor",
  logoUrl: null,
  logoText: "LUIS FORNECEDOR",
  primaryColor: "#0F172A",
  accentColor: "#059669",
  whatsapp: "5511941633552",
  instagram: null,
  contactEmail: "contato@luisfornecedor.com.br",
  address: "Rua São Caetano, 812 - Brás, 2º andar, Corredor D Azul",
  mpConfigured: false,
};

describe("tema Twig luis-fornecedor", () => {
  it("possui 100% da estrutura obrigatória de temas Twig e miniaturas", () => {
    const requiredFiles = [
      "layouts/layout.tpl",
      "layouts/resources/style-tokens.tpl",
      "config/settings_data.json",
      "config/settings_schema.json",
      "templates/layout/header.json",
      "templates/layout/footer.json",
      "templates/pages/home.json",
      "templates/pages/product.json",
      "templates/pages/category.json",
      "templates/pages/search.json",
      "templates/pages/cart.json",
      "sections/header.tpl",
      "sections/footer.tpl",
      "sections/hero-festas.tpl",
      "sections/catalog-departments.tpl",
      "sections/store-location.tpl",
      "sections/main-product.tpl",
      "sections/main-collection.tpl",
      "sections/main-cart.tpl",
      "snippets/mobile-nav.tpl",
      "snippets/product-card.tpl",
      "blocks/brand-link.tpl",
      "blocks/hero-slide.tpl",
      "static/css/style-critical.css",
      "static/css/style-utilities.css",
      "static/css/style-async.css",
      "static/js/store.js",
      "translations/pt.default.json",
    ];
    for (const rel of requiredFiles) {
      expect(existsSync(join(THEME_DIR, rel)), rel).toBe(true);
    }

    const desktopShot = join(ROOT, "public", "temas", "luis-fornecedor-desktop-3.webp");
    const mobileShot = join(ROOT, "public", "temas", "luis-fornecedor-mobile-3.webp");
    expect(existsSync(desktopShot)).toBe(true);
    expect(existsSync(mobileShot)).toBe(true);
    expect(statSync(desktopShot).size).toBeGreaterThan(0);
    expect(statSync(mobileShot).size).toBeGreaterThan(0);
  });

  it("está cadastrado no catálogo como grátis e liberado, e incluído no filtro de portfólio", () => {
    const entry = THEME_BY_KEY["luis-fornecedor"];
    expect(entry).toBeDefined();
    expect(entry?.priceCents).toBe(0);
    expect(entry?.release).toBe("released");
    expect(TEMPLATES_FILTER).toContain("luis-fornecedor");
  });

  it("usa o tema próprio do Luis quando a loja ainda aponta para um tema sem pacote Twig", () => {
    const slug = process.env.LUIS_SLUG ?? "luis-fornecedor";
    expect(resolveStoreTheme(slug, "nexa-atacado")).toBe("luis-fornecedor");
    expect(resolveStoreTheme("outra-loja", null)).toBeNull();
  });

  it("entrega JavaScript válido para carregar catálogo e carrinho no navegador", () => {
    const storeJs = readFileSync(join(THEME_DIR, "static/js/store.js"), "utf8");
    expect(() => new Script(storeJs)).not.toThrow();
  });

  it("não publica imagens de referência como se fossem fotos reais", () => {
    const item = toItemProduct({
      id: "p1",
      slug: "capa-cinza",
      name: "Capa de celular",
      priceCents: 5500,
      imageUrl: "art:#111827,#ffffff,#9ca3af",
    }, "/store/luis-fornecedor");
    expect(item.featured_image).toBeNull();

    const productContext = buildTwigProductContext({
      store: baseStore,
      categories: [],
      products: [],
      product: {
        id: "p1",
        slug: "capa-cinza",
        name: "Capa de celular",
        priceCents: 5500,
        imageUrls: ["art:#111827,#ffffff,#9ca3af"],
      },
      related: [],
    });
    expect(productContext.product).toMatchObject({ images: [] });
  });

  it("renderiza home, product, category, search e cart sem erros e preserva o visual de referência", () => {
    const runtime = createStorefrontRuntime("luis-fornecedor");
    const appearance = readThemeAppearanceSettings("luis-fornecedor");

    const homeCtx = buildTwigStorefrontContext({
      store: baseStore,
      categories: [],
      products: [],
    });
    homeCtx.settings = { ...(homeCtx.settings as Record<string, unknown>), ...appearance };

    const homeHtml = runtime.renderWithLayout("templates/pages/home.json", homeCtx);
    const utilityCss = readFileSync(join(THEME_DIR, "static/css/style-utilities.css"), "utf8");
    const utilityCssVersion = createHash("sha256").update(utilityCss).digest("hex").slice(0, 16);
    expect(homeHtml).toContain("LOJA L2099 • BRÁS SP");
    expect(homeHtml).toContain(`/themes/luis-fornecedor/static/css/style-utilities.css?v=${utilityCssVersion}`);
    expect(homeHtml).toContain("Boas festas com Luis fornecedor");
    expect(homeHtml).toContain("Perfumes Árabes");
    expect(homeHtml).toContain("Cremes &amp; Hidratantes");
    expect(homeHtml).toContain("Bodysplash");
    expect(homeHtml).toContain("Smartwatches");
    expect(homeHtml).toContain("Eletrônicos");
    expect(homeHtml).toContain("Variedades");
    expect(homeHtml).toContain("Rua São Caetano, 812");
    expect(homeHtml).toContain("Corredor D Azul");
    expect(homeHtml).toContain("8h às 16h");
    expect(homeHtml).toContain('id="pdp-modal"');
    expect(homeHtml).toContain('id="cart-drawer"');
    expect(homeHtml).toContain('id="sticky-bulk-bar"');
    const storeJs = readFileSync(join(THEME_DIR, "static/js/store.js"), "utf8");
    const storeJsVersion = createHash("sha256").update(storeJs).digest("hex").slice(0, 16);
    expect(homeHtml).toContain(`/themes/luis-fornecedor/static/js/store.js?v=${storeJsVersion}`);
    expect(homeHtml).not.toContain("cdn.tailwindcss.com");

    const catalogCtx = buildTwigCatalogContext({
      store: baseStore,
      categories: [{ id: "c1", name: "Perfumes Árabes", slug: "arabes" }],
      products: [
        {
          id: "p1",
          slug: "oud-imperial",
          name: "Perfume Árabe Oud Imperial 100ml",
          priceCents: 5800,
          compareAtPriceCents: 14990,
          available: true,
          categoryId: "c1",
        },
      ],
      title: "Perfumes Árabes",
      category: "arabes",
    });
    const categoryHtml = runtime.renderWithLayout("templates/pages/category.json", catalogCtx);
    expect(categoryHtml).toContain("Perfume Árabe Oud Imperial 100ml");

    const searchHtml = runtime.renderWithLayout("templates/pages/search.json", {
      ...catalogCtx,
      products: [],
      query: "oud",
      template: "search",
    });
    expect(searchHtml).toContain('id="departments-container"');

    const productCtx = buildTwigProductContext({
      store: baseStore,
      categories: [],
      products: [],
      product: {
        id: "p1",
        slug: "oud-imperial",
        name: "Perfume Árabe Oud Imperial 100ml",
        priceCents: 5800,
        compareAtPriceCents: 14990,
        available: true,
      },
      related: [],
    });
    const productHtml = runtime.renderWithLayout("templates/pages/product.json", productCtx);
    expect(productHtml).toContain("Perfume Árabe Oud Imperial 100ml");
    expect(productHtml).toContain("10 un");
    expect(productHtml).toContain("25 un");
    expect(productHtml).toContain("50 un");
    expect(productHtml).toContain("Consulte entrega pelo CEP");
    expect(productHtml).toContain("A cotação ainda não é automática");

    const cartCtx = buildTwigCartContext({
      store: baseStore,
      categories: [],
      products: [],
      lines: [],
      subtotalCents: 0,
      count: 0,
      currency: "BRL",
    });
    const cartHtml = runtime.renderWithLayout("templates/pages/cart.json", cartCtx);
    expect(cartHtml).toContain("R$ 500,00");
    expect(cartHtml).toContain("R$ 50,00");

    expect(storeJs).toContain("MIN_WHOLESALE_ORDER = 500.00");
    expect(storeJs).toContain("EXCURSION_FIXED_FEE = 50.00");
    expect(storeJs).toContain("QUICK_QTY_SHORTCUTS = [10, 25, 50]");
    expect(storeJs).not.toContain("REFERENCE_PRODUCTS");
    expect(storeJs).toContain("department.productCount >= 10");
    expect(storeJs).toContain("var dur = 78 + idx * 6");
    expect(storeJs).toContain("lf_cart_v2_");
    expect(storeJs).toContain("LEGACY_CART_STORAGE_KEY");
    expect(storeJs).not.toContain("Lucro Estimado na Revenda");
    expect(storeJs).toContain("O envio desta mensagem é uma solicitação de pedido, não uma cobrança.");
  });
});
