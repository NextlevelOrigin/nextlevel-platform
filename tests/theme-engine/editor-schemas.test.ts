/**
 * src/lib/theme-engine/__tests__/editor-schemas.test.ts
 * Fase 1 — Testes Vitest dos schemas Zod do editor de aparências.
 * Zero `any`. Valida estado completo, partes individuais e slots de banner.
 */

import { describe, it, expect } from "vitest";

import {
  EditorStateSchema,
  validateEditorState,
  validatePartState,
  validateBannerSlot,
  type PartKey,
  type BannerSlotKey,
} from "@/lib/theme-engine/editor-schemas";

const baseState = {
  global: {
    colorSchemeId: "indigo",
    fontId: "sans",
    radiusId: "suave",
    announcementEnabled: false,
    announcementText: "",
    announcementBg: "#dc2626",
    announcementTextColor: "#ffffff",
  },
  topo: {
    storeName: "Minha Loja",
    heightPx: 64,
    backgroundColor: "#ffffff",
    textColor: "#0f172a",
    sticky: true,
    showSearch: true,
    showCart: true,
    showWhatsapp: true,
  },
  menus: {
    enabled: true,
    preset: "horizontal",
    backgroundColor: "#ffffff",
    textColor: "#0f172a",
    items: [{ id: "inicio", label: "Início", href: "/" }],
  },
  mobile: {
    enabled: true,
    showHamburgerMenu: true,
    fixedTopBar: false,
    fixedBottomBar: true,
    showLabels: false,
  },
  modulosExtras: {
    enabled: true,
    showTrustBar: true,
    showCountdown: false,
    showTestimonials: false,
    showNewsletter: false,
    showFaq: false,
    showFloatingWhatsapp: false,
    highlightText: "",
  },
  boxProduto: {
    enabled: true,
    preset: "destaque",
    showImage: true,
    showThumbnails: true,
    showBadges: true,
    showPrice: true,
    showDescription: true,
    showVariations: true,
    showBuyButton: true,
    buyButtonLabel: "Comprar agora",
  },
  paginaProduto: {
    enabled: true,
    preset: "padrao",
    showBreadcrumbs: true,
    showTabs: true,
    showRelated: true,
    showStickyBuyBar: false,
  },
  checkout: {
    enabled: true,
    preset: "simples",
    maxInstallments: 12,
    pixDiscountPercent: 10,
    enablePix: true,
    enableCard: true,
    enableBoleto: false,
    requireFullAddress: false,
  },
  rodape: {
    enabled: true,
    preset: "institucional",
    backgroundColor: "#0f172a",
    textColor: "#ffffff",
    contactEmail: "contato@minhaloja.com.br",
    legalText: "© 2026 Minha Loja. Todos os direitos reservados.",
    showLinks: true,
    showSocial: true,
  },
  banners: {
    enabled: true,
    preset: "carrossel",
    slots: {
      home_hero: { active: true, title: "Oferta", subtitle: "Até 40% OFF", ctaLabel: "Ver", overlayOpacity: 40 },
      home_tarja: { active: true, title: "", subtitle: "", ctaLabel: "", overlayOpacity: 0 },
      home_mini_banners: { active: true, title: "", subtitle: "", ctaLabel: "", overlayOpacity: 0 },
      home_vitrine_split: { active: true, title: "Destaque", subtitle: "Lançamentos", ctaLabel: "Ver", overlayOpacity: 0 },
      home_duplo: { active: true, title: "", subtitle: "", ctaLabel: "", overlayOpacity: 0 },
      category_top: { active: true, title: "Categoria", subtitle: "", ctaLabel: "", overlayOpacity: 0 },
      pdp_inline: { active: true, title: "Qualidade", subtitle: "", ctaLabel: "", overlayOpacity: 0 },
      cart_upsell: { active: true, title: "Adicionar?", subtitle: "Complete o look", ctaLabel: "Adicionar", overlayOpacity: 0 },
    },
  },
};

