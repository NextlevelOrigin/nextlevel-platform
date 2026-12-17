/**
 * src/lib/theme-engine/store/index.ts
 * Fase 3 — Exportações públicas do sistema de loja de temas.
 */

export {
  getPublicCatalog,
  getThemeByKey,
  isThemeFree,
  generateThemeInvoice,
} from "./catalog";
export type { PublicTheme, ThemeKey } from "@/lib/theme-engine/types";

export {
  createInvoice,
  markInvoicePaid,
  markInvoiceFailed,
  isPixExpired,
} from "./invoice";
export type { CreateInvoiceInput, ThemeInvoice } from "./invoice";

export {
  installTheme,
  activateTheme,
  deactivateTheme,
  uninstallTheme,
  listInstalledThemes,
  getActiveTheme,
  updateInstalledThemeState,
  syncInstalledThemeWithEngine,
  __clearInstallationsStore,
} from "./installation";
export type { InstalledTheme, InstallThemeInput, InstallResult } from "./installation";
