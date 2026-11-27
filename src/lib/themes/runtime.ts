import { existsSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { createThemeRuntime, loadDefaultTranslations, type ThemeRuntime } from "@/lib/twig";

const runtimeCache = new Map<string, ThemeRuntime>();

/** Limpa os runtimes por tema (útil em testes e ao trocar arquivos do tema). */
export function clearStorefrontRuntimeCache(): void {
  runtimeCache.clear();
}

export const PROJECT_ROOT = resolve(process.cwd());
export const THEMES_DIR = join(PROJECT_ROOT, "themes");
export const LEGACY_THEME_ID = "nextlevel";

function isThemeDirectory(directory: string): boolean {
  return existsSync(join(directory, "layouts", "layout.tpl"));
}

function sanitizeThemeId(themeId: string): string | null {
  const normalized = themeId.trim();
  if (!/^[a-zA-Z0-9._-]+$/.test(normalized) || normalized === "." || normalized === "..") {
    return null;
  }
  return normalized;
}

/** Pasta de um tema em `themes/<id>`; `null` quando não existe ou o id é inválido. */
export function findThemeRoot(themeId: string): string | null {
  const id = sanitizeThemeId(themeId);
  if (!id) return null;
  const candidate = join(THEMES_DIR, id);
  return isThemeDirectory(candidate) ? candidate : null;
}

/**
 * Raiz usada na renderização: o tema instalado quando existe; senão o tema
 * legado na raiz do projeto. Mantém lojas antigas (themeKey desconhecido)
 * funcionando em vez de derrubar a vitrine.
 */
export function resolveThemeRoot(themeId: string): string {
  const found = findThemeRoot(themeId);
  if (found) return found;
  return PROJECT_ROOT;
}

/** Raiz usada na instalação: falha explícita quando o tema não existe. */
export function requireThemeRoot(themeId: string): string {
  if (themeId === LEGACY_THEME_ID) return PROJECT_ROOT;
  const found = findThemeRoot(themeId);
  if (!found) {
    throw new Error(`Tema não encontrado: ${themeId} (esperado em themes/${themeId})`);
  }
  return found;
}

/** Runtime Twig apontando para os arquivos do tema, com as traduções do próprio tema. */
export function createStorefrontRuntime(themeId: string): ThemeRuntime {
  const found = findThemeRoot(themeId);
  const root = found ?? PROJECT_ROOT;
  const cacheKey = `${themeId}|${root}`;
  const cached = runtimeCache.get(cacheKey);
  if (cached) return cached;

  const runtime = createThemeRuntime({
    roots: [root],
    currency: "BRL",
    translations: loadDefaultTranslations([root]),
    ...(found ? { assetsBase: `/themes/${themeId}/static/` } : {}),
  });
  runtimeCache.set(cacheKey, runtime);
  return runtime;
}

interface ThemeSettingsCacheEntry {
  mtimeMs: number;
  value: Record<string, unknown>;
}

const themeSettingsCache = new Map<string, ThemeSettingsCacheEntry>();

/** Chaves de aparência que o tema pode controlar; marca e logo continuam vindo da loja. */
const APPEARANCE_SETTING_KEYS = [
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
] as const;

/**
 * Lê `config/settings_data.json` do tema (aparência) com cache por mtime.
 * Retorna apenas as chaves de design para não sobrescrever nome/logo da loja.
 */
export function readThemeAppearanceSettings(themeId: string): Record<string, unknown> {
  const root = findThemeRoot(themeId);
  if (!root) return {};
  const file = join(root, "config", "settings_data.json");
  if (!existsSync(file)) return {};

  let mtimeMs: number;
  try {
    mtimeMs = statSync(file).mtimeMs;
  } catch {
    return {};
  }
  const cached = themeSettingsCache.get(file);
  if (cached && cached.mtimeMs === mtimeMs) return cached.value;

  try {
    const parsed = JSON.parse(readFileSync(file, "utf8")) as Record<string, unknown>;
    const value: Record<string, unknown> = {};
    for (const key of APPEARANCE_SETTING_KEYS) {
      if (parsed[key] !== undefined && parsed[key] !== "") value[key] = parsed[key];
    }
    themeSettingsCache.set(file, { mtimeMs, value });
    return value;
  } catch {
    return {};
  }
}

/** Mescla a aparência do tema nas variáveis de renderização (mutável de propósito). */
export function applyThemeAppearance<T extends Record<string, unknown>>(vars: T, themeId: string): T {
  const appearance = readThemeAppearanceSettings(themeId);
  const bag = vars as Record<string, unknown>;
  const current = (bag.settings && typeof bag.settings === "object") ? bag.settings as Record<string, unknown> : {};
  bag.settings = { ...current, ...appearance };
  return vars;
}

/** Converte o JSON de templates salvo na loja em overrides seguros para o runtime. */
export function parseStoreTemplates(raw: string | null): Record<string, import("@/lib/twig/theme").ThemeTemplateJson> | undefined {
  if (!raw) return undefined;
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return undefined;
    const out: Record<string, import("@/lib/twig/theme").ThemeTemplateJson> = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (!value || typeof value !== "object") continue;
      const candidate = value as { sections?: unknown; order?: unknown };
      if (!candidate.sections || !Array.isArray(candidate.order)) continue;
      out[key] = value as import("@/lib/twig/theme").ThemeTemplateJson;
    }
    return Object.keys(out).length > 0 ? out : undefined;
  } catch {
    return undefined;
  }
}
