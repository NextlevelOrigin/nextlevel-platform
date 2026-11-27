import { readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { isCacheFresh } from "./cache";

interface TranslationEntry {
  mtimeMs: number;
  value: Record<string, unknown>;
  verifiedAt: number;
}

const translationCache = new Map<string, TranslationEntry>();

/** Limpa o cache de traduções (útil em testes e ao trocar arquivos do tema). */
export function clearTranslationsCache(): void {
  translationCache.clear();
}

/** Carrega as traduções padrão do storefront (`translations/pt.default.json`). */
export function loadDefaultTranslations(roots: string[]): Record<string, unknown> {
  for (const root of roots) {
    const full = join(resolve(root), "translations/pt.default.json");
    const now = Date.now();
    const cached = translationCache.get(full);
    if (cached && isCacheFresh(cached.verifiedAt, now)) return cached.value;

    let mtimeMs: number;
    try {
      mtimeMs = statSync(full).mtimeMs;
    } catch {
      continue;
    }
    if (cached && cached.mtimeMs === mtimeMs) {
      cached.verifiedAt = now;
      return cached.value;
    }
    try {
      const value = JSON.parse(readFileSync(full, "utf8")) as Record<string, unknown>;
      translationCache.set(full, { mtimeMs, value, verifiedAt: now });
      return value;
    } catch {
      // tenta a próxima raiz
    }
  }
  return {};
}
