/**
 * src/lib/theme-engine/editor-connectors.ts
 * Fase 1 — Conectores de integração do editor.
 * Tudo conectado: editor ↔ banners ↔ vitrines ↔ temas ↔ loja de temas.
 * Zero `any`.
 */

import type {
  BannerSlotKey,
  BannerSlot,
  EditorState,
} from "./editor-schemas";
import { COLOR_SCHEMES, FONT_OPTIONS, RADIUS_OPTIONS } from "./editor-presets";

/** Resultado de aplicação de conector. */
export type ConnectorResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

/** Conector: aplica estado do editor no tema (gera payload para o tema). */
export function editorToThemeConnector(state: EditorState): {
  theme: unknown;
  issues: string[];
} {
  const issues: string[] = [];

  const scheme = COLOR_SCHEMES.find((s) => s.id === state.global.colorSchemeId);
  const font = FONT_OPTIONS.find((f) => f.id === state.global.fontId);
  const radius = RADIUS_OPTIONS.find((r) => r.id === state.global.radiusId);

  if (!scheme) issues.push(`Esquema de cores não encontrado: ${state.global.colorSchemeId}`);
  if (!font) issues.push(`Fonte não encontrada: ${state.global.fontId}`);
  if (!radius) issues.push(`Arredondamento não encontrado: ${state.global.radiusId}`);

  const theme = {
    storeName: state.topo.storeName,
    colors: {
      primary: scheme?.primary ?? "#4f46e5",
      dark: scheme?.dark ?? "#1e1b4b",
      background: state.topo.backgroundColor,
      surface: scheme?.bg ?? "#f8fafc",
      text: state.topo.textColor,
      muted: scheme?.muted ?? "#64748b",
    },
    fonts: {
      heading: font?.family ?? "Inter, system-ui, sans-serif",
      body: font?.family ?? "Inter, system-ui, sans-serif",
    },
    radius: Number(radius?.value ?? "4"),
    header: {
      sticky: state.topo.sticky,
      heightPx: state.topo.heightPx,
      showSearch: state.topo.showSearch,
      showCart: state.topo.showCart,
      showWhatsapp: state.topo.showWhatsapp,
    },
    menus: {
      enabled: state.menus.enabled,
      preset: state.menus.preset,
      items: state.menus.items,
    },
    mobile: {
      enabled: state.mobile.enabled,
      showHamburgerMenu: state.mobile.showHamburgerMenu,
      fixedBottomBar: state.mobile.fixedBottomBar,
      showLabels: state.mobile.showLabels,
    },
    productBox: {
      enabled: state.boxProduto.enabled,
      preset: state.boxProduto.preset,
      showImage: state.boxProduto.showImage,
      showPrice: state.boxProduto.showPrice,
      showBuyButton: state.boxProduto.showBuyButton,
      buyButtonLabel: state.boxProduto.buyButtonLabel,
    },
    productPage: {
      enabled: state.paginaProduto.enabled,
      preset: state.paginaProduto.preset,
      showTabs: state.paginaProduto.showTabs,
      showRelated: state.paginaProduto.showRelated,
      showStickyBuyBar: state.paginaProduto.showStickyBuyBar,
    },
    checkout: {
      enabled: state.checkout.enabled,
      preset: state.checkout.preset,
      maxInstallments: state.checkout.maxInstallments,
      pixDiscountPercent: state.checkout.pixDiscountPercent,
      enablePix: state.checkout.enablePix,
      enableCard: state.checkout.enableCard,
      enableBoleto: state.checkout.enableBoleto,
    },
    footer: {
      enabled: state.rodape.enabled,
      preset: state.rodape.preset,
      contactEmail: state.rodape.contactEmail,
      legalText: state.rodape.legalText,
      showLinks: state.rodape.showLinks,
      showSocial: state.rodape.showSocial,
    },
    banners: {
      enabled: state.banners.enabled,
      preset: state.banners.preset,
      slots: Object.entries(state.banners.slots).reduce(
        (acc, [key, slot]) => {
          acc[key as BannerSlotKey] = {
            active: slot.active,
            title: slot.title,
            subtitle: slot.subtitle,
            ctaLabel: slot.ctaLabel,
            overlayOpacity: slot.overlayOpacity,
          };
          return acc;
        },
        {} as Record<BannerSlotKey, Omit<BannerSlot, never> & { active: boolean; title?: string; subtitle?: string; ctaLabel?: string; overlayOpacity: number }>
      ),
    },
    announcement: {
      enabled: state.global.announcementEnabled,
      text: state.global.announcementText,
      bg: state.global.announcementBg,
      textColor: state.global.announcementTextColor,
    },
  };

  return { theme, issues };
}

/** Conector: vincula um banner a um slot de banner. */
export function bannerConnector(
  bannerId: string,
  slotKey: BannerSlotKey,
  slots: Record<BannerSlotKey, BannerSlot>
): ConnectorResult<Record<BannerSlotKey, BannerSlot>> {
  const slot = slots[slotKey];
  if (!slot) {
    return { ok: false, error: `Slot de banner não encontrado: ${slotKey}` };
  }

  const updated = { ...slots, [slotKey]: { ...slot, imageUrl: bannerId } };
  return { ok: true, data: updated };
}

/** Conector: desvincula um banner do seu slot. */
export function unlinkBannerFromSlot(
  bannerId: string,
  slots: Record<BannerSlotKey, BannerSlot>
): ConnectorResult<Record<BannerSlotKey, BannerSlot>> {
  const entry = Object.entries(slots).find(([, s]) => s.imageUrl === bannerId);
  if (!entry) {
    return { ok: false, error: `Banner ${bannerId} não vinculado a nenhum slot` };
  }

  const [slotKey] = entry;
  const updated = {
    ...slots,
    [slotKey]: { ...slots[slotKey as BannerSlotKey], imageUrl: undefined },
  };
  return { ok: true, data: updated as Record<BannerSlotKey, BannerSlot> };
}

/** Conector: aplica configuração de vitrine a uma seção do tema. */
export function vitrineConnector(
  sectionType: string,
  vitrineConfig: Record<string, unknown>
): { sectionType: string; config: Record<string, unknown> } {
  return { sectionType, config: vitrineConfig };
}

/** Conector: instala um tema na loja e retorna o tema ativo. */
export function themeStoreConnector(
  storeId: string,
  themeKey: string,
  installedThemes: Set<string>
): ConnectorResult<string> {
  if (installedThemes.has(themeKey)) {
    return { ok: false, error: `Tema ${themeKey} já instalado na loja ${storeId}` };
  }

  const updated = new Set(installedThemes);
  updated.add(themeKey);
  return { ok: true, data: themeKey };
}

/** Verifica se um tema está instalado na loja. */
export function isThemeInstalled(
  storeId: string,
  themeKey: string,
  installedThemes: Set<string>
): boolean {
  return installedThemes.has(themeKey);
}

/** Lista temas instalados na loja. */
export function listInstalledThemes(
  storeId: string,
  installedThemes: Set<string>
): string[] {
  return Array.from(installedThemes);
}

/** Gera payload JSON para exportação (editor → conectores → tema). */
export function generateEditorPayload(state: EditorState): string {
  const { theme, issues } = editorToThemeConnector(state);
  return JSON.stringify(
    {
      theme,
      issues,
      generatedAt: new Date().toISOString(),
      connectors: ["EditorToTheme", "BannerConnector", "VitrineConnector", "ThemeStoreConnector"],
    },
    null,
    2
  );
}
