/**
 * Motor Twig do NextLevel Commerce.
 *
 * Carrega arquivos `.tpl` das pastas do tema (sections, blocks, snippets, layouts,
 * templates e static), resolve includes/embeds e renderiza com um contexto.
 *
 * Uso:
 *   const engine = createTwigEngine({ roots: [process.cwd()] });
 *   const html = engine.render("sections/hero.tpl", { section, store, settings });
 *
 * Seguro por padrão: não permite caminhos com "..", não acessa rede e não escreve arquivos.
 */

import { readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
import {
  evaluate,
  stringify,
  isTruthy,
  TwigError,
  type FilterFn,
  type TwigFunction,
} from "./expression";
import { parseTemplate, type TemplateNode } from "./template";
import { defaultFilters, type ThemeEnv } from "./filters";
import { isCacheFresh } from "./cache";

const __filename = fileURLToPath(import.meta.url);
const PROJECT_ROOT = dirname(dirname(dirname(dirname(__filename))));

export interface TwigEngineOptions {
  /** Pastas onde os templates serão procurados (caminhos absolutos ou relativos ao processo). */
  roots: string[];
  /** Traduções do storefront (objeto aninhado), usadas pelo filtro `t`. */
  translations?: Record<string, unknown>;
  /** Código da moeda, usado pelo filtro `money`. Padrão: BRL. */
  currency?: string;
  /** Prefixo de assets, usado por `static_url`. Padrão: /theme/. */
  assetsBase?: string;
  /** Imagens enviadas pelo lojista, usadas por `has_custom_image`. */
  customImages?: string[];
  /** Filtros extras ou sobreposições. */
  filters?: Record<string, FilterFn>;
  /** Funções extras ou sobreposições (component, attribute, etc.). */
  functions?: Record<string, TwigFunction>;
  /** Regiões de layout já renderizadas (`header`, `footer`), usadas por `{% layout_template %}`. */
  layoutTemplates?: Record<string, string>;
  /** Resolvedor de componentes privados (opcional). */
  componentResolver?: (name: string, params: Record<string, unknown>) => string;
}

type Overrides = Map<string, TemplateNode[]>;

interface ParsedTemplateEntry {
  mtimeMs: number;
  nodes: TemplateNode[];
  verifiedAt: number;
}

interface StaticFileEntry {
  mtimeMs: number;
  content: string;
  verifiedAt: number;
}

const parsedTemplateCache = new Map<string, ParsedTemplateEntry>();
const staticFileCache = new Map<string, StaticFileEntry>();
let cacheGeneration = 0;

/** Limpa os caches globais do motor (útil em testes e ao trocar arquivos do tema). */
export function clearTwigEngineCache(): void {
  parsedTemplateCache.clear();
  staticFileCache.clear();
  cacheGeneration += 1;
}

export class TwigEngine {
  private readonly roots: string[];
  private readonly translations: Record<string, unknown>;
  private readonly currency: string;
  private readonly assetsBase: string;
  private readonly customImages: string[];
  private readonly filters: Record<string, FilterFn>;
  private readonly extraFunctions: Record<string, TwigFunction>;
  private readonly layoutTemplates: Record<string, string>;
  private readonly componentResolver?: (name: string, params: Record<string, unknown>) => string;
  private readonly instanceCache = new Map<string, { nodes: TemplateNode[]; verifiedAt: number }>();
  private instanceCacheGeneration = cacheGeneration;

  constructor(options: TwigEngineOptions) {
    const effectiveRoots = options.roots.length > 0 ? options.roots : [PROJECT_ROOT];
    this.roots = effectiveRoots.map((root) => resolve(root));
    this.translations = options.translations ?? {};
    this.currency = options.currency ?? "BRL";
    this.assetsBase = options.assetsBase ?? "/theme/";
    this.customImages = options.customImages ?? [];
    this.filters = { ...defaultFilters, ...(options.filters ?? {}) };
    this.extraFunctions = options.functions ?? {};
    this.layoutTemplates = options.layoutTemplates ?? {};
    this.componentResolver = options.componentResolver;
  }

  /** Renderiza um template pelo nome (ex.: "sections/hero.tpl"). */
  render(templateName: string, vars: Record<string, unknown> = {}): string {
    return this.renderFile(templateName, vars);
  }

  /** Renderiza um texto de template diretamente. */
  renderString(source: string, vars: Record<string, unknown> = {}): string {
    return this.renderNodes(parseTemplate(source), this.makeEnv(vars), new Map());
  }

  private load(templateName: string): TemplateNode[] {
    if (this.instanceCacheGeneration !== cacheGeneration) {
      this.instanceCache.clear();
      this.instanceCacheGeneration = cacheGeneration;
    }
    const normalized = templateName.replace(/\\/g, "/").replace(/^\.?\//, "");
    if (normalized.split("/").includes("..")) {
      throw new TwigError(`Caminho de template não permitido: ${templateName}`);
    }
    const tried: string[] = [];
    for (const root of this.roots) {
      const full = join(root, normalized);
      const now = Date.now();
      const instance = this.instanceCache.get(full);
      if (instance && isCacheFresh(instance.verifiedAt, now)) return instance.nodes;

      let mtimeMs: number;
      try {
        mtimeMs = statSync(full).mtimeMs;
      } catch {
        tried.push(full);
        continue;
      }
      const cached = parsedTemplateCache.get(full);
      if (cached && cached.mtimeMs === mtimeMs) {
        this.instanceCache.set(full, { nodes: cached.nodes, verifiedAt: now });
        return cached.nodes;
      }
      let source: string;
      try {
        source = readFileSync(full, "utf8");
      } catch {
        tried.push(full);
        continue;
      }
      const nodes = parseTemplate(source);
      parsedTemplateCache.set(full, { mtimeMs, nodes, verifiedAt: now });
      this.instanceCache.set(full, { nodes, verifiedAt: now });
      return nodes;
    }
    throw new TwigError(`Template não encontrado: ${templateName} (tentei: ${tried.join(", ")})`);
  }

  private renderFile(templateName: string, vars: Record<string, unknown>): string {
    const nodes = this.load(templateName);
    return this.renderNodes(nodes, this.makeEnv(vars), new Map());
  }

  private makeEnv(vars: Record<string, unknown>): ThemeEnv {
    const include: TwigFunction = (path, params) => {
      const merge = params && typeof params === "object" ? (params as Record<string, unknown>) : {};
      return this.renderFile(String(path ?? ""), { ...vars, ...merge });
    };
    const component: TwigFunction = (name, params) => {
      if (typeof vars.componentResolver === "function") {
        return (vars.componentResolver as (n: string, p: Record<string, unknown>) => string)(
          String(name ?? ""),
          params && typeof params === "object" ? (params as Record<string, unknown>) : {},
        );
      }
      if (this.componentResolver) {
        return this.componentResolver(String(name ?? ""), params && typeof params === "object" ? (params as Record<string, unknown>) : {});
      }
      return "";
    };
    const attribute: TwigFunction = (target, name) => {
      if (target == null) return undefined;
      return (target as Record<string, unknown>)[String(name ?? "")];
    };
    const random: TwigFunction = () => Math.floor(Math.random() * 1_000_000);
    const layoutTemplate: TwigFunction = (name) => {
      const key = String(name ?? "");
      if (typeof vars.layoutTemplateResolver === "function") {
        return (vars.layoutTemplateResolver as (n: string) => string)(key);
      }
      return this.layoutTemplates[key] ?? "";
    };

    const functions: Record<string, TwigFunction> = {
      ...this.extraFunctions,
      include,
      component,
      attribute,
      random,
      layout_template: layoutTemplate,
    };

    const envValue: ThemeEnv = {
      vars,
      filters: this.filters,
      functions,
      translations: this.translations,
      currency: this.currency,
      assetsBase: this.assetsBase,
      customImages: this.customImages,
      readStatic: (relativePath: string) => {
        const norm = relativePath.replace(/\\/g, "/").replace(/^\.?\//, "");
        if (norm.split("/").includes("..")) return "";
        const candidates = norm.startsWith("static/") ? [norm] : [norm, `static/${norm}`];
        for (const root of this.roots) {
          for (const candidate of candidates) {
            const full = join(root, candidate);
            const now = Date.now();
            const cached = staticFileCache.get(full);
            if (cached && isCacheFresh(cached.verifiedAt, now)) return cached.content;

            let mtimeMs: number;
            try {
              mtimeMs = statSync(full).mtimeMs;
            } catch {
              continue;
            }
            if (cached && cached.mtimeMs === mtimeMs) {
              cached.verifiedAt = now;
              return cached.content;
            }
            try {
              const content = readFileSync(full, "utf8");
              staticFileCache.set(full, { mtimeMs, content, verifiedAt: now });
              return content;
            } catch {
              // tenta o próximo caminho/raiz
            }
          }
        }
        return "";
      },
    };
    return envValue;
  }

  private renderNodes(nodes: TemplateNode[], env: ThemeEnv, overrides: Overrides): string {
    let out = "";
    for (const node of nodes) {
      switch (node.kind) {
        case "text":
          out += node.value;
          break;
        case "output":
          out += stringify(evaluate(node.expr, env));
          break;
        case "set":
          env.vars[node.name] = evaluate(node.expr, env);
          break;
        case "if": {
          let matched = false;
          for (const branch of node.branches) {
            if (isTruthy(evaluate(branch.cond, env))) {
              out += this.renderNodes(branch.body, env, overrides);
              matched = true;
              break;
            }
          }
          if (!matched && node.elseBody) out += this.renderNodes(node.elseBody, env, overrides);
          break;
        }
        case "for": {
          const iterable = evaluate(node.iterable, env);
          const items = this.toIterable(iterable);
          if (items.length === 0) {
            if (node.elseBody) out += this.renderNodes(node.elseBody, env, overrides);
            break;
          }
          const length = items.length;
          items.forEach((item, index) => {
            const childVars: Record<string, unknown> = { ...env.vars, [node.varName]: item };
            childVars.loop = {
              index: index + 1,
              index0: index,
              first: index === 0,
              last: index === length - 1,
              length,
            };
            const childEnv = this.makeEnv(childVars);
            out += this.renderNodes(node.body, childEnv, overrides);
          });
          break;
        }
        case "include": {
          const path = String(evaluate(node.pathExpr, env) ?? "");
          const withVars = node.withExpr ? this.toObject(evaluate(node.withExpr, env)) : {};
          const vars = node.only ? { ...withVars } : { ...env.vars, ...withVars };
          out += this.renderFile(path, vars);
          break;
        }
        case "block": {
          const override = overrides.get(node.name);
          out += override ? this.renderNodes(override, env, overrides) : this.renderNodes(node.body, env, overrides);
          break;
        }
        case "embed": {
          const path = String(evaluate(node.pathExpr, env) ?? "");
          const withVars = node.withExpr ? this.toObject(evaluate(node.withExpr, env)) : {};
          const vars = node.only ? { ...withVars } : { ...env.vars, ...withVars };
          const childOverrides: Overrides = new Map(overrides);
          for (const blockNode of node.blocks) {
            if (blockNode.kind === "block") childOverrides.set(blockNode.name, blockNode.body);
          }
          const embedded = this.load(path);
          out += this.renderNodes(embedded, this.makeEnv(vars), childOverrides);
          break;
        }
        case "layout_template": {
          const name = String(evaluate(node.expr, env) ?? "");
          if (typeof env.vars.layoutTemplateResolver === "function") {
            out += String((env.vars.layoutTemplateResolver as (n: string) => string)(name) ?? "");
          } else {
            out += this.layoutTemplates[name] ?? "";
          }
          break;
        }
        default:
          break;
      }
    }
    return out;
  }

  private toIterable(value: unknown): unknown[] {
    if (Array.isArray(value)) return value;
    if (value && typeof value === "object") return Object.values(value as Record<string, unknown>);
    return [];
  }

  private toObject(value: unknown): Record<string, unknown> {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return value as Record<string, unknown>;
    }
    return {};
  }
}

export function createTwigEngine(options: TwigEngineOptions): TwigEngine {
  return new TwigEngine(options);
}

export type { EvalEnv } from "./expression";