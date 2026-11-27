/**
 * Executor de temas do NextLevel Commerce.
 *
 * Lê os JSON templates (`templates/pages/*.json`, `templates/layout/*.json`),
 * monta as seções e blocos e renderiza os arquivos `.tpl` com o motor Twig.
 *
 * Uso:
 *   const runtime = createThemeRuntime({ roots: [process.cwd()] });
 *   const html = runtime.renderPage("templates/pages/home.json", { store, settings, ... });
 *   const full = runtime.renderWithLayout("templates/pages/home.json", { store, settings, ... });
 */

import { readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
import { TwigEngine, createTwigEngine, type TwigEngineOptions } from "./engine";
import { isCacheFresh } from "./cache";

const __filename = fileURLToPath(import.meta.url);
const PROJECT_ROOT = dirname(dirname(dirname(dirname(__filename))));

export interface ThemeBlockJson {
  type: string;
  settings?: Record<string, unknown>;
  blocks?: Record<string, ThemeBlockJson>;
  block_order?: string[];
  disabled?: boolean;
}

export interface ThemeSectionJson extends ThemeBlockJson {
  blocks?: Record<string, ThemeBlockJson>;
}

export interface ThemeTemplateJson {
  type?: string;
  name?: string;
  sections: Record<string, ThemeSectionJson>;
  order: string[];
}

export interface ThemeRuntimeOptions extends Omit<TwigEngineOptions, "roots"> {
  roots?: string[];
}

interface SectionInstance {
  id: string;
  index: number;
  settings: Record<string, unknown>;
  blocks: BlockInstance[];
}

interface BlockInstance {
  id: string;
  type: string;
  settings: Record<string, unknown>;
  blocks: BlockInstance[];
}

interface TemplateJsonEntry {
  mtimeMs: number;
  value: ThemeTemplateJson;
  verifiedAt: number;
}

const templateJsonCache = new Map<string, TemplateJsonEntry>();

/** Limpa o cache de JSON templates (útil em testes e ao trocar arquivos do tema). */
export function clearThemeJsonCache(): void {
  templateJsonCache.clear();
}

function resolveJson(roots: string[], name: string): ThemeTemplateJson {
  const normalized = name.replace(/\\/g, "/").replace(/^\.?\//, "");
  if (normalized.split("/").includes("..")) throw new Error(`Caminho não permitido: ${name}`);
  const effectiveRoots = roots.length > 0 ? roots : [PROJECT_ROOT];
  for (const root of effectiveRoots) {
    const full = join(resolve(root), normalized);
    const now = Date.now();
    const cached = templateJsonCache.get(full);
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
      const value = JSON.parse(readFileSync(full, "utf8")) as ThemeTemplateJson;
      templateJsonCache.set(full, { mtimeMs, value, verifiedAt: now });
      return value;
    } catch {
      // tenta a próxima raiz
    }
  }
  throw new Error(`Template JSON não encontrado: ${name}`);
}

function buildBlocks(blocks: Record<string, ThemeBlockJson> | undefined, order: string[] | undefined): BlockInstance[] {
  if (!blocks) return [];
  const ids = order ?? Object.keys(blocks);
  const out: BlockInstance[] = [];
  for (const id of ids) {
    const entry = blocks[id];
    if (!entry || entry.disabled) continue;
    out.push({
      id,
      type: entry.type,
      settings: entry.settings ?? {},
      blocks: buildBlocks(entry.blocks, entry.block_order),
    });
  }
  return out;
}

export class ThemeRuntime {
  readonly engine: TwigEngine;
  private readonly roots: string[];

  constructor(options: ThemeRuntimeOptions) {
    this.roots = options.roots && options.roots.length > 0 ? options.roots : [PROJECT_ROOT];
    this.engine = createTwigEngine({ ...options, roots: this.roots });
  }

  /** Lê o JSON do template e renderiza as seções na ordem definida. */
  renderPage(templateName: string, vars: Record<string, unknown> = {}, overrides?: Record<string, ThemeTemplateJson>): string {
    const override = overrides && overrides[templateName];
    const template = override && Array.isArray(override.order) && override.sections ? override : resolveJson(this.roots, templateName);
    const order = template.order ?? Object.keys(template.sections);
    let html = "";
    order.forEach((sectionId, index) => {
      const entry = template.sections[sectionId];
      if (!entry || entry.disabled) return;
      const section: SectionInstance = {
        id: sectionId,
        index,
        settings: entry.settings ?? {},
        blocks: buildBlocks(entry.blocks, entry.block_order),
      };
      html += this.engine.render(`sections/${entry.type}.tpl`, { ...vars, section });
    });
    return html;
  }

  /** Renderiza a página dentro do layout, com o cabeçalho e o rodapé. */
  renderWithLayout(templateName: string, vars: Record<string, unknown> = {}, overrides?: Record<string, ThemeTemplateJson>): string {
    const pageContent = this.renderPage(templateName, vars, overrides);
    const header = this.renderPage("templates/layout/header.json", vars, overrides);
    const footer = this.renderPage("templates/layout/footer.json", vars, overrides);
    const layoutTemplateResolver = (name: string): string => {
      if (name === "header") return header;
      if (name === "footer") return footer;
      return "";
    };
    return this.engine.render("layouts/layout.tpl", {
      ...vars,
      page_template_content: pageContent,
      layoutTemplateResolver,
    });
  }
}

export function createThemeRuntime(options: ThemeRuntimeOptions): ThemeRuntime {
  return new ThemeRuntime(options);
}