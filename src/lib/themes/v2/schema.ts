import type { ContainerMode, EngineVersion, HeroSlideV2, WholesaleRuleV2 } from "./types";

export type PageScopeV2 = "storefront" | "landing";

export type SectionTypeV2 =
  | "hero-b2b"
  | "wholesale-bar"
  | "catalog-b2b"
  | "campaign-strip"
  | "value-grid"
  | "faq-accordion"
  | "landing-cta";

export type SectionInstanceV2 = {
  id: string;
  type: SectionTypeV2;
  title: string;
  container: ContainerMode;
  hidden?: boolean;
  settings: Record<string, unknown>;
};

export type ThemeDocumentV2 = {
  version: 2;
  themeKey: string;
  engineVersion: EngineVersion;
  scope: PageScopeV2;
  tokens: {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    accent: string;
    accentText: string;
    radius: "sm" | "md" | "lg" | "xl";
  };
  heroSlides: HeroSlideV2[];
  wholesale: WholesaleRuleV2;
  sections: SectionInstanceV2[];
};

export function createDefaultLuisDocumentV2(
  storeName: string,
  whatsapp: string | null,
  wholesale: WholesaleRuleV2,
  heroSlides: HeroSlideV2[],
): ThemeDocumentV2 {
  const waHref = whatsapp ? `https://wa.me/${whatsapp.replace(/\D/g, "")}` : "#catalogo-real";
  return {
    version: 2,
    themeKey: "luis-fornecedor-b2b",
    engineVersion: "v2",
    scope: "storefront",
    tokens: {
      bg: "#ffffff",
      surface: "#f8fafc",
      text: "#0f172a",
      muted: "#475569",
      accent: "#2563eb",
      accentText: "#ffffff",
      radius: "xl",
    },
    heroSlides,
    wholesale,
    sections: [
      {
        id: "sec-hero-b2b",
        type: "hero-b2b",
        title: "Destaque Principal B2B",
        container: "full",
        hidden: false,
        settings: {
          showSearch: true,
          showCartPill: true,
          whatsappHref: waHref,
          storeName,
        },
      },
      {
        id: "sec-wholesale-bar",
        type: "wholesale-bar",
        title: "Regras de Atacado & Retirada",
        container: "boxed",
        hidden: false,
        settings: {},
      },
      {
        id: "sec-catalog-b2b",
        type: "catalog-b2b",
        title: "Vitrine de Produtos & Revenda",
        container: "boxed",
        hidden: false,
        settings: {
          columnsDesktop: 4,
          showResaleEstimate: true,
          showQuickAdd: true,
        },
      },
    ],
  };
}
