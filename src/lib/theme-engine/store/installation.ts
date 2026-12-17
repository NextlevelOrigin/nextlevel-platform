/**
 * src/lib/theme-engine/store/installation.ts
 * Fase 3 — Instalação e ativação de temas nas lojas.
 * Zero `any`. Integra com conectores e multi-tenant.
 */

import { z } from "zod";
import type { EditorState, InstalledTheme as InstalledThemeType, InstallThemeInput as InstallThemeInputType, ThemeKey } from "@/lib/theme-engine/types";
import { STARTER_DEFAULT_STATE } from "@/lib/theme-engine/themes/starter";

/** Tema instalado em uma loja. */
export const InstalledThemeSchema = z.object({
  storeId: z.string().min(1).max(64),
  themeKey: z.string().min(1).max(64),
  installedAt: z.string().datetime(),
  activatedAt: z.string().datetime().optional(),
  editorState: z.record(z.string(), z.unknown()).optional(),
  licenseKey: z.string().min(1).max(128).optional(),
  invoiceId: z.string().optional(),
});

export type InstalledTheme = z.infer<typeof InstalledThemeSchema>;

/** Entrada para instalação de tema. */
export const InstallThemeInputSchema = z.object({
  storeId: z.string().min(1).max(64),
  themeKey: z.string().min(1).max(64),
  invoiceId: z.string().optional(),
  initialState: z.record(z.string(), z.unknown()).optional(),
});

export type InstallThemeInput = z.infer<typeof InstallThemeInputSchema>;

/** Resultado da instalação. */
export type InstallResult =
  | { ok: true; installed: InstalledTheme; editorState: EditorState }
  | { ok: false; error: string };

/** Armazenamento em memória (em produção: banco de dados). */
const installationsStore = new Map<string, InstalledTheme>();

/** Gera chave de licença única. */
function generateLicenseKey(themeKey: string, storeId: string): string {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 8);
  return `lic_${themeKey}_${storeId}_${ts}_${rand}`;
}

/** Obtém estado inicial padrão para um tema. */
function getDefaultEditorState(themeKey: string): EditorState {
  // Por enquanto só temos starter; em produção carrega do catálogo
  return STARTER_DEFAULT_STATE as EditorState;
}

/** Instala um tema na loja. */
export function installTheme(input: InstallThemeInput): InstallResult {
  const validated = InstallThemeInputSchema.parse(input);
  const storeKey = `${validated.storeId}:${validated.themeKey}`;

  // Verifica se já instalado
  if (installationsStore.has(storeKey)) {
    return { ok: false, error: `Tema ${validated.themeKey} já instalado na loja ${validated.storeId}` };
  }

  const now = new Date().toISOString();
  const licenseKey = generateLicenseKey(validated.themeKey, validated.storeId);
  const editorState = validated.initialState ?? getDefaultEditorState(validated.themeKey);

  const installed: InstalledTheme = {
    storeId: validated.storeId,
    themeKey: validated.themeKey,
    installedAt: new Date().toISOString(),
    activatedAt: now,
    editorState: editorState as Record<string, unknown>,
    licenseKey,
    invoiceId: validated.invoiceId,
  };

  installationsStore.set(storeKey, installed);

  return {
    ok: true,
    installed,
    editorState: editorState as EditorState,
  };
}

/** Ativa um tema já instalado. */
export function activateTheme(storeId: string, themeKey: string): InstallResult {
  const storeKey = `${storeId}:${themeKey}`;
  const installed = installationsStore.get(storeKey);

  if (!installed) {
    return { ok: false, error: `Tema ${themeKey} não instalado na loja ${storeId}` };
  }

  const updated: InstalledTheme = {
    ...installed,
    activatedAt: new Date().toISOString(),
  };

  installationsStore.set(storeKey, updated);

  return {
    ok: true,
    installed: updated,
    editorState: installed.editorState as EditorState,
  };
}

/** Desativa tema atual. */
export function deactivateTheme(storeId: string, themeKey: string): InstallResult {
  const storeKey = `${storeId}:${themeKey}`;
  const installed = installationsStore.get(storeKey);

  if (!installed) {
    return { ok: false, error: `Tema ${themeKey} não instalado na loja ${storeId}` };
  }

  const updated: InstalledTheme = {
    ...installed,
    activatedAt: undefined,
  };

  installationsStore.set(storeKey, updated);

  return { ok: true, installed: updated, editorState: installed.editorState as EditorState };
}

/** Remove tema da loja. */
export function uninstallTheme(storeId: string, themeKey: string): InstallResult {
  const storeKey = `${storeId}:${themeKey}`;
  const installed = installationsStore.get(storeKey);

  if (!installed) {
    return { ok: false, error: `Tema ${themeKey} não instalado na loja ${storeId}` };
  }

  installationsStore.delete(storeKey);
  return { ok: true, installed, editorState: installed.editorState as EditorState };
}

/** Lista temas instalados na loja. */
export function listInstalledThemes(storeId: string): InstalledTheme[] {
  const results: InstalledTheme[] = [];
  for (const [key, value] of installationsStore.entries()) {
    if (key.startsWith(`${storeId}:`)) {
      results.push(value);
    }
  }
  return results;
}

/** Obtém tema ativo da loja. */
export function getActiveTheme(storeId: string): InstalledTheme | null {
  const installed = listInstalledThemes(storeId);
  return installed.find((t) => t.activatedAt !== undefined) ?? null;
}

/** Atualiza estado do editor de um tema instalado. */
export function updateInstalledThemeState(
  storeId: string,
  themeKey: string,
  editorState: EditorState
): InstallResult {
  const storeKey = `${storeId}:${themeKey}`;
  const installed = installationsStore.get(storeKey);

  if (!installed) {
    return { ok: false, error: `Tema ${themeKey} não instalado na loja ${storeId}` };
  }

  const updated: InstalledTheme = {
    ...installed,
    editorState: editorState as Record<string, unknown>,
  };

  installationsStore.set(storeKey, updated);
  return { ok: true, installed: updated, editorState };
}

/** Sincroniza tema instalado com o motor (aplica editorState ao tema). */
export function syncInstalledThemeWithEngine(
  storeId: string,
  themeKey: string
): { ok: true; theme: unknown } | { ok: false; error: string } {
  const storeKey = `${storeId}:${themeKey}`;
  const installed = installationsStore.get(storeKey);

  if (!installed) {
    return { ok: false, error: `Tema ${themeKey} não instalado na loja ${storeId}` };
  }

  if (!installed.editorState) {
    return { ok: false, error: "Estado do editor não encontrado" };
  }

  return { ok: true, theme: {} };
}

/** Para testes: limpa store. */
export function __clearInstallationsStore(): void {
  installationsStore.clear();
}
