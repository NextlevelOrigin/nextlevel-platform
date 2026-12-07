import type { Store } from "@/db/schema";
import type { Template } from "@/lib/themes/types";
import type { EngineVersion, HeroSlideV2, ThemeV2Config } from "./types";

export const DEFAULT_WHOLESALE_V2 = {
  minShippingCents: 30000, // R$ 300,00
  pickupLabel: "Retirada na Loja L2099 • Brás/SP",
  pickupNoMinimum: true,
  cutoffLabel: "Despacho no mesmo dia até 14h",
  quickQuantities: [10, 25, 50] as const,
  defaultResaleMultiplier: 2.1,
};

function strVal(v: unknown): string | null {
  return typeof v === "string" && v.trim().length > 0 ? v.trim() : null;
}

function extractSlidesFromTemplate(store: Pick<Store, "name" | "whatsapp">, template?: Template): HeroSlideV2[] {
  if (!template) return [];
  const slides: HeroSlideV2[] = [];

  for (const id of template.order) {
    const sec = template.sections[id];
    if (!sec || sec.hidden) continue;
    const isHero =
      sec.type === "hero" ||
      sec.type === "image-hero" ||
      sec.type === "hero-banner" ||
      sec.type === "hero-immersive" ||
      sec.type === "hero-layers" ||
      sec.type === "slideshow";
    if (!isHero) continue;

    const s = sec.settings ?? {};
    const title = strVal(s.title) ?? strVal(s.heading) ?? store.name;
    const subtitle =
      strVal(s.subtitle) ??
      strVal(s.subheading) ??
      strVal(s.description) ??
      "Catálogo atualizado com giro rápido, grade aberta e margem de revenda.";
    const badge = strVal(s.badge) ?? strVal(s.eyebrow) ?? "Atacado Direto • Loja L2099 (Brás/SP)";
    const desktopImageUrl =
      strVal(s.desktopImageUrl) ?? strVal(s.imageUrl) ?? strVal(s.image) ?? strVal(s.desktopImage) ?? null;
    const mobileImageUrl =
      strVal(s.mobileImageUrl) ?? strVal(s.mobileImage) ?? desktopImageUrl;
    const ctaPrimaryLabel = strVal(s.ctaLabel) ?? strVal(s.buttonLabel) ?? "Explorar catálogo";
    const ctaPrimaryHref = strVal(s.ctaHref) ?? strVal(s.buttonHref) ?? "#catalogo-real";
    const ctaSecondaryLabel = strVal(s.secondaryLabel) ?? "Chamar no WhatsApp";
    const ctaSecondaryHref =
      strVal(s.secondaryHref) ??
      (store.whatsapp ? `https://wa.me/${store.whatsapp.replace(/\D/g, "")}` : "#catalogo-real");

    slides.push({
      id,
      badge,
      title,
      subtitle,
      desktopImageUrl,
      mobileImageUrl,
      ctaPrimaryLabel,
      ctaPrimaryHref,
      ctaSecondaryLabel,
      ctaSecondaryHref,
    });

    for (const bid of sec.blockOrder) {
      const blk = sec.blocks[bid];
      if (!blk || blk.hidden) continue;
      const bs = blk.settings ?? {};
      const bImg = strVal(bs.desktopImageUrl) ?? strVal(bs.imageUrl) ?? strVal(bs.image) ?? null;
      const bTitle = strVal(bs.title) ?? strVal(bs.heading);
      const bSub = strVal(bs.subtitle) ?? strVal(bs.description);
      if (bImg || bTitle) {
        slides.push({
          id: bid,
          badge,
          title: bTitle ?? title,
          subtitle: bSub ?? subtitle,
          desktopImageUrl: bImg ?? desktopImageUrl,
          mobileImageUrl: strVal(bs.mobileImageUrl) ?? bImg ?? mobileImageUrl,
          ctaPrimaryLabel,
          ctaPrimaryHref,
          ctaSecondaryLabel,
          ctaSecondaryHref,
        });
      }
    }
  }

  return slides;
}

/**
 * Resolve o modo de motor e a configuração isolada por tema sem alterar
 * os lojistas que continuam no motor padrão v1.
 */
export function resolveThemeV2Config(
  store: Pick<Store, "slug" | "minOrderCents" | "logoUrl" | "name" | "whatsapp">,
  themeKey: string,
  template?: Template,
): ThemeV2Config {
  const isLuis = store.slug === "luis-fornecedor" || themeKey === "luis-fornecedor-b2b";
  const engineVersion: EngineVersion = isLuis ? "v2" : "v1";
  const minShippingCents = store.minOrderCents > 0 ? store.minOrderCents : DEFAULT_WHOLESALE_V2.minShippingCents;

  const extracted = extractSlidesFromTemplate(store, template);
  const heroSlides: HeroSlideV2[] = isLuis
    ? extracted.length > 0
      ? extracted
      : [
          {
            id: "luis-hero-default",
            badge: "Atacado Direto • Loja L2099 (Brás/SP)",
            title: store.name,
            subtitle: "Catálogo real atualizado com giro rápido, grade aberta e margem de revenda.",
            desktopImageUrl: null,
            mobileImageUrl: null,
            ctaPrimaryLabel: "Explorar catálogo",
            ctaPrimaryHref: "#catalogo-real",
            ctaSecondaryLabel: "Chamar no WhatsApp",
            ctaSecondaryHref: store.whatsapp ? `https://wa.me/${store.whatsapp.replace(/\D/g, "")}` : "#catalogo-real",
          },
        ]
    : extracted;

  return {
    engineVersion,
    themeKey: isLuis ? "luis-fornecedor-b2b" : themeKey,
    containerMode: isLuis ? "full" : "boxed",
    heroSlides,
    wholesale: {
      ...DEFAULT_WHOLESALE_V2,
      minShippingCents,
    },
  };
}
