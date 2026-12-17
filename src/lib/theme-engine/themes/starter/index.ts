/**
 * src/lib/theme-engine/themes/starter/index.ts
 * Fase 2 — Tema padrão gratuito "Starter" usando o novo motor.
 * Tema instalável, zero custo, pronto para uso imediato.
 */

import type { EditorState, Theme } from "@/lib/theme-engine/types";
import { INITIAL_STATE } from "@/lib/theme-engine/editor-presets";

/** Metadados do tema Starter. */
export const STARTER_THEME_META = {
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
} as const;

/** Estado padrão do editor para o tema Starter (usa INITIAL_STATE como base). */
export const STARTER_DEFAULT_STATE: EditorState = {
  ...INITIAL_STATE,
  global: {
    ...INITIAL_STATE.global,
    colorSchemeId: "indigo",
    fontId: "sans",
    radiusId: "suave",
    announcementEnabled: false,
    announcementText: "Frete grátis acima de R$ 199 — use o cupom PRIMEIRA10",
    announcementBg: "#1e1b4b",
    announcementTextColor: "#ffffff",
  },
  topo: {
    ...INITIAL_STATE.topo,
    storeName: "Minha Loja",
    heightPx: 64,
    backgroundColor: "#ffffff",
    textColor: "#0f172a",
    sticky: true,
    showLogo: true,
    showSearch: true,
    showCart: true,
    showWhatsapp: true,
  },
  menus: {
    ...INITIAL_STATE.menus,
    enabled: true,
    preset: "horizontal",
    backgroundColor: "#ffffff",
    textColor: "#0f172a",
    items: [
      { id: "inicio", label: "Início", href: "/" },
      { id: "novidades", label: "Novidades", href: "/novidades" },
      { id: "categorias", label: "Categorias", href: "/categorias" },
      { id: "ofertas", label: "Ofertas", href: "/ofertas" },
      { id: "contato", label: "Contato", href: "/contato" },
    ],
  },
  mobile: {
    ...INITIAL_STATE.mobile,
    enabled: true,
    showHamburgerMenu: true,
    fixedTopBar: false,
    fixedBottomBar: true,
    showLabels: false,
  },
  modulosExtras: {
    ...INITIAL_STATE.modulosExtras,
    enabled: true,
    showTrustBar: true,
    showCountdown: false,
    showTestimonials: true,
    showNewsletter: true,
    showFaq: false,
    showFloatingWhatsapp: true,
    highlightText: "Frete grátis acima de R$ 199",
  },
  boxProduto: {
    ...INITIAL_STATE.boxProduto,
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
    ...INITIAL_STATE.paginaProduto,
    enabled: true,
    preset: "padrao",
    showBreadcrumbs: true,
    showTabs: true,
    showRelated: true,
    showStickyBuyBar: true,
  },
  checkout: {
    ...INITIAL_STATE.checkout,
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
    ...INITIAL_STATE.rodape,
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
    ...INITIAL_STATE.banners,
    enabled: true,
    preset: "carrossel",
    slots: {
      home_hero: {
        active: true,
        title: "Coleção Verão 2026",
        subtitle: "Estilo e conforto para o dia a dia. Até 30% OFF.",
        ctaLabel: "Ver coleção",
        overlayOpacity: 40,
        imageUrl: undefined,
      },
      home_tarja: {
        active: true,
        title: "",
        subtitle: "🚚 Frete rápido 24h  •  💳 10% OFF no Pix  •  💳 Até 12x s/ juros  •  🔄 Troca grátis 30d",
        ctaLabel: "",
        overlayOpacity: 0,
        imageUrl: undefined,
      },
      home_mini_banners: {
        active: true,
        title: "",
        subtitle: "",
        ctaLabel: "",
        overlayOpacity: 0,
        imageUrl: undefined,
      },
      home_vitrine_split: {
        active: true,
        title: "Destaque da Semana",
        subtitle: "Lançamentos com frete grátis",
        ctaLabel: "Ver lançamentos",
        overlayOpacity: 0,
        imageUrl: undefined,
      },
      home_duplo: {
        active: true,
        title: "",
        subtitle: "",
        ctaLabel: "",
        overlayOpacity: 0,
        imageUrl: undefined,
      },
      category_top: {
        active: true,
        title: "Categoria em Destaque",
        subtitle: "",
        ctaLabel: "",
        overlayOpacity: 0,
        imageUrl: undefined,
      },
      pdp_inline: {
        active: true,
        title: "Qualidade garantida",
        subtitle: "Produto testado e aprovado",
        ctaLabel: "",
        overlayOpacity: 0,
        imageUrl: undefined,
      },
      cart_upsell: {
        active: true,
        title: "Complete seu look",
        subtitle: "Adicione um acessório com 20% OFF",
        ctaLabel: "Adicionar",
        overlayOpacity: 0,
        imageUrl: undefined,
      },
    },
  },
} satisfies EditorState;

/** Gera o objeto Theme completo para o catálogo/loja. */
export function createStarterTheme(): Theme {
  return {
    key: STARTER_THEME_META.key,
    name: STARTER_THEME_META.name,
    tier: STARTER_THEME_META.tier,
    priceCents: STARTER_THEME_META.priceCents,
    release: STARTER_THEME_META.release,
    pages: {
      home: { v: 1, order: [], sections: {} },
      product: { v: 1, order: [], sections: {} },
      collection: { v: 1, order: [], sections: {} },
      cart: { v: 1, order: [], sections: {} },
      search: { v: 1, order: [], sections: {} },
    },
    globals: {
      style: {
        primary: "#4f46e5",
        accent: "#4f46e5",
        background: "#f8fafc",
        surface: "#ffffff",
        text: "#0f172a",
        muted: "#64748b",
        radius: 4,
      },
      fonts: {
        heading: "Inter, system-ui, sans-serif",
        body: "Inter, system-ui, sans-serif",
      },
      header: { v: 1, order: [], sections: {} },
      footer: { v: 1, order: [], sections: {} },
      announcementBar: { v: 1, order: [], sections: {} },
    },
  };
}

/** Exporta o tema pronto para uso. */
export const STARTER_THEME = createStarterTheme();