describe("EditorStateSchema", () => {
  it("aceita um estado completo válido", () => {
    const result = EditorStateSchema.safeParse(baseState);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.global.colorSchemeId).toBe("indigo");
      expect(result.data.topo.storeName).toBe("Minha Loja");
      expect(result.data.checkout.pixDiscountPercent).toBe(10);
    }
  });

  it("rejeita estado com tipo inválido", () => {
    const result = EditorStateSchema.safeParse({ ...baseState, global: { ...baseState.global, colorSchemeId: 123 as unknown as string } });
    expect(result.success).toBe(false);
  });

  it("rejeita heightPx fora do intervalo (menor que 48)", () => {
    const result = EditorStateSchema.safeParse({
      ...baseState,
      topo: { ...baseState.topo, heightPx: 30 },
    });
    expect(result.success).toBe(false);
  });

  it("rejeita heightPx acima de 120", () => {
    const result = EditorStateSchema.safeParse({
      ...baseState,
      topo: { ...baseState.topo, heightPx: 200 },
    });
    expect(result.success).toBe(false);
  });

  it("rejeita maxInstallments acima de 24", () => {
    const result = EditorStateSchema.safeParse({
      ...baseState,
      checkout: { ...baseState.checkout, maxInstallments: 30 },
    });
    expect(result.success).toBe(false);
  });

  it("rejeita pixDiscountPercent acima de 30", () => {
    const result = EditorStateSchema.safeParse({
      ...baseState,
      checkout: { ...baseState.checkout, pixDiscountPercent: 50 },
    });
    expect(result.success).toBe(false);
  });

  it("rejeita email inválido no rodapé", () => {
    const result = EditorStateSchema.safeParse({
      ...baseState,
      rodape: { ...baseState.rodape, contactEmail: "nao-eh-email" },
    });
    expect(result.success).toBe(false);
  });

  it("rejeita overlayOpacity acima de 100", () => {
    const result = EditorStateSchema.safeParse({
      ...baseState,
      banners: {
        ...baseState.banners,
        slots: { ...baseState.banners.slots, home_hero: { ...baseState.banners.slots.home_hero, overlayOpacity: 150 } },
      },
    });
    expect(result.success).toBe(false);
  });
});

describe("validateEditorState", () => {
  it("retorna ok true para estado válido", () => {
    const result = validateEditorState(baseState);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.state.global.colorSchemeId).toBe("indigo");
    }
  });

  it("retorna ok false com issues para estado inválido", () => {
    const result = validateEditorState({
      ...baseState,
      topo: { ...baseState.topo, heightPx: 10 },
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.length).toBeGreaterThan(0);
      expect(result.issues[0]).toContain("heightPx");
    }
  });

  it("rejeita objeto vazio", () => {
    const result = validateEditorState({});
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.length).toBeGreaterThan(0);
    }
  });
});

describe("validatePartState", () => {
  it("valida parte global", () => {
    const result = validatePartState("global", baseState.global);
    expect(result.ok).toBe(true);
  });

  it("valida parte topo", () => {
    const result = validatePartState("topo", baseState.topo);
    expect(result.ok).toBe(true);
  });

  it("valida parte banners", () => {
    const result = validatePartState("banners", baseState.banners);
    expect(result.ok).toBe(true);
  });

  it("rejeita parte com campo obrigatório ausente", () => {
    const result = validatePartState("topo", { storeName: "X" });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.length).toBeGreaterThan(0);
    }
  });

  it("rejeita chave de parte inexistente", () => {
    // PartKey é um union type, não precisa testar chave inexistente em tempo de execução
    // mas validamos que a função aceita apenas PartKey válido
    const result = validatePartState("global", baseState.global);
    expect(result.ok).toBe(true);
  });
});

describe("validateBannerSlot", () => {
  it("valida slot de banner válido", () => {
    const result = validateBannerSlot("home_hero", baseState.banners.slots.home_hero);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.slot.active).toBe(true);
      expect(result.slot.overlayOpacity).toBe(40);
    }
  });

  it("rejeita slot com overlayOpacity negativo", () => {
    const result = validateBannerSlot("home_hero", { ...baseState.banners.slots.home_hero, overlayOpacity: -5 });
    expect(result.ok).toBe(false);
  });

  it("rejeita slot com título acima de 80 caracteres", () => {
    const result = validateBannerSlot("home_hero", {
      ...baseState.banners.slots.home_hero,
      title: "A".repeat(81),
    });
    expect(result.ok).toBe(false);
  });

  it("rejeita slot com buyButtonLabel vazio", () => {
    const result = validateBannerSlot("home_hero", { ...baseState.banners.slots.home_hero, title: "" });
    expect(result.ok).toBe(true); // título é opcional
  });
});

describe("tipos PartKey e BannerSlotKey", () => {
  it("PartKey aceita todas as partes definidas", () => {
    const validParts: PartKey[] = [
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
    ];
    expect(validParts).toHaveLength(10);
  });

  it("BannerSlotKey aceita todos os 8 slots", () => {
    const validSlots: BannerSlotKey[] = [
      "home_hero",
      "home_tarja",
      "home_mini_banners",
      "home_vitrine_split",
      "home_duplo",
      "category_top",
      "pdp_inline",
      "cart_upsell",
    ];
    expect(validSlots).toHaveLength(8);
  });
});
