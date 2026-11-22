import { describe, expect, it } from "vitest";
import { SECTION_COMPONENTS } from "@/components/storefront/sections";
import { THEME_BY_KEY, hasPublicDemo, isReleased } from "@/lib/themes/catalog";
import { buildPreset, type PresetContext } from "@/lib/themes/presets";
import { sectionSchema } from "@/lib/themes/sections";
import { normalizeTemplate } from "@/lib/themes/template";

const ctx = (extra: Partial<PresetContext> = {}): PresetContext => ({
  storeName: "Vestiário de Exemplo",
  tagline: null,
  primary: "#000000",
  accent: "#ffffff",
  announcement: "",
  footerText: "",
  categories: [
    { id: "cat-camisas", name: "Camisas", slug: "camisas" },
    { id: "cat-vestuario", name: "Vestuário", slug: "vestuario" },
    { id: "cat-treino", name: "Treino", slug: "treino" },
    { id: "cat-acessorios", name: "Acessórios", slug: "acessorios" },
  ],
  now: new Date("2026-11-18T12:00:00Z"),
  ...extra,
});

describe("tema Arquibancada", () => {
  it("fica em revisão, sem preço aprovado ou venda, mas permite demonstração por link", () => {
    const theme = THEME_BY_KEY.arquibancada!;
    expect(theme).toMatchObject({ family: "sport", level: 4, release: "review", priceCents: 0, pricePending: true });
    expect(isReleased(theme)).toBe(false);
    expect(hasPublicDemo(theme)).toBe(true);
  });

  it("usa um destaque próprio e cria modelos válidos para as quatro páginas", () => {
    const preset = buildPreset("arquibancada", ctx())!;
    expect(preset.style).toMatchObject({ primary: "#101411", accent: "#b7f34a", background: "#090c0a", surface: "#111512", text: "#f4f6f2", border: "#333b34", animations: false });
    expect(Object.values(preset.pages.home.sections).find((section) => section.type === "jersey-hero")?.settings).toMatchObject({
      heading: "Seu jogo. Seu manto.",
      ctaLabel: "Explorar camisas",
      showProduct: true,
    });
    expect(preset.globals.header.sections.header).toMatchObject({ type: "header-plus", settings: { showSearch: true, tone: "dark" } });
    expect(Object.values(preset.pages.home.sections).filter((section) => section.type === "product-showcase").map((section) => section.settings.collection)).toEqual([
      "cat-camisas", "cat-vestuario", "cat-treino", "cat-acessorios",
    ]);
    expect(Object.values(preset.pages.home.sections).find((section) => section.type === "product-showcase")?.settings).toMatchObject({
      source: "collection",
      collection: "cat-camisas",
      count: 3,
      cardStyle: "stadium",
    });
    expect(Object.values(preset.pages.product.sections).find((section) => section.type === "product-main")?.settings).toMatchObject({
      gallery: "thumbs",
      presentation: "stadium",
      stickyBuyBar: true,
    });
    expect(sectionSchema("product-main")?.settings.find((setting) => setting.id === "presentation")?.type).toBe("select");
    expect(sectionSchema("jersey-hero")).toBeDefined();
    expect(SECTION_COMPONENTS["jersey-hero"]).toBeDefined();
    for (const page of ["home", "product", "collection", "cart"] as const) {
      expect(normalizeTemplate(preset.pages[page], "content", page).template.order.length).toBeGreaterThan(0);
    }
  });

  it("mantém os banners existentes da loja como uma seção de campanha", () => {
    const preset = buildPreset("arquibancada", ctx({
      heroSlides: [{ image: "/assets/ast_teste", imageMobile: "/assets/ast_mobile", title: "Nova coleção", text: "Camisas para a temporada", ctaLabel: "Ver agora" }],
    }))!;
    const campaign = Object.values(preset.pages.home.sections).find((section) => section.type === "hero-banner")!;
    expect(campaign.settings.autoplay).toBe(false);
    expect(campaign.blocks[campaign.blockOrder[0]!]!.settings).toMatchObject({
      image: "/assets/ast_teste",
      imageMobile: "/assets/ast_mobile",
      title: "Nova coleção",
    });
  });
});
